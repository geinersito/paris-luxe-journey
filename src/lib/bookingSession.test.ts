import { beforeEach, describe, expect, it } from "vitest";
import {
  BOOKING_SESSION_KEY,
  loadBookingSession,
  saveBookingSession,
  sanitizeBookingData,
} from "./bookingSession";

const privateAddress =
  "SYNTHETIQUE_PRIVEE_262 — 99 voie fictive, appartement Z";
const intent = {
  pickup: "ORY",
  dropoff: "DISNEY",
  passengers: 2,
  date: "2026-12-20",
  time: "15:30",
};
beforeEach(() => sessionStorage.clear());

describe("public booking session projection", () => {
  it.each(["pickup", "dropoff"])(
    "refuses private %s and clears any previous snapshot",
    (field) => {
      saveBookingSession({ bookingData: intent, estimatedPrice: 100 });
      saveBookingSession({
        bookingData: { ...intent, [field]: privateAddress },
        estimatedPrice: 100,
      });
      expect(loadBookingSession()).toBeNull();
      expect(sessionStorage.getItem(BOOKING_SESSION_KEY)).toBeNull();
    },
  );
  it.each(["pickup", "dropoff", "pickupLocationName", "dropoffLocationName"])(
    "never restores a private legacy %s",
    (field) => {
      sessionStorage.setItem(
        BOOKING_SESSION_KEY,
        JSON.stringify({
          bookingData: { ...intent, [field]: privateAddress },
          estimatedPrice: 100,
          luggageSurcharge: 0,
          savedAt: Date.now(),
        }),
      );
      expect(JSON.stringify(loadBookingSession())).not.toContain(
        "SYNTHETIQUE_PRIVEE_262",
      );
      expect(sessionStorage.getItem(BOOKING_SESSION_KEY) ?? "").not.toContain(
        "SYNTHETIQUE_PRIVEE_262",
      );
    },
  );
  it("omits names, contact and free metadata, preserving validated intent and TTL", () => {
    const bookingData = {
      ...intent,
      pickupLocationName: privateAddress,
      dropoffLocationName: privateAddress,
      tourName: privateAddress,
      vehicleType: privateAddress,
      flight_number: privateAddress,
      pickupLocationId: privateAddress,
      passengerInfo: { fullName: privateAddress },
      address_details: privateAddress,
    };
    saveBookingSession({ bookingData, estimatedPrice: 100 });
    const original = JSON.parse(sessionStorage.getItem(BOOKING_SESSION_KEY)!);
    const restored = loadBookingSession()!;
    expect(restored.bookingData).toEqual(intent);
    expect(restored.savedAt).toBe(original.savedAt);
    expect(sessionStorage.getItem(BOOKING_SESSION_KEY)).not.toContain(
      "SYNTHETIQUE_PRIVEE_262",
    );
  });
  it.each(["ORY", "orly", "PAR", "DLP", "disneyland", "VRS"])(
    "accepts exact known public code %s only",
    (pickup) => {
      expect(sanitizeBookingData({ ...intent, pickup })?.pickup).toBe(pickup);
      expect(
        sanitizeBookingData({
          ...intent,
          pickup: `99 rue ${pickup}, appartement Z`,
        }),
      ).toBeNull();
    },
  );
  it("drops malformed scalar values and retains valid identifiers/flight", () => {
    const id = "00000000-0000-4000-8000-000000000001";
    const projected = sanitizeBookingData({
      ...intent,
      passengers: privateAddress,
      date: privateAddress,
      time: "25:99",
      largeLuggageCount: -1,
      smallLuggageCount: Infinity,
      basePrice: NaN,
      pickupLocationId: id,
      flight_number: "ZZ1234",
    })!;
    expect(projected).toEqual({
      pickup: "ORY",
      dropoff: "DISNEY",
      pickupLocationId: id,
      flight_number: "ZZ1234",
    });
  });
});
