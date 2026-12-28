/** Sun position over Darwin, from standard NOAA approximations (accurate to well under a degree). */
export const DARWIN = { lat: -12.4634, lon: 130.8456, utcOffset: 9.5 };

const rad = Math.PI / 180;

/** Solar declination (radians) and equation of time (minutes) for a day of the year. */
export function solarDay(dayOfYear: number) {
  const g = ((2 * Math.PI) / 365) * (dayOfYear - 1);
  const declination =
    0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) +
    0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const equationOfTime =
    229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  return { declination, equationOfTime };
}

/** Degrees above the horizon at a local Darwin clock hour (0 to 24). */
export function sunAltitude(dayOfYear: number, hour: number) {
  const { declination, equationOfTime } = solarDay(dayOfYear);
  const solarMinutes = hour * 60 + equationOfTime + 4 * DARWIN.lon - 60 * DARWIN.utcOffset;
  const hourAngle = (solarMinutes / 4 - 180) * rad;
  const lat = DARWIN.lat * rad;
  return Math.asin(Math.sin(lat) * Math.sin(declination) + Math.cos(lat) * Math.cos(declination) * Math.cos(hourAngle)) / rad;
}

/** Local clock hours of sunrise and sunset. */
export function sunTimes(dayOfYear: number) {
  const { declination, equationOfTime } = solarDay(dayOfYear);
  const lat = DARWIN.lat * rad;
  const ha = Math.acos(Math.cos(90.833 * rad) / (Math.cos(lat) * Math.cos(declination)) - Math.tan(lat) * Math.tan(declination)) / rad;
  const noon = 720 - 4 * DARWIN.lon - equationOfTime + 60 * DARWIN.utcOffset;
  return { sunrise: (noon - 4 * ha) / 60, sunset: (noon + 4 * ha) / 60, noon: noon / 60 };
}

/** The current clock in Darwin, wherever the visitor is. */
export function darwinNow(date = new Date()) {
  const local = new Date(date.getTime() + DARWIN.utcOffset * 3_600_000);
  const dayOfYear = Math.floor((local.getTime() - Date.UTC(local.getUTCFullYear(), 0, 1)) / 86_400_000) + 1;
  return { dayOfYear, hour: local.getUTCHours() + local.getUTCMinutes() / 60 };
}

export function clock(hour: number) {
  const minutes = Math.round(hour * 60);
  const h = Math.floor(minutes / 60) % 24;
  return `${h % 12 || 12}:${String(minutes % 60).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
}
