import { z } from "zod";

export const BOOKING_SESSION_KEY = "plj.booking.snapshot.v1";
export const BOOKING_SESSION_TTL_MS = 30 * 60 * 1000;

type BookingScalar = string | number | boolean | null;
type SessionBookingData = Record<string, BookingScalar>;

// Exact public codes already used by routeMapping/fallbacks; never match address substrings.
const PUBLIC_POINTS = new Set(
  "CDG ORY ORLY BVA LBG PAR PARIS GDN GDL GDE GDM GSL DLP DISNEY DISNEYLAND VRS VERSAILLES LVR EIF ARC".split(
    " ",
  ),
);
export const publicBookingLocation = (value: unknown): string | null =>
  typeof value === "string" && PUBLIC_POINTS.has(value.toUpperCase())
    ? value
    : null;
const count = z.number().int().safe().nonnegative();
const amount = z.number().finite().nonnegative();
const date = z.string().date();
const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);
const uuid = z.string().uuid();
const fields = {
  passengers: count.positive(),
  largeLuggageCount: count,
  smallLuggageCount: count,
  luggageSurcharge: amount,
  basePrice: amount,
  date,
  time,
  returnDate: date,
  returnTime: time,
  tripType: z.enum(["one_way", "round_trip"]),
  pickupLocationId: uuid,
  dropoffLocationId: uuid,
  flight_number: z.string().regex(/^(?:[A-Z0-9]{2}|[A-Z]{3})\d{1,4}[A-Z]?$/),
};

export interface BookingSessionSnapshot {
  bookingData: SessionBookingData;
  estimatedPrice: number;
  luggageSurcharge: number;
  savedAt: number;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

/** Only the public, format-validated projection may enter session/history. */
export const sanitizeBookingData = (
  value: unknown,
): SessionBookingData | null => {
  if (!isRecord(value)) return null;
  const pickup = publicBookingLocation(value.pickup);
  const dropoff = publicBookingLocation(value.dropoff);
  if (!pickup || !dropoff) return null;
  const sanitized: SessionBookingData = { pickup, dropoff };
  for (const [key, schema] of Object.entries(fields)) {
    const parsed = schema.safeParse(value[key]);
    if (parsed.success) sanitized[key] = parsed.data;
  }
  return sanitized;
};

const toFiniteNumber = (value: unknown): number | null => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

export const saveBookingSession = (payload: {
  bookingData: unknown;
  estimatedPrice: number;
  luggageSurcharge?: number;
}): void => {
  if (typeof window === "undefined") {
    return;
  }

  const bookingData = sanitizeBookingData(payload.bookingData);
  const estimatedPrice = toFiniteNumber(payload.estimatedPrice);
  if (!bookingData || estimatedPrice === null) {
    clearBookingSession(); // Do not leave a previous journey behind after refusing a private one.
    return;
  }

  const luggageSurcharge = toFiniteNumber(payload.luggageSurcharge ?? 0) ?? 0;

  const snapshot: BookingSessionSnapshot = {
    bookingData,
    estimatedPrice,
    luggageSurcharge,
    savedAt: Date.now(),
  };

  window.sessionStorage.setItem(BOOKING_SESSION_KEY, JSON.stringify(snapshot));
};

export const loadBookingSession = (): BookingSessionSnapshot | null => {
  if (typeof window === "undefined") {
    return null;
  }

  const raw = window.sessionStorage.getItem(BOOKING_SESSION_KEY);
  if (!raw) {
    return null;
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) {
      clearBookingSession();
      return null;
    }

    const bookingData = sanitizeBookingData(parsed.bookingData);
    const estimatedPrice = toFiniteNumber(parsed.estimatedPrice);
    const luggageSurcharge = toFiniteNumber(parsed.luggageSurcharge);
    const savedAt = toFiniteNumber(parsed.savedAt);

    if (
      !bookingData ||
      estimatedPrice === null ||
      luggageSurcharge === null ||
      savedAt === null
    ) {
      clearBookingSession();
      return null;
    }

    if (savedAt > Date.now() || Date.now() - savedAt > BOOKING_SESSION_TTL_MS) {
      clearBookingSession();
      return null;
    }

    const snapshot = { bookingData, estimatedPrice, luggageSurcharge, savedAt };
    // Remove legacy extra/private fields without renewing the original TTL.
    const safeRaw = JSON.stringify(snapshot);
    if (raw !== safeRaw)
      window.sessionStorage.setItem(BOOKING_SESSION_KEY, safeRaw);
    return snapshot;
  } catch {
    clearBookingSession();
    return null;
  }
};

export const clearBookingSession = (): void => {
  if (typeof window === "undefined") {
    return;
  }

  window.sessionStorage.removeItem(BOOKING_SESSION_KEY);
};
