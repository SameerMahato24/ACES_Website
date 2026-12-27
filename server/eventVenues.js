const EVENT_VENUES = {
  'aces-freshers-party': 'Fountain Area, Comp Dept Main Building',
  'aces-aarambh': 'Comp Dept Main Building, Amphitheatre',
};

export function withEventVenue(event) {
  if (!event) return event;
  return { ...event, venue: EVENT_VENUES[event.id] || event.venue };
}
