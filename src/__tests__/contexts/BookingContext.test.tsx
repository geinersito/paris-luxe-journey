import { vi } from "vitest";
import {
  render,
  screen,
  waitFor,
  act,
  renderHook,
} from "@testing-library/react";
import { BookingProvider, useBooking } from "@/contexts/BookingContext";
import {
  saveBookingSession,
  loadBookingSession,
  BOOKING_SESSION_KEY,
  BOOKING_SESSION_TTL_MS,
} from "@/lib/bookingSession";
import { useBookingPrice } from "@/hooks/booking/useBookingPrice";

// Mock LanguageContext FIRST (before BookingContext imports it)
vi.mock("@/contexts/LanguageContext", () => ({
  useLanguage: vi.fn(() => ({
    t: {
      common: { error: "Error" },
      booking: {
        errors: {
          selectLocations: "Please select locations",
          networkError: "Network error occurred",
        },
      },
    },
    language: "en",
    setLanguage: vi.fn(),
  })),
}));

// Mock useToast
vi.mock("@/hooks/use-toast", () => ({
  useToast: vi.fn(() => ({
    toast: vi.fn(),
  })),
}));

// Mock the pricing hook used internally by BookingContext
vi.mock("@/hooks/booking/useBookingPrice", () => ({
  useBookingPrice: vi.fn(),
}));

const mockCalculatePrice = vi.fn();

// Test component to access context
const TestComponent = () => {
  const {
    bookingData,
    estimatedPrice,
    updateBookingData,
    validatePriceWithBackend,
  } = useBooking();

  return (
    <div>
      <div data-testid="booking-data">{JSON.stringify(bookingData)}</div>
      <div data-testid="estimated-price">{estimatedPrice}</div>
      <button
        data-testid="update-button"
        onClick={() =>
          updateBookingData({
            pickup: "Paris",
            dropoff: "CDG Airport",
            passengers: 2,
          })
        }
      >
        Update
      </button>
      <button
        data-testid="validate-button"
        onClick={() => validatePriceWithBackend()}
      >
        Validate
      </button>
    </div>
  );
};

