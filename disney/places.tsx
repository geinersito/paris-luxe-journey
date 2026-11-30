export type AirportCode = "ORY" | "CDG" | "BVA";
export type PlaceSelection = { id: string; label: string; address: string; source: "google" | "synthetic"; airport?: AirportCode };
export type PlaceOption = { id: string; label: string; select: () => Promise<PlaceSelection> };
export type PlacesClient = { attribution: "Google Maps" | "Sugerencias simuladas"; start: () => { suggest: (input: string) => Promise<PlaceOption[]> } };
type Config = { approved: boolean; key: string; airports: Record<AirportCode, string> };
type Text = { toString: () => string };
type Prediction = { placeId: string; text: Text; mainText?: Text | null; toPlace: () => { formattedAddress?: string; fetchFields: (request: { fields: string[] }) => Promise<unknown> } };
export type PlacesLibrary = { AutocompleteSessionToken: new () => object; AutocompleteSuggestion: { fetchAutocompleteSuggestions: (request: { input: string; language: string; region: string; locationBias: { south: number; west: number; north: number; east: number }; sessionToken: object }) => Promise<{ suggestions: { placePrediction?: Prediction }[] }> } };
export function placesConfig(env: Record<string, string | undefined>): Config {
  return { approved: env.DISNEY_PUBLIC_PLACES_ENABLED === "true", key: env.DISNEY_PUBLIC_PLACES_KEY?.trim() ?? "", airports: { ORY: env.DISNEY_PUBLIC_PLACES_ORY_ID ?? "", CDG: env.DISNEY_PUBLIC_PLACES_CDG_ID ?? "", BVA: env.DISNEY_PUBLIC_PLACES_BVA_ID ?? "" } };
}
export function placesEnabled(config: Config) {
  const ids = Object.values(config.airports);
  return config.approved && /^[A-Za-z0-9_-]{16,200}$/.test(config.key) && ids.every(id => /^[A-Za-z0-9_-]{3,200}$/.test(id)) && new Set(ids).size === 3;
}
const unavailable = () => new Error("DISNEY_PLACES_UNAVAILABLE");
export async function placesDeadline<T>(work: Promise<T>): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try { return await Promise.race([work, new Promise<never>((_, reject) => { timer = setTimeout(() => reject(unavailable()), 8000); })]); }
  catch { throw unavailable(); }
  finally { clearTimeout(timer); }
}
let sdk: Promise<PlacesLibrary> | undefined;
let sdkKey = "";
function loadPlaces(key: string): Promise<PlacesLibrary> {
  if (sdk) return key === sdkKey ? sdk : Promise.reject(unavailable());
  type MapsWindow = Window & { google?: { maps: { importLibrary: (name: string) => Promise<PlacesLibrary> } }; __disneyPlacesReady?: () => void };
  const target = window as MapsWindow;
  // Do not inherit an SDK/key loaded by the legacy application.
  if (target.google || document.getElementById("disney-places-sdk")) return Promise.reject(unavailable());
  sdkKey = key;
  sdk = new Promise<PlacesLibrary>((resolve, reject) => {
    const script = document.createElement("script"); script.id = "disney-places-sdk"; script.async = true;
    let settled = false;
    const fail = () => { if (settled) return; settled = true; clearTimeout(timer); delete target.__disneyPlacesReady; script.remove(); reject(unavailable()); };
    const timer = setTimeout(fail, 8000);
    target.__disneyPlacesReady = () => {
      if (settled) return;
      const library = target.google?.maps.importLibrary("places");
      if (!library) { fail(); return; }
      library.then(value => { if (settled) return; settled = true; clearTimeout(timer); delete target.__disneyPlacesReady; resolve(value); }, fail);
    };
    const url = new URL("https://maps.googleapis.com/maps/api/js");
    url.search = new URLSearchParams({ key, v: "quarterly", loading: "async", callback: "__disneyPlacesReady", language: "es", region: "fr", auth_referrer_policy: "origin" }).toString();
    script.src = url.toString(); script.onerror = fail; document.head.appendChild(script);
  }).catch(() => { sdk = undefined; throw unavailable(); });
  return sdk;
}
const clean = (value: string) => {
  const text = value.trim();
  if (!text || text.length > 180 || /\p{Cc}/u.test(text)) throw unavailable();
  return text;
};
export function createGooglePlaces(config: Config, load: (key: string) => Promise<PlacesLibrary> = loadPlaces): PlacesClient | null {
  if (!placesEnabled(config)) return null;
  return { attribution: "Google Maps", start() {
    let context: Promise<{ api: PlacesLibrary; token: object }> | undefined;
    return { async suggest(input) {
      const text = clean(input); if (text.length < 3) return [];
      context ??= placesDeadline(load(config.key)).then(api => ({ api, token: new api.AutocompleteSessionToken() }));
      const { api, token } = await context;
      const response = await placesDeadline(api.AutocompleteSuggestion.fetchAutocompleteSuggestions({ input: text, language: "es", region: "fr", locationBias: { south: 48.1, west: 1.4, north: 49.25, east: 3.6 }, sessionToken: token }));
      return response.suggestions.flatMap(({ placePrediction: prediction }) => {
        if (!prediction) return [];
        let label: string; try { label = clean(prediction.text.toString()); } catch { return []; }
        return [{ id: prediction.placeId, label, async select() {
          const place = prediction.toPlace();
          await placesDeadline(place.fetchFields({ fields: ["formattedAddress"] }));
          const address = clean(place.formattedAddress ?? ""), name = prediction.mainText?.toString().trim();
          const selected = clean(name && !address.toLowerCase().includes(name.toLowerCase()) ? `${name}, ${address}` : address);
          const airport = (Object.keys(config.airports) as AirportCode[]).find(code => config.airports[code] === prediction.placeId);
          return { id: prediction.placeId, label: selected, address, source: "google" as const, airport };
        } }];
      }).slice(0, 5);
    } };
  } };
}
// No key, flag or airport IDs are supplied by this task. Runtime stays manual.
export function configuredPlaces() {
  return createGooglePlaces(placesConfig((import.meta as ImportMeta & { env?: Record<string, string> }).env ?? {}));
}
