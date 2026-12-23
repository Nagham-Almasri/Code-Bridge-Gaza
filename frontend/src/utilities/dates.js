// True when the given date is already in the past.
export function isPastDate(date) {
  if (!date) return false;
  const time = new Date(date).getTime();
  return Number.isFinite(time) && time < Date.now();
}
