import React from "react";
import { readFileSync } from "node:fs";
import { buildDisneyWhatsApp, DISNEY_WHATSAPP_NUMBER, projectDisneyWhatsApp } from "../disney/whatsapp";
import type { LocalLeg } from "../disney/review";
import { WhatsAppAction } from "../disney/WhatsAppAction";
import "@testing-library/jest-dom/vitest";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import TripScreen from "../disney/form";
import { createGooglePlaces, placesConfig, placesDeadline, type PlacesLibrary, type PlaceOption, type PlaceSelection } from "../disney/places";
import PlaceField from "../disney/PlaceField";

const field = (id: string) => document.getElementById(id) as HTMLInputElement;
const set = (id: string, value: string) => fireEvent.change(field(id), { target: { value } });
const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const party = (leg = "ida") => within(screen.getByRole("group", { name: `Viajeros de ${leg}` }));
const add = (leg: string, name: string) => fireEvent.click(party(leg).getByRole("button", { name }));
const next = () => click("Continuar con viajeros");
const bags = () => click("Continuar con equipaje");
const review = () => click("Revisar solicitud");
const fillTrip = (index = 0, date = "2030-12-16") => {
  set(`leg-${index}-origin`, index ? "SINTÉTICO · 18 rue Exemple" : "Orly (ORY)");
  set(`leg-${index}-destination`, index ? "Orly (ORY)" : "SINTÉTICO · 12 rue Exemple");
  click(`Otro destino como ${index ? "origen de vuelta" : "destino de ida"}`);
  set(`leg-${index}-date`, date); set(`leg-${index}-time`, "11:30");
};
const roundtrip = () => {
  render(<TripScreen />); fillTrip(); fireEvent.click(screen.getByRole("checkbox", { name: "Añadir vuelta" }));
  fillTrip(1, "2030-12-18"); next();
};
const summary = (leg: string) => within(screen.getByRole("region", { name: `Resumen de ${leg}` }));
const bagCount = (leg: string, label: string) => summary(leg).getByText(label).nextElementSibling;

const syntheticConfig = () => placesConfig({ DISNEY_PUBLIC_PLACES_ENABLED: "true", DISNEY_PUBLIC_PLACES_KEY: "SYNTHETIC_PUBLIC_KEY_NOT_REAL", DISNEY_PUBLIC_PLACES_ORY_ID: "synthetic-ory", DISNEY_PUBLIC_PLACES_CDG_ID: "synthetic-cdg", DISNEY_PUBLIC_PLACES_BVA_ID: "synthetic-bva" });
test("Places no carga SDK sin aprobación, clave o identificadores completos", () => {
  const load = vi.fn(); expect(createGooglePlaces(placesConfig({}), load)).toBeNull();
  expect(createGooglePlaces({ ...syntheticConfig(), approved: false }, load)).toBeNull();
  expect(createGooglePlaces({ ...syntheticConfig(), airports: { ORY: "same", CDG: "same", BVA: "same" } }, load)).toBeNull();
  expect(load).not.toHaveBeenCalled();
});
test("Places usa sesiones independientes, sesgo sin restricción y solo dirección seleccionada", async () => {
  const details = vi.fn().mockResolvedValue({});
  const prediction = { placeId: "synthetic-bva", text: { toString: () => "SINTÉTICO · Aeropuerto" }, mainText: { toString: () => "SINTÉTICO · Aeropuerto" }, toPlace: () => ({ formattedAddress: "SINTÉTICO · 12 rue Exemple", fetchFields: details }) };
  const suggest = vi.fn().mockResolvedValue({ suggestions: [{ placePrediction: prediction }] });
  const load = vi.fn().mockResolvedValue({ AutocompleteSessionToken: class {}, AutocompleteSuggestion: { fetchAutocompleteSuggestions: suggest } } satisfies PlacesLibrary);
  const client = createGooglePlaces(syntheticConfig(), load)!; expect(load).not.toHaveBeenCalled();
  const first = client.start(), second = client.start(); const options = await first.suggest("SINTÉTICO · BVA"); await first.suggest("SINTÉTICO · BVA 2"); await second.suggest("SINTÉTICO · hotel");
  expect(suggest.mock.calls[0][0].sessionToken).toBe(suggest.mock.calls[1][0].sessionToken);
  expect(suggest.mock.calls[0][0].sessionToken).not.toBe(suggest.mock.calls[2][0].sessionToken);
  expect(Object.keys(suggest.mock.calls[0][0]).sort()).toEqual(["input", "language", "locationBias", "region", "sessionToken"]);
  expect(details).not.toHaveBeenCalled(); expect(await options[0].select()).toMatchObject({ airport: "BVA", address: "SINTÉTICO · 12 rue Exemple" });
  expect(details).toHaveBeenCalledWith({ fields: ["formattedAddress"] });
});
test("Places convierte errores y timeout en un fallo sin datos del cliente", async () => {
  const failed = placesDeadline(Promise.reject(new Error("SYNTHETIC_PRIVATE_QUERY"))); await expect(failed).rejects.toThrow("DISNEY_PLACES_UNAVAILABLE");
  const pending = expect(placesDeadline(new Promise(() => {}))).rejects.toThrow("DISNEY_PLACES_UNAVAILABLE"); await vi.advanceTimersByTimeAsync(8000); await pending;
});

