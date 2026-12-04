import React, { useEffect, useRef, useState } from "react";
import { PartyFields, newParty } from "./party";
import { BaggageFields, newBaggage } from "./baggage";
import { LocalReview, type LocalLeg as ReviewLeg } from "./review";
import { FlightFields, flightForTrip, flightErrors, type LocalFlight } from "./flight";
import PlaceField from "./PlaceField";
import { DisneyPrivacyNotice, WhatsAppPrivacy } from "./WhatsAppAction";
import { commercialZones, type CommercialZone } from "./whatsapp";
import { configuredPlaces, type PlaceSelection, type PlacesClient } from "./places";

type TripField = "origin" | "destination" | "date" | "time";
type Trip = ReviewLeg["trip"] & { places?: Partial<Record<"origin" | "destination", PlaceSelection>> };
type LocalLeg = Omit<ReviewLeg, "trip"> & { trip: Trip; flight?: LocalFlight; flightNotice?: string; placeRevision?: Partial<Record<"origin" | "destination", number>>; queries?: Partial<Record<"origin" | "destination", string>> };
function airportZone(value: string, selection?: PlaceSelection): CommercialZone | undefined {
  return selection ? selection.airport : (Object.keys(airports) as (keyof typeof airports)[]).find(code => airports[code].toLowerCase() === value.trim().toLowerCase());
}
function commitTrip(leg: LocalLeg, key: TripField, value: string, selection?: PlaceSelection, explicitZone?: CommercialZone): LocalLeg {
  const point = key === "origin" || key === "destination";
  const previousZone = point ? leg.trip.zones?.[key] : undefined;
  const zone = point ? explicitZone ?? airportZone(value, selection) ?? (previousZone && !Object.hasOwn(airports, previousZone) ? previousZone : undefined) : undefined;
  const trip = { ...leg.trip, [key]: value, ...(point ? { places: { ...leg.trip.places, [key]: selection }, zones: { ...leg.trip.zones, [key]: zone } } : {}) };
  const flight = flightForTrip(trip, leg.trip, leg.flight), cleared = leg.flight !== flight && (leg.flight?.number || leg.flight?.scheduled);
  return { ...leg, trip, flight, placeRevision: point ? { ...leg.placeRevision, [key]: (leg.placeRevision?.[key] ?? 0) + 1 } : leg.placeRevision, queries: point ? { ...leg.queries, [key]: undefined } : leg.queries, flightNotice: cleared ? "Se han borrado los datos del vuelo al cambiar su aeropuerto o movimiento; la recogida no cambia." : leg.flightNotice };
}
const newLeg = (returning = false): LocalLeg => {
  const trip = { origin: returning ? "" : "Orly (ORY)", destination: "", date: "", time: "" };
  return { trip, flight: flightForTrip(trip), party: newParty(), baggage: newBaggage() };
};
const airports = { ORY: "Orly (ORY)", CDG: "Charles de Gaulle (CDG)", BVA: "Beauvais (BVA)" };
const defaultPlaces = configuredPlaces();
const labels = { origin: "¿Dónde te recogemos?", destination: "¿Cuál es tu destino?", date: "Fecha de recogida", time: "Hora de recogida" };
const fieldStyle = "mt-2 block min-h-12 w-full min-w-0 rounded-lg border border-border bg-background px-3 py-3 text-base text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const primary = "min-h-12 rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary-accent";
const secondary = "min-h-12 rounded-lg border border-border px-5 py-3 hover:bg-muted";
const normalize = (value: string) => value.normalize("NFKC").trim().replace(/\s+/g, " ").toLocaleLowerCase("es");

