import { initialUsers } from "../data/stationsData";
import usePersistentState from "./usePersistentState";

function isUserCollection(value) {
  return Array.isArray(value) && value.every((user) => (
    user && typeof user.id === "string" && typeof user.email === "string"
    && ["client", "manager", "admin"].includes(user.role)
  ));
}

export default function useUsers() {
  return usePersistentState("voltrakUsers", initialUsers, isUserCollection);
}
