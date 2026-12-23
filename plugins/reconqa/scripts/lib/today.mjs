// Today's date where the user is, as 2026-12-24. toISOString() gives the date in UTC, which is yesterday for the first hours of the day in India.
export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
