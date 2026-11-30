import React from "react";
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
  expect(screen.getByText(/Solicitud sin enviar/)).toBeVisible();
  expect(screen.queryByRole("button", { name: /WhatsApp|Enviar/ })).toBeNull();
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
  expect(fetch).not.toHaveBeenCalled();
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
  set("leg-0-destination", "SINTÉTICO · 22 rue Exemple"); expect(field("leg-0-flight-number")).toBeNull(); next(); bags(); review();
  expect(summary("ida").queryByText(/Número de vuelo/)).toBeNull(); expect(screen.getByText(/Solicitud sin enviar/)).toBeVisible();
});