const tickPlaces = () => act(async () => { await vi.advanceTimersByTimeAsync(250); });
const syntheticPlace = { id: "synthetic-hotel", label: "SINTÉTICO · Hotel Ejemplo, 12 rue Exemple", address: "SINTÉTICO · 12 rue Exemple", source: "synthetic" as const };
function FieldFixture({ suggest, selected = vi.fn() }: { suggest: (input: string) => Promise<PlaceOption[]>; selected?: (place: PlaceSelection) => void }) {
  const [text, change] = React.useState("");
  const client = React.useMemo(() => ({ attribution: "Sugerencias simuladas" as const, start: () => ({ suggest }) }), [suggest]);
  return <PlaceField id="synthetic-field" label="Destino sintético" value={text} placeholder="Dirección" className="" invalid={false} describedBy="" client={client} onChange={change} onSelect={place => { selected(place); change(place.label); }} />;
}
test("campo Places espera escritura/debounce y permite elección accesible por teclado", async () => {
  const select = vi.fn().mockResolvedValue(syntheticPlace), suggest = vi.fn().mockResolvedValue([{ id: "choice", label: syntheticPlace.label, select }]);
  render(<FieldFixture suggest={suggest} />); expect(suggest).not.toHaveBeenCalled();
  set("synthetic-field", "SI"); await tickPlaces(); expect(suggest).not.toHaveBeenCalled();
  set("synthetic-field", "SINTÉTICO"); await tickPlaces(); expect(suggest).toHaveBeenCalledWith("SINTÉTICO");
  fireEvent.keyDown(field("synthetic-field"), { key: "Enter" }); expect(select).not.toHaveBeenCalled();
  fireEvent.keyDown(field("synthetic-field"), { key: "ArrowDown" }); expect(field("synthetic-field")).toHaveAttribute("aria-activedescendant", "synthetic-field-place-0");
  await act(async () => { fireEvent.keyDown(field("synthetic-field"), { key: "Enter" }); });
  expect(field("synthetic-field")).toHaveValue(syntheticPlace.label); expect(select).toHaveBeenCalledTimes(1);
});
test("fallo, manual y cero resultados conservan texto sin repetir búsquedas manuales", async () => {
  const suggest = vi.fn().mockRejectedValue(new Error("SYNTHETIC_QUOTA_ERROR")); render(<FieldFixture suggest={suggest} />);
  set("synthetic-field", "SINTÉTICO · domicilio"); await tickPlaces(); expect(screen.getByText(/Conservamos tu texto/)).toBeVisible();
  expect(screen.queryByText("SYNTHETIC_QUOTA_ERROR")).toBeNull(); click("No encuentro mi alojamiento. Introducir manualmente.");
  set("synthetic-field", "SINTÉTICO · dirección manual"); await tickPlaces(); expect(suggest).toHaveBeenCalledTimes(1);
  suggest.mockResolvedValue([]); click("Buscar sugerencias"); await tickPlaces(); expect(screen.getByText(/No encontramos sugerencias/)).toBeVisible();
  expect(field("synthetic-field")).toHaveValue("SINTÉTICO · dirección manual");
});
test("ignora sugerencias y selección tardías tras edición o desmontaje", async () => {
  let old!: (value: unknown) => void, late!: (value: unknown) => void;
  const selected = vi.fn(), select = vi.fn(() => new Promise(resolve => { late = resolve; }));
  const suggest = vi.fn().mockImplementationOnce(() => new Promise(resolve => { old = resolve; })).mockResolvedValue([{ id: "new", label: "SINTÉTICO · nuevo", select }]);
  const page = render(<FieldFixture suggest={suggest} selected={selected} />); set("synthetic-field", "SINTÉTICO · anterior"); await tickPlaces();
  set("synthetic-field", "SINTÉTICO · nuevo"); await tickPlaces(); await act(async () => { old([{ id: "old", label: "SINTÉTICO · obsoleto", select }]); });
  expect(screen.queryByRole("option", { name: "SINTÉTICO · obsoleto" })).toBeNull();
  fireEvent.click(screen.getByRole("option", { name: "SINTÉTICO · nuevo" })); set("synthetic-field", "SINTÉTICO · manual"); page.unmount();
  await act(async () => { late(syntheticPlace); }); expect(selected).not.toHaveBeenCalled();
});

beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(new Date("2026-11-30T10:00:00Z")); });
afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals(); sessionStorage.clear(); localStorage.clear(); });

test("valida trayectos y orden civil de la vuelta antes de avanzar", () => {
  render(<TripScreen />); next();
  expect(field("leg-0-destination")).toHaveFocus();
  fillTrip(); set("leg-0-destination", "  ORLY   (ORY)  "); next();
  expect(screen.getByText("El destino debe ser diferente del origen.")).toBeVisible();
  fillTrip(0, "2026-02-30"); next();
  expect(field("leg-0-date")).toHaveAttribute("aria-invalid", "true");
  fillTrip(); fireEvent.click(screen.getByRole("checkbox", { name: "Añadir vuelta" }));
  expect(field("leg-1-origin")).toHaveValue("");
  fillTrip(1, "2030-12-15"); next();
  expect(screen.getByText(/La vuelta debe ser posterior/)).toBeVisible();
  fillTrip(1, "2030-12-18"); next();
  expect(screen.getByRole("heading", { name: "¿Quiénes viajan?" })).toHaveFocus();
});

test("limita viajeros y elimina edad o dispositivo cuando dejan de ser necesarios", () => {
  render(<TripScreen />); fillTrip(); next(); add("ida", "Añadir menores");
  for (let i = 0; i < 6; i++) add("ida", "Añadir adultos");
  expect(party().getByRole("button", { name: "Añadir adultos" })).toBeDisabled();
  expect(party().getByRole("button", { name: "Añadir menores" })).toBeDisabled();
  expect(field("leg-0-child-0-age")).toBeNull();
  set("leg-0-child-0-seat", "child_seat"); set("leg-0-child-0-provider", "operator");
  set("leg-0-child-0-age", "months:13");
  set("leg-0-child-0-provider", "passenger");
  expect(field("leg-0-child-0-age")).toBeNull();
  set("leg-0-child-0-provider", "operator");
  expect(field("leg-0-child-0-age")).toHaveValue("");
  set("leg-0-child-0-age", "years:4"); set("leg-0-child-0-seat", "not_requested");
  expect(field("leg-0-child-0-age")).toBeNull();
  expect(field("leg-0-child-0-provider")).toBeNull();
  add("ida", "Reducir menores"); add("ida", "Añadir menores");
  expect(field("leg-0-child-0-seat")).toHaveValue("undetermined");
});

test("volver y editar conserva el borrador y distingue cero de desconocido", () => {
  render(<TripScreen />); fillTrip(); next(); add("ida", "Añadir adultos"); bags();
  set("leg-0-large", "2"); set("leg-0-backpacks", "0"); click("Volver a viajeros");
  expect(party().getByLabelText("Número de adultos")).toHaveTextContent("2");
  click("Volver al trayecto"); expect(field("leg-0-destination")).toHaveValue("SINTÉTICO · 12 rue Exemple");
  next(); bags(); expect(field("leg-0-large")).toHaveValue("2"); review();
  expect(bagCount("ida", "Mochilas")).toHaveTextContent("0");
  expect(bagCount("ida", "Maletas de cabina")).toHaveTextContent("Por confirmar");
  click("Editar equipaje de ida"); set("leg-0-large", "3"); review();
  expect(bagCount("ida", "Maletas grandes")).toHaveTextContent("3");
  expect(summary("ida").getByText(/2 adultos/)).toBeVisible();
  expect(screen.getByText(/Disponibilidad, precio, capacidad/)).toBeVisible();
  expect(document.querySelector('a[href*="wa.me"]')).toBeNull();
});

