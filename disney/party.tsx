import React from "react";
import type { FamilyLeg } from "../src/types/familyBooking";

export type Party = Pick<FamilyLeg, "adults" | "children">;
type Child = Party["children"][number];
export const newParty = (): Party => ({ adults: 1, children: [] });
const newChild = (): Child => ({ age: null, restraint: { type: "undetermined", provider: "undetermined" } });
const selectStyle = "mt-2 min-h-12 w-full min-w-0 rounded-lg border border-border bg-background px-3 text-base";

function Counter({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (value: number) => void }) {
  return <div className="flex items-center justify-between gap-4 rounded-lg border border-border p-3">
    <span className="font-semibold">{label}</span>
    <div role="group" aria-label={label} className="flex items-center gap-3">
      <button type="button" aria-label={`Reducir ${label.toLocaleLowerCase("es")}`} disabled={value <= min} onClick={() => onChange(value - 1)} className="min-h-12 min-w-12 rounded-lg border border-border text-xl disabled:opacity-40">−</button>
      <output aria-label={`Número de ${label.toLocaleLowerCase("es")}`} className="min-w-5 text-center font-semibold">{value}</output>
      <button type="button" aria-label={`Añadir ${label.toLocaleLowerCase("es")}`} disabled={value >= max} onClick={() => onChange(value + 1)} className="min-h-12 min-w-12 rounded-lg border border-border text-xl disabled:opacity-40">+</button>
    </div>
  </div>;
}

export function PartyFields({ value, onChange, prefix = "ida" }: { value: Party; onChange: (value: Party) => void; prefix?: string }) {
  function updateChild(index: number, child: Child) {
    if (child.restraint.type === "not_requested") child = { ...child, restraint: { type: "not_requested", provider: "undetermined" } };
    const needsAge = child.restraint.provider === "operator" && ["child_seat", "booster"].includes(child.restraint.type);
    onChange({ ...value, children: value.children.map((old, i) => i === index ? { ...child, age: needsAge ? child.age : null } : old) });
  }
  return <div className="space-y-4">
    <Counter label="Adultos" value={value.adults} min={1} max={8 - value.children.length} onChange={adults => onChange({ ...value, adults })} />
    <Counter label="Menores" value={value.children.length} min={0} max={8 - value.adults} onChange={count => onChange({ ...value, children: Array.from({ length: count }, (_, i) => value.children[i] ?? newChild()) })} />
    <p role="status" className="font-semibold">Total: {value.adults + value.children.length} viajeros</p>
    <p className="text-sm text-muted-foreground">Esta vista admite de 1 a 8 viajeros, con al menos un adulto. La capacidad del vehículo y las sillas se confirmarán personalmente.</p>
    {value.children.map((child, index) => {
      const id = `${prefix}-child-${index}`;
      const needsAge = child.restraint.provider === "operator" && ["child_seat", "booster"].includes(child.restraint.type);
      return <fieldset key={index} className="min-w-0 space-y-3 rounded-lg border border-border p-4">
        <legend className="px-1 font-semibold">Menor {index + 1}</legend>
        <label className="block" htmlFor={`${id}-seat`}>Dispositivo solicitado
          <select id={`${id}-seat`} className={selectStyle} value={child.restraint.type} onChange={event => updateChild(index, { ...child, restraint: { ...child.restraint, type: event.target.value as Child["restraint"]["type"] } })}>
            <option value="undetermined">Por confirmar</option><option value="child_seat">Silla infantil</option><option value="booster">Alzador</option><option value="not_requested">No solicito dispositivo</option>
          </select>
        </label>
        {child.restraint.type !== "not_requested" && <label className="block" htmlFor={`${id}-provider`}>¿Quién aporta el dispositivo?
          <select id={`${id}-provider`} className={selectStyle} value={child.restraint.provider} onChange={event => updateChild(index, { ...child, restraint: { ...child.restraint, provider: event.target.value as Child["restraint"]["provider"] } })}>
            <option value="undetermined">Por confirmar</option><option value="operator">Necesitamos que lo aportéis</option><option value="passenger">Lo llevamos nosotros</option>
          </select>
        </label>}
        {needsAge && <label className="block" htmlFor={`${id}-age`}>Edad para preparar el dispositivo (opcional)
          <select id={`${id}-age`} className={selectStyle} value={child.age ? `${child.age.unit}:${child.age.value}` : ""} onChange={event => {
            const [unit, age] = event.target.value.split(":");
            updateChild(index, { ...child, age: unit ? { unit: unit as "years" | "months", value: Number(age) } : null });
          }}>
            <option value="">Por confirmar</option>
            <optgroup label="Menos de 2 años">{Array.from({ length: 24 }, (_, age) => <option key={age} value={`months:${age}`}>{age} meses</option>)}</optgroup>
            <optgroup label="De 2 a 17 años">{Array.from({ length: 16 }, (_, i) => <option key={i} value={`years:${i + 2}`}>{i + 2} años</option>)}</optgroup>
          </select>
          <span className="mt-2 block text-xs text-muted-foreground">Solo para esta solicitud de silla o alzador. No necesitamos su nombre ni fecha de nacimiento.</span>
        </label>}
      </fieldset>;
    })}
    {!!value.children.length && <p className="text-sm text-muted-foreground">Puedes dejar las dudas por confirmar. No asignamos dispositivos automáticamente según la edad.</p>}
  </div>;
}
