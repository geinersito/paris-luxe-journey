import React, { useState } from "react";
import type { LocalLeg } from "./review";
import { buildDisneyWhatsApp } from "./whatsapp";

export type WhatsAppOpener = (url: string) => void;
export function WhatsAppPrivacy() {
  return <p id="whatsapp-privacy" className="mb-4 text-xs leading-relaxed text-muted-foreground">
    Paris Elite Services utilizará la ficha para atender tu consulta. Las direcciones exactas se concretarán en el chat.
    Al continuar, WhatsApp recibirá los demás datos del traslado en un enlace que puede quedar en el historial. <a href="https://eliteparistransfer.com/es/privacy" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Privacidad</a>.
  </p>;
}
const openWindow: WhatsAppOpener = url => { window.open(url, "_blank", "noopener,noreferrer"); };
export function WhatsAppAction({ legs, open = openWindow }: { legs: readonly LocalLeg[]; open?: WhatsAppOpener }) {
  const [status, setStatus] = useState<"idle" | "requested" | "error">("idle");
  function continueToWhatsApp() {
    try {
      // Only this explicit synchronous gesture constructs the URL. No prebuilt href or tracking.
      const { url } = buildDisneyWhatsApp(legs);
      open(url);
      // noopener may return null even when opened: never infer delivery or popup success.
      setStatus("requested");
    } catch { setStatus("error"); }
  }
  return <div className="space-y-3">
    <WhatsAppPrivacy />
    <button type="button" onClick={continueToWhatsApp} aria-describedby="whatsapp-privacy whatsapp-help" className="min-h-12 w-full rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">Continuar por WhatsApp</button>
    <p id="whatsapp-help" className="text-sm leading-relaxed text-muted-foreground">Revisa el mensaje y pulsa Enviar dentro de WhatsApp. Te confirmaremos disponibilidad y precio personalmente.</p>
    {status === "requested" && <p role="status" className="text-sm leading-relaxed text-muted-foreground">Si WhatsApp no se abre o pide iniciar sesión, vuelve y reintenta con el mismo botón. Tu borrador permanece aquí mientras no recargues o cierres esta página.</p>}
    {status === "error" && <p role="alert" className="text-sm text-destructive">No se ha podido continuar por WhatsApp. Tus datos siguen aquí; revísalos y reintenta.</p>}
  </div>;
}