test("cada tramo es independiente y quitar la vuelta descarta solo sus datos", () => {
  roundtrip(); add("ida", "Añadir adultos"); add("vuelta", "Añadir menores"); bags();
  set("leg-0-large", "2"); set("leg-1-large", "1"); review();
  expect(summary("ida").getByText(/2 adultos · 0 menores/)).toBeVisible();
  expect(summary("vuelta").getByText(/1 adultos · 1 menores/)).toBeVisible();
  expect(bagCount("ida", "Maletas grandes")).toHaveTextContent("2");
  expect(bagCount("vuelta", "Maletas grandes")).toHaveTextContent("1");
  click("Editar trayecto de vuelta"); fireEvent.click(screen.getByRole("checkbox", { name: "Añadir vuelta" }));
  expect(field("leg-1-origin")).toBeNull();
  fireEvent.click(screen.getByRole("checkbox", { name: "Añadir vuelta" }));
  expect(field("leg-1-origin")).toHaveValue("");
  expect(field("leg-1-date")).toHaveValue("");
  fillTrip(1, "2030-12-20"); next();
  expect(party("ida").getByLabelText("Número de adultos")).toHaveTextContent("2");
  expect(party("vuelta").getByLabelText("Número de menores")).toHaveTextContent("0");
  bags(); expect(field("leg-0-large")).toHaveValue("2"); expect(field("leg-1-large")).toHaveValue("");
});

test("ignora legacy sintético, no transmite datos y un montaje nuevo empieza limpio", () => {
  const fetch = vi.fn(); vi.stubGlobal("fetch", fetch);
  sessionStorage.setItem("plj.booking.snapshot.v1", "{");
  localStorage.setItem("paris_luxe_booking_data", "SYNTHETIC_PRIVATE_ADDRESS");
  const first = render(<TripScreen />); fillTrip(); set("leg-0-flight-number", "XX1234"); next(); bags(); review(); first.unmount();
  render(<TripScreen />);
  expect(field("leg-0-destination")).toHaveValue("");
  expect(field("leg-0-flight-number")).toHaveValue("");
  expect(screen.queryByText("SYNTHETIC_PRIVATE_ADDRESS")).toBeNull();
  expect(sessionStorage.getItem("plj.booking.snapshot.v1")).toBe("{");
  expect(localStorage.getItem("paris_luxe_booking_data")).toBe("SYNTHETIC_PRIVATE_ADDRESS");
  expect(sessionStorage.length).toBe(1); expect(localStorage.length).toBe(1);
  expect(fetch).not.toHaveBeenCalled(); expect(document.getElementById("disney-places-sdk")).toBeNull();
});

const fillFlight = (index = 0, date = "2030-12-15", time = "23:50") => {
  set(`leg-${index}-flight-number`, index ? "ZZ987" : "xx 1234");
  set(`leg-${index}-flight-date`, date); set(`leg-${index}-flight-time`, time);
};

test("vuelo opcional normalizado y medianoche conservan recogida y revisión editables", () => {
  render(<TripScreen />); fillTrip(); set("leg-0-time", "01:10"); fillFlight(); next(); bags(); review();
  expect(summary("ida").getByText("Número de vuelo: XX1234")).toBeVisible();
  expect(summary("ida").getByText(/Llegada prevista: 15\/12\/2030 · 23:50/)).toBeVisible();
  expect(summary("ida").getByText(/Recogida solicitada: 16\/12\/2030 · 01:10/)).toBeVisible();
  click("Editar trayecto de ida"); set("leg-0-time", "02:10");
  expect(field("leg-0-flight-time")).toHaveValue("23:50"); click("Volver a la revisión");
  expect(summary("ida").getByText(/Recogida solicitada: 16\/12\/2030 · 02:10/)).toBeVisible();
  click("Editar trayecto de ida"); set("leg-0-flight-number", ""); set("leg-0-flight-date", ""); set("leg-0-flight-time", ""); click("Volver a la revisión");
  expect(summary("ida").getByText("Número de vuelo: Por confirmar")).toBeVisible();
  expect(summary("ida").getByText(/Fecha por confirmar · Hora por confirmar/)).toBeVisible();
});

test("valida formato de vuelo y fecha independiente con foco, admitiendo hora desconocida", () => {
  render(<TripScreen />); fillTrip(); set("leg-0-flight-number", "inválido"); next();
  expect(field("leg-0-flight-number")).toHaveFocus();
  set("leg-0-flight-number", "XX1234"); set("leg-0-flight-time", "10:00"); next();
  expect(field("leg-0-flight-date")).toHaveFocus();
  set("leg-0-flight-date", "2030-02-30"); next();
  expect(field("leg-0-flight-date")).toHaveAttribute("aria-invalid", "true");
  set("leg-0-flight-date", "2030-12-15"); set("leg-0-flight-time", ""); next(); bags(); review();
  expect(summary("ida").getByText(/15\/12\/2030 · Hora por confirmar/)).toBeVisible();
});

test.each(["2030-03-31", "2030-10-27"])("señala cambio horario %s sin convertir vuelo ni recogida", date => {
  render(<TripScreen />); fillTrip(0, date); set("leg-0-time", "04:30"); fillFlight(0, date, "02:30");
  expect(screen.getByText(/Hora de vuelo inexistente o ambigua/)).toBeVisible(); next(); bags(); review();
  expect(summary("ida").getByText(/Hora de vuelo inexistente o ambigua/)).toBeVisible();
  click("Editar trayecto de ida"); expect(field("leg-0-flight-time")).toHaveValue("02:30");
  expect(field("leg-0-time")).toHaveValue("04:30"); set("leg-0-flight-time", "04:00");
  expect(screen.queryByText(/Hora de vuelo inexistente o ambigua/)).toBeNull();
});

