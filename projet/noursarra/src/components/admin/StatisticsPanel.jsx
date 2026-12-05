import React from "react";
import Stat from "../common/Stat";

export default function StatisticsPanel({ stations, users }) {
  const available = stations.filter((station) => station.availability === "Empty" && station.condition === "Functional").length;
  const inUse = stations.filter((station) => station.availability === "In use").length;
  const offline = stations.filter((station) => station.condition !== "Functional").length;

  return (
    <>
      <div className="stat-grid">
        <Stat label="Bornes enregistrées" value={stations.length} icon="⌖" foot="Réseau national" />
        <Stat label="Bornes disponibles" value={available} icon="ϟ" foot="Prêtes à recharger" />
        <Stat label="En utilisation" value={inUse} icon="◷" foot="Sessions en cours" />
        <Stat label="Hors service" value={offline} icon="!" foot={`${users.length} comptes inscrits`} />
      </div>
      <div className="stat-grid demo-financial-stats">
        <Stat label="Revenus (démo)" value="8 540 DT" icon="◈" foot="Transactions fictives" />
        <Stat label="Paiements réussis" value="286" icon="✓" foot="Données de démonstration" />
        <Stat label="Énergie délivrée" value="12 840 kWh" icon="ϟ" foot="Réseau de démonstration" />
        <Stat label="Session moyenne" value="44,9 kWh" icon="◷" foot="Estimation illustrative" />
      </div>
    </>
  );
}
