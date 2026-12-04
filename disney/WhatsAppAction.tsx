import React, { useState } from "react";
import type { LocalLeg } from "./review";
import { buildDisneyWhatsApp } from "./whatsapp";

export type WhatsAppOpener = (url: string) => void;
export function WhatsAppPrivacy() {
  return <p id="whatsapp-privacy" className="mb-4 text-xs leading-relaxed text-muted-foreground">
    Paris Elite Services utilizará la ficha para atender tu consulta. Las direcciones exactas se concretarán en el chat.
    Al continuar, WhatsApp recibirá los demás datos del traslado en un enlace que puede quedar en el historial. <a href="#privacidad-disney" className="underline underline-offset-4">Privacidad</a>.
  </p>;
}
export function DisneyPrivacyNotice() {
  return <section aria-labelledby="privacidad-disney" className="space-y-4 rounded-2xl border border-border bg-card p-5 text-sm leading-relaxed sm:p-7 lg:col-span-2">
    <h2 id="privacidad-disney" tabIndex={-1} className="scroll-mt-6 font-display text-2xl text-secondary">Privacidad de tu solicitud Disney</h2>
    <p className="rounded-lg border border-border bg-muted p-3"><strong>Borrador para revisión.</strong> Pendiente de completar y validar antes de publicar; no constituye un aviso definitivo.</p>
    <h3 className="font-semibold">Responsable y contacto</h3>
    <p>Paris Elite Services es la marca del servicio. [Pendiente: nombre legal del responsable y domicilio profesional]. Contacto de privacidad: <a href="mailto:info@eliteparistransfer.com" className="underline underline-offset-4">info@eliteparistransfer.com</a>. Teléfono: +33 6 68 25 11 02.</p>
    <h3 className="font-semibold">Para qué utilizamos los datos</h3>
    <p>Atender tu consulta de traslado y preparar una cotización. Base jurídica prevista, pendiente de validación: las medidas precontractuales necesarias que solicitas. La consulta no crea una reserva ni confirma disponibilidad o precio. Otros usos requieren su propia información y base jurídica.</p>
    <h3 className="font-semibold">Datos necesarios y opcionales</h3>
    <p>El trayecto o sus zonas, fecha y hora de recogida y viajeros permiten preparar la ficha. Sin los datos obligatorios no podrás continuar. El vuelo es opcional; puedes dejar por confirmar los detalles que aún no conozcas, incluido el equipaje.</p>
    <p>Si necesitas que aportemos un dispositivo infantil, puedes indicar la edad para prepararlo. No pedimos nombres ni fechas de nacimiento de menores.</p>
    <h3 className="font-semibold">Borrador y apertura de WhatsApp</h3>
    <p>El borrador permanece solo en esta página mientras esté abierta. Se pierde al recargar o cerrar; no se guarda para recuperarlo después. Esta versión no utiliza cuentas de cliente, pagos online ni seguimiento de tu navegación. Google está desactivado y no recibe búsquedas.</p>
    <p>Al pulsar «Continuar por WhatsApp», la ficha se transmite a WhatsApp mediante un enlace, incluso si después no la envías. Puede quedar en historiales y registros de terceros. El enlace excluye direcciones exactas y textos libres de alojamientos; podrás concretarlos en la conversación.</p>
    <p>Para enviar la consulta, debes pulsar Enviar dentro de WhatsApp; el negocio podrá ver el mensaje y los datos que ese servicio muestre de tu cuenta. Abrir la conversación no acredita envío ni recepción.</p>
    <h3 className="font-semibold">Destinatarios y conservación</h3>
    <p>La consulta se dirige al personal autorizado de Paris Elite Services y utiliza WhatsApp como canal. [Pendiente: identificar las entidades y funciones de los proveedores, posibles transferencias internacionales y garantías aplicables, y registros técnicos del alojamiento].</p>
    <p>El borrador local y los mensajes enviados tienen una conservación distinta. Propuesta pendiente de aprobación: seis meses para consultas y chats sin reserva. No es un plazo aprobado ni aplicado por este formulario. [Pendiente: verificar copias de seguridad y su limpieza; definir los plazos o criterios para servicios contratados y obligaciones documentales].</p>
    <h3 className="font-semibold">Tus derechos</h3>
    <p>Puedes solicitar acceso, rectificación, supresión y limitación; también portabilidad u oposición cuando corresponda, mediante el contacto de privacidad indicado. Puedes presentar una reclamación ante la <a href="https://www.cnil.fr/fr/adresser-une-plainte" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">CNIL</a>.</p>
    <a href="#form-title" className="inline-block min-h-11 py-3 font-semibold underline underline-offset-4">Volver al formulario</a>
  </section>;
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
