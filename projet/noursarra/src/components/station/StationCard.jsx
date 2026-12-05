import React from "react";

export default function StationCard({ station, selected, onSelect }) {
  const statusClass = station.condition !== "Functional"
    ? "offline"
    : station.availability === "Empty" ? "available" : "busy";
  const statusLabel = station.condition !== "Functional"
    ? "Hors service"
    : station.availability === "Empty" ? "Disponible" : "En utilisation";

  return (
    <button
      className={`station-row ${selected ? "selected" : ""}`}
      onClick={() => onSelect(station.id)}
      aria-pressed={selected}
    >
      <span>
        <strong>{station.name}</strong>
        <small>{station.city} · {station.power}</small>
      </span>
      <span className={`status-pill ${statusClass}`}>{statusLabel}</span>
    </button>
  );
}
