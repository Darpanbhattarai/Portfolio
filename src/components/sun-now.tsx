"use client";

import { useSyncExternalStore } from "react";
import { clock, darwinNow, sunAltitude, sunTimes } from "@/lib/sun";

const subscribe = (notify: () => void) => {
  const id = window.setInterval(notify, 15_000);
  return () => window.clearInterval(id);
};
const currentMinute = () => Math.floor(Date.now() / 60_000);
const onServer = () => null;

/** A live caption for the hero's sun paths. */
export function SunNow() {
  const minute = useSyncExternalStore(subscribe, currentMinute, onServer);
  if (minute === null) return <span>Sun paths over Darwin</span>;

  const { dayOfYear, hour } = darwinNow(new Date(minute * 60_000));
  const altitude = Math.round(sunAltitude(dayOfYear, hour));
  const { sunrise } = sunTimes(altitude > 0 || hour < 12 ? dayOfYear : (dayOfYear % 365) + 1);
  return (
    <span className="tabular-nums">
      {clock(hour)} in Darwin. {altitude > 0 ? `The sun is ${altitude}° above the horizon.` : `The sun rises at ${clock(sunrise)}.`}
    </span>
  );
}
