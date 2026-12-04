# Improvements Plan (SSOT)

This file is the canonical backlog for active execution and PR traceability.

Rule: no PR is opened/merged without linking one or more Plan Item IDs and updating this table plus `docs/STATUS.md`.

Detailed product notes can continue in `docs/PLAN_VIVO_MEJORAS_UI.md`, but execution status lives here.

## Legend

- Priority: `P0` (must), `P1` (high), `P2` (nice)
- Status: `TODO` / `DOING` / `DONE` / `BLOCKED` / `DEFERRED`
- Risk:
  - `R0` UI-only
  - `R1` flow/state/routing/persistence
  - `R2` money/checkout

## Plan Items

| ID | Priority | Risk | Area | Description | Status | PR / Commit | Notes / DoD |
|---|---|---|---|---|---|---|---|
| DISNEY-FAST-TRACK-ZONES-10F | P1 | R1 | Disney/WhatsApp | Zonas en el trayecto y regresiones | DOING | `feat/disney-10f-zone-controls` | GO zonas/Drafts 2026-12-04. Selección inline de seis zonas en cada punto, sin nueva etapa/CTA ni dirección exacta obligatoria. Conserva texto privado y permite corregir zona; controles de versión descartan selecciones Google tardías. 61 regresiones sintéticas locales PASS, incluidas las 49 previas. Gates por HEAD/R1/Evidence Pack; sin merge ni mensajes reales. Google desactivado, WA1/F1 intactos, #262/R2 HOLD. |
| DISNEY-FAST-TRACK-ZONES-10E | P1 | R1 | Disney/WhatsApp | Contrato y proyección de zonas | DOING | `feat/disney-10e-commercial-zones` | GO zonas/Drafts 2026-12-04. Enum Disney/París/ORY/CDG/BVA/Otro destino por punto y tramo. Proyección sin direcciones ni contenido Google; validación de enum y coherencia de aeropuerto/vuelo. La revisión local muestra las zonas declaradas; captura pendiente del slice 10f. Gates por HEAD/R1/Evidence Pack; sin merge ni mensajes reales. Google desactivado, WA1/F1 intactos, #262/R2 HOLD. |
| DISNEY-FAST-TRACK-WHATSAPP-10D | P1 | R1 | Disney/WhatsApp | Regresiones y aceptación sintética | DOING | `1e83556` / `feat/disney-10d-whatsapp-acceptance` | Draft autorizada, sin merge. 49 regresiones: destino SSOT, encoding, BVA/ida-vuelta, DST, máximo de viajeros, minimización de canarios, gesto único, null/error/reintento y edición sin falsas confirmaciones. CI Disney existente ejecuta estas pruebas sin cambiar workflows ni permisos. Evidence Pack con ejemplos y QA simulado antes de aceptación. CI/R1/Evidence Pack antes de aceptación; direcciones exactas fuera, destino simulado, sin envíos reales. Google desactivado, WA1/F1 intactos, #262/R2 HOLD. |
| DISNEY-FAST-TRACK-WHATSAPP-10C | P1 | R1 | Disney/WhatsApp | Revisión y aviso conectados | DOING | `7e7aa0d` / `feat/disney-10c-whatsapp-flow` | Draft autorizada, sin merge. Aviso visible antes de introducir datos y antes de abrir el canal; revisión editable con un único Continuar por WhatsApp. Solicitud preparada, sin éxito/acuse automático; direcciones solo locales y por concretar en el chat. Sin alterar navegación ni persistencia. CI/R1/Evidence Pack antes de aceptación; direcciones exactas fuera, destino simulado, sin envíos reales. Google desactivado, WA1/F1 intactos, #262/R2 HOLD. |
| DISNEY-FAST-TRACK-WHATSAPP-10B | P1 | R1 | Disney/WhatsApp | Botón aislado y aviso de privacidad | DOING | `c20a4da` / `feat/disney-10b-whatsapp-action` | Draft autorizada, sin merge. Un CTA síncrono sin href/preload ni seguimiento; noopener/noreferrer, error genérico y reintento sin inferir envío/recepción por popup, null, foco o retorno. Aviso de datos en URL y direcciones por chat. Aún sin montar en el formulario. CI/R1/Evidence Pack antes de aceptación; direcciones exactas fuera, destino simulado, sin envíos reales. Google desactivado, WA1/F1 intactos, #262/R2 HOLD. |
| DISNEY-FAST-TRACK-WHATSAPP-10A | P1 | R1 | Disney/WhatsApp | Generador y minimización | DOING | `488a452` / `feat/disney-10a-whatsapp-message` | Draft autorizada, sin merge. Proyección independiente sin direcciones/POI/IDs/contacto ni extras; ORY/CDG/BVA, vuelo y recogida separados, menores/dispositivos y equipaje. Edad solo para dispositivo del operador, desconocidos explícitos y encoding único. Sin consumidores todavía. CI/R1/Evidence Pack antes de aceptación; direcciones exactas fuera, destino simulado, sin envíos reales. Google desactivado, WA1/F1 intactos, #262/R2 HOLD. |
| DISNEY-FAST-TRACK-PLACES-09E | P1 | R1 | Disney/Places | CSP y referrer preparados, activación bloqueada | DONE | [#288](https://github.com/geinersito/paris-luxe-journey/pull/288) | Cierre efectivo al integrar esta PR tras GO y ambas CI contra main `4d4b01f`. Código preservado; HEAD/árbol final, smoke propio y Evidence Pack en GitHub. Google/WhatsApp sin activar; #262/R2 HOLD, WA1 intacto. |
| DISNEY-FAST-TRACK-PLACES-09D | P1 | R1 | Disney/Places | Regresiones y atribución de ubicaciones | DONE | [#287](https://github.com/geinersito/paris-luxe-journey/pull/287) / `4d4b01f` | Integrada tras GO, HEAD `0922a8d`, ambas CI contra main y padres/árbol verificados. Google desactivado; sin despliegue/activación. #262/R2 HOLD, WA1 intacto. |
| DISNEY-FAST-TRACK-PLACES-09C | P1 | R1 | Disney/Places | Ubicaciones y vuelos independientes | DONE | [#286](https://github.com/geinersito/paris-luxe-journey/pull/286) / `783d716` | Integrada tras GO, HEAD `04eef78`, ambas CI contra main y padres/árbol verificados. Google desactivado; sin despliegue/activación. #262/R2 HOLD, WA1 intacto. |
| DISNEY-FAST-TRACK-PLACES-09B | P1 | R1 | Disney/Places | Campo accesible y entrada manual | DONE | [#285](https://github.com/geinersito/paris-luxe-journey/pull/285) / `87ece86` | Integrada tras GO, HEAD `e02b17e`, ambas CI contra main y padres/árbol verificados. Google desactivado; sin despliegue/activación. #262/R2 HOLD, WA1 intacto. |
| DISNEY-FAST-TRACK-PLACES-09A | P1 | R1 | Disney/Places | Cliente Places New inactivo | DONE | [#284](https://github.com/geinersito/paris-luxe-journey/pull/284) / `cb953cb` | Integrada tras GO, HEAD `f1ca302`, ambas CI contra main y padres/árbol verificados. Google desactivado; sin despliegue/activación. #262/R2 HOLD, WA1 intacto. |
| DISNEY-FAST-TRACK-FLIGHT-08A | P1 | R1 | Disney/local | Captura opcional de vuelo por tramo | DONE | [#282](https://github.com/geinersito/paris-luxe-journey/pull/282) / `608c9a2` | Integrada tras GO del propietario, HEAD `fca1e27`, ambas CI contra main y padres/árbol verificados. Vuelo/recogida separados y limpieza del vuelo asociado; memoria solo. R1 propio sin dispensa legacy; F1/WA1 intactos, #262/R2 HOLD. |
| DISNEY-FAST-TRACK-FLIGHT-08B | P1 | R1 | Disney/local | Revisión de vuelo y regresiones sintéticas | DONE | [#283](https://github.com/geinersito/paris-luxe-journey/pull/283) | Cierre efectivo en main al integrar esta PR tras GO, sync normal con main de #282 y ambas CI contra main. Runtime/tests preservados; 11 regresiones/125 existentes y R1 propio previos conservados. CI exacta/validación consolidada/Evidence Pack en GitHub; no PASS post-merge anticipado. Sin 09/Google/WhatsApp ni despliegue; #262/R2 HOLD. |
| DISNEY-FAST-TRACK-TRAVELLERS-04 | P1 | R1 | Disney/local | Viajeros y dispositivos infantiles | DONE | [#278](https://github.com/geinersito/paris-luxe-journey/pull/278) / `54af2e2` | Integración secuencial con GO del propietario y gates exactos. Conteos y dispositivos/proveedor; edad necesaria opcional y minimizada. Tipos F1 borrados del runtime; R1 propio PASS documentado. Sin envío/Google/storage/pagos o despliegue; #262/R2 HOLD, WA1 intacto. |
| DISNEY-FAST-TRACK-BAGGAGE-05 | P1 | R1 | Disney/local | Equipaje, mochilas y carritos | DONE | [#279](https://github.com/geinersito/paris-luxe-journey/pull/279) / `5040769` | Integración secuencial con GO del propietario y gates exactos. Cantidades por tipo, cero distinto de desconocido y conservación al volver; límite técnico 20, sin prometer capacidad. R1 propio PASS documentado. Sin envío/Google/storage/pagos o despliegue; #262/R2 HOLD, WA1 intacto. |
| DISNEY-FAST-TRACK-ROUNDTRIP-06 | P1 | R1 | Disney/local | Ida/vuelta y revisión local editable | DONE | [#280](https://github.com/geinersito/paris-luxe-journey/pull/280) / `11eb8a0` | Integración secuencial con GO del propietario y gates exactos. Datos propios por tramo, orden temporal civil y revisión editable; quitar vuelta descarta sus datos, sin copiar ida. R1 propio/visual PASS documentado; sin validación DST completa. Sin envío/Google/storage/pagos o despliegue; #262/R2 HOLD, WA1 intacto. |
| DISNEY-FAST-TRACK-REGRESSION-07 | P1 | R0 | Disney/local | Regresiones y CI del recorrido local | DONE | [#281](https://github.com/geinersito/paris-luxe-journey/pull/281) | Integración secuencial con GO del propietario y gates exactos. 5 regresiones sintéticas/CI de todos los TSX y tests; runtime idéntico a 06 por 126 hashes. Cierre efectivo en main al integrar esta PR; evidencia consolidada final en GitHub, sin dispensa legacy/R2. Sin envío/Google/storage/pagos o despliegue; #262/R2 HOLD, WA1 intacto. |
| DISNEY-FAST-TRACK-TRIP-03 | P1 | R1 | Disney/form | Primera pantalla móvil ES de trayecto con validación y revisión solo local | DONE | [#277](https://github.com/geinersito/paris-luxe-journey/pull/277) | Cierre efectivo en main al integrar esta PR, tras GO expreso 01–03 y gates exactos. Manual/ORY/CDG/BVA/fecha/hora/revisión en RAM; sin envío, storage o Google. R1 propio A/B/C/D y 16 comprobaciones previas PASS; evidencia final consolidada en PR, sin dispensar legacy/R2. |
| DISNEY-FAST-TRACK-CI-02 | P1 | R0 | Disney/CI | Build y evidencia automatizados del artefacto independiente sobre HEAD exacto | DONE | [#276](https://github.com/geinersito/paris-luxe-journey/pull/276) / `b8bc02f` | Integrada tras GO; HEAD sincronizado `2a1b11d`, árbol preservado. CI principal y Disney PASS contra main de #275; tipos/lint/build, 7 negativos, CSP, hashes y artefacto 30 días. Sin deploy; #262/R2 y WA1 independientes. |
| DISNEY-FAST-TRACK-ISOLATION-01 | P1 | R1 | Disney/entry | HTML/bootstrap y build propios para el subdominio Disney, sin dependencias financieras | DONE | [#275](https://github.com/geinersito/paris-luxe-journey/pull/275) / `4556b977` | Integrada tras GO; HEAD `0e40e4b` y árbol comprobados, CI principal PASS. R1 entrada A/B/C/D, 7 rechazos, 125 frontend, 18 Deno/tipos/build PASS documentados. Runtime sin legacy, analytics, SW ni storage. Subdominio sin configurar/publicar; F1/WA1 intactos. |
| CUSTOMER-ACQUISITION-DISCOVERY-01 | P0 | R0 | Strategy/Acquisition | Customer Acquisition First consolidado en PLAN v3 | DOING | [#260](https://github.com/geinersito/paris-luxe-journey/pull/260) | Evidencia y export v2 reutilizados; sin nueva investigación general. Kit comercial privado, 0 EUR de publicidad; sin activación comercial ni envíos; contrato F1 aislado en #261. |
| DISNEY-PRICE-SCOPE-01 | P0 | R0 | Pricing scope | Matriz candidata ECO 70 / VAN 80 / VAN XL 100 EUR por ruta/sentido | DOING | [#260](https://github.com/geinersito/paris-luxe-journey/pull/260) | Puerta comercial pendiente: condiciones, capacidad y aceptación antes de tarifas publicables; GO aislado F1 no abre publicación. |
| LEGAL-INTERMEDIATION-SCOPE-01 | P0 | R0 | Legal scope | Checklist jurídico/fiscal/seguros y responsabilidades | TODO | [#260](https://github.com/geinersito/paris-luxe-journey/pull/260) | Validación profesional antes de intermediación; sin contacto autorizado por este PLAN. |
| DISNEY-LANDING-01 | P1 | R1 | Landing | Landing ES Orly First y formulario universal WhatsApp | TODO | [#263 PLAN v4.1](DISNEY_WHATSAPP_FIRST_V4.md) | WA5/WA7 propuestos, sin montar; conservar identidad/idiomas/servicios. Tarifas, CGV, privacidad y capacidad aprobadas antes de publicación. |
| DISNEY-FAMILY-BOOKING-01 | P1 | R2 | Family intake | Proyecto global: cuatro etapas y URL /es/reserva-disney sin login; compatibilidad y ficha normalizada | TODO | [#260](https://github.com/geinersito/paris-luxe-journey/pull/260) | F1 R1 integrado en #261; v4.1 propone prellenado WhatsApp sin contacto/backend ni acuse web; F1 íntegro, draft solo de tramos. F2/F3/F4 completo/F5 aplazados; resto sin GO. Validación servidor/idempotencia futura; email legacy/CGV/publicación HOLD; no ERP/API WhatsApp. |
| DISNEY-FAMILY-BOOKING-01-F1 | P1 | R1 | Types/docs | Subítem F1: contrato familiar declarativo aislado | DONE | [#261](https://github.com/geinersito/paris-luxe-journey/pull/261), merge `d9619dde`, HEAD autorizado `10f998c3` | Contrato intacto; CI #643 PASS; B/C/D PASS, A limpieza legacy FAIL observado con dispensa expresa SOLO F1. Sin consumidores, corrección o activación. R1/SUPERVISOR intactos; sin GO F2–F11. |
| BOOKING-POST-CONFIRMATION-CLEANUP-01 | P0 | R2 | Legacy/privacy | Corrección independiente de limpieza, persistencia, logs e idempotencia del checkout antiguo | DOING | [#262](https://github.com/geinersito/paris-luxe-journey/issues/262); Drafts #266–#274 | HOLD independiente: candidatos sin merge; privacidad sintética favorable, R2 con respuesta perdida FAIL. Plan mínimo R2 propuesto, sin GO de implementación/migraciones. Disney 01–07 tiene GO separado de integración del formulario aislado; no dispensa garantías legacy ni declara producción corregida. |
| DISNEY-FAMILY-BOOKING-01-F2 | P2 | R1 | Compatibility | Exclusiones puras, categorías candidatas o revisión humana | DEFERRED | [#263, anexo F2 íntegro](DISNEY_WHATSAPP_FIRST_V4.md#anexo-histórico--f2-conservado-íntegro-y-aplazado) | WhatsApp First aplaza automatización; GO separado pendiente, sin código ni integración. No capacidad/precios inventados; dispensa F1 no cubre F2. |
| DISNEY-WHATSAPP-FIRST-PLAN-01 | P0 | R0 | Strategy/docs | PLAN v4.1 Zero Friction: formulario sin contacto → un CTA/prellenado → envío cliente → confirmación humana | DOING | [Borrador #263](https://github.com/geinersito/paris-luxe-journey/pull/263); [PLAN](DISNEY_WHATSAPP_FIRST_V4.md) | Diseño de privacidad revisado: favorable para WA1 puro/sintético tras aceptación de riesgo URL/GO del propietario; campos justificados y direcciones privadas excluidas. Captura real/aviso completo/QA pendientes. Sin implementación, merge, comunicaciones o publicación; #262 P0 abierto. |
| DISNEY-WA-FORM-01 | P1 | R1 | Family/WhatsApp | WA1–WA4 propuestos: draft de tramos, 4 etapas, ficha y un CTA/prellenado | BLOCKED | [#263 PLAN v4.1](DISNEY_WHATSAPP_FIRST_V4.md) | Sin GO ni código; memoria únicamente, sin nombre/teléfono/email; solo `text` minimizado tras aceptación del riesgo; excluir address/texto libre/edades innecesarias, no URL propia/logs/analytics. Abrir no acredita envío/recepción. WA6 aislamiento y WA7 montaje requieren gates propios. |
| ORGANIC-ACQUISITION-01 | P1 | R0 | Acquisition | Diez oportunidades y borradores de colaboración privados | TODO | [#260](https://github.com/geinersito/paris-luxe-journey/pull/260) | Presupuesto publicidad 0 EUR; permiso antes de publicar/contactar; respetar carteras confiadas. |
| CUSTOMER-REVIEWS-01 | P1 | R0 | Reviews | Solicitud de opinión auténtica tras servicio propio realizado | TODO | [#260](https://github.com/geinersito/paris-luxe-journey/pull/260) | Sin opiniones inventadas, incentivos o filtrado por satisfacción; no enviados. |
| ACQUISITION-ATTRIBUTION-01 | P2 | R1 | Attribution | Códigos de canal/prescriptor sin PII | TODO | [#260](https://github.com/geinersito/paris-luxe-journey/pull/260) | Misma URL/formulario; allowlist y consentimiento; no atribuir reserva a un clic. |
| DRIVER-NETWORK-01 | P2 | R2 | Partners | Reutilizar colaboradores con capacidad y condiciones verificadas | TODO | [#260](https://github.com/geinersito/paris-luxe-journey/pull/260) | Sin asignaciones ni redistribuir servicios confiados para ejecución personal; PLAN ERP propio. |
| COMMISSION-RECEIVABLES-01 | P2 | R2 | Finance | PLAN independiente de cuentas a cobrar de gestión al conductor | TODO | [#260](https://github.com/geinersito/paris-luxe-journey/pull/260) / [ERP #1465](https://github.com/geinersito/paris-dispatcher/pull/1465) | No invertir ledger pagadero ni duplicar facturas; economía interna privada. |
| SEO-DISNEY-DOMAIN-DISCOVERY-01 | P1 | R0 | Strategy/SEO | Discovery dominio/Disney conservado, integrado en Customer Acquisition First | DEFERRED | [#260](https://github.com/geinersito/paris-luxe-journey/pull/260) | Historial preservado; seguimiento activo en CUSTOMER-ACQUISITION-DISCOVERY-01. No implementación autorizada. |
| OPS-PROD-DEPLOY-SSH-RUNBOOK-01 | P0 | R0 | Ops/Deploy | Document the persistent SSH deploy method (expected local alias, destination mapping, mandatory two-phase transfer, backup/rollback) in the canonical Hostinger runbook | DONE | [#250](https://github.com/geinersito/paris-luxe-journey/pull/250) | Resolved from `OPS-PROD-DEPLOY-PREFLIGHT-01` audit: production was 16 commits behind `main` with no documented, reproducible deploy method. Docs-only — no code, no secrets, no IP/user/port/fingerprints recorded (those live only in each operator's local `~/.ssh/config`). Alias name: `eliteparis-hostinger`. |
| EVENTS-TEMPORAL-INTEGRITY-01 | P0 | R1 | Events/Data | Single SSOT for event temporal classification (`src/lib/events/classify.ts`, Europe/Paris-aware): a finished event now disappears immediately from Home and current lists, is excluded from `EventScheduled` JSON-LD, and only surfaces in "Recently Ended" during the existing 7-day grace. "This Week"/"This Month" are now derived from the real Europe/Paris calendar (week/month range overlap), not from the frozen `thisWeek`/`thisMonth` arrays in `events-feed.json`. Same de-duplicated eligible collection now backs UI and JSON-LD | DOING | [#245](https://github.com/geinersito/paris-luxe-journey/pull/245) | Resolved from `EVENTS-REFRESH-2026-01` audit. 24 new unit tests (boundary-precise, fixed clock `2026-08-01T12:00:00+02:00`). Does not touch `events-feed.json` data, images, copy, translations, links, CTA or card design — those are `EVENTS-DATA-REFRESH-01` / `EVENTS-UX-REDESIGN-01` / `EVENTS-CONTENT-IMAGES-01`, queued after this. |
| CONTENT-FAQ-PRIVATEDRIVER-24H-01A | P0 | R0 | Content/i18n | Fix FAQ `faq.questions.privateDriver.answer` (EN/ES/PT): remove unsupported "24/7 assistance" promise, keep only verifiable existing features (chauffeur, vehicle, water, wifi), reframe additional services as on-request/subject to confirmation | DOING | [#244](https://github.com/geinersito/paris-luxe-journey/pull/244) | Resolved from `CONTENT-FAQ-24H-CLAIMS-01` audit: this was the sole FAQ answer directly blocking `PR-SEO-FAQ-SCHEMA-01`. FR untouched — it never contained the 24/7 claim (its content diverges editorially, tracked separately). No CTA/footer/badges/Terms/airports/email-template/dead-code changes in this slice. |
| CONTENT-FAQ-ADVANCE-NOTICE-01B | P0 | R0 | Content/i18n | Fix FAQ `faq.questions.advanceBooking.answer` (FR): remove "24 heures pour garantir la disponibilité" claim, defer to manual itinerary/vehicle review, mark short-notice as "sur demande" and not guaranteed | DOING | [#243](https://github.com/geinersito/paris-luxe-journey/pull/243) | Completes EN/FR/ES/PT advance-notice alignment (follows `01A`, [#242](https://github.com/geinersito/paris-luxe-journey/pull/242)). `PR-SEO-FAQ-SCHEMA-01` remains BLOCKED only by the 24/7 claims audit/fix. |
| CONTENT-FAQ-ADVANCE-NOTICE-01A | P0 | R0 | Content/i18n | Fix FAQ `faq.questions.advanceBooking.answer` (EN/ES/PT): remove conflicting 24h(FR)/48h(EN/ES/PT) arbitrary windows and unsupported last-minute-availability promise; defer to manual itinerary/vehicle review, mark short-notice as "on request / bajo solicitud / sob consulta" and not guaranteed | DONE | [#242](https://github.com/geinersito/paris-luxe-journey/pull/242) | Resolved from `AUDIT-FAQ-CLAIMS-01`: does not introduce a fictitious minimum-notice window not enforced by any booking guard/availability check. `01B` (FR) follows immediately. `PR-SEO-FAQ-SCHEMA-01` remains BLOCKED by FR and 24/7 claims. |
| CONTENT-FAQ-CANCELLATION-SSOT-01B | P0 | R0 | Content/i18n | Fix FAQ `faq.questions.cancellation.answer` (FR): remove unsupported "24h entièrement remboursé" claim, defer to Conditions + contact, clarify refund is not automatic | DONE | [#241](https://github.com/geinersito/paris-luxe-journey/pull/241) | Completes EN/FR/ES/PT cancellation alignment (follows `01A`, [#240](https://github.com/geinersito/paris-luxe-journey/pull/240)). `PR-SEO-FAQ-SCHEMA-01` remains BLOCKED by advance-notice (24h/48h) and 24/7 claims. |
| CONTENT-FAQ-CANCELLATION-SSOT-01A | P0 | R0 | Content/i18n | Fix FAQ `faq.questions.cancellation.answer` (EN/ES/PT): remove unsupported binary "24h free / 50% fee" claim (conflicts with the 3-tier Terms/Confirmation policy and with the "not defined" refund flow in `BOOKING_MODEL.md`); defer to Terms + contact, clarify refund is not automatic | DONE | [#240](https://github.com/geinersito/paris-luxe-journey/pull/240) | Resolved from `AUDIT-FAQ-CLAIMS-01`: does not copy the Terms 3-tier schedule into FAQ (would imply an automated refund process that does not exist per `BOOKING_MODEL.md` §5 "Cancellation flow: Not defined") nor treat `pricing.ts` `cancelPolicy` as enforced SSOT (it is unconsumed decorative config). `01B` (FR) follows immediately. `PR-SEO-FAQ-SCHEMA-01` remains BLOCKED by FR, advance-notice (24h/48h) and 24/7 claims. |
| CONTENT-FAQ-PAYMENT-SSOT-01B | P0 | R0 | Content/i18n | Fix FAQ `faq.questions.deposit.answer` (FR): remove unsupported "30% acompte / solde later" claim, align with `TermsPage.tsx` ("100% online payment required") and `pricing.payment.method = "100%_online"` | DONE | [#239](https://github.com/geinersito/paris-luxe-journey/pull/239) | Completes EN/FR/ES/PT payment alignment with Terms/pricing (follows `01A`, [#238](https://github.com/geinersito/paris-luxe-journey/pull/238)). `PR-SEO-FAQ-SCHEMA-01` remains BLOCKED — cancellation, advance-notice and 24/7 claims still pending (`CONTENT-FAQ-CANCELLATION-SSOT-01`, `CONTENT-FAQ-ADVANCE-NOTICE-01`, `CONTENT-FAQ-24H-CLAIMS-*`). |
| CONTENT-FAQ-PAYMENT-SSOT-01A | P0 | R0 | Content/i18n | Fix FAQ `faq.questions.deposit.answer` (EN/ES/PT): remove unsupported "30% deposit / balance later" claim, align with `TermsPage.tsx` ("100% online payment required") and `pricing.payment.method = "100%_online"` | DONE | [#238](https://github.com/geinersito/paris-luxe-journey/pull/238) | Resolved from `AUDIT-FAQ-CLAIMS-01`: FAQ deposit claim was in direct RUNTIME-MISMATCH with Terms & Conditions and pricing config — no product/Confirmation/Stripe changes in this slice. `01B` (FR) follows immediately; then `CONTENT-FAQ-CANCELLATION-SSOT-01`, `CONTENT-FAQ-ADVANCE-NOTICE-01`, `CONTENT-FAQ-24H-CLAIMS-*`. `PR-SEO-FAQ-SCHEMA-01` remains BLOCKED until this sequence completes. |
| CONTENT-FAQ-FLEET-CONSISTENCY-01 | P2 | R0 | Content/i18n | Remove BMW and unvalidated "<2 years old"/SUV claims from FAQ `vehicleTypes` answer (EN/ES/PT) | DONE | [#237](https://github.com/geinersito/paris-luxe-journey/pull/237) | FR already free of these claims, left untouched. Copy-only i18n change; enables `PR-SEO-FAQ-SCHEMA-01` without amplifying inconsistent fleet claims via structured data. |
| OPS-HUSKY-HOOKS-01 | P0 | R0 | Ops/Tooling | Fix Git hook file modes and remove unsafe auto-install hook | DONE | [#236](https://github.com/geinersito/paris-luxe-journey/pull/236) | `pre-commit` and `pre-push` restored `100644` → `100755` (were never executable since initial commit, silently skipping lint-staged/type-check/build gates locally); `post-merge` (bare `npm install` on every merge/pull, unreviewed third-party install scripts) removed — recoverable from Git history. No changes to product code or dependencies. |
| OPS-CI-TEST-GATE-01 | P0 | R0 | Ops/CI | Make CI reproducible on Node 20 and add Vitest as a mandatory CI gate | DONE | [#235](https://github.com/geinersito/paris-luxe-journey/pull/235) | Node 20 pinned via `engines.node`; new `test:ci` script (`vitest run`) added to CI before build; no product code touched |
| OPS-MIG-01 | P0 | R1 | Ops | Reconcile Supabase migrations (Remote = SSOT) to unblock db push | DONE | [#28](https://github.com/geinersito/paris-luxe-journey/pull/28) / `e34ab9b` | Remote SSOT imported; local orphaned quarantined; evidence + runbook merged |
| UX-DT-01 | P0 | R0 | UX | Fix Date/Time popovers inside modal (z-layer) | DONE | [#29](https://github.com/geinersito/paris-luxe-journey/pull/29) | Verified in modal |
| FLOW-NAV-01 | P0 | R1 | Flow | Prevent fixed-price submit state reset / double navigation | DONE | [#30](https://github.com/geinersito/paris-luxe-journey/pull/30) | Ends in `/booking/details` reliably |
| UX-VAL-01 | P1 | R0 | UX | Disable CTA until valid + inline errors after submit attempt | DONE | [#31](https://github.com/geinersito/paris-luxe-journey/pull/31) | Inline errors for date/time/pax |
| UX-VAL-02 | P1 | R0 | UX | Inline error when `pickup === dropoff` | DONE | [#32](https://github.com/geinersito/paris-luxe-journey/pull/32) | Specific message shown |
| UX-ZTOK-01 | P1 | R0 | UI System | Z-index token system (`nav/overlay/floating/toast`) | DONE | [#33](https://github.com/geinersito/paris-luxe-journey/pull/33) | Tokens documented and applied |
| FLOW-DETAILS-SS-01 | P1 | R1 | Flow | Make `/booking/details` refresh-safe via session snapshot (TTL + cleanup) | DONE | [#34](https://github.com/geinersito/paris-luxe-journey/pull/34) / `8e00b02` | Smoke A/B/C/D + security + precedence validated |
| DOCS-SSOT-01 | P1 | R0 | Governance | Install SSOT plan + status dashboard + mandatory PR traceability | DONE | [#35](https://github.com/geinersito/paris-luxe-journey/pull/35) / `feb13f7` | Supervisor + status + SSOT alignment |
| NAV-COHERENCE-01 | P1 | R1 | Navigation | Top-nav coherence + dead-page protection | DONE | [#38](https://github.com/geinersito/paris-luxe-journey/pull/38) / `74ec0b5` | Global wildcard fallback + dedicated 404 with CTA |
| NAV-HOURLY-01 | P1 | R1 | Navigation | Separate `Hourly` intent from `/booking` wizard | DONE | [#40](https://github.com/geinersito/paris-luxe-journey/pull/40) / `c06d6c1` | Intent guard + no sessionStorage mix |
| UX-HEADER-I18N-01 | P1 | R0 | Header | Keep language dropdown crisp and navbar stable across locales | DONE | [#41](https://github.com/geinersito/paris-luxe-journey/pull/41) / `e40d506` | Compact selector (flag + code) + navbar flex stability |
| COPY-HOME-CONVERSION-01 | P0 | R0 | Content/Conversion | Ship-fast Home conversion copy with centralized i18n and coherent pricing anchors | DONE | [#120](https://github.com/geinersito/paris-luxe-journey/pull/120) / `4c6df6b` | Home hero/services/B2B copy moved to ES/PT/EN/FR i18n; pricing rules aligned: airport from 110, hourly from 70/h, tours tailored quote |
| B2B-PAGES-01 | P1 | R0 | Content/Navigation | Add dedicated B2B pages for agencies and companies with coherent navbar entry | DONE | [#123](https://github.com/geinersito/paris-luxe-journey/pull/123) / `2d337191` | `/agencias` + `/empresas` shipped with centralized i18n (ES/PT/EN/FR), CTA wiring to `/contact`, and navbar grouped under `B2B` dropdown |
| GA4-EVENTS-01 | P1 | R0 | Analytics | Instrument GA4 events for Home CTAs, WhatsApp clicks, and Contact form start/submit | DONE | [#125](https://github.com/geinersito/paris-luxe-journey/pull/125) / `409131af` | Centralized analytics helper (`dataLayer` + `gtag` fallback) and event schema: `cta_click`, `whatsapp_click`, `form_start`, `form_submit` |
| GA4-B2B-CTAS-01 | P1 | R0 | Analytics | Track B2B CTA clicks on `/agencias` and `/empresas` pages | DONE | [#127](https://github.com/geinersito/paris-luxe-journey/pull/127) / `30c2cd3c` | Added `cta_click` tracking for primary CTA to `/contact` with `cta_id`, `cta_label`, `page`, `destination` |
| GA4-ENRICHMENT-01 | P1 | R0 | Analytics | Enrich GA4 payload with locale and attribution params | DONE | [#133](https://github.com/geinersito/paris-luxe-journey/pull/133) / `e990e7b80ec832e17dc2fc3d14b49d2b4a87d32b` | Added analytics enrichment for `locale`, `placement`, `href`, and URL `utm_*` params; explicit `placement`/`href` on Home/Agencies/Companies primary CTAs |
| EVENTS-HERO-COMPACT-01 | P2 | R0 | UX/Layout | Reduce Events page hero top spacing to match compact header standard used in Excursions | DONE | [#137](https://github.com/geinersito/paris-luxe-journey/pull/137) / `1d3fd5c822c8030c61dd4fc2beb583eb9749d4f3` | Hero spacing normalized in `src/pages/Events.tsx` (`section-padding` removed from hero wrapper); layout-only, no logic/copy changes |
| EVENTS-QUICK-FILTERS-SIDEBAR-01 | P2 | R0 | UX/Navigation | Add Excursions-style quick filters sidebar in Events with section jump navigation | DONE | [#139](https://github.com/geinersito/paris-luxe-journey/pull/139) / `61ccf5eca98beef1318c2d21dd2fe4cd1ce06225` | Added sidebar quick navigation in `src/pages/Events.tsx` with smooth scroll anchors (`events-week`, `events-month`) and active-state highlighting via `IntersectionObserver`; layout/navigation-only |
| EVENTS-SPACE-DENSITY-01 | P2 | R0 | UX/Layout | Tighten vertical rhythm on Events listings/trust/CTA blocks to reduce excessive whitespace | DONE | [#141](https://github.com/geinersito/paris-luxe-journey/pull/141) / `8478715bd40245ac3a013f6a3f862ff9a5e0b005` | Spacing pass in `src/pages/Events.tsx` (section paddings, inter-block gaps, header margins) with no logic/data changes and preserved sidebar behavior |
| BLOG-HERO-SIDEBAR-CONSISTENCY-01 | P2 | R0 | UX/Blog | Align Blog visual structure with Events/Excursions: clamp hero media and use desktop 8/4 sidebar layout | DONE | [#142](https://github.com/geinersito/paris-luxe-journey/pull/142) / `050b179edd3fbba0b2fc4982c8cdcdf2efc8d2bb` | Updated `BlogHeader` media sizing (aspect + max-height) and `BlogCategory` layout to include sticky sidebar; layout-only, responsive preserved |
| COPY-COHERENCE-ES-EN-FR-01 | P2 | R0 | Content | Final copy coherence sweep in ES/EN/FR for B2B tone and terminology parity | DONE | [#135](https://github.com/geinersito/paris-luxe-journey/pull/135) / `95aba65db23db42fcb22a352cd6576cba64de936` | Copy-only i18n refinements across ES/EN/FR (accents, wording consistency, non-touristic corporate tone) in Home + B2B sections |
| COPY-QA-PT-01 | P2 | R0 | Content | QA Portuguese copy for accents, terminology consistency, and B2B tone alignment | DONE | [#131](https://github.com/geinersito/paris-luxe-journey/pull/131) / `200b434e1319481e3cce77cec1e0390242e150bb` | Copy-only PT i18n refinements in Home + Agencies + Companies (e.g., agências/opções/orçamento, La Défense), no layout or functional changes |
| FOOTER-COPY-ALIGN-01 | P2 | R0 | Content | Align footer framing to private transfers + B2B; remove legacy luxury/tours wording | DONE | [#129](https://github.com/geinersito/paris-luxe-journey/pull/129) / `87db9ec3220cd5a5d93785610766ef2cf4ca75ad` | Copy-only i18n update in ES/PT/EN/FR, no layout or functional changes |
| COPY-FLEET-WORDING-NEUTRAL-01 | P2 | R0 | Content | Remove visible "Premium Fleet" wording in Fleet section (copy-only) | DONE | [#121](https://github.com/geinersito/paris-luxe-journey/pull/121) / `55e0a4f` | Fleet heading/subtitle neutralized via i18n keys (ES/PT/EN/FR), no theme/layout changes |
| FUNNEL-CTA-REWIRE-01 | P0 | R1 | Funnel/CTA | Replace all user-facing navigate("/booking") CTAs with contextual WhatsApp prefill URLs | DONE | `7f0a007` | ~17 files: airports→buildAirportWA, excursions→buildExcursionWA, blog→buildBlogWA, generic→buildGenericWA. booking/index.tsx onSubmit opens WA. |
| BOOKING-REQUEST-INTAKE-01 | P0 | R2-lite | Funnel/Booking | Bridge intake table + edge function + /booking/pending contact page + Telegram notification to Boris | DONE | `8e4474f` + `6d3f2a7` | `public_booking_requests` RLS service_role only; `submit-booking-request` edge fn full validation; /booking/pending guarded `<Navigate>`; Telegram smoke verified ref 87EA7605. |
| PR-SEO-HOME-01 | P0 | R0 | SEO | Fix Home og:image path (.jpg→.png) + canonical trailing slash. Helmet already present with canonical/OG/Twitter/JSON-LD. H1 confirmed in HeroSection. | DONE | `f3bfbef` | og-image `.jpg`→`.png` (2 refs). Canonical `siteOrigin`→`${siteOrigin}/`. 12/12 smoke ✅. |
| PR-SEO-COMMERCIAL-PAGES-01 | P1 | R0 | SEO | Add Helmet (title/desc/canonical/OG/Twitter/JSON-LD) to Excursions + FAQ + Booking. Fix og:image `.jpg`→`.png` globally (5 remaining files). | DONE | `60e6d0d` | 30/30 smoke ✅. |
| PR-SEO-FLEET-CANONICAL-01 | P1 | R0 | SEO | Fix Fleet canonical pointing to `/` instead of `/fleet` | IN REVIEW | PR #234 | FleetPage.tsx replaces HashRedirect. canonical = /fleet ✅. |
| PR-SEO-FAQ-SCHEMA-01 | P2 | R0 | SEO | Add FAQPage JSON-LD to FAQ page | TODO | — | FAQ has H1/H2 content but zero structured data. Rich snippets opportunity. |
| PR-SEO-HREFLANG-01 | P2 | R0 | SEO | Add hreflang alternates globally (EN/FR/ES/PT + x-default) | TODO | — | Missing on all 8 audited pages. Requires central helper. |

## Deferred items

| ID | Priority | Risk | Area | Description | Status | PR / Commit | Notes / DoD |
|---|---|---|---|---|---|---|---|
| UX-BRANDING-APPROACHABLE-01 | P1 | R0 | Branding/UX | Shift visual perception toward "professional trustworthy" with subtle premium touches (reduce price intimidation) | DEFERRED | [#114](https://github.com/geinersito/paris-luxe-journey/pull/114) / `906a898`, [#116](https://github.com/geinersito/paris-luxe-journey/pull/116) / `afeafbb`, [#118](https://github.com/geinersito/paris-luxe-journey/pull/118) / `5b25f7c` | Reverted in #118 for time-to-ship; reverted UI to previous design. Revisit later with a measurement plan (n>=10 review panel + before/after evidence + KPI thresholds) before reactivation. References: `docs/PLAN_CORRECCION_COLORES.md`, `docs/RESUMEN_CORRECCION_COLORES.md`, `docs/PLAN_VIVO_MEJORAS_UI.md`. |

## Migrated from PLAN_VIVO_MEJORAS_UI.md (legacy backlog)

Items below were previously tracked in the narrative plan and are now reconciled into the canonical SSOT.

| ID | Legacy | Priority | Risk | Status | Title | Evidence (PR/Commit) | Notes |
|---|---|---:|:---:|:---:|---|---|---|
| NAV-AIRPORTS-01 | PR-U1b | P2 | R0 | DONE | Airports pages complete (CDG/Orly/Beauvais) + CTA to /booking | `7c9bc64` | Full airport landings with i18n, routing, and CTAs |
| NAV-ABOUT-CONTACT-FLEET-01 | PR-U1j | P2 | R1 | DONE | About/Contact/Fleet: anchors vs pages (coherence) | [#45](https://github.com/geinersito/paris-luxe-journey/pull/45) / `3398685` | All anchors on Home + client redirects + URL hash update |
| UX-EXCURSIONS-QUOTEFIRST-01 | PR-U1d | P2 | R0 | DONE | Excursions: quote-first CTAs (no /booking leakage) | `7168baa` | WhatsApp CTAs, no booking wizard navigation |
| UX-EXCURSIONS-CURATION-01 | PR-U1h | P2 | R0 | DONE | Excursions: curation pass (scroll tax + consistent CTAs) | `7168baa` | Same commit as quote-first refactor |
| UX-A11Y-EXCURSIONS-HERO-CHIPS-CONTRAST-01 | — | P1 | R0 | DONE | A11y contrast hardening for Excursions hero chips | [#91](https://github.com/geinersito/paris-luxe-journey/pull/91) / `b234e65` | Hero chips now use fixed high-contrast tokens + localized overlay behind hero content |
| UX-EVENTS-CONTEXT-CTA-01 | PR-U1e | P2 | R0 | DONE | Events: contextual CTA (improve intent) | [#46](https://github.com/geinersito/paris-luxe-journey/pull/46) / `dc928d3` | Card CTA + WhatsApp microcopy + dual bottom CTA |
| UX-EVENTS-CTA-PREFILL-01 | PR-U1i | P2 | R0 | DONE | Events CTA prefill (reduce friction) | [#47](https://github.com/geinersito/paris-luxe-journey/pull/47) / `331907f` | Prefill helpers + wired CTAs |
| UX-TYPOGRAPHY-01 | PR-U1-1 | P2 | R0 | DONE | Typography base (tokens/scale) | [#48](https://github.com/geinersito/paris-luxe-journey/pull/48) / `afcdaf7` | Fluid tokens wired to Tailwind + dead CSS pruned |
| UX-TOUCHTARGETS-48PX-01 | PR-U1-2 | P2 | R0 | DONE | Touch targets 48px (mobile) | [#49](https://github.com/geinersito/paris-luxe-journey/pull/49) / `fe1ac10` | Button/Input/Select → h-12 (48px) |
| UX-CONTRAST-AA-01 | PR-U1-3 | P2 | R0 | DONE | Contrast AA pass | [#50](https://github.com/geinersito/paris-luxe-journey/pull/50) / `646fe9d` | AA tokens: primary + muted-foreground darkened, contract doc added |
| UX-HOME-HERO-UBERLIKE-01 | PR-U2 | P2 | R0 | DONE | Home hero Uber-like + larger form | [#51](https://github.com/geinersito/paris-luxe-journey/pull/51) / `9bc49af` | Conversion-oriented: lg 2-col grid, widget right, trust dedup |
| UX-HOME-SIMPLIFY-SECTIONS-01 | PR-U3 | P2 | R0 | DONE | Simplify landing to 4–5 sections | [#52](https://github.com/geinersito/paris-luxe-journey/pull/52) / `9fedcfb` | IA + content pruning: 9→5 sections, About folded, -19% bundle |
| FIX-NAV-ABOUT-ANCHOR-SCROLL | Hotfix | P2 | R0 | DONE | SPA-safe anchor navigation (#about fix) | `21372f2` | Centralized hash handling in HashScroll component, removed Navbar setTimeout hack, fixed ContactSection anchor offset |
| UX-HOME-TRUST-LAYER-01 | PR-U4 | P2 | R0 | DONE | Trust layer + supporting CTA | [#53](https://github.com/geinersito/paris-luxe-journey/pull/53) / `e618fe3` | Inline trust badges in PremiumSection cards (above CTA), service-specific (not duplicated) |
| FIX-CTA-I18N-OVERFLOW-01 | Hotfix | P2 | R0 | DONE | i18n CTA overflow (ES locale) | [#53](https://github.com/geinersito/paris-luxe-journey/pull/53) / `e618fe3` | Allow text wrap + reduce px, maintain 48px touch target |
| FIX-I18N-SELECT-PLACEHOLDERS-01 | Hotfix | P2 | R0 | DONE | Shorten select placeholders + truncate safety | [#54](https://github.com/geinersito/paris-luxe-journey/pull/54) / `acde874` | Short i18n placeholders (labels provide context); `truncate` on `<select>` as safety net |
| UX-HOME-MOBILE-STICKY-CTA-01 | PR-U5 | P2 | R0 | DONE | Mobile sticky CTA booster | [#55](https://github.com/geinersito/paris-luxe-journey/pull/55) / `2c2c9cf` | Fixed bottom CTA on mobile; hidden when hero widget visible (IntersectionObserver); opens existing booking modal |
| UX-TIMEPICKER-COMPACT-01 | PR-U2c | P2 | R0 | DONE | Time picker compact | [#44](https://github.com/geinersito/paris-luxe-journey/pull/44) / `9daaa9a` | Native `<input type="time">` replaces 48-item popover |
| UX-BOOKING-DETAILS-REDESIGN-01 | PR-U3a | P2 | R0 | DONE | Redesign /booking/details | [#56](https://github.com/geinersito/paris-luxe-journey/pull/56) / `05275dd` | 2-col layout (form + sticky summary), i18n stepper, hardcoded ES strings fixed |
| UX-BOOKING-PAYMENT-OPTIMIZE-01 | PR-U3b | P2 | R0 | DONE | Optimize /booking/payment | [#57](https://github.com/geinersito/paris-luxe-journey/pull/57) / `049e252` | 2-col layout (form + sticky summary), i18n all hardcoded ES strings, trust microcopy, consistent with Details redesign |
| FLOW-BOOKING-CONFIRMATION-ROBUST-01 | PR-U3c | P2 | R1 | DONE | Robustify /booking/confirmation | [#43](https://github.com/geinersito/paris-luxe-journey/pull/43) / `4541326` | Refresh/back behavior via sessionStorage fallback + price display fix |

### SEO / Hygiene

| ID | Legacy | Priority | Risk | Status | Title | Evidence (PR/Commit) | Notes |
|---|---|---:|:---:|:---:|---|---|---|
| UX-SEO-METADATA-01 | PR-SEO1 | P2 | R0 | DONE | Events + BlogIndex meta/canonical/OG + JSON-LD | [#58](https://github.com/geinersito/paris-luxe-journey/pull/58) / `34060f1` | Localized title/desc, canonical, OG, JSON-LD for /events and /blog |
| UX-SEO-SITEMAP-ROBOTS-01 | PR-SEO3 | P2 | R0 | DONE | Automate sitemap.xml + robots.txt in build | [#59](https://github.com/geinersito/paris-luxe-journey/pull/59) / `a3a91ca` | Build-time `dist` generation, `VITE_PUBLIC_SITE_URL` fail-fast, CI env wired |
| UX-LOCATION-FALLBACKS-01 | PR-U6A | P2 | R0 | DONE | Centralize location fallbacks config | [#60](https://github.com/geinersito/paris-luxe-journey/pull/60) / `3712daf` | Extracted 3x duplicate array to `src/lib/locations/fallbacks.ts` |
| BOOKING-DB-ANTI-DOUBLEBOOK-01a | — | P0 | R2 | DONE | Anti-double-booking: unique index (vehicle_id, pickup_datetime) | [#62](https://github.com/geinersito/paris-luxe-journey/pull/62) / `164d193` | Partial unique index on active bookings; race test verified (23505) |
| BOOKING-DB-ANTI-DOUBLEBOOK-01b | — | P1 | R2 | DONE | Anti-double-booking: EXCLUDE USING gist with tstzrange | [#64](https://github.com/geinersito/paris-luxe-journey/pull/64) / `2daf54c` | service_end_datetime + is_active + EXCLUDE constraint; overlap test verified (23P01) |
| BOOKING-DB-ANTI-DOUBLEBOOK-01b-APP | — | P1 | R2 | DONE | Wire app: persist service_end_datetime + handle overlap (23P01) | [#66](https://github.com/geinersito/paris-luxe-journey/pull/66) / `a91a115` | App writes real `service_end_datetime`; overlap handling hardened for FunctionsHttpError payload parsing |
| RB-00-CANONICAL-STACK-01 | — | P0 | R0 | DONE | Docs-only: define canonical payments/webhooks stack + decision matrix | [#70](https://github.com/geinersito/paris-luxe-journey/pull/70) / `8140e44` | Decision: Candidate A canonical. See §RB-00 below |
| SEC-RESEND01-SECRETS-HYGIENE-01 | — | P0 | R0→R1 | DONE | Remove VITE_STRIPE_SECRET_KEY + VITE_RESEND_API_KEY from template; delete client-side Resend | [#71](https://github.com/geinersito/paris-luxe-journey/pull/71) / `e8c2ac2`, [#72](https://github.com/geinersito/paris-luxe-journey/pull/72) / `8e0b4a3` | .env.example cleaned + src/lib/email.ts deleted (dead, 0 imports) |
| OPS-WEBHOOK-IDEMPOTENCY-TABLE-01 | — | P1 | R2 | DONE | Create `processed_stripe_events` table + dedupe logic in canonical webhook | [#73](https://github.com/geinersito/paris-luxe-journey/pull/73) / `7e31067`, [#74](https://github.com/geinersito/paris-luxe-journey/pull/74) / `3e51bad` | DB migration + dedupe logic in stripe-webhooks; duplicate events return 200 + deduped:true |
| RGPD-GESTION-PES-REPO-PRIVATE-01 | — | P0 | — | TODO | Set `geinersito/Gestion-PES` repo to PRIVATE (real PII exposed) | | Out-of-repo tracking item. Urgent RGPD compliance |
| OPS-FN-CREATE-BOOKING-PAYMENT-NO-RETRY-ON-CONFLICT-01 | — | P1 | R2 | DONE | create-booking-payment: skip retry on deterministic conflicts (23P01/23505) | [#75](https://github.com/geinersito/paris-luxe-journey/pull/75) / `e219398` | Smart retry classifier + ConflictError class + HTTP 409 + conflict UX + vehicle_id guard; deterministic errors (23P01/23505/409) → no retry + structured response |
| TZ-PARIS-DISPLAY-SSOT-01 | — | P2 | R0 | DONE | Audit + fix toLocaleString without timeZone | [#76](https://github.com/geinersito/paris-luxe-journey/pull/76) / `382d9fa` | Created src/lib/datetime/paris.ts helper; fixed EventsFeed.tsx (2×), blog-utils.ts (1×); chart.tsx clarified (numeric, not date) |
| CI-SEO-SITE-URL-01 | — | P2 | R0 | DONE | Resolve VITE_PUBLIC_SITE_URL CI debt | [#77](https://github.com/geinersito/paris-luxe-journey/pull/77) / `8f33d2c` | Fallback to localhost:8082 when env var missing; scheme validation (http/https); prevents build crashes in local/CI environments |
| OPS-STRIPE-LEGACY-DEPRECATE-01 | — | P2 | R0→R1 | DONE | Deprecate legacy stripe-webhooks handler | [#78](https://github.com/geinersito/paris-luxe-journey/pull/78) / `8fd3365` (docs), [#79](https://github.com/geinersito/paris-luxe-journey/pull/79) / `d7c8606` (telemetry), `86793ea` (PR3 delete) | PR1 ✅ PR2 ✅ PR3 ✅ — both legacy handlers deleted after 108-day no-hit window. Canonical: `supabase/functions/stripe-webhooks/index.ts` only. |
| PR-EV-INGEST-01A | — | P1 | R1 | MERGED-CODE/DEPLOY-HOLD | DB schema: content_event ingest pipeline (sources / ingest_runs / raw / normalized / published) | PR #176 (via branch-rescue) `bd48d89` | Code + migration on main as of 2026-04-28 (included via branch-rescue PR #176). **DB NOT applied. Function NOT deployed. Runtime NOT active.** Deploy gate required: see PLJ-EV-INGEST-01A-DEPLOY-GATE. |
| PLJ-SSOT-001 | P0 | R0 | Governance | Add plan items PLJ-ASSETS/TRANS/OPS/COMP/UI/DB-001/DB-002 + update STATUS.md | DONE | — | Trazabilidad §1.1 — sin este PR ningún PR del batch feat/ev-ingest-01b es abrible |
| PLJ-ASSETS-001 | P1 | R0 | Assets | Favicon + PWA icon refresh: apple-icon-180.png, favicon.ico, manifest-icon-192/512.maskable.png, manifest.json, index.html branding | DONE | `35270a7` | CI + browser favicon load + manifest validates |
| PLJ-TRANS-001 | P1 | R0 | i18n | i18n types + ParisFashion guide copy: src/types/i18n.ts (+53) + en/es/fr/pt (+124 each) | DONE | `c05611f` | tsc --noEmit passes; all keys valid; blocks PLJ-UI-001 + PLJ-COMP-001 |
| PLJ-OPS-001 | P1 | R0 | Ops | Staging build script fix (node scripts/build-env.cjs) + Supabase CLI bump v2.75→v2.90 in .temp/cli-latest | DONE | `b0c5e62` | Staging build command runs OK; no runtime changes |
| PLJ-OPS-002 | P2 | R0 | Ops | gitignore hygiene: supabase/.temp/linked-project.json + elite-root-deploy-*.zip + docs/smoke/ | DONE | pending commit | .gitignore only; no runtime changes |
| PLJ-COMP-001 | P1 | R0 | UI | TestimonialSection i18n-driven refactor (stats: 4.9→4.8 / 100%→98%), TestimonialCard simplify, ContactSection address → Vanves 92170, Privacy+Terms address update | DONE | `e103e85` | Visual: testimonials + contact render; no console errors. Requires PLJ-TRANS-001 |
| PLJ-UI-001 | P1 | R0 | UI | ParisFashion editorial guide page (src/pages/guides/ParisFashion.tsx) + lazy route in App.tsx | DONE | `ac0830b` | Page loads in all 4 locales; route lazy-loads; no broken keys. Smoke A/B/C/D PASS |
| PLJ-DB-001 | P1 | R1 | DB | Migration replay-safety patches: 6 existing migrations wrapped in DO $$ IF EXISTS guards (20260100 base + 5× counterparty ledger migrations) | BLOCKED | — | BLOCKED: all 6 touch dispatch_* namespace (ERP). Cross-repo sign-off required. See docs/db-governance/PLJ-DB-001-CROSSREPO-AUDIT.md |
| PLJ-DB-002 | P1 | R2 | DB | Counterparty ledger foundation schema 20260119050000: new tables + RLS + trigger dispatch_block_posted_mutations + indexes | BLOCKED | — | BLOCKED: depends on PLJ-DB-001 governance resolution. R2 + DBA sign-off required. |
| PLJ-DB-003 | P2 | R1 | DB | clientfiche01a: add IF NOT EXISTS guards to dispatch_clients profile fields migration | BLOCKED | — | BLOCKED: Category B ERP contaminated (dispatch_clients). Cross-repo sign-off + ownership decision required. |
| PLJ-EV-INGEST-01A-DEPLOY-GATE | P1 | R2 | DB/Ops | Supervised deploy gate for PR-EV-INGEST-01A: migration + Edge Function + OpenAgenda ingest | BLOCKED | — | R2 — requires: (1) migration idempotency/replay-safety review, (2) remote schema check before db push, (3) secrets audit: no service_role/OpenAgenda/HMAC key in VITE_*, (4) dry-run or staging-first, (5) rollback notes, (6) post-deploy smoke plan. No deploy until all 6 gates pass. |

## Publication Readiness — P0/P1 Blockers (Chrome Visual Audit 2026-04-28)

Source: `docs/audits/PUBLICATION_AUDIT_2026_04_28.md`
Deploy status: **HOLD** — 6 P0 blockers active.

### P0 — Must fix before any public deploy

| ID | Priority | Risk | Area | Description | Status | PR / Commit | Deploy impact |
|---|---|---|---|---|---|---|---|
| PUB-P0-001 | P0 | R0 | i18n/Blog | Blog module raw i18n keys: `blog.pageTitle` renders in `<title>`, `blog.readMore` renders in featured card, blog 404 page shows all strings as raw keys | TODO | — | BLOCKER — Google indexes `blog.pageTitle`; trust destruction on blog entry point |
| PUB-P0-002 | P0 | R0 | Navigation | Nav anchors `#fleet`, `#about`, `#contact` are page-relative — broken on every sub-page. Fix: absolutize to `/#fleet`, `/#about`, `/#contact` or equivalent | TODO | — | BLOCKER — 3 nav links silently fail on every airport, excursion, booking, guide page |
| PUB-P0-003 | P0 | R0–R1 | Mobile/CSS | Hero text clipped at 390px viewport + hamburger menu button invisible at mobile breakpoints. R0 if CSS-only; R1 if mobile menu state/behavior changes | TODO | — | BLOCKER — Mobile nav inaccessible; hero text garbled on majority-of-traffic viewport |
| PUB-P0-004 | P0 | R0 | Events/Content | Events page empty shell: feed stale (generatedAt 2026-02-16, all events past), no fallback content. Must become transport-oriented and publishable without OpenAgenda runtime | TODO | — | BLOCKER — `/events` provides zero value to any visitor; dead page on commercial route |
| PUB-P0-005 | P0 | R1 | Routing | Excursion detail 404s: `/excursions/giverny`, `/excursions/champagne`, `/excursions/loire-valley`. "View Details" buttons are dead ends. Fix: create static detail pages or redirect to quote form | TODO | — | BLOCKER — Core commercial pages 404; "View Details" UX broken |
| PUB-P0-006 | P0 | R0 | SEO/Brand | Home JSON-LD `Organization` + `LocalBusiness` use `name: "Paris Luxe Journey"` while visible brand is "Paris Elite Services". Google reads different entity than displayed. Also: Events page `<title>` says "Paris Luxe Journey" | TODO | — | BLOCKER for SEO indexing — brand entity mismatch at crawl time |

### P1 — Should fix before deploy

| ID | Priority | Risk | Area | Description | Status | PR / Commit | Deploy impact |
|---|---|---|---|---|---|---|---|
| PUB-P1-001 | P1 | R0 | Copy/Positioning | "We speak Spanish" bold text in EN hero — signals LatAm-market origin, dilutes premium international positioning | TODO | — | SHOULD-FIX — Trust + premium positioning gap |
| PUB-P1-002 | P1 | R0 | Copy/Trust | Stats animate from 0 on cold load; "estimated" qualifier visible in rating stat; "Internal directional indicators." visible below testimonials | TODO | — | SHOULD-FIX — Appears fabricated on slow connections; undermines trust |
| PUB-P1-003 | P1 | R0 | Copy | Footer copyright "2025 Paris Elite Services" — stale from deploy day | TODO | — | SHOULD-FIX — Immediately signals neglect |
| PUB-P1-004 | P1 | R0 | Copy/Assets | Hourly page: "Mise à Disposition" French label on EN page + Fiat 500 image instead of Mercedes fleet vehicle | TODO | — | SHOULD-FIX — Language inconsistency + brand image mismatch |
| PUB-P1-005 | P1 | R1 | UX/Performance | Booking form cold-load spinner 2–3 seconds (white screen before form renders) | TODO | — | SHOULD-FIX — Trust regression for premium service; may touch loading/state behavior |
| PUB-P1-006 | P1 | R0 | Navigation/SEO | B2B nav slugs `/agencias` and `/empresas` visible on hover to EN/international audience — reveals LatAm origin | TODO | — | SHOULD-FIX — International clients see Spanish-market URL pattern |

### Content SEO System

| ID | Legacy | Priority | Risk | Status | Title | Evidence (PR/Commit) | Notes |
|---|---|---:|:---:|:---:|---|---|---|
| SEO-SYSTEM-CONTENT-SSOT-01 | — | P2 | R0 | DONE | Create SEO system docs + agent prompt + backlog items | [#80](https://github.com/geinersito/paris-luxe-journey/pull/80) / `1ea27c5` | Docs-only: `docs/seo/CONTENT_SEO_SYSTEM.md` + `docs/seo/CONTENT_SEO_PROMPT.md`; establishes taxonomy, templates, schema.org, DoD for Blog/Events/Excursions |
| SEO-BLOG-META-CANONICALS-01 | — | P2 | R0 | DONE | Ensure unique title/meta/canonical across blog posts | [#82](https://github.com/geinersito/paris-luxe-journey/pull/82) / `c516aff` | Fixed hardcoded canonical URLs in BlogPost.tsx and BlogCategory.tsx; now use getSiteOrigin() helper for multi-domain support |
| SEO-AIRPORTS-METADATA-01 | — | P2 | R0 | DONE | Add Airports metadata/canonical/OG/Twitter + JSON-LD Service | [#111](https://github.com/geinersito/paris-luxe-journey/pull/111) / `85fa587` | Added localized SEO title/description for Airports (EN/FR/ES/PT), canonical without hash for `/airports` and `/:lang/airports`, and JSON-LD Service + LocalBusiness metadata on Airports page |
| SEO-EVENTS-SCHEMA-01 | — | P2 | R0 | TODO | Add Event schema.org (JSON-LD) to all event pages | | Implement Event schema with required fields (name, startDate, endDate, location, organizer); validate with Google Rich Results Test |
| SEO-EXCURSIONS-SCHEMA-01 | — | P2 | R0 | TODO | Add TouristTrip schema.org (JSON-LD) to excursion pages | | Implement TouristTrip or Product schema with itinerary, offers; validate with Google Rich Results Test |
| SEO-INTERNALLINK-RULES-01 | — | P2 | R0 | DONE | Audit + enforce internal linking rules | `3dcc22e` + `ce2ba56` (hotfix cross-link paths) | 5 EN blog articles: `/airports/cdg` + cross-links to related articles added. `/transport/` segment hotfixed in 2 cross-links. |

### Content Integrity Program (Site-Wide + Multi-Language)

| ID | Legacy | Priority | Risk | Status | Title | Evidence (PR/Commit) | Notes |
|---|---|---:|:---:|:---:|---|---|---|
| CONTENT-AUDIT-SITEWIDE-I18N-01 | — | P2 | R0 | DONE | Site-wide content integrity audit (docs-only) | [#83](https://github.com/geinersito/paris-luxe-journey/pull/83) / `a58416c` | Inventory + scoring across 10 sections × 4 languages (EN/FR/ES/PT); identifies Top 10 fix targets (P0/P1/P2); deliverable: docs/content/CONTENT_INTEGRITY_AUDIT.md |
| CONTENT-EXCURSIONS-PAGES-ENRICH-01 | — | P0 | R1 | DONE | Create missing excursion detail pages (Loire, Champagne, Giverny) | [#85](https://github.com/geinersito/paris-luxe-journey/pull/85) / `7d45077` | 404 fix: 3 pages missing (only Versailles exists); use versailles.tsx as template; add FAQ, What's Included, Meeting Point, Cancellation blocks per page. **Required TECH-EXCURSIONS-ROUTER-HOTFIX-01 ([#87](https://github.com/geinersito/paris-luxe-journey/pull/87) / `6bdad32`) to register routes.** |
| CONTENT-EVENTS-FRESHNESS-01 | — | P0 | R0 | DONE | Update Events data + establish freshness workflow | [#95](https://github.com/geinersito/paris-luxe-journey/pull/95) / `09834ef` | Replaced stale 2025 feed with curated upcoming events; added generatedAt freshness signal + "Last updated" in UI; enforced per-event source attribution (sourceName/sourceUrl) and source link rendering |
| MEDIA-IMAGES-LIBRARY-01 | — | P0 | R0 | DONE | Replace image placeholders with real/licensed assets | [#99](https://github.com/geinersito/paris-luxe-journey/pull/99) / `013a0df` | Added local image library MVP with deterministic naming + docs/rules, wired Excursions hero/cards, Events feed/fallback, and Home trust avatars; removed runtime hotlinking in touched scope |
| CONTENT-EXCURSIONS-FAQ-BLOCKS-01 | — | P1 | R1 | DONE | Add detail blocks to Excursion pages (FAQ, Logistics) | [#101](https://github.com/geinersito/paris-luxe-journey/pull/101) / `2539c74` | Unified FAQ blocks across Versailles/Loire/Champagne/Giverny with shared EN/FR/ES/PT source-of-truth and concrete service answers (timing, pickup, tickets, cancellation, customization, accessibility, families) |
| UX-EXCURSIONS-ABOVE-FOLD-01 | — | P1 | R0 | DONE | Reduce pre-list scroll on Excursions list page | [#103](https://github.com/geinersito/paris-luxe-journey/pull/103) / `9ae13b0` | Tightened hero + How It Works spacing and moved Agencies/Groups CTA below the list so offers appear sooner on desktop while preserving mobile readability |
| CONTENT-TRUST-SIGNALS-01 | — | P1 | R0 | DONE | Add trust signals (Home, Booking flow) | [#105](https://github.com/geinersito/paris-luxe-journey/pull/105) / `97e0777` | Added compact process-trust block (licensed service, transparent pricing, door-to-door flexibility, secure payment/invoice on request, WhatsApp/email support) with EN/FR/ES/PT parity on Excursions and Events |
| CONTENT-AIRPORTS-TERMINAL-GUIDE-01 | — | P1 | R0 | DONE | Add terminal breakdown to Airport pages | [#107](https://github.com/geinersito/paris-luxe-journey/pull/107) / `a0108d6` | Added `/airports` and locale-aware terminal guide (CDG/ORY/BVA) with practical meet-point/tips and last-updated indicator backed by i18n keys (EN/FR/ES/PT) |
| UX-AIRPORTS-ADD-BOOKING-CTA-01 | — | P0 | R0 | DONE | Add conversion CTA layer and discoverable Terminal Guide nav entry on Airports | [#109](https://github.com/geinersito/paris-luxe-journey/pull/109) / `1508245` | Added localized "Terminal Guide" as first Airports dropdown item, localized `/:lang/airports#terminal-guide` entrypoint, and Airports CTA/navigation layer to improve booking discoverability and conversion |
| CONTENT-HOURLY-ITINERARIES-01 | — | P2 | R0 | DONE | Full `/hourly` page rewrite — use cases, pricing, FAQ + JSON-LD | `601a279` | 5 use cases, pricing guardrails (from €75/h, min 3h), FAQ accordion, FAQPage + Service JSON-LD, internal links to /excursions/versailles + /events + /airports/cdg, EN/ES/FR/PT i18n (45+ keys). |
| CONTENT-HOURLY-CTA-POLISH-01 | — | P1 | R0 | DONE | FloatingWA hourly-specific prefill + hero button i18n (4 langs) | `4600b90` | FloatingWA uses `buildHourlyWhatsAppUrl` on `/hourly` route; hero Versailles button i18nized via `hourly.heroCtaVersailles` key (EN/ES/FR/PT). |
| FUNNEL-CTA-REWIRE-01 | — | P0 | R1 | DONE | Replace all `/booking` navigate CTAs with contextual WA prefill | `7f0a007` | 17 files: airport×6, excursion×8, blog/sections×6, guides×2, NotFound, booking onSubmit. `genericBody` neutral (4 langs). 0 user-facing navigate("/booking") remaining. |
| CONTENT-BLOG-EDITORIAL-MAP-01 | — | P2 | R0 | TODO | Create blog editorial calendar (next 12 posts) | | Plan 2-4 posts/week cadence per SEO strategy; topics aligned with keyword research; assign authors; schedule publication dates |
| CONTENT-FAQ-VISUAL-AIDS-01 | — | P2 | R0 | TODO | Add visual aids to FAQ/Legal pages | | Payment flow diagram, cancellation timeline, vehicle class comparison chart; improves comprehension + reduces support queries |
| TECH-I18N-EXCURSIONS-REFACTOR-01 | — | P2 | R1 | TODO | Refactor Excursions.tsx embedded translations to centralized i18n | | Move 1759 lines of embedded EN/FR/ES/PT translations to src/i18n/excursions.ts; standardize on t() pattern; improves maintainability |

## Risk Gates (DoD by Risk)

- `R0` (UI-only):
  - CI green
  - quick manual check in impacted screen

- `R1` (Flow):
  - all `R0`
  - manual smoke A/B/C/D:
    - A: happy path
    - B: refresh works
    - C: TTL expired/corrupt redirects safely
    - D: back/cancel keeps state consistent
  - no sensitive data persisted
  - precedence is `location.state > session snapshot > redirect`

- `R2` (Money/checkout):
  - all `R1`
  - idempotency and double-submit protection verified
  - cleanup only on success

---

## RB-00-CANONICAL-STACK-01 — Decision Matrix & Go/No-Go

### Context

Three webhook handlers coexist, two table families are referenced, and v312 schema lives in `_local_orphaned`. This section defines the canonical stack based on evidence, not assumption.

### Candidate Stacks

| Aspect | Candidate A (current production) | Candidate B (v312-integrated) |
|---|---|---|
| **Payment create** | `supabase/functions/create-booking-payment/index.ts` | `supabase/functions/create-prepaid-payment-v312/index.ts` |
| **Tables** | `bookings` + `payments` (standard migrations) | `bookings_v312` + v312 payment tables |
| **Webhook** | `supabase/functions/stripe-webhooks/index.ts` (legacy, no idempotency) | `supabase/functions/stripe-webhooks-v312-integrated/index.ts` (has idempotency logic) |
| **Frontend uses?** | ✅ Yes — `src/pages/booking/Payment.tsx:298` calls `create-booking-payment` | ❌ No frontend path found |
| **Schema official?** | ✅ Yes — standard migrations | ⚠️ **NO** — `supabase/migrations/_local_orphaned/20251214_v312_payment_system.sql` |
| **Runbooks test?** | ❌ Not directly | ✅ `TESTING_E2E_V312.md`, `RUNBOOK_DEPLOYMENT_V312.md` |

## R0 Publication Sprint — DONE (2026-05-30)

| ID | Priority | Risk | Area | Description | Status | PR / SHA | Notes |
|---|---|---|---|---|---|---|---|
| PR-R0-11 | P0 | R0 | Assets/Trust | Blog FinalCTA: Fiat500 hero → Mercedes premium | DONE | PR-R0-11 / `<SHA>` | FinalCTA.tsx L60-61. Blog trust restaurado. |
| PR-R0-11b | P0 | R0 | Assets/Trust | Fiat500 eliminado de Hourly.tsx hero + useVehicles.tsx interior + FleetSection.tsx fallback | DONE | PR-R0-11b / `<SHA-R0-11b>` | 3 archivos, grep 0 residuales. /hourly VIP coherente. PUBLICATION UNBLOCKED. |
| PR-02c | P2 | R0 | WA/i18n | WA editoriales blog: BlogSidebar + FAQPage + BlogIndex eyebrows. BMW → "Mercedes y equivalente" (7 i18n files). | DONE | PR-02c | buildBlogWhatsAppUrl multilingual. Smoke ✅. |
| SEO-EXCURSIONS-DETAIL-01 | P1 | R0 | SEO | canonical + meta + OG + JSON-LD (BreadcrumbList+TouristTrip+FAQPage) en /excursions/versailles + /champagne + /loire-valley | DONE | SEO-01 | 3 archivos. data-rh ✅. 9 bloques ld+json válidos. TSC+Build ✅. |

**R0 Sprint final status: 10/10 blockers RESOLVED. Sitio publicable.**

## WA Contextual Sprint — DONE (2026-05-30)

| ID | Priority | Risk | Area | Description | Status | PR / SHA | Notes |
|---|---|---|---|---|---|---|---|
| WA-CONTEXTUAL-01 | P1 | R0 | CTA/Copy | ES legacy redirects /b2b + /aeropuertos/* | DONE | PR-01 / `<SHA>` | 0 broken routes |
| WA-CONTEXTUAL-02a | P1 | R0 | CTA/WA | WA contextual airports CDG/ORY/BVA + FloatingWA + Footer | DONE | PR-02a / `<SHA>` | helpers in eventsPrefill.ts |
| WA-CONTEXTUAL-02b | P1 | R0 | CTA/WA | WA contextual Excursions — 6 occurrences | DONE | PR-02b / `8545e36` | Excursions.tsx 6 CTAs → buildExcursionWhatsAppUrl/buildGenericWhatsAppUrl. 0 hardcoded wa.me en CTAs activos. |

### Go/No-Go Checklist

Before declaring a canonical stack, ALL must be ✅:

| # | Check | Candidate A | Candidate B | Notes |
|---|---|---|---|---|
| 1 | Schema in official migrations (not `_local_orphaned`) | ✅ | ❌ FAIL | v312 schema not promoted |
| 2 | Frontend points to canonical create endpoint | ✅ | ❌ | Payment.tsx uses `create-booking-payment` |
| 3 | Runbooks aligned with canonical | ❌ PARTIAL | ✅ | Runbooks reference v312 |
| 4 | Webhook has idempotency (event_id stored) | ❌ FAIL | ⚠️ Logic exists, no table | Neither has `processed_stripe_events` table |
| 5 | Rollback plan documented | ❌ | ❌ | Neither has explicit rollback |

### Decision (Provisional)

**Canonical = Candidate A** (until v312 migration is promoted to official).

Rationale:
- v312 schema is in `_local_orphaned` → cannot be canonical
- Frontend already uses Candidate A endpoints
- Candidate A tables exist in official migrations

**Decision becomes final** when:
1. v312 migration is promoted to official → re-evaluate (B may become canonical), OR
2. Candidate A receives idempotency + conflict handling upgrades → A confirmed as canonical

### Deprecated Components (pending cutover)

| Component | Path | Reason | Remove condition |
|---|---|---|---|
| Legacy webhook | `supabase/functions/stripe-webhooks/index.ts` | No idempotency, no v312 features | After canonical webhook gets idempotency table |
| v312 webhook (standalone) | `supabase/functions/stripe-webhooks-v312/index.ts` | Superseded by v312-integrated | After RB-00 decision is final |
| v312-integrated webhook | `supabase/functions/stripe-webhooks-v312-integrated/index.ts` | Not canonical (migration not official) | Becomes canonical if v312 migration promoted |
| Orphaned migration | `supabase/migrations/_local_orphaned/20251214_v312_payment_system.sql` | Local-only, not in remote SSOT | Promote to official OR archive permanently |

### Dependency Chain (RB-00 → RB-04)

```
RB-00 (this item, docs-only)
  ├── Unblocks: OPS-FN-CREATE-BOOKING-PAYMENT-NO-RETRY-ON-CONFLICT-01 (RB-01)
  │              → apply conflict fix on canonical endpoint only
  ├── Unblocks: OPS-STRIPE-LEGACY-DEPRECATE-01 (RB-02)
  │              → cutover/remove legacy webhook after canonical has idempotency
  ├── Unblocks: SEC-RESEND01-SECRETS-HYGIENE-01 (RB-03)
  │              → move secrets to Edge Functions (canonical stack)
  └── Unblocks: TZ-PARIS-DISPLAY-SSOT-01 (RB-04)
       → timezone audit (independent but sequenced for focus)
```

### Validation Checklist (post-merge)

To confirm docs match code reality, grep:

```bash
# Canonical endpoint used by frontend
grep -r "create-booking-payment" src/
# Webhook functions that exist
ls supabase/functions/stripe-webhooks*/
# v312 orphaned migration
ls supabase/migrations/_local_orphaned/*v312*
# Tables in official migrations
grep -r "CREATE TABLE.*bookings" supabase/migrations/*.sql
```
