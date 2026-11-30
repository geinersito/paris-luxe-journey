import React, { useEffect, useRef, useState } from "react";
import { placesDeadline, type PlaceOption, type PlaceSelection, type PlacesClient } from "./places";

type Props = { id: string; label: string; value: string; placeholder: string; className: string; invalid: boolean; describedBy: string; client: PlacesClient | null; selection?: PlaceSelection; onChange: (text: string) => void; onSelect: (place: PlaceSelection) => void };
export default function PlaceField({ id, label, value, placeholder, className, invalid, describedBy, client, selection, onChange, onSelect }: Props) {
  const [query, setQuery] = useState<string | null>(null), [manual, setManual] = useState(false);
  const [options, setOptions] = useState<PlaceOption[]>([]), [active, setActive] = useState(-1);
  const [status, setStatus] = useState("idle");
  const version = useRef(0), choosing = useRef(false), input = useRef<HTMLInputElement>(null);
  const session = useRef<ReturnType<PlacesClient["start"]>>();
  function close() {
    version.current++; choosing.current = false; session.current = undefined;
    setQuery(null); setOptions([]); setActive(-1); setStatus("idle");
  }
  useEffect(() => {
    const stamp = ++version.current; setOptions([]); setActive(-1);
    if (!client || manual || query === null || query !== value || query.trim().length < 3) {
      session.current = undefined; setStatus("idle"); return;
    }
    setStatus("loading");
    const timer = setTimeout(async () => {
      try {
        session.current ??= client.start();
        const found = await placesDeadline(session.current.suggest(query));
        if (stamp === version.current) { setOptions(found.slice(0, 5)); setStatus(found.length ? "idle" : "empty"); }
      } catch { if (stamp === version.current) { session.current = undefined; setStatus("error"); } }
    }, 250);
    return () => { clearTimeout(timer); version.current++; };
  }, [client, manual, query, value]);
  useEffect(() => () => { version.current++; session.current = undefined; }, []);
  async function choose(option: PlaceOption) {
    if (choosing.current) return;
    choosing.current = true; const stamp = ++version.current; session.current = undefined;
    setOptions([]); setActive(-1); setStatus("selecting");
    try {
      const selected = await placesDeadline(option.select());
      if (stamp === version.current) { close(); onSelect(selected); input.current?.focus(); }
    } catch { if (stamp === version.current) { choosing.current = false; setStatus("error"); } }
  }
  const open = options.length > 0;
  const messages: Record<string, string> = { loading: "Buscando sugerencias… Puedes continuar manualmente.", selecting: "Preparando dirección… Puedes seguir escribiendo.", empty: "No encontramos sugerencias. Puedes continuar manualmente.", error: "No podemos mostrar sugerencias ahora. Conservamos tu texto; continúa manualmente." };
  return <div onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node)) close(); }}>
    <label htmlFor={id} className="text-sm font-semibold">{label}</label>
    <input ref={input} id={id} name={id} type="text" required maxLength={180} autoComplete="off" role={client ? "combobox" : undefined} aria-autocomplete={client ? "list" : undefined} aria-expanded={client ? open : undefined} aria-controls={open ? `${id}-places` : undefined} aria-activedescendant={open && active >= 0 ? `${id}-place-${active}` : undefined} aria-busy={status === "loading" || status === "selecting"} value={value} placeholder={placeholder} className={className} aria-invalid={invalid} aria-describedby={`${describedBy} ${id}-places-status${client ? ` ${id}-places-notice` : ""}`} onChange={event => { version.current++; choosing.current = false; setOptions([]); setActive(-1); onChange(event.target.value); setQuery(event.target.value); }} onKeyDown={event => {
      if (event.key === "Escape") { event.preventDefault(); close(); }
      if (open && ["ArrowDown", "ArrowUp"].includes(event.key)) { event.preventDefault(); setActive(previous => previous < 0 ? (event.key === "ArrowDown" ? 0 : options.length - 1) : (previous + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length); }
      if (event.key === "Enter" && open && active >= 0) { event.preventDefault(); void choose(options[active]); }
    }} />
    {client && <p id={`${id}-places-notice`} className="mt-2 text-xs text-muted-foreground">{client.attribution === "Google Maps" ? "Al buscar, este texto se envía a Google Maps. También puedes introducirlo manualmente." : "Sugerencias sintéticas locales; sin conexión a Google."}</p>}
    <p id={`${id}-places-status`} role="status" className="mt-1 text-xs text-muted-foreground">{messages[status]}</p>
    {open && <ul id={`${id}-places`} role="listbox" aria-label={`Sugerencias: ${label}`} className="mt-2 overflow-hidden rounded-lg border border-border bg-card">
      {options.map((option, i) => <li key={option.id} role="presentation"><button id={`${id}-place-${i}`} type="button" role="option" aria-selected={active === i} tabIndex={-1} onPointerDown={event => event.preventDefault()} onClick={() => void choose(option)} className="min-h-12 w-full break-words px-3 py-3 text-left text-sm hover:bg-muted aria-selected:bg-muted">{option.label}</button></li>)}
    </ul>}
    {(open || selection) && <p translate="no" className="mt-2 whitespace-nowrap font-sans text-xs font-normal text-foreground">{selection?.source === "google" ? "Google Maps" : client?.attribution ?? "Sugerencias simuladas"}</p>}
    {client && <button type="button" onClick={() => { const next = !manual; close(); setManual(next); if (!next) setQuery(value); input.current?.focus(); }} className="mt-2 min-h-11 text-left text-xs underline underline-offset-4">{manual ? "Buscar sugerencias" : "No encuentro mi alojamiento. Introducir manualmente."}</button>}
  </div>;
}
