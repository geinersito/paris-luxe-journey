import React from "react";
import { WhatsAppAction } from "./WhatsAppAction";
import { commercialZones, type CommercialZone } from "./whatsapp";
import type { PlaceSelection } from "./places";
import type { Party } from "./party";
import { baggageLabels, type Baggage } from "./baggage";
import { flightTimeNotice, type LocalFlight } from "./flight";

export type LocalLeg = { trip: { origin: string; destination: string; date: string; time: string; places?: Partial<Record<"origin" | "destination", PlaceSelection>>; zones?: Partial<Record<"origin" | "destination", CommercialZone>> }; flight?: LocalFlight; party: Party; baggage: Baggage };
const seatLabels = { child_seat: "Silla infantil", booster: "Alzador", not_requested: "No solicito dispositivo", undetermined: "Dispositivo por confirmar" };
const providerLabels = { operator: "Lo aporta el operador", passenger: "Lo llevamos nosotros", undetermined: "Proveedor por confirmar" };

export function LocalReview({ legs, onEdit }: { legs: LocalLeg[]; onEdit: (step: number) => void }) {
  const editStyle = "min-h-12 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-muted";
  return <section role="status" aria-label="Resumen de la solicitud" className="space-y-5">
    <p className="text-sm leading-relaxed text-muted-foreground">Revisa cada tramo. Puedes corregir los datos sin empezar de nuevo.</p>
    {legs.map(({ trip, flight, party, baggage }, index) => <section key={index} aria-label={`Resumen de ${index ? "vuelta" : "ida"}`} className="min-w-0 break-words rounded-xl border border-border p-4">
      <h3 className="font-display text-xl text-secondary">{index ? "Vuelta" : "Ida"}</h3>
      <p className="mt-3">{trip.origin} → {trip.destination}</p>
      {(["origin", "destination"] as const).map(key => trip.zones?.[key] && <p key={`zone-${key}`} className="mt-1 text-sm">Zona de {key === "origin" ? "origen" : "destino"}: {commercialZones[trip.zones[key]!]}</p>)}
      {(["origin", "destination"] as const).map(key => trip.places?.[key]?.source === "google" && <p key={key} translate="no" className="mt-1 font-sans text-xs font-normal">{key === "origin" ? "Origen" : "Destino"}: Google Maps</p>)}
      <p className="mt-1 text-sm">Recogida solicitada: {trip.date.split("-").reverse().join("/")} · {trip.time} (París)</p>
      {flight && <div className="mt-3 space-y-1 text-sm" aria-label={`Vuelo de ${index ? "vuelta" : "ida"}`}>
        <p>Número de vuelo: {flight.number ?? "Por confirmar"}</p>
        <p>{flight.movement === "arrival" ? "Llegada prevista" : flight.movement === "departure" ? "Salida prevista" : "Movimiento por confirmar"}: {flight.scheduled?.date ? flight.scheduled.date.split("-").reverse().join("/") : "Fecha por confirmar"} · {flight.scheduled?.time ?? "Hora por confirmar"} (París)</p>
        {flightTimeNotice(flight) && <p className="text-destructive">{flightTimeNotice(flight)}</p>}
        <p className="text-xs text-muted-foreground">Vuelo y recogida sujetos a confirmación personal.</p>
      </div>}
      <div className="mt-3"><button type="button" onClick={() => onEdit(1)} className={editStyle}>Editar trayecto de {index ? "vuelta" : "ida"}</button></div>
      <h4 className="mt-5 font-semibold">Viajeros</h4>
      <p className="mt-1 text-sm">{party.adults} adultos · {party.children.length} menores · Total: {party.adults + party.children.length} viajeros</p>
      {party.children.map((child, i) => <p key={i} className="mt-2 text-sm">
        Menor {i + 1}: {seatLabels[child.restraint.type]}
        {child.restraint.type !== "not_requested" && <> · {providerLabels[child.restraint.provider]}</>}
        {child.restraint.provider === "operator" && ["child_seat", "booster"].includes(child.restraint.type) && <> · {child.age ? `${child.age.value} ${child.age.unit === "months" ? "meses" : "años"}` : "Edad por confirmar"}</>}
      </p>)}
      <div className="mt-3"><button type="button" onClick={() => onEdit(2)} className={editStyle}>Editar viajeros de {index ? "vuelta" : "ida"}</button></div>
      <h4 className="mt-5 font-semibold">Equipaje</h4>
      <dl className="mt-1 space-y-1 text-sm">{baggageLabels.map(([key, label]) => <div key={key} className="flex flex-wrap justify-between gap-x-4"><dt>{label}</dt><dd>{baggage[key] ?? "Por confirmar"}</dd></div>)}</dl>
      <div className="mt-3"><button type="button" onClick={() => onEdit(3)} className={editStyle}>Editar equipaje de {index ? "vuelta" : "ida"}</button></div>
    </section>)}
    <p className="rounded-lg bg-muted p-4 text-sm leading-relaxed">Solicitud preparada. Disponibilidad, precio, capacidad, horarios y dispositivos sujetos a confirmación personal.</p>
    <WhatsAppAction legs={legs} />
    <p className="text-xs text-muted-foreground">No se ha creado ninguna reserva.</p>
  </section>;
}