test("vuelos ORY/BVA independientes, limpieza al cambiar aeropuerto y al reponer vuelta", () => {
  render(<TripScreen />); fillTrip(); fillFlight(); fireEvent.click(screen.getByRole("checkbox", { name: "Añadir vuelta" }));
  fillTrip(1, "2030-12-18"); set("leg-1-destination", "Beauvais (BVA)"); fillFlight(1, "2030-12-18", "14:00"); next(); bags(); review();
  expect(summary("ida").getByText("Número de vuelo: XX1234")).toBeVisible();
  expect(summary("vuelta").getByText("Número de vuelo: ZZ987")).toBeVisible();
  expect(summary("vuelta").getByText(/Salida prevista: 18\/12\/2030 · 14:00/)).toBeVisible();
  click("Editar trayecto de vuelta"); set("leg-1-destination", "Charles de Gaulle (CDG)");
  expect(field("leg-1-flight-number")).toHaveValue(""); expect(field("leg-0-flight-number")).toHaveValue("XX1234");
  expect(field("leg-1-time")).toHaveValue("11:30"); expect(screen.getByText(/Se han borrado los datos del vuelo/)).toBeVisible();
  fillFlight(1); fireEvent.click(screen.getByRole("checkbox", { name: "Añadir vuelta" })); fireEvent.click(screen.getByRole("checkbox", { name: "Añadir vuelta" }));
  expect(field("leg-1-flight-number")).toBeNull(); fillTrip(1, "2030-12-18");
  expect(field("leg-1-flight-number")).toHaveValue(""); expect(field("leg-0-flight-number")).toHaveValue("XX1234");
});

test("dos aeropuertos requieren movimiento explícito y no conservan vuelo obsoleto", () => {
  render(<TripScreen />); fillTrip(); fillFlight(); set("leg-0-destination", "Beauvais (BVA)");
  expect(field("leg-0-flight-movement")).toHaveValue(""); expect(field("leg-0-flight-number")).toHaveValue("");
  set("leg-0-flight-number", "XX1234"); next(); expect(field("leg-0-flight-movement")).toHaveFocus();
  set("leg-0-flight-movement", "arrival"); fillFlight(); set("leg-0-flight-movement", "departure");
  expect(field("leg-0-flight-number")).toHaveValue(""); expect(field("leg-0-flight-date")).toHaveValue("");
  fillFlight(); set("leg-0-origin", "SINTÉTICO · 20 rue Exemple");
  expect(field("leg-0-flight-number")).toHaveValue("XX1234");
  set("leg-0-destination", "SINTÉTICO · 22 rue Exemple"); expect(field("leg-0-flight-number")).toBeNull(); click("Otro destino como origen de ida"); click("Otro destino como destino de ida"); next(); bags(); review();
  expect(summary("ida").queryByText(/Número de vuelo/)).toBeNull(); expect(screen.getByText(/Disponibilidad, precio, capacidad/)).toBeVisible();
});

test.each(["ORY", "CDG", "BVA"] as const)("selección verificada %s conserva vuelo; etiqueta parecida no suplanta identidad", async code => {
  const labels = { ORY: "Orly (ORY)", CDG: "Charles de Gaulle (CDG)", BVA: "Beauvais (BVA)" };
  const place: PlaceSelection = { ...syntheticPlace, id: `synthetic-${code}`, label: `SINTÉTICO · Aeropuerto ${code}`, airport: code };
  const suggest = vi.fn().mockResolvedValue([{ id: place.id, label: place.label, select: async () => place }]);
  render(<TripScreen places={{ attribution: "Sugerencias simuladas", start: () => ({ suggest }) }} />);
  click(`${labels[code]} como origen de ida`); fillFlight(); set("leg-0-time", "11:30");
  set("leg-0-origin", "SINTÉTICO · aeropuerto"); await tickPlaces();
  expect(field("leg-0-flight-number")).toHaveValue("XX1234");
  await act(async () => { fireEvent.click(screen.getByRole("option", { name: place.label })); });
  expect(field("leg-0-origin")).toHaveValue(place.label); expect(field("leg-0-flight-number")).toHaveValue("XX1234");
  // Same text but an unverified ID must not acquire airport privileges.
  suggest.mockResolvedValue([{ id: "other", label: "Orly (ORY)", select: async () => ({ ...syntheticPlace, label: "Orly (ORY)" }) }]);
  set("leg-0-origin", "SINTÉTICO · otro"); await tickPlaces();
  await act(async () => { fireEvent.click(screen.getByRole("option", { name: "Orly (ORY)" })); });
  expect(field("leg-0-flight-number")).toBeNull(); expect(field("leg-0-time")).toHaveValue("11:30");
  expect(screen.getByText(/Se han borrado los datos del vuelo/)).toBeVisible();
});

test("fallo y dirección manual conservan borrador; continuar acepta el cambio sin bloquear", async () => {
  const suggest = vi.fn().mockRejectedValue(new Error("SYNTHETIC_OFFLINE"));
  render(<TripScreen places={{ attribution: "Sugerencias simuladas", start: () => ({ suggest }) }} />);
  fillTrip(); fillFlight(); set("leg-0-origin", "SINTÉTICO · 55 rue Privée"); await tickPlaces();
  expect(field("leg-0-flight-number")).toHaveValue("XX1234"); expect(field("leg-0-origin")).toHaveValue("SINTÉTICO · 55 rue Privée");
  fireEvent.click(within(field("leg-0-origin").parentElement!).getByRole("button", { name: /Introducir manualmente/ }));
  set("leg-0-origin", "SINTÉTICO · 56 rue Privée"); await tickPlaces(); const calls = suggest.mock.calls.length;
  click("Otro destino como origen de ida"); next(); expect(screen.getByRole("heading", { name: "¿Quiénes viajan?" })).toBeVisible();
  expect(screen.getByText(/Se han borrado los datos del vuelo/)).toBeVisible();
  bags(); review(); expect(summary("ida").getByText(/SINTÉTICO · 56 rue Privée → SINTÉTICO · 12 rue Exemple/)).toBeVisible();
  expect(summary("ida").queryByText(/Número de vuelo/)).toBeNull();
  click("Editar trayecto de ida"); expect(field("leg-0-origin")).toHaveValue("SINTÉTICO · 56 rue Privée");
  expect(field("leg-0-time")).toHaveValue("11:30"); await tickPlaces(); expect(suggest).toHaveBeenCalledTimes(calls);
});

