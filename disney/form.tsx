import React, { useEffect, useRef, useState } from "react";
import { PartyFields, newParty, type Party } from "./party";
import { BaggageFields, baggageLabels, newBaggage, type Baggage } from "./baggage";

type Trip = { origin: string; destination: string; date: string; time: string };
const initial: Trip = { origin: "Orly (ORY)", destination: "", date: "", time: "" };
const airports = ["Orly (ORY)", "Charles de Gaulle (CDG)", "Beauvais (BVA)"];
const labels = { origin: "¿Dónde te recogemos?", destination: "¿Cuál es tu destino?", date: "Fecha de recogida", time: "Hora de recogida" };
const fieldStyle = "mt-2 block min-h-12 w-full min-w-0 rounded-lg border border-border bg-background px-3 py-3 text-base text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const normalize = (value: string) => value.normalize("NFKC").trim().replace(/\s+/g, " ").toLocaleLowerCase("es");

export default function TripScreen() {
  // Only this screen's memory. No checkout providers, URL, storage or requests.
  const [trip, setTrip] = useState<Trip>(initial);
  const [errors, setErrors] = useState<Partial<Trip>>({});
  const [reviewed, setReviewed] = useState(false);
  const [step, setStep] = useState(1);
  const [party, setParty] = useState<Party>(newParty);
  const [baggage, setBaggage] = useState<Baggage>(newBaggage);
  const heading = useRef<HTMLHeadingElement>(null);
  const lastStep = useRef(step);
  useEffect(() => { if (step !== lastStep.current) heading.current?.focus(); lastStep.current = step; }, [step]);
  const form = useRef<HTMLFormElement>(null);
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  function update(key: keyof Trip, value: string) {
    setTrip(previous => ({ ...previous, [key]: value }));
    setErrors(previous => ({ ...previous, [key]: undefined }));
    setReviewed(false);
  }
  function review(event: React.FormEvent) {
    event.preventDefault();
    const next: Partial<Trip> = {};
    for (const key of ["origin", "destination"] as const) {
      if (!trip[key].trim()) next[key] = "Escribe una dirección o elige un aeropuerto.";
    }
    if (trip.origin.trim() && normalize(trip.origin) === normalize(trip.destination)) next.destination = "El destino debe ser diferente del origen.";
    const date = new Date(`${trip.date}T12:00:00Z`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(trip.date) || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== trip.date || trip.date < today) next.date = "Elige una fecha válida, desde hoy.";
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(trip.time)) next.time = "Indica la hora de recogida.";
    setErrors(next);
    setReviewed(false);
    if (Object.keys(next).length === 0) setStep(2);
    const first = Object.keys(next)[0];
    if (first) (form.current?.elements.namedItem(first) as HTMLInputElement)?.focus();
  }
  return <div className="min-h-screen bg-background">
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-secondary">Paris Elite Services</p>
        <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">Español</span>
      </div>
    </header>
    <main id="contenido" className="mx-auto grid max-w-6xl gap-7 px-5 py-7 sm:px-8 sm:py-12 lg:grid-cols-2 lg:items-center lg:gap-16">
      <section aria-labelledby="trip-title">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">Orly · Disneyland Paris</p>
        <h1 id="trip-title" className="max-w-lg font-display text-3xl leading-tight text-secondary sm:text-5xl">Tu viaje a Disney empieza con un traslado tranquilo.</h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">Cuéntanos tu trayecto. Te atenderemos personalmente en español.</p>
        <p className="mt-5 text-sm text-muted-foreground">Sin cuenta de cliente · Confirmación personal</p>
      </section>
      <section aria-labelledby="form-title" className="min-w-0 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-7">
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 ref={heading} tabIndex={-1} id="form-title" className="font-display text-2xl text-secondary">{["", "Tu trayecto", "¿Quiénes viajan?", "Tu equipaje"][step]}</h2>
          <span className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">Paso {step} de 4</span>
        </div>
        {step === 1 && <form ref={form} noValidate autoComplete="off" onSubmit={review}>
          <p id="manual-help" className="mb-5 text-sm leading-relaxed text-muted-foreground">Escribe cualquier alojamiento, dirección o punto de recogida.</p>
          {(["origin", "destination"] as const).map(key => <fieldset key={key} className="mb-5 min-w-0">
            <legend className="text-sm font-semibold">{labels[key]}</legend>
            <label className="sr-only" htmlFor={key}>{labels[key]}</label>
            <input id={key} name={key} type="text" required maxLength={180} value={trip[key]} placeholder={key === "origin" ? "Aeropuerto, alojamiento o dirección" : "Alojamiento o dirección de destino"} className={fieldStyle}
              aria-invalid={!!errors[key]} aria-describedby={`manual-help ${key}-error`} onChange={event => update(key, event.target.value)} />
            <div role="group" aria-label={`Aeropuertos para ${key === "origin" ? "origen" : "destino"}`} className="mt-2 flex flex-wrap gap-2">
              {airports.map(airport => <button key={airport} type="button" aria-pressed={trip[key] === airport} aria-label={`${airport} como ${key === "origin" ? "origen" : "destino"}`}
                onClick={() => update(key, airport)} className="min-h-11 rounded-full border border-border px-3 py-2 text-xs font-medium hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary aria-pressed:border-primary aria-pressed:bg-primary-50 aria-pressed:text-primary">{airport.includes("Charles") ? "CDG" : airport.includes("Beauvais") ? "Beauvais (BVA)" : airport}</button>)}
            </div>
            <p id={`${key}-error`} className="mt-1 text-sm text-destructive">{errors[key]}</p>
          </fieldset>)}
          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
            {(["date", "time"] as const).map(key => <div key={key} className="min-w-0">
              <label htmlFor={key} className="text-sm font-semibold">{labels[key]}</label>
              <input id={key} name={key} type={key} required min={key === "date" ? today : undefined} value={trip[key]} className={fieldStyle}
                aria-invalid={!!errors[key]} aria-describedby={`${key}-error ${key === "time" ? "paris-time" : ""}`} onChange={event => update(key, event.target.value)} />
              <p id={`${key}-error`} className="mt-1 text-sm text-destructive">{errors[key]}</p>
            </div>)}
          </div>
          <p id="paris-time" className="mt-2 text-xs text-muted-foreground">Fecha y hora locales de París.</p>
          {Object.values(errors).some(Boolean) && <p role="alert" className="mt-4 text-sm text-destructive">Revisa los campos indicados para continuar.</p>}
          <button type="submit" className="mt-5 min-h-12 w-full rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">Continuar con viajeros</button>
          <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">Puedes revisar tus datos. El envío estará disponible más adelante.</p>
        </form>}
        {step === 2 && <div>
          <PartyFields value={party} onChange={value => { setParty(value); setReviewed(false); }} />
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={() => { setStep(1); setReviewed(false); }} className="min-h-12 rounded-lg border border-border px-5">Volver al trayecto</button>
            <button type="button" onClick={() => { setStep(3); setReviewed(false); }} className="min-h-12 rounded-lg bg-primary px-5 font-semibold text-primary-foreground">Continuar con equipaje</button>
          </div>
        </div>}
        {step === 3 && <div>
          <BaggageFields value={baggage} onChange={value => { setBaggage(value); setReviewed(false); }} />
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={() => { setStep(2); setReviewed(false); }} className="min-h-12 rounded-lg border border-border px-5">Volver a viajeros</button>
            <button type="button" onClick={() => setReviewed(true)} className="min-h-12 rounded-lg bg-primary px-5 font-semibold text-primary-foreground">Revisar solicitud</button>
          </div>
        </div>}
        {reviewed && <section role="status" aria-label="Resumen del trayecto" className="mt-5 break-words rounded-lg border border-border bg-muted p-4 text-sm leading-relaxed">
          <h3 className="font-semibold">Revisa tu trayecto</h3>
          <p className="mt-2">{trip.origin} → {trip.destination}</p>
          <p>{trip.date.split("-").reverse().join("/")} · {trip.time} (París)</p>
          <p>{party.adults} adultos · {party.children.length} menores · Dispositivos y capacidad por confirmar.</p>
          {baggageLabels.map(([key, label]) => <p key={key}>{label}: {baggage[key] ?? "Por confirmar"}</p>)}
          <p className="mt-2 text-muted-foreground">Solicitud sin enviar. Disponibilidad y precio sujetos a confirmación personal.</p>
        </section>}
      </section>
    </main>
    <footer className="mx-auto max-w-6xl px-5 pb-6 text-xs text-muted-foreground sm:px-8">Paris Elite Services · Atención personal para tu traslado</footer>
  </div>;
}
