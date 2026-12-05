import React, { useCallback, useEffect, useMemo, useState } from "react";
import MapContainer from "../../components/map/MapContainer";
import SearchBar from "../../components/map/SearchBar";
import StationDetails from "../../components/station/StationDetails";
import StationList from "../../components/station/StationList";
import Stat from "../../components/common/Stat";
import { filterStations } from "../../utils/helpers";

export default function StationsPage({ stations, onStorageError }) {
  const [selectedId, setSelectedId] = useState("VT-001");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const filteredStations = useMemo(
    () => filterStations(stations, query, filter),
    [stations, query, filter]
  );
  useEffect(() => {
    if (!filteredStations.some((station) => station.id === selectedId)) {
      setSelectedId(filteredStations[0]?.id || "");
    }
  }, [filteredStations, selectedId]);
  const selectedStation = filteredStations.find((station) => station.id === selectedId)
    || filteredStations[0]
    || null;
  const available = stations.filter(
    (station) => station.availability === "Empty" && station.condition === "Functional"
  ).length;

  const selectStation = useCallback((id) => {
    setSelectedId(id);
  }, []);

  return (
    <>
      {onStorageError && <p className="storage-warning" role="alert">{onStorageError}</p>}
      <div className="page-heading">
        <div><h2>Réseau de recharge</h2><p>Explorez les bornes de recharge en Tunisie.</p></div>
        <span className="live-badge">● RÉSEAU EN DIRECT</span>
      </div>
      <div className="stat-grid">
        <Stat label="Bornes" value={stations.length} icon="⌖" foot="À travers la Tunisie" />
        <Stat label="Disponibles" value={available} icon="ϟ" foot="Prêtes à recharger" />
        <Stat label="En utilisation" value={stations.filter((station) => station.availability === "In use").length} icon="◷" foot="Sessions en cours" />
        <Stat label="Hors service" value={stations.filter((station) => station.condition !== "Functional").length} icon="!" foot="En maintenance" />
      </div>
      <div className="map-layout">
        <section className="map-card">
          <div className="map-head">
            <div><strong>Carte des stations</strong><small>Bornes de recharge · Tunisie</small></div>
            <SearchBar query={query} onQueryChange={setQuery} filter={filter} onFilterChange={setFilter} />
          </div>
          <MapContainer stations={filteredStations} onSelect={selectStation} />
        </section>
        <aside className="station-side">
          <StationList stations={filteredStations} selectedId={selectedStation?.id} onSelect={selectStation} />
          <StationDetails station={selectedStation} />
        </aside>
      </div>
    </>
  );
}