test("origen, destino y vuelta mantienen consultas independientes y atribución solo donde corresponde", async () => {
  const google = { ...syntheticPlace, source: "google" as const };
  const suggest = vi.fn().mockResolvedValue([{ id: google.id, label: google.label, select: async () => google }]);
  render(<TripScreen places={{ attribution: "Google Maps", start: () => ({ suggest }) }} />);
  fillTrip(); fillFlight(); set("leg-0-destination", "SINTÉTICO · consulta hotel"); await tickPlaces();
  await act(async () => { fireEvent.click(screen.getByRole("option", { name: google.label })); });
  fireEvent.click(screen.getByRole("checkbox", { name: "Añadir vuelta" })); fillTrip(1, "2030-12-18");
  set("leg-1-origin", "SINTÉTICO · origen independiente"); set("leg-1-destination", "Orly (ORY)");
  next(); add("ida", "Añadir menores"); bags(); set("leg-0-large", "2"); review();
  expect(summary("ida").getByText("Destino: Google Maps")).toBeVisible();
  expect(summary("ida").queryByText("Origen: Google Maps")).toBeNull();
  expect(summary("vuelta").queryByText(/Google Maps/)).toBeNull();
  expect(summary("vuelta").getByText(/SINTÉTICO · origen independiente → Orly/)).toBeVisible();
  expect(suggest.mock.calls.every(([text]) => typeof text === "string" && !text.includes("XX1234"))).toBe(true);
  click("Editar trayecto de ida"); set("leg-0-destination", "SINTÉTICO · dirección manual nueva"); click("Volver a la revisión");
  expect(summary("ida").queryByText(/Google Maps/)).toBeNull(); expect(summary("ida").getByText("Número de vuelo: XX1234")).toBeVisible();
});

test("selecciones tardías no revierten atajos ni resucitan una vuelta eliminada", async () => {
  const pending: ((value: PlaceSelection) => void)[] = [];
  const suggest = vi.fn().mockResolvedValue([{ id: "late", label: "SINTÉTICO · tardío", select: () => new Promise<PlaceSelection>(resolve => pending.push(resolve)) }]);
  render(<TripScreen places={{ attribution: "Sugerencias simuladas", start: () => ({ suggest }) }} />);
  set("leg-0-origin", "SINTÉTICO · buscar"); await tickPlaces(); fireEvent.click(screen.getByRole("option", { name: "SINTÉTICO · tardío" }));
  click("Beauvais (BVA) como origen de ida"); await act(async () => { pending[0](syntheticPlace); });
  expect(field("leg-0-origin")).toHaveValue("Beauvais (BVA)");
  fireEvent.click(screen.getByRole("checkbox", { name: "Añadir vuelta" })); set("leg-1-destination", "SINTÉTICO · buscar"); await tickPlaces();
  fireEvent.click(screen.getByRole("option", { name: "SINTÉTICO · tardío" }));
  fireEvent.click(screen.getByRole("checkbox", { name: "Añadir vuelta" })); fireEvent.click(screen.getByRole("checkbox", { name: "Añadir vuelta" }));
  await act(async () => { pending[1](syntheticPlace); }); expect(field("leg-1-destination")).toHaveValue("");
});

test("el cargador SDK es perezoso, recupera fallo y limita los parámetros del script", async () => {
  const scripts: HTMLScriptElement[] = [];
  const append = vi.spyOn(document.head, "appendChild").mockImplementation(<T extends Node>(node: T) => { scripts.push(node as unknown as HTMLScriptElement); return node; });
  try {
    const first = createGooglePlaces(syntheticConfig())!; expect(scripts).toHaveLength(0);
    const failed = expect(first.start().suggest("SINTÉTICO · consulta")).rejects.toThrow("DISNEY_PLACES_UNAVAILABLE");
    fireEvent.error(scripts[0]); await failed;
    const retry = first.start().suggest("SINTÉTICO · reintento");
    const url = new URL(scripts[1].src); expect(url.origin + url.pathname).toBe("https://maps.googleapis.com/maps/api/js");
    expect(url.searchParams.get("auth_referrer_policy")).toBe("origin"); expect(url.searchParams.get("v")).toBe("quarterly");
    expect(url.searchParams.has("input")).toBe(false);
    vi.stubGlobal("google", { maps: { importLibrary: vi.fn().mockResolvedValue({ AutocompleteSessionToken: class {}, AutocompleteSuggestion: { fetchAutocompleteSuggestions: async () => ({ suggestions: [] }) } }) } });
    (window as unknown as { __disneyPlacesReady: () => void }).__disneyPlacesReady(); await expect(retry).resolves.toEqual([]);
  } finally { append.mockRestore(); }
});

test("atajo y continuación durante consulta pendiente prevalecen sobre respuesta obsoleta", async () => {
  let resolve!: (options: PlaceOption[]) => void;
  const suggest = vi.fn(() => new Promise<PlaceOption[]>(done => { resolve = done; }));
  render(<TripScreen places={{ attribution: "Sugerencias simuladas", start: () => ({ suggest }) }} />);
  fillTrip(); fillFlight(); set("leg-0-origin", "SINTÉTICO · pendiente"); await tickPlaces();
  const airport = screen.getByRole("button", { name: "Beauvais (BVA) como origen de ida" });
  fireEvent.pointerDown(airport); fireEvent.click(airport);
  expect(field("leg-0-origin")).toHaveValue("Beauvais (BVA)"); expect(field("leg-0-flight-number")).toHaveValue("");
  await act(async () => { resolve([{ id: "old", label: syntheticPlace.label, select: async () => syntheticPlace }]); });
  expect(screen.queryByRole("option")).toBeNull(); expect(field("leg-0-origin")).toHaveValue("Beauvais (BVA)");
  set("leg-0-destination", "SINTÉTICO · manual pendiente"); await tickPlaces();
  const continueButton = screen.getByRole("button", { name: "Continuar con viajeros" }); fireEvent.pointerDown(continueButton); fireEvent.click(continueButton);
  expect(screen.getByRole("heading", { name: "¿Quiénes viajan?" })).toBeVisible(); bags(); review();
  expect(summary("ida").getByText(/Beauvais \(BVA\) → SINTÉTICO · manual pendiente/)).toBeVisible();
});

