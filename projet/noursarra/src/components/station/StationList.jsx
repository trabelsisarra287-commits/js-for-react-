import React from "react";
import StationCard from "./StationCard";

export default function StationList({ stations, selectedId, onSelect }) {
  return (
    <section className="side-card">
      <h3>Bornes à proximité <span>({stations.length})</span></h3>
      {stations.length === 0
        ? <p className="station-empty">Aucune station ne correspond à la recherche.</p>
        : <div className="station-list">
          {stations.map((station) => (
            <StationCard
              key={station.id}
              station={station}
              selected={station.id === selectedId}
              onSelect={onSelect}
            />
          ))}
        </div>}
    </section>
  );
}
