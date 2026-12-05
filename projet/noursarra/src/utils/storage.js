export function readStoredValue(key) {
  const rawValue = window.localStorage.getItem(key);
  return rawValue === null ? null : JSON.parse(rawValue);
}

export function writeStoredValue(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function getErrorMessage(error, fallback) {
  return error instanceof Error ? error.message : fallback;
}