function syntheticLeg(): LocalLeg {
  return { trip: { origin: "Orly (ORY)", destination: "SYNTHETIC_PRIVATE_ADDRESS & + # % 🧪", date: "2030-12-16", time: "11:30" }, party: { adults: 2, children: [] }, baggage: { large: 2, cabin: null, backpacks: 0, foldableStrollers: null, nonFoldableStrollers: null }, flight: { movement: "arrival", number: "XX1234", scheduled: { date: "2030-12-16", time: "09:30", zone: "Europe/Paris" } } };
}
test("destino empresarial coincide con la SSOT existente, sin cargar su runtime", () => {
  expect(readFileSync("src/lib/eventsPrefill.ts", "utf8")).toContain(`WHATSAPP_NUMBER = "${DISNEY_WHATSAPP_NUMBER}"`);
});
test("ficha española completa y encoding único sin copiar dirección ni extras", () => {
  const leg = syntheticLeg(); const before = JSON.stringify(leg);
  const { message, url } = buildDisneyWhatsApp([Object.assign(leg, { contact: "SYNTHETIC_CONTACT", toJSON: () => { throw Error("No serialize whole input"); } })]);
  expect(message).toContain("Orly (ORY) → Punto por concretar en el chat"); expect(message).toContain("Recogida solicitada: 16/12/2030 · 11:30"); expect(message).toContain("llegada prevista: 16/12/2030 · 09:30");
  expect(message).toContain("mochilas: 0"); expect(message).toContain("cabina: por confirmar"); expect(url).not.toContain("SYNTHETIC"); expect(new URL(url).searchParams.get("text")).toBe(message);
  expect(JSON.stringify({ ...leg, toJSON: undefined, contact: undefined })).toBe(before);
});
test.each(["ORY", "CDG", "BVA"] as const)("aeropuerto %s propio, sin exportar etiqueta/dirección/ID Google", code => {
  const leg = syntheticLeg(); leg.trip.origin = "SYNTHETIC_GOOGLE_LABEL"; leg.trip.places = { origin: { id: "SYNTHETIC_PLACE_ID", address: "SYNTHETIC_ADDRESS", label: "SYNTHETIC_POI", source: "google", airport: code } };
  const { message } = buildDisneyWhatsApp([leg]); expect(message).toContain(`(${code})`); expect(message).not.toContain("SYNTHETIC");
});
test("hotel parecido a aeropuerto no hereda identidad; Google sin aeropuerto queda por concretar", () => {
  const leg = syntheticLeg(); leg.trip.origin = "Orly (ORY)"; leg.trip.places = { origin: { id: "fake", label: "Orly (ORY)", address: "SYNTHETIC_PRIVATE", source: "google" } }; leg.flight = undefined;
  expect(buildDisneyWhatsApp([leg]).message).not.toContain("Orly");
});
test("edades solo para dispositivo del operador y sin mutar menores", () => {
  const leg = syntheticLeg(); leg.party.children = [{ age: { value: 13, unit: "months" }, restraint: { type: "child_seat", provider: "operator" } }, { age: { value: 5, unit: "years" }, restraint: { type: "booster", provider: "passenger" } }];
  const projected = projectDisneyWhatsApp([leg])[0]; expect(projected.children[0].age?.value).toBe(13); expect(projected.children[1].age).toBeNull(); expect(leg.party.children[1].age?.value).toBe(5);
  expect(buildDisneyWhatsApp([leg]).message).not.toContain("5 años");
});
test("ida y vuelta independientes, BVA con salida, sin convertir horarios", () => {
  const ida = syntheticLeg(), vuelta = syntheticLeg(); vuelta.trip = { origin: "SYNTHETIC_HOME", destination: "Beauvais (BVA)", date: "2030-12-18", time: "14:00" }; vuelta.flight = { movement: "departure", number: "ZZ987", scheduled: null }; vuelta.party.adults = 1;
  const { message } = buildDisneyWhatsApp([ida, vuelta]); expect(message).toContain("IDA: Orly"); expect(message).toContain("VUELTA: Punto por concretar en el chat → Beauvais (BVA)"); expect(message).toContain("Vuelo ZZ987 · salida prevista: fecha y hora por confirmar"); expect(message).toContain("Viajeros: 1 adulto");
});
test.each(["2030-03-31", "2030-10-27"])("hora civil %s ambigua/inexistente se señala sin convertir", date => {
  const leg = syntheticLeg(); leg.trip.date = date; leg.trip.time = "02:30"; expect(buildDisneyWhatsApp([leg]).message).toContain("02:30 (París) · hora inexistente/ambigua");
});
test.each([[], [syntheticLeg(), syntheticLeg(), syntheticLeg()], [{ ...syntheticLeg(), trip: { ...syntheticLeg().trip, date: "2030-02-30" } }], [{ ...syntheticLeg(), party: { adults: 0, children: [] } }], [{ ...syntheticLeg(), baggage: { ...syntheticLeg().baggage, large: 21 } }], [{ ...syntheticLeg(), flight: { movement: "arrival", number: "SYNTHETIC_SECRET", scheduled: null } }]].map(legs => ({ legs })))("rechaza ficha inválida con error sin payload", ({ legs }) => {
  expect(() => buildDisneyWhatsApp(legs as LocalLeg[])).toThrow(/^DISNEY_WHATSAPP_INVALID$/);
});
test("máximo de dos tramos/8 viajeros no trunca ni duplica encoding", () => {
  const first = syntheticLeg(), second = syntheticLeg(); first.party.adults = second.party.adults = 1; first.party.children = second.party.children = Array.from({ length: 7 }, () => ({ age: { value: 23, unit: "months" as const }, restraint: { type: "child_seat" as const, provider: "operator" as const } })); second.trip.date = "2030-12-18";
  const result = buildDisneyWhatsApp([first, second]); expect(new URL(result.url).searchParams.get("text")).toBe(result.message); expect(result.message.match(/Menor /g)).toHaveLength(14); expect(result.message.endsWith("¿Podéis confirmar disponibilidad y precio?")).toBe(true);
});

