import React from "react";
import type { FamilyLeg } from "../src/types/familyBooking";
import type { PlaceSelection } from "./places";

type Flight = NonNullable<FamilyLeg["flight"]>;
export type LocalFlight = Omit<Flight, "movement"> & { movement: Flight["movement"] | "" };
type Route = { origin: string; destination: string; places?: Partial<Record<"origin" | "destination", PlaceSelection>> };
const manualAirports = new Map([["orly (ory)", "ORY"], ["charles de gaulle (cdg)", "CDG"], ["beauvais (bva)", "BVA"]]);
const airport = (trip: Route, key: "origin" | "destination") => {
  const point = trip.places?.[key];
  if (point) return point.airport;
  return manualAirports.get(trip[key].trim().toLowerCase());
};
export function flightForTrip(trip: Route, previousTrip?: Route, previous?: LocalFlight): LocalFlight | undefined {
  const origin = airport(trip, "origin"), destination = airport(trip, "destination");
  if (!origin && !destination) return undefined;
  const bothBefore = previousTrip && airport(previousTrip, "origin") && airport(previousTrip, "destination");
  const movement = origin && destination ? (bothBefore ? previous?.movement ?? "" : "") : origin ? "arrival" : "departure";
  const sameAirport = previousTrip && (movement ? airport(trip, movement === "arrival" ? "origin" : "destination") === airport(previousTrip, movement === "arrival" ? "origin" : "destination") : origin === airport(previousTrip, "origin") && destination === airport(previousTrip, "destination"));
  return previous && movement === previous.movement && sameAirport ? previous : { movement, number: null, scheduled: null };
}
export function flightErrors(prefix: string, flight?: LocalFlight) {
  const errors: Record<string, string> = {};
  if (!flight) return errors;
  const { number, scheduled, movement } = flight;
  if ((number || scheduled) && !movement) errors[`${prefix}-flight-movement`] = "Indica si este vuelo llega o sale.";
  if (number && !/^(?:[A-Z0-9]{2}|[A-Z]{3})\d{1,4}[A-Z]?$/.test(number)) errors[`${prefix}-flight-number`] = "Revisa el número de vuelo, por ejemplo XX1234.";
  const date = scheduled?.date ?? "", time = scheduled?.time;
  if (date || time) {
    const parsed = new Date(`${date}T12:00:00Z`);
    if (!/^20\d{2}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) errors[`${prefix}-flight-date`] = "Indica una fecha de vuelo válida; puede ser distinta de la recogida.";
    if (time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) errors[`${prefix}-flight-time`] = "Revisa la hora prevista del vuelo.";
  }
  return errors;
}
export function flightTimeNotice(flight: LocalFlight) {
  const v = flight.scheduled;
  if (!v?.date || !v.time || Object.keys(flightErrors("time", flight)).length) return null;
  const clock = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Paris", dateStyle: "short", timeStyle: "short", hourCycle: "h23" });
  const target = `${v.date} ${v.time}`, utc = Date.parse(`${v.date}T${v.time}:00Z`);
  const matches = [1, 2].filter(offset => clock.format(utc - offset * 3600000) === target);
  return matches.length === 1 ? null : "Hora de vuelo inexistente o ambigua por cambio horario; revisar personalmente.";
}

export function FlightFields({ prefix, trip, value, onChange, errors }: { prefix: string; trip: Route; value: LocalFlight; onChange: (flight: LocalFlight) => void; errors: Record<string, string> }) {
  const fieldStyle = "mt-2 block min-h-12 w-full min-w-0 rounded-lg border border-border bg-background px-3 py-3 text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";
  const id = (key: string) => `${prefix}-flight-${key}`;
  const movement = value.movement === "arrival" ? "llegada" : value.movement === "departure" ? "salida" : "vuelo";
  function schedule(key: "date" | "time", text: string) {
    const next = { date: value.scheduled?.date ?? "", time: value.scheduled?.time ?? null, zone: "Europe/Paris" as const, [key]: text || (key === "time" ? null : "") };
    onChange({ ...value, scheduled: next.date || next.time ? next : null });
  }
  return <fieldset className="mt-5 min-w-0 border-t border-border pt-4">
    <legend className="font-semibold">Datos del vuelo (opcionales)</legend>
    <p id={id("help")} className="mt-2 text-xs text-muted-foreground">El vuelo y la recogida tienen horarios independientes. Puedes dejarlos por confirmar. Al cambiar aeropuerto o movimiento se borran los datos del vuelo asociado.</p>
    {airport(trip, "origin") && airport(trip, "destination") ? <>
    <label htmlFor={id("movement")} className="mt-4 block text-sm font-semibold">Movimiento del vuelo</label>
    <select id={id("movement")} name={id("movement")} value={value.movement} className={fieldStyle} aria-invalid={!!errors[id("movement")]} aria-describedby={`${id("movement")}-error ${id("help")}`} onChange={event => onChange({ movement: event.target.value as LocalFlight["movement"], number: null, scheduled: null })}>
      <option value="">Por confirmar</option>
      <option value="arrival" disabled={!airport(trip, "origin")}>Llegada a París</option>
      <option value="departure" disabled={!airport(trip, "destination")}>Salida de París</option>
    </select>
    <p id={`${id("movement")}-error`} className="text-sm text-destructive">{errors[id("movement")]}</p>
    </> : <p className="mt-3 text-sm font-semibold">{value.movement === "arrival" ? "Llegada a París" : "Salida de París"}</p>}
    <label htmlFor={id("number")} className="mt-4 block text-sm font-semibold">Número de vuelo (opcional)</label>
    <input id={id("number")} name={id("number")} type="text" maxLength={8} autoCapitalize="characters" value={value.number ?? ""} className={fieldStyle} aria-invalid={!!errors[id("number")]} aria-describedby={`${id("number")}-error`} onChange={event => onChange({ ...value, number: event.target.value.normalize("NFKC").replace(/\s+/g, "").toUpperCase() || null })} />
    <p id={`${id("number")}-error`} className="text-sm text-destructive">{errors[id("number")]}</p>
    <div className="mt-4 grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
      {(["date", "time"] as const).map(key => <div key={key} className="min-w-0">
        <label htmlFor={id(key)} className="text-sm font-semibold">{key === "date" ? `Fecha prevista de ${movement}` : `Hora prevista de ${movement}`}</label>
        <input id={id(key)} name={id(key)} type={key} value={value.scheduled?.[key] ?? ""} className={fieldStyle} aria-invalid={!!errors[id(key)]} aria-describedby={`${id(key)}-error ${id("zone")}`} onChange={event => schedule(key, event.target.value)} />
        <p id={`${id(key)}-error`} className="text-sm text-destructive">{errors[id(key)]}</p>
      </div>)}
    </div>
    <p id={id("zone")} className="mt-2 text-xs text-muted-foreground">Hora local de París · Horarios sujetos a confirmación personal.</p>
    {flightTimeNotice(value) && <p role="status" className="mt-2 text-sm text-destructive">{flightTimeNotice(value)}</p>}
  </fieldset>;
}
