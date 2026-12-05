import { useEffect, useState } from "react";
import { getErrorMessage, readStoredValue, writeStoredValue } from "../utils/storage";

export default function usePersistentState(key, initialValue, validate = () => true) {
  const [value, setValue] = useState(initialValue);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const storedValue = readStoredValue(key);
      if (storedValue !== null) {
        if (!validate(storedValue)) throw new Error("Le format des données enregistrées est invalide.");
        setValue(storedValue);
      }
    } catch (readError) {
      setError(`Impossible de lire les données locales : ${getErrorMessage(readError, "erreur inconnue")}`);
    } finally {
      setLoaded(true);
    }
  }, [key, validate]);

  useEffect(() => {
    if (!loaded) return;

    try {
      writeStoredValue(key, value);
    } catch (writeError) {
      setError(`Impossible d'enregistrer les données locales : ${getErrorMessage(writeError, "erreur inconnue")}`);
    }
  }, [key, value, loaded]);

  return [value, setValue, error];
}
