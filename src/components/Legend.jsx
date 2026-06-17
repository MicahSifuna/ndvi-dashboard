import { useEffect } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";

export default function Legend() {
  const map = useMap();

  useEffect(() => {
    const legend = L.control({ position: "bottomright" });

    legend.onAdd = function () {
      const div = L.DomUtil.create("div", "info legend");

      div.innerHTML = `
        <div class="legend-card">
          <div class="legend-title">NDVI 2025 Legend</div>
          <img
            src="http://localhost:8080/geoserver/testing_geoserver/wms?REQUEST=GetLegendGraphic&FORMAT=image/png&LAYER=testing_geoserver:NDVI_2025"
            alt="legend"
          />
        </div>
      `;

      return div;
    };

    legend.addTo(map);

    return () => {
      legend.remove();
    };
  }, [map]);

  return null;
}
