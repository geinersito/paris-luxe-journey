import React from "react";
import type { FamilyLeg } from "../src/types/familyBooking";

export type Baggage = Pick<FamilyLeg["baggage"], "large" | "cabin" | "backpacks" | "foldableStrollers" | "nonFoldableStrollers">;
export const newBaggage = (): Baggage => ({ large: null, cabin: null, backpacks: null, foldableStrollers: null, nonFoldableStrollers: null });
export const baggageLabels = [
  ["large", "Maletas grandes"], ["cabin", "Maletas de cabina"], ["backpacks", "Mochilas"],
  ["foldableStrollers", "Carritos plegables"], ["nonFoldableStrollers", "Carritos no plegables"],
] as const;

export function BaggageFields({ value, onChange, prefix = "ida" }: { value: Baggage; onChange: (value: Baggage) => void; prefix?: string }) {
  return <div className="space-y-4">
    <p className="text-sm leading-relaxed text-muted-foreground">Indica lo que lleváis. Si aún no lo sabes, déjalo por confirmar; elige 0 cuando no llevéis ese tipo de equipaje.</p>
    {baggageLabels.map(([key, label]) => <label key={key} className="block font-semibold" htmlFor={`${prefix}-${key}`}>{label}
      <select id={`${prefix}-${key}`} value={value[key] ?? ""} onChange={event => onChange({ ...value, [key]: event.target.value === "" ? null : Number(event.target.value) })} className="mt-2 min-h-12 w-full min-w-0 rounded-lg border border-border bg-background px-3 text-base font-normal">
        <option value="">Por confirmar</option>
        {Array.from({ length: 21 }, (_, count) => <option key={count} value={count}>{count}</option>)}
      </select>
    </label>)}
    <p className="text-sm leading-relaxed text-muted-foreground">Capacidad y espacio para equipaje sujetos a confirmación personal. Esta vista admite hasta 20 unidades por campo; no indica capacidad de un vehículo.</p>
  </div>;
}
