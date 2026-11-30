import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useBookingPrice } from "./useBookingPrice";

vi.mock("@/lib/supabaseClient", () => ({ supabase: {} }));
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it("does not log private synthetic route inputs during the unchanged calculation", async () => {
  const marker = "SYNTHETIQUE_PRIVEE_262";
  const spies = ["log", "warn", "error"].map((method) =>
    vi.spyOn(console, method as "log").mockImplementation(() => {}),
  );
  const { result } = renderHook(() => useBookingPrice());
  await act(async () => {
    await result.current.calculatePrice(
      `${marker} — 99 voie fictive`,
      "ORY",
      2,
    );
  });
  expect(JSON.stringify(spies.flatMap((spy) => spy.mock.calls))).not.toContain(
    marker,
  );
  expect(Number.isFinite(result.current.price)).toBe(true);
});