describe("BookingContext", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    sessionStorage.clear();
    (useBookingPrice as ReturnType<typeof vi.fn>).mockReturnValue({
      price: 0,
      basePrice: 0,
      passengerSurcharge: 0,
      luggageSurcharge: 0,
      distance: 0,
      calculatePrice: mockCalculatePrice,
      handleDistanceCalculated: vi.fn(),
    });
  });

  test("should initialize with empty booking data and zero price", () => {
    render(
      <BookingProvider>
        <TestComponent />
      </BookingProvider>,
    );

    expect(screen.getByTestId("booking-data").textContent).toBe("null");
    expect(screen.getByTestId("estimated-price").textContent).toBe("0");
  });

  test("should update booking data and calculate price", async () => {
    mockCalculatePrice.mockResolvedValue(100);

    render(
      <BookingProvider>
        <TestComponent />
      </BookingProvider>,
    );

    act(() => {
      screen.getByTestId("update-button").click();
    });

    await waitFor(() => {
      expect(screen.getByTestId("estimated-price").textContent).toBe("100");
    });

    expect(screen.getByTestId("booking-data").textContent).toContain("Paris");
    expect(screen.getByTestId("booking-data").textContent).toContain(
      "CDG Airport",
    );
  });

  test("should validate price with backend and detect discrepancies", async () => {
    // First call (updateBookingData) returns 100; second call (validatePriceWithBackend) returns 110
    mockCalculatePrice.mockResolvedValueOnce(100).mockResolvedValueOnce(110);

    const { result } = renderHook(() => useBooking(), {
      wrapper: BookingProvider,
    });

    await act(async () => {
      await result.current.updateBookingData({
        pickup: "Paris",
        dropoff: "CDG Airport",
        passengers: 2,
      });
    });

    // Price set by updateBookingData
    expect(result.current.estimatedPrice).toBe(100);

    let isValid;
    await act(async () => {
      isValid = await result.current.validatePriceWithBackend();
    });

    // Backend returned different price → discrepancy detected
    expect(isValid).toBe(false);
    // Price updated to backend value
    expect(result.current.estimatedPrice).toBe(110);
  });

  test("should handle network errors during price validation", async () => {
    // First call succeeds (updateBookingData), second throws a network error
    mockCalculatePrice
      .mockResolvedValueOnce(100)
      .mockRejectedValueOnce(new Error("network connection error"));

    const { result } = renderHook(() => useBooking(), {
      wrapper: BookingProvider,
    });

    await act(async () => {
      await result.current.updateBookingData({
        pickup: "Paris",
        dropoff: "CDG Airport",
        passengers: 2,
      });
    });

    let isValid;
    await act(async () => {
      isValid = await result.current.validatePriceWithBackend();
    });

    // Validation failed due to network error
    expect(isValid).toBe(false);
    // Price unchanged after failed validation
    expect(result.current.estimatedPrice).toBe(100);
  });
  const intent = {
    pickup: "ORY",
    dropoff: "DISNEY",
    passengers: 2,
    date: "2026-12-20",
    time: "15:30",
    basePrice: 100,
  };
  const contact = {
    fullName: "SYNTHETIC_CANARY",
    email: "qa@example.invalid",
    phone: "0000000000",
    flightNumber: "ZZ1234",
    specialInstructions: "SYNTHETIC_CANARY",
  };

  test("retires legacy contact copies while retaining unrelated storage", () => {
    localStorage.setItem("paris_luxe_booking_data", JSON.stringify(contact));
    sessionStorage.setItem("payment_bookingData", JSON.stringify(contact));
    sessionStorage.setItem("payment_estimatedPrice", "100");
    localStorage.setItem("unrelated", "keep");
    sessionStorage.setItem("unrelated", "keep");
    renderHook(() => useBooking(), { wrapper: BookingProvider });
    expect(localStorage.getItem("paris_luxe_booking_data")).toBeNull();
    expect(sessionStorage.getItem("payment_bookingData")).toBeNull();
    expect(sessionStorage.getItem("payment_estimatedPrice")).toBeNull();
    expect(localStorage.getItem("unrelated")).toBe("keep");
    expect(sessionStorage.getItem("unrelated")).toBe("keep");
  });

  test("keeps contact in memory and restores only intent after remount", async () => {
    const hook = renderHook(() => useBooking(), { wrapper: BookingProvider });
    await act(async () => {
      await hook.result.current.updateBookingData(intent);
      hook.result.current.setPassengerDraft(contact);
      saveBookingSession({
        bookingData: {
          ...intent,
          passengerInfo: contact,
          address_details: "SYNTHETIC_CANARY",
        },
        estimatedPrice: 100,
      });
    });
    expect(hook.result.current.passengerDraft).toEqual(contact);
    expect(
      JSON.stringify({ ...localStorage, ...sessionStorage }),
    ).not.toContain("SYNTHETIC_CANARY");
    for (const value of [
      contact.fullName,
      contact.email,
      contact.phone,
      contact.specialInstructions,
    ]) {
      expect(
        JSON.stringify({ ...localStorage, ...sessionStorage }),
      ).not.toContain(value);
    }
    hook.unmount();
    const fresh = renderHook(() => useBooking(), { wrapper: BookingProvider });
    expect(fresh.result.current.passengerDraft).toBeNull();
    expect(loadBookingSession()?.bookingData.pickup).toBe("ORY");
  });

  test("completion clears owned draft state and reset discards the memory receipt", async () => {
    const { result } = renderHook(() => useBooking(), {
      wrapper: BookingProvider,
    });
    await act(async () => {
      await result.current.updateBookingData(intent);
      result.current.setPassengerDraft(contact);
    });
    saveBookingSession({ bookingData: intent, estimatedPrice: 100 });
    sessionStorage.setItem("payment_bookingData", "legacy");
    localStorage.setItem("unrelated", "keep");
    act(() =>
      result.current.completeBooking({
        ...intent,
        id: "SYNTHETIC-001",
        total_price: 100,
        large_luggage_count: 1,
        small_luggage_count: 0,
      }),
    );
    expect(result.current.bookingData).toBeNull();
    expect(result.current.estimatedPrice).toBe(0);
    expect(result.current.passengerDraft).toBeNull();
    expect(result.current.receipt?.id).toBe("SYNTHETIC-001");
    expect(loadBookingSession()).toBeNull();
    expect(sessionStorage.getItem("payment_bookingData")).toBeNull();
    expect(localStorage.getItem("unrelated")).toBe("keep");
    await act(async () => {
      await result.current.updateBookingData(intent);
    });
    expect(result.current.receipt).toBeNull();
    act(() => result.current.resetBooking());
    expect(result.current.receipt).toBeNull();
  });

  test("late pricing cannot resurrect a reset booking or its cache", async () => {
    let finish: (price: number) => void;
    mockCalculatePrice.mockReturnValue(
      new Promise<number>((resolve) => {
        finish = resolve;
      }),
    );
    const { result } = renderHook(() => useBooking(), {
      wrapper: BookingProvider,
    });
    let pending: Promise<void>;
    act(() => {
      pending = result.current.updateBookingData({ ...intent, basePrice: 0 });
    });
    act(() => result.current.resetBooking());
    await act(async () => {
      finish(100);
      await pending;
    });
    expect(result.current.bookingData).toBeNull();
    expect(result.current.estimatedPrice).toBe(0);
    expect(localStorage.getItem("paris_luxe_price_cache")).toBeNull();
  });

  test("a different journey discards the previous passenger draft", async () => {
    const { result } = renderHook(() => useBooking(), {
      wrapper: BookingProvider,
    });
    await act(async () => {
      await result.current.updateBookingData(intent);
      result.current.setPassengerDraft(contact);
    });
    await act(async () => {
      await result.current.updateBookingData({ dropoff: "PARIS" });
    });
    expect(result.current.passengerDraft).toBeNull();
  });

  test("snapshot scrubs legacy extras without renewing TTL and rejects invalid dates", () => {
    saveBookingSession({ bookingData: intent, estimatedPrice: 100 });
    const snapshot = JSON.parse(sessionStorage.getItem(BOOKING_SESSION_KEY));
    sessionStorage.setItem(
      BOOKING_SESSION_KEY,
      JSON.stringify({
        ...snapshot,
        bookingData: {
          ...intent,
          passengerInfo: contact,
          address_details: "SYNTHETIC_CANARY",
        },
      }),
    );
    expect(loadBookingSession()?.savedAt).toBe(snapshot.savedAt);
    expect(sessionStorage.getItem(BOOKING_SESSION_KEY)).not.toContain(
      "SYNTHETIC_CANARY",
    );
    for (const savedAt of [
      Date.now() - BOOKING_SESSION_TTL_MS - 1000,
      Date.now() + 60000,
    ]) {
      sessionStorage.setItem(
        BOOKING_SESSION_KEY,
        JSON.stringify({ ...snapshot, savedAt }),
      );
      expect(loadBookingSession()).toBeNull();
    }
    sessionStorage.setItem(BOOKING_SESSION_KEY, "{bad-json");
    expect(loadBookingSession()).toBeNull();
  });
  const privatePoint =
    "SYNTHETIQUE_PRIVEE_262 — 99 voie fictive, appartement Z";
  test.each([privatePoint, "99 rue ORY, appartement Z"])(
    "private route bypasses cache without persisting: %s",
    async (pickup) => {
      mockCalculatePrice.mockResolvedValue(100);
      const { result } = renderHook(() => useBooking(), {
        wrapper: BookingProvider,
      });
      await act(async () => {
        await result.current.calculatePrice(pickup, "ORY", 2);
      });
      await act(async () => {
        await result.current.calculatePrice(pickup, "ORY", 2);
      });
      expect(mockCalculatePrice).toHaveBeenCalledTimes(2);
      expect(localStorage.getItem("paris_luxe_price_cache")).toBeNull();
    },
  );
  test("purges legacy private cache and keeps public cache only within the current mount", async () => {
    mockCalculatePrice.mockResolvedValue(100);
    localStorage.setItem(
      "paris_luxe_price_cache",
      JSON.stringify({ [privatePoint]: { price: 100, timestamp: Date.now() } }),
    );
    localStorage.setItem("unrelated", "keep");
    const first = renderHook(() => useBooking(), { wrapper: BookingProvider });
    expect(localStorage.getItem("paris_luxe_price_cache")).toBeNull();
    for (let i = 0; i < 2; i++)
      await act(async () => {
        await first.result.current.calculatePrice("ORY", "DISNEY", 2);
      });
    expect(mockCalculatePrice).toHaveBeenCalledTimes(1);
    first.unmount();
    const second = renderHook(() => useBooking(), { wrapper: BookingProvider });
    await act(async () => {
      await second.result.current.calculatePrice("ORY", "DISNEY", 2);
    });
    expect(mockCalculatePrice).toHaveBeenCalledTimes(2);
    expect(localStorage.getItem("paris_luxe_price_cache")).toBeNull();
    expect(localStorage.getItem("unrelated")).toBe("keep");
  });
  test("new private memory intent invalidates a previous public snapshot", async () => {
    saveBookingSession({ bookingData: intent, estimatedPrice: 100 });
    const { result } = renderHook(() => useBooking(), {
      wrapper: BookingProvider,
    });
    await act(async () => {
      await result.current.updateBookingData({
        ...intent,
        pickup: privatePoint,
      });
    });
    expect(result.current.bookingData?.pickup).toBe(privatePoint);
    expect(loadBookingSession()).toBeNull();
  });
});