export default function TripScreen({ places = defaultPlaces }: { places?: PlacesClient | null } = {}) {
  // Drafts live only in this screen. Never import checkout providers or persistence.
  const [legs, setLegs] = useState<LocalLeg[]>(() => [newLeg()]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [step, setStep] = useState(1);
  const [editing, setEditing] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const lastStep = useRef(step);
  useEffect(() => { if (step !== lastStep.current) heading.current?.focus(); lastStep.current = step; }, [step]);
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  function changeLeg(index: number, patch: Partial<LocalLeg>) {
    setLegs(previous => previous.map((leg, i) => i === index ? { ...leg, ...patch } : leg));
  }
  function updateTrip(index: number, key: TripField, value: string, selection?: PlaceSelection, zone?: CommercialZone, expectedRevision?: number) {
    setLegs(previous => previous.map((leg, i) => i === index && (expectedRevision === undefined || ((key === "origin" || key === "destination") && expectedRevision === (leg.placeRevision?.[key] ?? 0))) ? commitTrip(leg, key, value, selection, zone) : leg));
    setErrors(previous => Object.fromEntries(Object.entries(previous).filter(([id]) => id !== `leg-${index}-${key}` && !id.startsWith(`leg-${index}-flight-`))));
  }
  function chooseZone(index: number, key: "origin" | "destination", zone: CommercialZone) {
    const leg = legs[index], text = leg.queries?.[key] ?? leg.trip[key];
    const selected = leg.queries?.[key] === undefined ? leg.trip.places?.[key] : undefined;
    const airport = airportZone(text, selected);
    const broad = !text.trim() || !!airport || Object.values(commercialZones).includes(text.trim());
    updateTrip(index, key, Object.hasOwn(airports, zone) || broad ? commercialZones[zone] : text, !Object.hasOwn(airports, zone) && !airport ? selected : undefined, zone);
  }
  function queuePlace(index: number, key: "origin" | "destination", text: string) {
    setLegs(previous => previous.map((leg, i) => i === index ? { ...leg, queries: { ...leg.queries, [key]: text } } : leg));
    setErrors(previous => Object.fromEntries(Object.entries(previous).filter(([id]) => id !== `leg-${index}-${key}`)));
  }
  function updateFlight(index: number, flight: LocalFlight) {
    setLegs(previous => previous.map((leg, i) => i === index ? { ...leg, flight, flightNotice: leg.flight?.movement !== flight.movement && (leg.flight?.number || leg.flight?.scheduled) ? "Se han borrado los datos al cambiar el movimiento del vuelo; la recogida no cambia." : undefined } : leg));
    setErrors(previous => Object.fromEntries(Object.entries(previous).filter(([id]) => !id.startsWith(`leg-${index}-flight-`))));
  }
  function advance(next: number) { setStep(editing ? 4 : next); setEditing(false); }
  function reviewTrips(event: React.FormEvent) {
    event.preventDefault();
    const prepared = legs.map(leg => {
      let next = leg;
      for (const key of ["origin", "destination"] as const) {
        if (leg.queries?.[key] !== undefined) next = commitTrip(next, key, leg.queries[key]!);
        if (!next.trip[key].trim() && next.trip.zones?.[key]) next = commitTrip(next, key, commercialZones[next.trip.zones[key]!]);
      }
      return next;
    });
    setLegs(prepared);
    const next: Record<string, string> = {};
    prepared.forEach(({ trip, flight }, index) => {
      const id = (key: keyof Trip) => `leg-${index}-${key}`;
      for (const key of ["origin", "destination"] as const) {
        if (!trip[key].trim() || trip[key].length > 180) next[id(key)] = "Escribe el punto o elige su zona (máximo 180 caracteres).";
        else if (!trip.zones?.[key] && !airportZone(trip[key], trip.places?.[key])) next[id(key)] = "Elige la zona para cotizar sin compartir la dirección exacta.";
      }
      if (trip.origin.trim() && normalize(trip.origin) === normalize(trip.destination)) next[id("destination")] = "El destino debe ser diferente del origen.";
      const date = new Date(`${trip.date}T12:00:00Z`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(trip.date) || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== trip.date || trip.date < today) next[id("date")] = "Elige una fecha válida, desde hoy.";
      if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(trip.time)) next[id("time")] = "Indica la hora de recogida.";
      Object.assign(next, flightErrors(`leg-${index}`, flight));
    });
    if (prepared.length === 2 && !Object.keys(next).length && `${prepared[1].trip.date}T${prepared[1].trip.time}` <= `${prepared[0].trip.date}T${prepared[0].trip.time}`) next["leg-1-date"] = "La vuelta debe ser posterior a la ida (hora local de París).";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) (form.current?.elements.namedItem(first) as HTMLInputElement)?.focus();
    else advance(2);
  }
  return <div className="min-h-screen bg-background">
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-secondary">Paris Elite Services</p>
        <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">Español</span>
      </div>
    </header>
    <main id="contenido" className="mx-auto grid max-w-6xl gap-7 px-5 py-7 sm:px-8 sm:py-12 lg:grid-cols-2 lg:items-start lg:gap-16">
      <section aria-labelledby="trip-title">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">Orly · Disneyland Paris</p>
        <h1 id="trip-title" className="max-w-lg font-display text-3xl leading-tight text-secondary sm:text-5xl">Tu viaje a Disney empieza con un traslado tranquilo.</h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">Cuéntanos tu trayecto. Te atenderemos personalmente en español.</p>
        <p className="mt-5 text-sm text-muted-foreground">Sin cuenta de cliente · Confirmación personal</p>
      </section>
      <section aria-labelledby="form-title" className="min-w-0 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 ref={heading} tabIndex={-1} id="form-title" className="font-display text-2xl text-secondary">{["", "Tu trayecto", "¿Quiénes viajan?", "Tu equipaje", "Revisa tu solicitud"][step]}</h2>
          <span className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">Paso {step} de 4</span>
        </div>
        {step === 1 && <WhatsAppPrivacy />}
        {legs.map((leg, index) => leg.flightNotice && <p key={index} role="status" className="mb-3 text-sm text-muted-foreground">{index ? "Vuelta" : "Ida"}: {leg.flightNotice}</p>)}
        {step === 1 && <form ref={form} noValidate autoComplete="off" onSubmit={reviewTrips}>
          <p id="manual-help" className="mb-5 text-sm leading-relaxed text-muted-foreground">Elige la zona para cotizar. Puedes añadir el alojamiento o dirección; el texto exacto permanece solo en esta página.</p>
          <label className="mb-2 flex min-h-12 items-center gap-3 font-semibold"><input type="checkbox" checked={legs.length === 2} onChange={event => { setLegs(previous => event.target.checked ? [previous[0], newLeg(true)] : [previous[0]]); setErrors({}); setEditing(false); }} className="h-5 w-5" />Añadir vuelta</label>
          {legs.length === 2 && <p className="mb-5 text-sm text-muted-foreground">Completa cada tramo por separado; no copiamos los datos de ida. Al quitar la vuelta se borran sus datos de esta vista.</p>}
          {legs.map(({ trip, flight, queries, placeRevision }, index) => <fieldset key={index} aria-label={`Trayecto de ${index ? "vuelta" : "ida"}`} className="mb-6 min-w-0 rounded-lg border border-border p-3">
            <legend className="px-1 font-semibold">{index ? "Vuelta" : "Ida"}</legend>
            {(["origin", "destination"] as const).map(key => {
              const id = `leg-${index}-${key}`;
              return <div key={key} className="mb-5 min-w-0">
                <PlaceField id={id} label={labels[key]} value={queries?.[key] ?? trip[key]} selection={queries?.[key] === undefined ? trip.places?.[key] : undefined} placeholder={key === "origin" ? "Aeropuerto, alojamiento o dirección" : "Alojamiento o dirección de destino"} className={fieldStyle} invalid={!!errors[id]} describedBy={`manual-help ${id}-error`} client={places} onChange={text => places ? queuePlace(index, key, text) : updateTrip(index, key, text)} onSelect={selected => updateTrip(index, key, selected.label, selected, undefined, placeRevision?.[key] ?? 0)} />
                <div role="group" aria-label={`Zonas para ${key === "origin" ? "origen" : "destino"} de ${index ? "vuelta" : "ida"}`} className="mt-2 flex flex-wrap gap-2">
                  {Object.entries(commercialZones).map(([code, airport]) => <button key={airport} type="button" aria-pressed={(trip.zones?.[key] ?? airportZone(trip[key], trip.places?.[key])) === code} aria-label={`${airport} como ${key === "origin" ? "origen" : "destino"} de ${index ? "vuelta" : "ida"}`} onPointerDown={event => event.preventDefault()} onClick={() => chooseZone(index, key, code as CommercialZone)} className="min-h-11 rounded-full border border-border px-3 py-2 text-xs font-medium hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary aria-pressed:border-primary aria-pressed:bg-primary-50 aria-pressed:text-primary">{airport.includes("Charles") ? "CDG" : airport.includes("Beauvais") ? "Beauvais (BVA)" : airport}</button>)}
                </div>
                <p id={`${id}-error`} className="mt-1 text-sm text-destructive">{errors[id]}</p>
              </div>;
            })}
            <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
              {(["date", "time"] as const).map(key => {
                const id = `leg-${index}-${key}`;
                return <div key={key} className="min-w-0">
                  <label htmlFor={id} className="text-sm font-semibold">{labels[key]}</label>
                  <input id={id} name={id} type={key} required min={key === "date" ? today : undefined} value={trip[key]} className={fieldStyle} aria-invalid={!!errors[id]} aria-describedby={`${id}-error paris-time`} onChange={event => updateTrip(index, key, event.target.value)} />
                  <p id={`${id}-error`} className="mt-1 text-sm text-destructive">{errors[id]}</p>
                </div>;
              })}
            </div>
            {flight && <FlightFields prefix={`leg-${index}`} trip={trip} value={flight} errors={errors} onChange={value => updateFlight(index, value)} />}
          </fieldset>)}
          <p id="paris-time" className="mt-2 text-xs text-muted-foreground">Fecha y hora locales de París. Horarios sujetos a revisión personal.</p>
          {!!Object.keys(errors).length && <p role="alert" className="mt-4 text-sm text-destructive">Revisa los campos indicados para continuar.</p>}
          <button type="submit" onPointerDown={event => event.preventDefault()} className={`mt-5 w-full ${primary}`}>{editing ? "Volver a la revisión" : "Continuar con viajeros"}</button>
          <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">El borrador solo dura mientras esta página permanezca abierta; al recargar se borra.</p>
        </form>}
        {step === 2 && <div className="space-y-5">
          {legs.map((leg, index) => <fieldset key={index} aria-label={`Viajeros de ${index ? "vuelta" : "ida"}`} className="min-w-0"><legend className="mb-3 font-semibold">{index ? "Vuelta" : "Ida"}</legend><PartyFields prefix={`leg-${index}`} value={leg.party} onChange={party => changeLeg(index, { party })} /></fieldset>)}
          <div className="flex flex-wrap gap-3"><button type="button" onClick={() => setStep(1)} className={secondary}>Volver al trayecto</button><button type="button" onClick={() => advance(3)} className={primary}>{editing ? "Volver a la revisión" : "Continuar con equipaje"}</button></div>
        </div>}
        {step === 3 && <div className="space-y-5">
          {legs.map((leg, index) => <fieldset key={index} aria-label={`Equipaje de ${index ? "vuelta" : "ida"}`} className="min-w-0"><legend className="mb-3 font-semibold">{index ? "Vuelta" : "Ida"}</legend><BaggageFields prefix={`leg-${index}`} value={leg.baggage} onChange={baggage => changeLeg(index, { baggage })} /></fieldset>)}
          <div className="flex flex-wrap gap-3"><button type="button" onClick={() => setStep(2)} className={secondary}>Volver a viajeros</button><button type="button" onClick={() => advance(4)} className={primary}>Revisar solicitud</button></div>
        </div>}
        {step === 4 && <LocalReview legs={legs} onEdit={next => { setEditing(true); setStep(next); }} />}
      </section>
      <DisneyPrivacyNotice />
    </main>
    <footer className="mx-auto max-w-6xl px-5 pb-6 text-xs text-muted-foreground sm:px-8">Paris Elite Services · Atención personal para tu traslado</footer>
  </div>;
}
