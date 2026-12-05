import React from "react";

export default function SearchBar({ query, onQueryChange, filter, onFilterChange }) {
  return (
    <div className="map-tools">
      <input
        aria-label="Rechercher une station"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Rechercher une station..."
      />
      <select
        aria-label="Filtrer par disponibilité"
        value={filter}
        onChange={(event) => onFilterChange(event.target.value)}
      >
        <option value="all">Tous les statuts</option>
        <option value="Empty">Disponible</option>
        <option value="In use">En utilisation</option>
        <option value="offline">Hors service</option>
      </select>
    </div>
  );
}