test("CTA único no crea enlace ni abre nada antes del gesto; apertura síncrona minimizada", () => {
  const open = vi.fn(), fetch = vi.fn(); vi.stubGlobal("fetch", fetch); render(<WhatsAppAction legs={[syntheticLeg()]} open={open} />);
  expect(open).not.toHaveBeenCalled(); expect(document.querySelector('[href*="wa.me"]')).toBeNull();
  expect(screen.getAllByRole("button", { name: "Continuar por WhatsApp" })).toHaveLength(1);
  click("Continuar por WhatsApp"); expect(open).toHaveBeenCalledTimes(1); expect(new URL(open.mock.calls[0][0]).pathname).toBe(`/${DISNEY_WHATSAPP_NUMBER}`);
  expect(open.mock.calls[0][0]).not.toContain("SYNTHETIC"); expect(fetch).not.toHaveBeenCalled(); expect(localStorage.length + sessionStorage.length).toBe(0);
  expect(screen.queryByText(/solicitud enviada|solicitud recibida|reserva confirmada/i)).toBeNull();
});
test("noopener/null no acredita apertura ni recepción; reintento conserva el mismo CTA", () => {
  const open = vi.spyOn(window, "open").mockReturnValue(null);
  try {
    render(<WhatsAppAction legs={[syntheticLeg()]} />); click("Continuar por WhatsApp");
    expect(open).toHaveBeenCalledWith(expect.stringContaining(`https://wa.me/${DISNEY_WHATSAPP_NUMBER}?text=`), "_blank", "noopener,noreferrer");
    fireEvent.focus(window); fireEvent.blur(window); expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getByText(/Si WhatsApp no se abre/)).toBeVisible(); click("Continuar por WhatsApp"); expect(open).toHaveBeenCalledTimes(2);
    expect(open.mock.calls[0][0]).toBe(open.mock.calls[1][0]); expect(screen.queryByText(/solicitud enviada|solicitud recibida|reserva confirmada/i)).toBeNull();
  } finally { open.mockRestore(); }
});
test("error de validación o apertura no registra payload ni pierde capacidad de reintento", () => {
  const open = vi.fn<(url: string) => void>(() => { throw Error("SYNTHETIC_PRIVATE_ERROR"); }), log = vi.spyOn(console, "error").mockImplementation(() => {});
  try {
    const page = render(<WhatsAppAction legs={[{ ...syntheticLeg(), party: { adults: 0, children: [] } }]} open={open} />); click("Continuar por WhatsApp"); expect(open).not.toHaveBeenCalled(); expect(screen.getByRole("alert")).toBeVisible();
    page.rerender(<WhatsAppAction legs={[syntheticLeg()]} open={open} />); click("Continuar por WhatsApp"); expect(open).toHaveBeenCalledTimes(1); expect(screen.queryByText(/SYNTHETIC_PRIVATE_ERROR/)).toBeNull(); expect(log).not.toHaveBeenCalled();
    open.mockImplementation(() => {}); click("Continuar por WhatsApp"); expect(screen.queryByRole("alert")).toBeNull(); expect(open).toHaveBeenCalledTimes(2);
  } finally { log.mockRestore(); }
});

test("recorrido completo prepara solo tras clic, mantiene borrador al volver y actualiza la ficha editada", () => {
  const open = vi.spyOn(window, "open").mockReturnValue(null), fetch = vi.fn(); vi.stubGlobal("fetch", fetch);
  try {
    render(<TripScreen />); expect(screen.getByText(/Las direcciones exactas se concretarán/)).toBeVisible(); fillTrip(); fillFlight(); next(); add("ida", "Añadir menores"); bags(); set("leg-0-large", "2"); review();
    expect(open).not.toHaveBeenCalled(); expect(document.querySelector('[href*="wa.me"]')).toBeNull(); click("Continuar por WhatsApp");
    const first = new URL(String(open.mock.calls[0][0])).searchParams.get("text")!; expect(first).toContain("Viajeros: 1 adulto · 1 menor"); expect(first).toContain("Vuelo XX1234"); expect(first).not.toContain("rue Exemple");
    fireEvent.focus(window); expect(screen.queryByText(/solicitud enviada|solicitud recibida|reserva confirmada/i)).toBeNull();
    click("Editar trayecto de ida"); expect(field("leg-0-destination")).toHaveValue("SINTÉTICO · 12 rue Exemple"); set("leg-0-time", "12:45"); click("Volver a la revisión"); click("Continuar por WhatsApp");
    const second = new URL(String(open.mock.calls[1][0])).searchParams.get("text")!; expect(second).toContain("12:45 (París)"); expect(second).not.toBe(first); expect(fetch).not.toHaveBeenCalled(); expect(localStorage.length + sessionStorage.length).toBe(0);
  } finally { open.mockRestore(); }
});
test("WhatsApp ida/vuelta mantiene BVA, vuelo y equipaje independientes sin direcciones", () => {
  const open = vi.spyOn(window, "open").mockReturnValue(null);
  try {
    render(<TripScreen />); fillTrip(); fillFlight(); fireEvent.click(screen.getByRole("checkbox", { name: "Añadir vuelta" })); fillTrip(1, "2030-12-18"); click("Beauvais (BVA) como destino de vuelta"); fillFlight(1, "2030-12-18", "16:00"); next(); bags(); set("leg-0-large", "2"); set("leg-1-large", "1"); review(); click("Continuar por WhatsApp");
    const text = new URL(String(open.mock.calls[0][0])).searchParams.get("text")!; expect(text).toContain("IDA: Orly (ORY)"); expect(text).toContain("→ Beauvais (BVA)"); expect(text).toContain("Vuelo ZZ987 · salida prevista: 18/12/2030 · 16:00"); expect(text).toContain("grandes: 1"); expect(text).not.toContain("SINTÉTICO");
  } finally { open.mockRestore(); }
});
test("minimización ignora canarios en cada punto/extra y edad no necesaria", () => {
  const leg = syntheticLeg(); leg.trip.origin = "SYNTHETIC_PICKUP_PHONE_0612345678"; leg.trip.destination = "SYNTHETIC_DROPOFF_CONTACT"; leg.flight = undefined;
  leg.trip.places = { origin: { id: "SYNTHETIC_ID", label: "SYNTHETIC_POI", address: "SYNTHETIC_ADDRESS", source: "google" } };
  leg.party.children = [{ age: { value: "SYNTHETIC_DOB" as unknown as number, unit: "years" }, restraint: { type: "not_requested", provider: "operator" } }];
  const before = JSON.stringify(leg); const result = buildDisneyWhatsApp([Object.assign(leg, { email: "SYNTHETIC_EMAIL", requestKey: "SYNTHETIC_KEY" })]);
  expect(JSON.stringify(projectDisneyWhatsApp([leg])) + result.url + result.message).not.toContain("SYNTHETIC"); expect(JSON.stringify({ ...leg, email: undefined, requestKey: undefined })).toBe(before);
});
test("fechas de vuelta inválidas, dispositivo desconocido y zona ajena se rechazan sin payload", () => {
  const first = syntheticLeg(), second = syntheticLeg(); expect(() => buildDisneyWhatsApp([first, second])).toThrow("DISNEY_WHATSAPP_INVALID");
  first.flight!.scheduled!.zone = "SYNTHETIC_ZONE" as "Europe/Paris"; expect(() => buildDisneyWhatsApp([first])).toThrow(/^DISNEY_WHATSAPP_INVALID$/);
  first.flight = undefined; first.party.children = [{ age: null, restraint: { type: "SYNTHETIC_DEVICE" as "child_seat", provider: "operator" } }]; expect(() => buildDisneyWhatsApp([first])).toThrow(/^DISNEY_WHATSAPP_INVALID$/);
});

