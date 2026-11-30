import React from "react";
import "@testing-library/jest-dom/vitest";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import TripScreen from "../disney/form";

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
  const first = render(<TripScreen />); fillTrip(); next(); bags(); review(); first.unmount();
  render(<TripScreen />);
  expect(field("leg-0-destination")).toHaveValue("");
  expect(screen.queryByText("SYNTHETIC_PRIVATE_ADDRESS")).toBeNull();
  expect(sessionStorage.getItem("plj.booking.snapshot.v1")).toBe("{");
  expect(localStorage.getItem("paris_luxe_booking_data")).toBe("SYNTHETIC_PRIVATE_ADDRESS");
  expect(sessionStorage.length).toBe(1); expect(localStorage.length).toBe(1);
  expect(fetch).not.toHaveBeenCalled();
});
