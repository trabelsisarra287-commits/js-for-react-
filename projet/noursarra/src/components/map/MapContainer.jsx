import React, { useEffect, useState } from "react";
import * as L from "leaflet";
import StationMarker from "./StationMarker";

export default function MapContainer({ stations, onSelect }) {
  const [map, setMap] = useState(null);
  const [mapError, setMapError] = useState("");

  useEffect(() => {
    const instance = L.map("tunisia-map", { scrollWheelZoom: false })
      .setView([34.5, 9.7], 6);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors"
    }).addTo(instance);
    setMap(instance);

    const resizeTimer = window.setTimeout(() => instance.invalidateSize(), 150);
    return () => {
      window.clearTimeout(resizeTimer);
      instance.remove();
    };
  }, []);

  return (
    <>
      {mapError && <p className="map-message" role="alert">{mapError}</p>}
      <div id="tunisia-map" className="map" aria-label="Carte des bornes de recharge en Tunisie" />
      {map && stations.map((station) => (
        <StationMarker key={station.id} map={map} station={station} onSelect={onSelect} />
      ))}
    </>
  );
}
