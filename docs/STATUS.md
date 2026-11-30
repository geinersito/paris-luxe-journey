# STATUS (Booking UI/UX)

Estado operativo rapido para saber "donde estamos" en menos de 30 segundos.

## Disney Fast Track — pantalla 03 (2026-11-30)

- main `ff62a12285aa202d053f37604394fdbb747eded2`; #275 intacta en `0e40e4b`. CI Disney [#276](https://github.com/geinersito/paris-luxe-journey/pull/276), HEAD `2556cda`, [run 46375914954 PASS](https://github.com/geinersito/paris-luxe-journey/actions/runs/46375914954). GO del propietario para ambas Drafts; rama visual `feat/disney-03-trip-screen` apilada sobre #276, sin merge.
- Pantalla ES con marca/CSS existentes: origen/destino libres, ORY/CDG/BVA rápidos, fecha/hora de París y revisión local editable. Solo React state; sin cuenta, Google, WhatsApp, pagos, URLs con datos, persistencia, analytics o dependencias legacy. Restricciones de privacidad WA1 intactas; Places queda pendiente.
- Aceptación R1 específica de esta pantalla: A revisión sintética/errores/edición; B recarga reinicia memoria; C ignora legacy corrupto/caducado sin modificarlo; D Back/Forward sanos. PASS observado en Chrome desktop y 390/320 px, sin overflow; 16 comprobaciones de evidencia PASS, 0 recursos externos, storage vacío tras revisión limpia, 0 SW/analytics, CSP bloquea conexión/worker. Sin pagos ni /booking/details en este runtime: no sustituye ni dispensa R1/R2 antiguo (HOLD). Evidencia legible y capturas en PR visual; artefacto remoto en Actions. Tipos/lint/build Disney PASS local; CI del candidato se verifica en PR.
- Autodespliegue global sigue HOLD por «Confirm access» en app GitHub Hostinger; sin configuración alterada. #262 P0/R2 independiente; F1/WA1 y #266–274 intactos. Sin DNS, publicación, despliegue ni operaciones reales.
- Próximos 3: (1) revisar pantalla/Evidence Pack y CI exacta; (2) cerrar acceso a apps/autodespliegue antes de solicitar GO de integración secuencial #275 → CI → pantalla; (3) autorizar por separado Places/privacidad de direcciones/WhatsApp y completar captación, sin ampliar este slice.

## Disney Fast Track — CI 02 (2026-11-30)

- main verificado `ff62a12285aa202d053f37604394fdbb747eded2`; #275 conserva HEAD `0e40e4b`. GO del propietario para dos Drafts apiladas: CI/evidencias y pantalla visual local. Esta rama `feat/disney-02-ci-evidence` añade CI Disney sin modificar #275 ni CI legacy.
- Workflow sobre HEAD exacto de PR hacia main o `feat/disney-*`: tipos/lint, build independiente, guard de módulos con 7 rechazos, CSP HTML/cabeceras y artefacto con hashes/resumen en GitHub (30 días). Tailwind limitado al árbol Disney, preparado para TSX; sin ampliar módulos runtime permitidos. Build/7 negativos/tipos/lint y 125 tests frontend PASS local; resultado remoto en la PR.
- Autodespliegue HOLD: hPanel GIT sin proveedor conectado visible; instalación GitHub Hostinger exige «Confirm access». No acredita otras apps ni futuro subdominio. No configuración alterada. Sin merge, DNS, publicación o despliegue; #262/R2 HOLD, WA1/F1 intactos.
- Próximos 3: (1) verificar esta CI remota y evidencia en GitHub; (2) Draft visual con origen/destino, fecha/hora y manual, sin Google/WhatsApp/storage; (3) acreditar ausencia global de autodespliegue y solicitar GO específico antes del merge.

## Disney Fast Track — entrada aislada 01 (2026-11-30)

- main `ff62a12285aa202d053f37604394fdbb747eded2`. GO del propietario limitado a desarrollar/probar/abrir Draft de `DISNEY-FAST-TRACK-ISOLATION-01`, rama `feat/disney-01-isolated-entry`. Objetivo `disney.eliteparistransfer.com`; no configurado/publicado.
- Dos archivos técnicos: HTML con bootstrap mínimo y build propio (`node node_modules/vite/bin/vite.js build --config vite.disney.config.ts` → `dist-disney/`). Reutiliza CSS/fuentes/favicon; sin App/providers, checkout, Stripe, Supabase, SW, datos del cliente o analytics. CSP sin conexiones y guard de módulos del artefacto; no formulario, Google ni WhatsApp activos.
- R1 específico de esta entrada PASS: A render/artefacto/red; B refresh directo; C ignora storage legacy sintético corrupto/caducado sin borrarlo; D Back/Forward propio sin restaurar estado legacy. 10 observaciones desktop/móvil, 0 recursos externos/SW/analytics/escrituras del producto; CSP bloquea fetch/worker en fixture separado. 7 rechazos de imports, 125 frontend, 18 Deno offline, tipos app/root/config y build Disney PASS. No acredita el formulario futuro ni dispensa R1/R2 antiguo. Evidence Pack local `outputs/Disney-01-isolated-entry-20261130/`; CI remota y revisión pendientes.
- #262 P0/DOING y plan R2 en HOLD independiente; #266–#274 siguen Draft sin merge. F1 y WA1 intactos, sin ampliar direcciones privadas; F2 DEFERRED. Google Places y manual siguen requisitos futuros, sin activación. Sin DNS, claves, migraciones, despliegue, publicación ni operaciones reales.
- Próximos 3: (1) revisar/aceptar esta entrada con evidencia R1 propia; (2) tras GO separado, continuar formulario/Places con modo manual y cerrar proyección de direcciones; (3) comprobar cookies padre, hosting/automatismos y gates completos antes de cualquier publicación autorizada.

