import { MapContainer, TileLayer, WMSTileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import ClickHandler from "./ClickHandler";
import Legend from "./Legend";

export default function MapView({ setNdviData }) {
  return (
    <div style={{ position: "relative" }}>
      <MapContainer
        center={[-4.0435, 39.6682]}
        zoom={13}
        style={{ height: "100vh", width: "100%" }}
      >
        {/* Base map */}
        <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {/* 2025 NDVI layer */}
        <WMSTileLayer
          url="http://localhost:8080/geoserver/testing_geoserver/wms"
          layers="testing_geoserver:NDVI_2025"
          format="image/png"
          transparent
        />

        {/* Click handler */}
        <ClickHandler setNdviData={setNdviData} />

        <Legend />
      </MapContainer>
    </div>
  );
}
