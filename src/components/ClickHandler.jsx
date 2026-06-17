import { useMapEvents } from "react-leaflet";
import axios from "axios";

export default function ClickHandler({ setNdviData }) {
  useMapEvents({
    async click(e) {
      const map = e.target;

      const latlng = e.latlng;
      const size = map.getSize();

      const bounds = map.getBounds();

      const bbox = [
        bounds.getWest(),
        bounds.getSouth(),
        bounds.getEast(),
        bounds.getNorth(),
      ].join(",");

      const baseUrl = "http://localhost:8080/geoserver/testing_geoserver/wms";

      const buildUrl = (layer) => {
        return (
          `${baseUrl}?service=WMS&version=1.1.1&request=GetFeatureInfo` +
          `&layers=${layer}` +
          `&query_layers=${layer}` +
          `&bbox=${bbox}` +
          `&width=${size.x}` +
          `&height=${size.y}` +
          `&srs=EPSG:4326` +
          `&x=${Math.floor(e.containerPoint.x)}` +
          `&y=${Math.floor(e.containerPoint.y)}` +
          `&info_format=application/json`
        );
      };

      try {
        const res2025 = await axios.get(
          buildUrl("testing_geoserver:NDVI_2025")
        );
        console.log("2025 RAW:", res2025.data);

        // SAFE EXTRACTION (prevents crash)

        const ndvi2025 =
          res2025.data?.features?.[0]?.properties?.NDVI_VALUE ?? null;

        setNdviData({
          lat: latlng.lat.toFixed(5),
          lng: latlng.lng.toFixed(5),
          ndvi2025,
        });
      } catch (err) {
        console.error("GetFeatureInfo failed:", err);
      }
    },
  });

  return null;
}