## SSOT

- Plan backlog (canonical): `docs/plan/IMPROVEMENTS.md`
- Plan narrativo detallado: `docs/PLAN_VIVO_MEJORAS_UI.md`
- Gobernanza: `docs/SUPERVISOR.md`
- Estado operativo: `docs/STATUS.md`
- Environments (Supabase A/B map, mirror): `docs/ops/ENVIRONMENTS.md` (SSOT in `paris-dispatcher`)
- Deploy runbooks canonical (Hostinger + beta tester): `docs/runbooks/HOSTINGER_ROOT_ERP_DEPLOY.md`, `docs/runbooks/BETA_TESTER_QUICKSTART.md`

## Disney Transfer Growth — propuesta v4.1 Zero Friction (2026-11-27)

- main HEAD verificado: `d9619ddec927a336f2fdefd96e06985d71b30d39`, merge persistido de [#261](https://github.com/geinersito/paris-luxe-journey/pull/261), HEAD expresamente autorizado `10f998c3`; CI #643 PASS. [#260](https://github.com/geinersito/paris-luxe-journey/pull/260) ya integrado en `a8c17166`. Preflight confirmó ausencia de despliegue automático; no se desplegó.
- DISNEY-FAMILY-BOOKING-01-F1 DONE, R1; contrato íntegro y sin consumidores runtime. Proyecto global DISNEY-FAMILY-BOOKING-01 conserva R2/TODO; el merge de F1 no autoriza otros slices ni activación.
- En curso documental: [borrador #263](https://github.com/geinersito/paris-luxe-journey/pull/263), [PLAN v4.1 Zero Friction](plan/DISNEY_WHATSAPP_FIRST_V4.md) propuesto para aprobación. Landing ES → formulario sin contacto → un botón abre WhatsApp prellenado → cliente pulsa Enviar → confirmación humana. Ninguna implementación autorizada; micro-PRs ≤4 archivos/<200 netas.
- Smoke manual aislado: B/C/D PASS; A llega a confirmación simulada, pero FAIL observado en limpieza legacy (snapshot, claves temporales de pago y contexto persisten). El propietario autorizó el 27/11/2026 (Europe/Paris) una dispensa puntual SOLO de ese subcontrol para F1 declarativo sin consumidores. El fallo no se corrige ni pasa a PASS; dispensa sin extensión a runtime, F2–F11, publicación o merge.
- Deuda P0 abierta: [BOOKING-POST-CONFIRMATION-CLEANUP-01 #262](https://github.com/geinersito/paris-luxe-journey/issues/262), limpieza/persistencia/logs personales y exposición efectiva legacy; corrección independiente no iniciada, resolver antes de reactivación.
- Próximos 3: (1) propietario decide aceptación del riesgo URL y GO merge #263 + solo WA1; (2) preparar WA1 aislado/Evidence Pack antes de su merge, solo tras GO; (3) cerrar aviso completo/canal/conservación, aislamiento analytics, tarifas/capacidad y QA antes de publicación. F2 conservado íntegro en anexo y aplazado; F3/DB, F4 completo y F5/backend/avisos aplazados. Dispensa F1 sin extensión a runtime/publicación.
- Legacy sigue exigiendo email; CGV/privacidad, tarifas, capacidad, colaboradores y requisitos jurídicos/técnicos bloquean publicación. F4 deberá rechazar/revisar horas DST inexistentes o ambiguas, sin conversión silenciosa; Europe/Paris presentación, UTC persistencia. Sin implementar F4.
- ORLY FIRST · WHATSAPP FIRST · CONVERSION FIRST · LESS IS MORE. Objetivo 10 reservas propias; publicidad 0 EUR. Booking→ERP NOT LIVE; ERP #1465 P3; intermediación separada/bloqueada; Latins nunca redistribuido. Sin Supabase/Stripe, endpoints, rutas activas, tarifas, comunicaciones ni despliegue.

- Contacto profesional público ya verificado: +33 6 68 25 11 02; abrir WhatsApp no acredita envío. Sin pedir nombre/teléfono/email: draft solo de tramos, F1 intacto. Revisión de diseño de privacidad completada, favorable SOLO para WA1 puro/sintético tras GO; datos justificados, sin direcciones privadas/texto libre, edades solo necesarias. `?text` mantiene riesgo residual a aceptar por el propietario, sin anonimización ni validación de captura real. Sin datos en URL propia/logs/analytics/storage; aislar captura saliente/global y legacy antes de montar. Exposición desplegada de #262 no auditada; sin solicitudes/mensajes reales.

## OPS Locks

## DEPLOY STATUS — 2026-04-29

**Status: HOLD — R0 sprint required**
**Reason: Strategic model not implemented. Events page has zero content. Homepage does not surface events/excursions.**
**Sprint plan: `docs/plan/CTO_PUBLICATION_SPRINT_2026_04_29.md`**
**Audit source: `docs/audits/STRATEGIC_REDESIGN_AUDIT_2026_04_29.md`**

### Technical blockers — ALL RESOLVED ✅
- ~~PUB-P0-001~~: ✅ DONE — PR #179 `dbe3ef7` — i18n blog keys
- ~~PUB-P0-002~~: ✅ DONE — PR #180 `62c6fad` — nav anchor absolutize
- ~~PUB-P0-003~~: ✅ DONE — PR #181 `c7a1039` — mobile hero clipping
- ~~PUB-P0-004~~: ✅ DONE — PR #182 `e00e8fb` — events transport fallback
- ~~PUB-P0-005~~: ✅ DONE — PR #183 `756fdcc` — versailles route + excursion links
- ~~PUB-P0-006~~: ✅ DONE — PR #184 `39b7909` — home JSON-LD brand fix
- ~~PUB-BUNDLE-001~~: ✅ DONE — PR #186 `e154c08` — production circular chunk crash fixed
- ~~PUB-P1-BRAND-META-001~~: ✅ DONE — PR #185 `f5f7943` — brand strings + PWA manifest → Paris Elite Services

**main HEAD: `f5f7943` — technically clean, CI green, Chrome production preview 6/6 routes OK**

### Strategic blockers — R0 sprint (open)

Active deploy gates from `docs/plan/CTO_PUBLICATION_SPRINT_2026_04_29.md`:

| ID | Blocker | Severity |
|---|---|---|
| ~~R0-05~~ | ~~Events feed stale~~ | ✅ RESOLVED — verified live 2026-05-30, feed has 10+ events May–Oct 2026 |
| ~~R0-06~~ | ~~Homepage: no Events surface~~ | ✅ RESOLVED — verified live 2026-05-30, 3 cards + See all events → present |
| ~~R0-07~~ | ~~Homepage: no Excursions preview~~ | ✅ RESOLVED — verified live 2026-05-30, 3 cards + Explore all excursions → present |
| ~~R0-01~~ | ~~Homepage: hero copy transport-SPA framing~~ | ✅ RESOLVED — verified live 2026-05-30, editorial/events/excursions framing active |
| ~~R0-02~~ | ~~Homepage: zero-stats block~~ | ✅ RESOLVED — verified live 2026-05-30, real testimonials (L.M./D.R./I.G.) — no fake stats |
| ~~R0-03~~ | ~~Mobile nav hamburger not functioning at 390px~~ | ✅ RESOLVED — verified live 2026-05-30, hamburger visible + functional at 390px |
| ~~R0-04~~ | ~~Mobile: booking widget in hero at 390px — both elements illegible~~ | ✅ RESOLVED — booking widget correctly hidden md:block in mobile, hero legible |
| ~~R0-08–10~~ | ~~Excursion detail pages~~ | ✅ RESOLVED — verified live 2026-05-30 |
| ~~R0-11~~ | ~~Blog CTA: Fiat 500~~ | ✅ RESOLVED PR-R0-11 + PR-R0-11b. All 4 occurrences of `1549317661` replaced. 0 remaining. |
| ~~R0-12~~ | ~~Airport CTAs English on ES~~ | ✅ RESOLVED — verified live 2026-05-30 |

Runtime hold (unchanged — separate from publication):
- EV ingest DB: NOT applied (PLJ-EV-INGEST-01A-DEPLOY-GATE R2 required)
- Edge Function: NOT deployed
- Payment/checkout: NOT activated
- Deploy target: content-only + quote-request (no DB/functions/payment)

## GOVERNANCE INCIDENT — 2026-04-28

**PR #176 branch-rescue included EV ingest scope (not reverted)**

- Files on main: `supabase/migrations/20260420110000_content_event_ingest_openagenda_01a.sql` + `supabase/functions/sync-events-openagenda/` + `supabase/functions/_shared/erpIngest.ts`
- Root cause: these files were already committed on `feat/ev-ingest-01b` before the cleanup session; base diff against main captured them.
- Production impact: **NONE** — DB migration NOT applied, Edge Function NOT deployed, runtime NOT active.
- Decision: Accept (no revert). Transform to controlled state: code in main, runtime BLOCKED pending PLJ-EV-INGEST-01A-DEPLOY-GATE (R2).
- **DO NOT run**: `supabase db push`, `supabase functions deploy`, any OpenAgenda sync.

## OPS — Hostinger deploy runbooks canonicalized (LOCKED ✅)

**main@bdda7bc**

- Added canonical runbooks:
  - `docs/runbooks/HOSTINGER_ROOT_ERP_DEPLOY.md`
  - `docs/runbooks/BETA_TESTER_QUICKSTART.md`
- Dispatcher mirrors must point to these canonical documents.

## Main HEAD (Last feature merge baseline)

Docs-only PRs may be newer than this SHA; see "Ultimos PRs" for exact merge order.

- Branch: `main`
- SHA: `b4e1e689df8b4e64a89f0455a7bdfc752e72324a`
- Baseline feature: `BOOKING-REQUEST-INTAKE-01` — bridge table + edge fn + /booking/pending + Telegram ✅
- Last updated: `2026-08-01`

## Ultimos PRs mergeados en main

1. `6d3f2a7` fix(booking): TELEGRAM_CHAT_ID secret name fix — smoke verified ✅ (2026-05-31)
2. `8e4474f` feat(booking): BOOKING-REQUEST-INTAKE-01 — bridge table + edge fn + /booking/pending (2026-05-31) ✅
3. `8401f64` docs(ssot): correct HEAD SHA in STATUS.md (2026-05-31) ✅
4. `017e1c1` docs: CONTENT-HOURLY-CTA-POLISH-01 (2026-05-31) ✅
5. `7f0a007` FUNNEL-CTA-REWIRE-01 — contextual WA prefill (2026-05-31) ✅
2. `4600b90` fix(hourly): contextual WA prefill on /hourly + i18n hero button (2026-05-31) ✅ CONTENT-HOURLY-CTA-POLISH-01
3. `601a279` feat(hourly): CONTENT-HOURLY-ITINERARIES-01 — full page rewrite + i18n (2026-05-31) ✅
4. `86793ea` chore(webhooks): OPS-STRIPE-LEGACY-DEPRECATE-01 PR3 — delete legacy handlers (2026-05-31) ✅
5. `ce2ba56` fix(blog): correct cross-link paths — add missing /transport/ segment (2026-05-31) ✅
6. `3dcc22e` feat(blog): SEO-INTERNALLINK-RULES-01 — internal links EN articles (2026-05-31) ✅
7. `#226` - feat(launch): WA contextual, ES redirects, excursion SEO, events filter (2026-05-31) (`3b7ae2d`) ✅ LAUNCH SPRINT DONE
2. `#225` - fix(launch): cache headers, event CTA, broken images, remove unverified stars (2026-05-30) (`8545e36`) ✅
3. `#180` - fix(nav): absolutize fleet/about/contact anchors to /#hash (2026-04-28) (`62c6fad`) ✅ PUB-P0-002 DONE
2. `#179` - fix(i18n): add missing blog keys — pageTitle, readMore, notFound.* (2026-04-28) (`dbe3ef7`) ✅ PUB-P0-001 DONE
3. `#176` - chore: close booking UI/i18n/assets cleanup without DB changes (2026-04-28) (`bd48d89`) ⚠️ GOVERNANCE NOTE: included EV ingest scope — see GOVERNANCE INCIDENT above
2. `#159` - fix(pricing): align v312 partner floors to locked rates (2026-02) (`601ef9c`)
2. `#158` - fix(pricing): update fixed rates + hourly displayRate (2026-02) (`d110106`)
3. `#156` - fix(i18n): change "Live Updates" to "Updated" in events page (`37c38b1`)
4. `#155` - fix(i18n): add missing events translation keys + UX improvements (`dbcb9e1`)
5. `#154` - fix(events): listing-first layout order + reduced spacing (`2e8b0c7`)
6. `#142` - fix(blog): clamp hero media and align category page with sidebar layout (`050b179`)
7. `#141` - fix(events): tighten vertical spacing density on listing sections (`8478715`)
8. `#139` - feat(events): add quick filters sidebar jump menu (`61ccf5e`)
9. `#137` - fix(events): compact hero spacing to match excursions (`1d3fd5c`)
10. `#135` - chore(copy): coherence sweep for ES/EN/FR B2B wording (`95aba65`)
11. `#133` - feat(analytics): enrich GA4 payload with locale and attribution (`e990e7b`)
12. `#131` - chore(copy): qa PT wording for home and B2B pages (`200b434`)
13. `#129` - fix(copy): align footer wording with B2C+B2B framing (`87db9ec`)
14. `#127` - feat(analytics): track B2B page CTAs (agencies/companies) (`30c2cd3`)
15. `#125` - feat(analytics): GA4 events for CTA, WhatsApp and contact form (`409131a`)
16. `#123` - feat: B2B pages (/agencias, /empresas) + navbar B2B dropdown (`2d33719`)
17. `#121` - fix(copy): remove Premium Fleet heading (FleetSection) (`55e0a4f`)
18. `#120` - feat(copy): home conversion copy via centralized i18n (ES/PT/EN/FR) (`4c6df6b`)
19. `#119` - docs(ssot): defer UX-BRANDING-APPROACHABLE-01 after UI revert (#118) (`151e8e3`)
20. `#118` - revert(ui): restore previous design (revert PR1 tokens + PR2 components) (`5b25f7c`)
21. `#116` - ux(components): baseline buttons/cards/badges/inputs for approachable branding (PR2 UX-BRANDING-APPROACHABLE-01) (`afeafbb`)
22. `#115` - docs(ssot): mark PR1 tokens done; set PR2 components as next (UX-BRANDING-APPROACHABLE-01) (`49ac97b`)
23. `#114` - ux(theme): shift tokens to professional trustworthy palette (PR1 UX-BRANDING-APPROACHABLE-01) (`906a898`)
24. `#113` - docs(ssot): add approachable branding item (UX-BRANDING-APPROACHABLE-01) (`97d7e23`)
25. `#111` - seo(airports): metadata + canonical + JSON-LD (SEO-AIRPORTS-METADATA-01) (`85fa587`)
26. `#109` - UX-AIRPORTS-ADD-BOOKING-CTA-01 (`1508245`)
27. `#107` - content(airports): add terminal guide section (CONTENT-AIRPORTS-TERMINAL-GUIDE-01) (`a0108d6`)
28. `#105` - content(trust): add sitewide trust signals block (`97e0777`)

## Done / Shipped

- **R0-01** ✅ RESOLVED — verified live 2026-05-30 — Hero copy editorial/events/excursions framing active. No PR needed.
- **R0-02** ✅ RESOLVED — verified live 2026-05-30 — Zero-stats block gone, real testimonials (L.M./D.R./I.G.) active. No PR needed.
- **R0-05** ✅ RESOLVED — verified live 2026-05-30 — Events feed has 10+ events May–Oct 2026. No PR needed.
- **R0-06** ✅ RESOLVED — verified live 2026-05-30 — Homepage Events 3-card grid + "See all events →" active. No PR needed.
- **R0-07** ✅ RESOLVED — verified live 2026-05-30 — Homepage Excursions 3-card grid + "Explore all excursions →" active. No PR needed.
- **PR-R0-11b** ✅ DONE — Hourly.tsx + FleetSection.tsx + useVehicles.tsx — `1549317661` (Fiat 500) → `1571607388263` (Mercedes interior) + `1563720223185` (Mercedes exterior). 0 occurrences remaining. Smoke: hero img confirmed, 0 old IDs on homepage. R0.
- **WA-CONTEXTUAL-02b** ✅ DONE — PR-02b — `8545e36` — Excursions.tsx 6 CTAs → buildExcursionWhatsAppUrl/buildGenericWhatsAppUrl. 0 hardcoded wa.me en CTAs activos. R0.
- **WA-CONTEXTUAL-02a** ✅ DONE — PR-02a — Airports CDG/ORY/BVA + FloatingWhatsApp + Footer → helpers contextual multilingual. eventsPrefill.ts +3 helpers. R0.
- **PR-01-ROUTES-ES** ✅ DONE — ES legacy redirects /b2b + /aeropuertos/*. R0.
- **R0-03** ✅ RESOLVED — verified live 2026-05-30 — Mobile hamburger functional at 390px. No PR needed.
- **R0-04** ✅ RESOLVED — verified live 2026-05-30 — Mobile hero legible, booking widget hidden md:block. No PR needed.
- **PUB-P0-002** ✅ DONE — PR **#180** — `62c6fad` — Absolutized nav anchors `#fleet`, `#about`, `#contact` → `/#fleet`, `/#about`, `/#contact` in Navbar.tsx. Relative hrefs resolved to current sub-page path on `/events`, `/airports/*`, `/excursions`. 1 file, 3-line change. Gates: type-check + build + smoke (4/4) PASS.
- **PUB-P0-001** ✅ DONE — PR **#179** — `dbe3ef7` — Added 16 missing blog i18n keys (`blog.pageTitle`, `blog.readMore`, `blog.notFound.*`, `blog.article/articles/searchInCategory/pageDescription`) across EN/ES/FR/PT + `Translation` type. Fixes raw key display in blog `<title>`, article cards, and 404 page. Gates: type-check + build + smoke PASS.
- **PRICING-UPDATE-2026-02-V312** ✅ DONE — PR **#159** — `601ef9c` — Updated all 17 Partner Floor values in V3.1.2 pricing system to produce exact LOCKED prepaid prices (formula: PF = target - FC + PD). Revenue-critical hotfix: fixes €10-20 underpricing per ride across all routes. Changes: CDG 100/130, ORY 90/115, gares unified 80/100, DLP 120/145, VRS 95/120, etc. Gates: type-check + build PASS. No logic/fee changes (FC/PD/buffer intact).
- **PRICING-UPDATE-2026-02** ✅ DONE — PR **#158** — `d110106` — Updated pricing.ts (shadow/fallback system) with LOCKED rates v2.0: airports +40-50% (CDG 100/130, ORY 90/115), gares unified 80/100, city wait 30min, hourly displayRate 70€ (rate 75€ for calc). Serves as SSOT reference + legacy fallback. Version v1.0 → v2.0.
- **EVENTS-COPY-ACCURACY-01** ✅ DONE — PR **#156** — `37c38b1` — Changed "Live Updates" to "Updated" pill label in Events hero to avoid over-promising real-time data (feed is JSON-based). Copy-only change across 4 locales (ES/EN/FR/PT)
- **EVENTS-I18N-KEYS-UX-01** ✅ DONE — PR **#155** — `dbcb9e1` — Added missing `events.*` translation keys (getQuote, whatsappMicrocopy, ctaWhatsApp, ctaEmail, navigation) + safe fallbacks to prevent raw key display. Also fixed button text truncation ("Pedir Presupue..." → full "Pedir Presupuesto") by changing layout to vertical and improved category badge contrast (semi-transparent → solid bg-primary/90)
- **EVENTS-LISTING-FIRST-01** ✅ DONE — PR **#154** — `2e8b0c7` — Reordered Events page sections to listing-first approach (Hero → Listing → TrustSignals → CTA) and reduced hero padding/margins to display first event cards above-the-fold faster. Sidebar navigation and anchor scroll behavior preserved (layout-only)
- **BLOG-HERO-SIDEBAR-CONSISTENCY-01** ✅ DONE — PR **#142** — `050b179edd3fbba0b2fc4982c8cdcdf2efc8d2bb` — Clamp blog post hero media height (aspect ratio + max height) and align blog category layout to desktop 8/4 with sticky sidebar for visual family consistency with Events/Excursions (layout-only)
- **EVENTS-SPACE-DENSITY-01** ✅ DONE — PR **#141** — `8478715bd40245ac3a013f6a3f862ff9a5e0b005` — Reduce vertical spacing across Events page sections (trust/listings/CTA rhythm, inter-block gaps, and heading margins) while preserving sidebar behavior and event feed logic (layout-only)
- **EVENTS-QUICK-FILTERS-SIDEBAR-01** ✅ DONE — PR **#139** — `61ccf5eca98beef1318c2d21dd2fe4cd1ce06225` — Add Excursions-style quick-filters sidebar on Events page with anchor jump navigation (`events-week`, `events-month`) and active section highlight via `IntersectionObserver` (layout/navigation-only)
- **EVENTS-HERO-COMPACT-01** ✅ DONE — PR **#137** — `1d3fd5c822c8030c61dd4fc2beb583eb9749d4f3` — Reduce Events hero vertical spacing to compact standard aligned with Excursions (layout-only, no functional changes)
- **COPY-COHERENCE-ES-EN-FR-01** ✅ DONE — PR **#135** — `95aba65db23db42fcb22a352cd6576cba64de936` — Copy-only coherence sweep for ES/EN/FR in B2B wording (accents, terminology, and non-touristic corporate tone)
- **GA4-ENRICHMENT-01** ✅ DONE — PR **#133** — `e990e7b80ec832e17dc2fc3d14b49d2b4a87d32b` — Enrich GA4 payload with `locale`, `placement`, `href` and URL `utm_*`; add explicit CTA placement/href in Home, Agencies and Companies
- **COPY-QA-PT-01** ✅ DONE — PR **#131** — `200b434e1319481e3cce77cec1e0390242e150bb` — PT copy QA for accents/orthography and terminology consistency across Home + B2B sections (copy-only, no functional changes)
- **FOOTER-COPY-ALIGN-01** ✅ DONE — PR **#129** — `87db9ec3220cd5a5d93785610766ef2cf4ca75ad` — Align footer framing to private transfers + B2B; remove legacy luxury/tours wording (i18n ES/PT/EN/FR)
- **GA4-EVENTS-01** ✅ DONE — PR **#125** — `409131af` — Home CTAs + WhatsApp + contact `form_start`/`form_submit` via centralized analytics helper
- **GA4-B2B-CTAS-01** ✅ DONE — PR **#127** — `30c2cd3c` — B2B CTA tracking on `/agencias` and `/empresas` (`cta_click` -> `/contact`)
- **B2B-PAGES-01** ✅ DONE — PR **#123** — `2d337191` — `/agencias` + `/empresas` + dropdown **B2B** en navbar

## SEO Sprint — 2026-06-03/04

Live Playwright audit confirmed gaps. CTO-approved sequence:

| # | ID | Status |
|---|---|---|
| 1 | PR-SEO-HOME-01 | ✅ DONE PR #231 `f3bfbef` — og:image `.jpg`→`.png` + canonical trailing slash. 12/12 smoke. |
| 2 | PR-SEO-COMMERCIAL-PAGES-01 | ✅ DONE PR #232 `60e6d0d` — Excursions/FAQ/Booking/Airports Helmet coverage. 30/30 smoke. |
| 3 | PR-SEO-FLEET-CANONICAL-01 | ✅ DONE PR #234 `2c08e95` — `/fleet` dedicated page, HashRedirect removed, canonical + H1 + OG. R1. |
| 3b | VISUAL-REFRESH-2026-04 | ✅ DONE PR #230 `cfa4309` — 2026 editorial design sitewide. Restored from stash after SEO rebase regression. 6/6 smoke. |
| 4 | PR-SEO-FAQ-SCHEMA-01 | TODO — FAQPage JSON-LD structured data |
| 5 | PR-SEO-HREFLANG-01 | TODO — hreflang global (EN/FR/ES/PT + x-default) |

**main HEAD:** `cd27d41` — 2026-08-02

**DEPLOY NOTE:** Corrección: producción (eliteparistransfer.com) se hospeda en **Hostinger**, no Netlify (nota anterior incorrecta). Desplegado y verificado el 2026-08-02 vía SFTP manual siguiendo `docs/runbooks/HOSTINGER_ROOT_ERP_DEPLOY.md` — producción coincide con `main` en `cd27d41`. Hallazgo previo (`OPS-PROD-DEPLOY-PREFLIGHT-01`): producción llevaba 16 commits de retraso (desde `2c08e95`, 2026-06-04) sin que ningún deploy anterior lo hubiera sincronizado.

## Ahora en curso

- **OPS-PROD-DEPLOY-SSH-RUNBOOK-01** (P0/R0) — **DONE ✅** — Documenta el método persistente de despliegue SSH en `docs/runbooks/HOSTINGER_ROOT_ERP_DEPLOY.md`: alias local esperado `eliteparis-hostinger`, mapeo de destinos (booking/erp/beta-erp/tasks), transferencia obligatoria en dos fases (`index.html` siempre al final, `.htaccess` excluido, sin `--delete`/`rm`/limpieza remota), backup previo, smoke post-deploy y procedimiento de rollback (antes inexistente). Resuelve el hallazgo de `OPS-PROD-DEPLOY-PREFLIGHT-01`. Solo documentación — sin IP, usuario, puerto ni fingerprints (viven únicamente en el `~/.ssh/config` local de cada operador). PR: [#250](https://github.com/geinersito/paris-luxe-journey/pull/250).

- **EVENTS-TEMPORAL-INTEGRITY-01** (P0/R1) — **DOING** — SSOT único de clasificación temporal de eventos (`src/lib/events/classify.ts`, consciente de Europe/Paris): un evento finalizado desaparece inmediatamente de Home y de las listas actuales, se excluye de `EventScheduled` en JSON-LD, y solo aparece en "Recently Ended" durante la gracia existente de 7 días. "This Week"/"This Month" ahora se derivan del calendario real de Europe/Paris (solapamiento de rango semana/mes), no de los arrays congelados `thisWeek`/`thisMonth` de `events-feed.json`. La misma colección elegible deduplicada alimenta UI y JSON-LD. Resuelto de la auditoría `EVENTS-REFRESH-2026-01`. 24 tests nuevos con reloj fijado. No toca `events-feed.json`, imágenes, copy, traducciones, enlaces, CTA ni diseño de tarjetas — eso llega con `EVENTS-DATA-REFRESH-01`/`EVENTS-UX-REDESIGN-01`/`EVENTS-CONTENT-IMAGES-01`. PR: [#245](https://github.com/geinersito/paris-luxe-journey/pull/245).
- **CONTENT-FAQ-PRIVATEDRIVER-24H-01A** (P0/R0) — **DOING** — Corrige `faq.questions.privateDriver.answer` en EN/ES/PT: retira la promesa no respaldada de "24/7 assistance", conserva solo prestaciones verificables (chófer, vehículo, agua, wifi) y reformula los servicios adicionales como bajo solicitud y sujetos a confirmación. Resuelto de la auditoría `CONTENT-FAQ-24H-CLAIMS-01`: era la única respuesta del FAQ que bloqueaba directamente `PR-SEO-FAQ-SCHEMA-01`. FR sin tocar — nunca tuvo el claim 24/7 (su divergencia editorial se trata aparte). Sin cambios en CTA, footer, badges, Terms, aeropuertos, email templates ni código muerto. PR: [#244](https://github.com/geinersito/paris-luxe-journey/pull/244).
- **CONTENT-FAQ-ADVANCE-NOTICE-01B** (P0/R0) — **DOING** — Corrige `faq.questions.advanceBooking.answer` en FR: retira el claim de "24 heures pour garantir la disponibilité", remite a revisión manual de itinerario/vehículo y marca las solicitudes con poca antelación como "sur demande", no garantizadas. Completa la alineación de anticipación EN/FR/ES/PT (sigue a `01A`, PR [#242](https://github.com/geinersito/paris-luxe-journey/pull/242)). `PR-SEO-FAQ-SCHEMA-01` sigue BLOCKED únicamente por la auditoría/corrección de claims 24/7. PR: [#243](https://github.com/geinersito/paris-luxe-journey/pull/243).
- **CONTENT-FAQ-ADVANCE-NOTICE-01A** (P0/R0) — **DONE ✅** — Corrige `faq.questions.advanceBooking.answer` en EN/ES/PT: elimina el conflicto de plazos arbitrarios 24h(FR)/48h(EN/ES/PT) y la promesa no respaldada de disponibilidad last-minute; remite a revisión manual de itinerario/vehículo y marca las solicitudes con poca antelación como "bajo solicitud / sob consulta", no garantizadas. No introduce una ventana mínima ficticia — ningún guard de booking la aplica. `01B` (FR) sigue inmediatamente después. `PR-SEO-FAQ-SCHEMA-01` sigue BLOCKED por FR y 24/7. PR: [#242](https://github.com/geinersito/paris-luxe-journey/pull/242).
- **CONTENT-FAQ-CANCELLATION-SSOT-01B** (P0/R0) — **DONE ✅** — Corrige `faq.questions.cancellation.answer` en FR: retira el claim no respaldado de "24h entièrement remboursé", remite a Conditions + contacto y aclara que el reembolso no es automático. Completa la alineación de cancelación EN/FR/ES/PT (sigue a `01A`, PR [#240](https://github.com/geinersito/paris-luxe-journey/pull/240)). `PR-SEO-FAQ-SCHEMA-01` sigue BLOCKED por anticipación (24h/48h) y 24/7. PR: [#241](https://github.com/geinersito/paris-luxe-journey/pull/241).
- **CONTENT-FAQ-CANCELLATION-SSOT-01A** (P0/R0) — **DONE ✅** — Corrige `faq.questions.cancellation.answer` en EN/ES/PT: retira el claim binario no respaldado "sin cargo hasta 24h / 50% después" (contradice el esquema de 3 tramos de Terms/Confirmation y el flujo de reembolso "no definido" en `BOOKING_MODEL.md`); remite a Terms + contacto y aclara que el reembolso no es automático. No copia los tramos de Terms al FAQ como si hubiera un proceso automatizado — el runtime no lo implementa. `01B` (FR) sigue inmediatamente después. `PR-SEO-FAQ-SCHEMA-01` sigue BLOCKED por FR, anticipación (24h/48h) y 24/7. PR: [#240](https://github.com/geinersito/paris-luxe-journey/pull/240).
- **CONTENT-FAQ-PAYMENT-SSOT-01B** (P0/R0) — **DONE ✅** — Corrige `faq.questions.deposit.answer` en FR: retira el claim no respaldado de "acompte du 30% + solde", alineado con `TermsPage.tsx` ("100% online payment required") y `pricing.payment.method = "100%_online"`. Completa la alineación EN/FR/ES/PT con Terms/pricing (sigue a `01A`, PR [#238](https://github.com/geinersito/paris-luxe-journey/pull/238)). `PR-SEO-FAQ-SCHEMA-01` sigue BLOCKED — cancelación, anticipación y 24/7 siguen pendientes. PR: [#239](https://github.com/geinersito/paris-luxe-journey/pull/239).
- **CONTENT-FAQ-PAYMENT-SSOT-01A** (P0/R0) — **DONE ✅** — Corrige `faq.questions.deposit.answer` en EN/ES/PT: retira el claim no respaldado de "depósito del 30% + saldo posterior", alineado con `TermsPage.tsx` ("100% online payment required") y `pricing.payment.method = "100%_online"`. Hallazgo de `AUDIT-FAQ-CLAIMS-01`: era un RUNTIME-MISMATCH directo entre FAQ y Terms/pricing. Sin cambios en `Confirmation.tsx`, `pricing.ts` ni Stripe. `01B` (FR) sigue inmediatamente después; luego `CONTENT-FAQ-CANCELLATION-SSOT-01`, `CONTENT-FAQ-ADVANCE-NOTICE-01`, `CONTENT-FAQ-24H-CLAIMS-*`. `PR-SEO-FAQ-SCHEMA-01` sigue BLOCKED hasta completar la secuencia. PR: [#238](https://github.com/geinersito/paris-luxe-journey/pull/238).
- **CONTENT-FAQ-FLEET-CONSISTENCY-01** (P2/R0) — **DONE ✅** — Retira BMW y los claims no validados de "menos de 2 años" / SUV de la respuesta `faq.questions.vehicleTypes` en EN/ES/PT (FR ya estaba libre de estos claims, sin tocar). Cambio de copy/i18n únicamente; requisito previo antes de autorizar `PR-SEO-FAQ-SCHEMA-01` para no amplificar vía datos estructurados una afirmación de flota inconsistente. PR: [#237](https://github.com/geinersito/paris-luxe-journey/pull/237).
- **OPS-HUSKY-HOOKS-01** (P0/R0) — **DONE ✅** — `pre-commit`/`pre-push` restaurados de `100644` a `100755` (nunca ejecutables desde el commit inicial). `post-merge` (`npm install` automático tras cada merge/pull, sin revisión) eliminado — recuperable del historial. Sin cambios en código de producto ni dependencias. PR: [#236](https://github.com/geinersito/paris-luxe-journey/pull/236).
- **OPS-CI-TEST-GATE-01** (P0/R0) — **DONE ✅** — Node 20 pinned via `engines.node`; new `test:ci` script (`vitest run`) added as mandatory CI gate before build. No product code touched. PR: [#235](https://github.com/geinersito/paris-luxe-journey/pull/235).
- **R0-SPRINT** (P0/R0) — **DONE ✅** — 10/10 blockers resolved. Sitio publicable. No hay blocker de publicación activo.
- **SEO-EXCURSIONS-DETAIL-01** (P1/R0) — **DONE ✅** — canonical + meta title/description + OG + 3×JSON-LD (BreadcrumbList + TouristTrip + FAQPage) en versailles/champagne/loire-valley. Helmet data-rh ✅. 3 archivos. TSC ✅ Build ✅ (40s). Smoke: 3/3 páginas con ld+json válido, canonical correcto, BMW 0.
- **PR-02c** (P2/R0) — **DONE ✅** — WA editoriales: BlogSidebar.tsx hardcoded EN → buildBlogWhatsAppUrl(i18n.language). FAQPage.tsx bare wa.me → helper con mensaje. BlogIndex.tsx eyebrows hardcoded → i18n keys. BMW eliminado de premiumVehicles en 7 archivos i18n (es/en/fr/pt .ts + es/en/fr .json). Smoke: 0 BMW, eyebrow FR "Découvrir Paris" ✅, FAQ WA con mensaje prefill ✅. TSC ✅ Build ✅.
- **PR-EV-INGEST-01A** (P1/R1) — **MERGED-CODE / DEPLOY-HOLD** — Code + migration on main (`bd48d89`) via PR #176. DB NOT applied. Function NOT deployed. Runtime NOT active. Next action: PLJ-EV-INGEST-01A-DEPLOY-GATE (R2) — see IMPROVEMENTS.md.
- **OPS-STRIPE-LEGACY-DEPRECATE-01** (P2/R0→R1) — **DOING** — PR1 ✅ PR2 ✅ telemetry activo; waiting 48–72h no-hit window para PR3 removal.
- **UX-BRANDING-APPROACHABLE-01** (P1/R0) — **DEFERRED** — Reverted en #118. Revisit con measurement plan antes de reactivar.

## Siguientes items (post-publicación, priorizados por revenue)

1. **PR-SEO-FAQ-SCHEMA-01** (P2/R0) — Add FAQPage JSON-LD structured data
2. **PR-SEO-HREFLANG-01** (P2/R0) — hreflang global (EN/FR/ES/PT + x-default)
3. **CONTENT-BLOG-CTA-UPSELL-01** (P1/R0) — Añadir CTA excursiones en artículos de aeropuerto (ticket medio)
4. **PLJ-EV-INGEST-01A-DEPLOY-GATE** (P1/R2) — BLOCKED: 6 gates required. No deploy until all pass.
5. **PLJ-DB-001** (P1/R1) — BLOCKED: dispatch_* cross-repo sign-off → paris-dispatcher

## Urgent out-of-repo

- **None** — Previous RGPD concern (`Gestion-PES`) confirmed already PRIVATE ✅

## Workspace _lab audit (2026-02-10)
- 5 projects audited in `_lab/`, 4 archived, 1 still testing (boers-vtc-docs)
- VTC360 pricing engine: **no portage** — SSOT pricing already superior
- Full audit table: `docs/GOVERNANCE_CROSSREPO.md` §8
- **RGPD action**: `geinersito/Gestion-PES` repo is PUBLIC with real PII — set to PRIVATE

## Regla de actualizacion

Cada PR debe actualizar este archivo con:

1. `main HEAD` baseline (solo cuando cambie el ultimo merge de feature/hotfix, no por PRs docs-only),
2. "Ahora en curso" (ID activo),
3. "Siguientes 3 items" (orden de prioridad).
