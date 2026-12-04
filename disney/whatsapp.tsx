import type { LocalLeg } from "./review";
import { flightErrors, flightTimeNotice } from "./flight";

// Verified against the existing business SSOT; never import the legacy runtime.
export const DISNEY_WHATSAPP_NUMBER = "33668251102";
const airports = { ORY: "Orly (ORY)", CDG: "Charles de Gaulle (CDG)", BVA: "Beauvais (BVA)", other: "Punto por concretar en el chat" };
export const commercialZones = { ORY: airports.ORY, CDG: airports.CDG, BVA: airports.BVA, DISNEY: "Disney", PARIS: "París", OTHER: "Otro destino" };
export type CommercialZone = keyof typeof commercialZones;
const isAirport = (point: string) => ["ORY", "CDG", "BVA"].includes(point);
const manual = new Map(Object.entries(airports).filter(([code]) => code !== "other").map(([code, label]) => [label.toLowerCase(), code as keyof typeof airports]));
const seats = { child_seat: "silla infantil", booster: "alzador", not_requested: "no solicito dispositivo; revisar", undetermined: "dispositivo por confirmar" };
const providers = { operator: "lo aporta el operador", passenger: "lo llevamos nosotros", undetermined: "proveedor por confirmar" };
const bagNames = { large: "grandes", cabin: "cabina", backpacks: "mochilas", foldableStrollers: "carritos plegables", nonFoldableStrollers: "carritos no plegables" };
const invalid = () => { throw new Error("DISNEY_WHATSAPP_INVALID"); };
function count(value: number, min: number, max: number) {
  if (!Number.isSafeInteger(value) || value < min || value > max) invalid();
  return value;
}
function choice<T extends string>(value: T, allowed: readonly T[]): T {
  if (!allowed.includes(value)) invalid();
  return value;
}
function civil(date: string, time: string | null) {
  if (typeof date !== "string" || (time !== null && typeof time !== "string")) invalid();
  const parsed = new Date(`${date}T12:00:00Z`);
  if (!/^20\d{2}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date || (time !== null && !/^([01]\d|2[0-3]):[0-5]\d$/.test(time))) invalid();
  return { date, time, zone: "Europe/Paris" as const };
}
function point(trip: LocalLeg["trip"], key: "origin" | "destination"): keyof typeof airports | CommercialZone {
  const selection = trip.places?.[key];
  const airport = selection ? (isAirport(selection.airport ?? "") ? selection.airport! : "other") : manual.get(trip[key].trim().toLowerCase()) ?? "other";
  const zone = trip.zones?.[key];
  if (zone !== undefined && (typeof zone !== "string" || !Object.hasOwn(commercialZones, zone))) invalid();
  if (airport !== "other") { if (zone !== undefined && zone !== airport) invalid(); return airport; }
  if (zone && isAirport(zone)) invalid();
  return zone ?? "other";
}
/** Explicit allowlist. Addresses, Google content, contacts and unknown extras never leave this function. */
export function projectDisneyWhatsApp(input: readonly LocalLeg[]) {
  try {
    if (!Array.isArray(input) || input.length < 1 || input.length > 2) invalid();
    const result = input.map(leg => {
      const origin = point(leg.trip, "origin"), destination = point(leg.trip, "destination");
      const pickup = civil(leg.trip.date, leg.trip.time), adults = count(leg.party.adults, 1, 8);
      if (!pickup.time || !Array.isArray(leg.party.children) || adults + leg.party.children.length > 8) invalid();
      const children = leg.party.children.map(child => {
        const type = choice(child.restraint.type, ["child_seat", "booster", "not_requested", "undetermined"]);
        const provider = type === "not_requested" ? "undetermined" : choice(child.restraint.provider, ["operator", "passenger", "undetermined"]);
        const needed = provider === "operator" && ["child_seat", "booster"].includes(type);
        const age = needed && child.age ? { unit: choice(child.age.unit, ["years", "months"]), value: count(child.age.value, 0, child.age.unit === "months" ? 215 : 17) } : null;
        return { type, provider, age };
      });
      const baggage = Object.fromEntries((Object.keys(bagNames) as (keyof typeof bagNames)[]).map(key => [key, leg.baggage[key] === null ? null : count(leg.baggage[key], 0, 20)]));
      let flight;
      if (leg.flight) {
        const f = leg.flight, movement = choice(f.movement, ["arrival", "departure", ""]);
        if (Object.keys(flightErrors("request", f)).length || (movement === "arrival" ? !isAirport(origin) : movement === "departure" ? !isAirport(destination) : !isAirport(origin) || !isAirport(destination))) invalid();
        if (f.scheduled && f.scheduled.zone !== "Europe/Paris") invalid();
        if (f.number !== null && typeof f.number !== "string") invalid();
        flight = { movement, number: f.number, scheduled: f.scheduled === null ? null : civil(f.scheduled.date, f.scheduled.time) };
      }
      return { origin, destination, pickup, adults, children, baggage, flight };
    });
    if (result.length === 2 && `${result[1].pickup.date}T${result[1].pickup.time}` <= `${result[0].pickup.date}T${result[0].pickup.time}`) invalid();
    return result;
  } catch { return invalid(); }
}
function when(value: ReturnType<typeof civil>) {
  const notice = flightTimeNotice({ movement: "arrival", number: null, scheduled: value });
  return `${value.date.split("-").reverse().join("/")} · ${value.time ?? "hora por confirmar"} (París)${notice ? " · hora inexistente/ambigua; revisar personalmente" : ""}`;
}
export function buildDisneyWhatsApp(input: readonly LocalLeg[]) {
  const legs = projectDisneyWhatsApp(input);
  const points = { ...commercialZones, other: airports.other };
  const sections = legs.map((leg, index) => {
    const lines = [`${legs.length === 1 ? "TRASLADO" : index ? "VUELTA" : "IDA"}: ${points[leg.origin]} → ${points[leg.destination]}`, `Recogida solicitada: ${when(leg.pickup)}`, `Viajeros: ${leg.adults} adulto${leg.adults === 1 ? "" : "s"} · ${leg.children.length} menor${leg.children.length === 1 ? "" : "es"}`];
    if (leg.flight) {
      const f = leg.flight;
      lines.push(`Vuelo ${f.number ?? "por confirmar"} · ${f.movement === "arrival" ? "llegada prevista" : f.movement === "departure" ? "salida prevista" : "movimiento por confirmar"}: ${f.scheduled ? when(f.scheduled) : "fecha y hora por confirmar"}`);
    }
    leg.children.forEach((child, i) => lines.push(`Menor ${i + 1}: ${seats[child.type]} · ${providers[child.provider]}${child.age ? ` · edad para dispositivo: ${child.age.value} ${child.age.unit === "months" ? "meses" : "años"}` : ""}${child.provider === "operator" && ["child_seat", "booster"].includes(child.type) && !child.age ? " · edad por confirmar" : ""}`));
    lines.push(`Equipaje: ${Object.entries(bagNames).map(([key, label]) => `${label}: ${leg.baggage[key] ?? "por confirmar"}`).join("; ")}`);
    if (!isAirport(leg.origin) || !isAirport(leg.destination)) lines.push("Direcciones exactas: por concretar en el chat.");
    return lines.join("\n");
  });
  const message = ["CONSULTA — DISPONIBILIDAD Y PRECIO POR CONFIRMAR", ...sections, "¿Podéis confirmar disponibilidad y precio?"].join("\n\n");
  return { message, url: `https://wa.me/${DISNEY_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}` };
}