test.each(["DISNEY", "PARIS", "OTHER"] as const)("zona explícita %s preserva información comercial sin dirección ni Google", zone => {
  const leg = syntheticLeg(); leg.trip.zones = { origin: "ORY", destination: zone };
  leg.trip.places = { destination: { id: "SYNTHETIC_ID", label: "SYNTHETIC_POI", address: "SYNTHETIC_ADDRESS", source: "google" } };
  const before = JSON.stringify(leg), result = buildDisneyWhatsApp([leg]);
  expect(projectDisneyWhatsApp([leg])[0].destination).toBe(zone); expect(result.message).toContain({ DISNEY: "→ Disney", PARIS: "→ París", OTHER: "→ Otro destino" }[zone]);
  expect(result.message + result.url + JSON.stringify(projectDisneyWhatsApp([leg]))).not.toContain("SYNTHETIC"); expect(new URL(result.url).searchParams.get("text")).toBe(result.message); expect(JSON.stringify(leg)).toBe(before);
});
test.each(["SYNTHETIC_PRIVATE_ZONE", "__proto__", {}, ["PARIS"]])("zona no enumerada se rechaza sin reflejar payload", zone => {
  const leg = syntheticLeg(); leg.trip.zones = { destination: zone as "PARIS" }; expect(() => buildDisneyWhatsApp([leg])).toThrow(/^DISNEY_WHATSAPP_INVALID$/);
});
test("no infiere zona por palabras en dirección/POI ni permite aeropuerto o vuelo contradictorio", () => {
  const leg = syntheticLeg(); leg.trip.destination = "SYNTHETIC · París Disney"; expect(projectDisneyWhatsApp([leg])[0].destination).toBe("other");
  leg.trip.zones = { destination: "ORY" }; expect(() => buildDisneyWhatsApp([leg])).toThrow("DISNEY_WHATSAPP_INVALID");
  leg.trip.zones = { origin: "DISNEY" }; expect(() => buildDisneyWhatsApp([leg])).toThrow("DISNEY_WHATSAPP_INVALID");
  leg.trip.origin = "SYNTHETIC_HOME"; expect(() => buildDisneyWhatsApp([leg])).toThrow("DISNEY_WHATSAPP_INVALID");
});
test("dirección libre pide zona una vez; elegir Disney conserva el texto y no repregunta al enviar", () => {
  const open = vi.spyOn(window, "open").mockReturnValue(null);
  try {
    render(<TripScreen />); set("leg-0-destination", "SYNTHETIC_PRIVATE_HOME"); set("leg-0-date", "2030-12-16"); set("leg-0-time", "11:30"); next();
    expect(screen.getByText(/Elige la zona para cotizar sin compartir/)).toBeVisible(); click("Disney como destino de ida"); expect(field("leg-0-destination")).toHaveValue("SYNTHETIC_PRIVATE_HOME");
    next(); bags(); review(); expect(summary("ida").getByText("Zona de destino: Disney")).toBeVisible(); expect(screen.getAllByRole("button", { name: "Continuar por WhatsApp" })).toHaveLength(1);
    click("Continuar por WhatsApp"); const first = new URL(String(open.mock.calls[0][0])).searchParams.get("text")!; expect(first).toContain("Orly (ORY) → Disney"); expect(first).not.toContain("SYNTHETIC");
    click("Editar trayecto de ida"); click("París como destino de ida"); expect(field("leg-0-destination")).toHaveValue("SYNTHETIC_PRIVATE_HOME"); click("Volver a la revisión"); click("Continuar por WhatsApp");
    expect(new URL(String(open.mock.calls[1][0])).searchParams.get("text")).toContain("Orly (ORY) → París"); expect(localStorage.length + sessionStorage.length).toBe(0);
  } finally { open.mockRestore(); }
});
test("zonas de ida/vuelta y vuelos independientes sin copiar dirección", () => {
  const ida = syntheticLeg(), vuelta = syntheticLeg(); ida.trip.zones = { destination: "DISNEY" }; vuelta.trip = { origin: "SYNTHETIC_PRIVATE_RETURN", destination: "Charles de Gaulle (CDG)", zones: { origin: "PARIS", destination: "CDG" }, date: "2030-12-18", time: "14:00" }; vuelta.flight = { movement: "departure", number: "ZZ987", scheduled: null };
  const { message } = buildDisneyWhatsApp([ida, vuelta]); expect(message).toContain("IDA: Orly (ORY) → Disney"); expect(message).toContain("VUELTA: París → Charles de Gaulle (CDG)"); expect(message).toContain("Vuelo ZZ987 · salida prevista"); expect(message).not.toContain("SYNTHETIC");
});
test("zona basta sin dirección detallada; al volver conserva elección y edición", () => {
  render(<TripScreen />); click("Disney como destino de ida"); set("leg-0-destination", ""); set("leg-0-date", "2030-12-16"); set("leg-0-time", "11:30"); next(); bags(); review();
  expect(summary("ida").getByText("Zona de destino: Disney")).toBeVisible(); click("Editar trayecto de ida"); expect(field("leg-0-destination")).toHaveValue("Disney");
  expect(screen.getByRole("button", { name: "Disney como destino de ida" })).toHaveAttribute("aria-pressed", "true");
  set("leg-0-destination", "Beauvais (BVA)"); expect(screen.getByRole("button", { name: "Disney como destino de ida" })).toHaveAttribute("aria-pressed", "false"); click("Volver a la revisión"); expect(summary("ida").getByText("Zona de destino: Beauvais (BVA)")).toBeVisible();
});
test("selección Google tardía no sobrescribe zona/punto declarados mientras prepara dirección", async () => {
  let resolve!: (p: PlaceSelection) => void; const option: PlaceOption = { id: "qa", label: "SYNTHETIC_GOOGLE", select: () => new Promise(done => { resolve = done; }) };
  const suggest = vi.fn(async () => [option]); render(<TripScreen places={{ attribution: "Sugerencias simuladas", start: () => ({ suggest }) }} />);
  fillTrip(); set("leg-0-destination", "SYNTHETIC_PRIVATE_PENDING"); await tickPlaces(); fireEvent.click(screen.getByRole("option", { name: option.label }));
  click("Disney como destino de ida"); await act(async () => resolve(syntheticPlace)); expect(field("leg-0-destination")).toHaveValue("SYNTHETIC_PRIVATE_PENDING");
  next(); bags(); review(); expect(summary("ida").getByText("Zona de destino: Disney")).toBeVisible(); expect(summary("ida").queryByText(syntheticPlace.label)).toBeNull();
});
