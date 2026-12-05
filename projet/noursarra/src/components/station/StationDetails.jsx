import React from "react";

export default function StationDetails({ station }) {
  if (!station) return null;

  return (
    <section className="detail-card station-details">
      <h3>{station.name}</h3>
      <div className="detail-address">⌖ {station.city}</div>
      <dl>
        <div><dt>Opérateur</dt><dd>{station.gas}</dd></div>
        <div><dt>Disponibilité</dt><dd>{station.availability === "Empty" ? "Disponible" : "En utilisation"}</dd></div>
        <div><dt>État</dt><dd>{station.condition === "Functional" ? "Fonctionnelle" : "Hors service"}</dd></div>
        <div><dt>Puissance</dt><dd>{station.power}</dd></div>
        <div><dt>Identifiant</dt><dd>{station.id}</dd></div>
      </dl>
    </section>
  );
}
