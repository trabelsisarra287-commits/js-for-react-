import { initialStations } from "../data/stationsData";
import usePersistentState from "./usePersistentState";

function isStationCollection(value) {
  return Array.isArray(value) && value.every((station) => (
    station && typeof station.id === "string" && typeof station.name === "string"
    && typeof station.ownerEmail === "string"
  ));
}

export default function useStations() {
  return usePersistentState("voltrakStations", initialStations, isStationCollection);
}
