import { useEffect } from "react";
import * as L from "leaflet";

export default function StationMarker({ map, station, onSelect }) {
  useEffect(() => {
    if (!map) return undefined;

    const color = station.condition !== "Functional"
      ? "#df6d6d"
      : station.availability === "Empty" ? "#82c747" : "#e8ad4c";
    const icon = L.divIcon({
      className: "",
      html: `<div class="custom-pin" style="background:${color}"></div>`,
      iconSize: [17, 17],
      iconAnchor: [8, 8]
    });
    const marker = L.marker([Number(station.lat), Number(station.lng)], { icon }).addTo(map);
    const popup = document.createElement("div");
    const title = document.createElement("strong");
    const location = document.createElement("div");
    title.textContent = station.name;
    location.textContent = station.city;
    popup.append(title, location);
    marker.bindPopup(popup);
    marker.on("click", () => onSelect(station.id));

    return () => {
      marker.off();
      map.removeLayer(marker);
    };
  }, [map, station, onSelect]);

  return null;
}
