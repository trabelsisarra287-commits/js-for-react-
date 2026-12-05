export function createStationId(stations) {
  const largestId = stations.reduce((largest, station) => {
    const number = Number(station.id.replace(/^VT-/, ""));
    return Number.isInteger(number) ? Math.max(largest, number) : largest;
  }, 0);

  return `VT-${String(largestId + 1).padStart(3, "0")}`;
}

export function filterStations(stations, query, filter) {
  const normalizedQuery = query.trim().toLowerCase();

  return stations.filter((station) => {
    const searchableText = `${station.name} ${station.city} ${station.gas}`.toLowerCase();
    const matchesQuery = searchableText.includes(normalizedQuery);
    const matchesStatus = filter === "all"
      || (filter === "offline"
        ? station.condition !== "Functional"
        : station.availability === filter);

    return matchesQuery && matchesStatus;
  });
}

export function getStationFormError(station) {
  if (!station.name.trim() || !station.gas.trim() || !station.city.trim() || !station.power.trim()) {
    return "Tous les champs de la station sont obligatoires.";
  }

  if (!Number.isFinite(Number(station.lat)) || !Number.isFinite(Number(station.lng))) {
    return "Les coordonnées doivent être des nombres valides.";
  }

  if (Number(station.lat) < -90 || Number(station.lat) > 90
    || Number(station.lng) < -180 || Number(station.lng) > 180) {
    return "Les coordonnées sont en dehors des limites géographiques.";
  }

  return "";
}
