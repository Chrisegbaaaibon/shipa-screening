export type ShipmentEvent = {
  eventId: string;
  shipmentId: string;
  status: string;
  timestamp: number;
};

export function getLatestStatuses(events: ShipmentEvent[]): Record<string, string> {
  const seen = new Set<string>();
  const latest = new Map<string, ShipmentEvent>();

  for (const event of events) {
    if (seen.has(event.eventId)) continue;
    seen.add(event.eventId);

    const current = latest.get(event.shipmentId);
    if (
      !current ||
      event.timestamp > current.timestamp ||
      (event.timestamp === current.timestamp && event.eventId > current.eventId)
    ) {
      latest.set(event.shipmentId, event);
    }
  }

  return Object.fromEntries(Array.from(latest, ([id, event]) => [id, event.status]));
}
