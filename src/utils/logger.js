export function logEvent(eventType, details = {}) {
  const entry = { timestamp: new Date().toISOString(), eventType, details };
  const logs = JSON.parse(localStorage.getItem("appLogs") || "[]");
  logs.push(entry);
  localStorage.setItem("appLogs", JSON.stringify(logs));
}
