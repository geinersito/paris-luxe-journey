# STATUS (Booking UI/UX)

Estado operativo rapido para saber "donde estamos" en menos de 30 segundos.

## Disney Fast Track — privacidad en español (Draft, 2026-12-04)

- Main HEAD `713f2283d1e66419afdeacb8690655ddc291b40d`, intacto. Item en curso `DISNEY-FAST-TRACK-PRIVACY-ES-01`; [Draft #295](https://github.com/geinersito/paris-luxe-journey/pull/295), rama `docs/disney-privacy-es-20261204`. GO limitado del propietario para enlace y aviso Disney en una micro-PR Draft, sin merge/despliegue.
- Aviso español local bajo el formulario y enlace por ancla, sin abandonar la página ni añadir router, almacenamiento o CTA de envío. Marca/contacto confirmados por el propietario: Paris Elite Services, `info@eliteparistransfer.com`, +33 6 68 25 11 02. Borrador visible: titular/domicilio, destinatarios/transferencias y copias pendientes; seis meses para consultas/chats sin reserva es solo propuesta sin aprobar/aplicar. No publicar ni declarar cumplimiento cerrado.
- [Piloto privado y Evidence Pack](https://github.com/geinersito/paris-luxe-journey/pull/294#issuecomment-7411529817): mensaje/retorno en iPhone y escritorio favorables dentro del alcance; recepción desde otra cuenta y Android pendientes. No se repiten envíos reales. Google desactivado; WA1/F1 y checkout intactos; #262/R2 HOLD independiente.
- Próximos 3: (1) CI/QA y revisión de esta Draft; (2) confirmar los datos pendientes del aviso y condiciones comerciales; (3) cerrar aceptación del canal/cobertura y obtener GO independiente para integración/publicación. Sin funciones intermedias, DNS o despliegue.

<!-- DISNEY10-INTEGRATION-BEGIN -->
## Disney Fast Track — cierre de integración 10 (2026-12-04)

- GO expreso del propietario para #289 → #294, sincronización secuencial con main, ambas CI PASS y verificación de HEAD/padres/árbol antes de cada merge. Main base de este cierre: `a2a37245dce50fb43d985f761085d8cd4d402e9a`. Integradas previamente: #289 → `0d51349`; #290 → `be7b52d`; #291 → `bdbc386`; #292 → `ee0c3ff`; #293 → `a2a3724`. Cierre de #294 efectivo al integrar esta PR; no anticipa su resultado ni pruebas posteriores.
- Item en curso `DISNEY-FAST-TRACK-ZONES-10F`; solo bookkeeping de aceptación/sincronización, runtime/tests/CI preservados frente al candidato aprobado `81c95ae`. Gates exactos y smoke R1 consolidado, 61 regresiones Disney/125 principales/build y tres mensajes comerciales se acreditan de nuevo en el [Evidence Pack de integración](https://github.com/geinersito/paris-luxe-journey/pull/294#issue-6789768384). Sin dispensa legacy.
- Google real continúa desactivado; zona predefinida propia, direcciones exactas/etiquetas Google/contacto/extras fuera del enlace, un CTA y confirmación humana. Apertura no acredita envío/recepción/reserva. Sin persistencia, checkout, analytics o SW. #262/P0/R2 HOLD abierto; F1/WA1 intactos, #264–274 sin integrar y F2 aplazado. Sin mensajes reales, API/facturación, tarifas/DB/pagos, DNS, publicación o despliegue. Piloto real, privacidad/canal/conservación y publicación requieren sus GO independientes.
- Próximos 3: (1) validación consolidada de main y Evidence Pack, deteniéndose ante fallo; (2) propietario/CTO revisa formulario y mensajes del Evidence Pack consolidado; (3) aceptación real del canal, privacidad/landing/tarifas y publicación con autorizaciones independientes, sin funciones intermedias ni activar Google.

<!-- DISNEY10-INTEGRATION-END -->

## Disney Fast Track — 10f Zonas en el trayecto y regresiones (Draft, 2026-12-04)

- Main intacto `3a6ed9ab78bd3d8aa0d71d1505e136c13ab0fc3f`. Item `DISNEY-FAST-TRACK-ZONES-10F`; referencia `feat/disney-10f-zone-controls`. GO expreso del propietario para zonas y nuevas Drafts apiladas sobre #292; #289–292 intactas. Dos slices mínimos: contrato/proyección y controles/regresiones.
- Selección inline de seis zonas en cada punto, sin nueva etapa/CTA ni dirección exacta obligatoria. Conserva texto privado y permite corregir zona; controles de versión descartan selecciones Google tardías. 61 regresiones sintéticas locales PASS, incluidas las 49 previas.
- Tipos/lint/build Disney/7 rechazos/perfiles CSP PASS locales; resultados exactos por HEAD, regresiones, smoke R1 y tres fichas Orly–Disney/CDG–París/ida-vuelta en Evidence Pack GitHub antes de aceptación. No anticipa CI ni acredita recepción real.
- Google real desactivado; WA1/F1/checkout intactos. Direcciones privadas/Google/contacto/extras fuera del enlace; zonas solo enum propio elegido, sin inferir desde texto o Google. Sin mensajes reales, merge, DB/pagos/tarifas, facturación, DNS, publicación o despliegue. #262/P0/R2 HOLD abierto; F2 aplazado.
- Próximos 3: (1) verificar las zonas autorizadas y repetir privacidad/R1; (2) revisión CTO/propietario de Drafts/Evidence Pack, sin merge; (3) integración, aceptación real del canal, privacidad y publicación con sus GO independientes.

## Disney Fast Track — 10e Contrato y proyección de zonas (Draft, 2026-12-04)

- Main intacto `3a6ed9ab78bd3d8aa0d71d1505e136c13ab0fc3f`. Item `DISNEY-FAST-TRACK-ZONES-10E`; referencia `feat/disney-10e-commercial-zones`. GO expreso del propietario para zonas y nuevas Drafts apiladas sobre #292; #289–292 intactas. Dos slices mínimos: contrato/proyección y controles/regresiones.
- Enum Disney/París/ORY/CDG/BVA/Otro destino por punto y tramo. Proyección sin direcciones ni contenido Google; validación de enum y coherencia de aeropuerto/vuelo. La revisión local muestra las zonas declaradas; captura pendiente del slice 10f.
- Tipos/lint/build Disney/7 rechazos/perfiles CSP PASS locales; resultados exactos por HEAD, regresiones, smoke R1 y tres fichas Orly–Disney/CDG–París/ida-vuelta en Evidence Pack GitHub antes de aceptación. No anticipa CI ni acredita recepción real.
- Google real desactivado; WA1/F1/checkout intactos. Direcciones privadas/Google/contacto/extras fuera del enlace; zonas solo enum propio elegido, sin inferir desde texto o Google. Sin mensajes reales, merge, DB/pagos/tarifas, facturación, DNS, publicación o despliegue. #262/P0/R2 HOLD abierto; F2 aplazado.
- Próximos 3: (1) verificar las zonas autorizadas y repetir privacidad/R1; (2) revisión CTO/propietario de Drafts/Evidence Pack, sin merge; (3) integración, aceptación real del canal, privacidad y publicación con sus GO independientes.

## Disney Fast Track — 10a Generador y minimización (Draft, 2026-11-30)

- Main base `3a6ed9ab78bd3d8aa0d71d1505e136c13ab0fc3f`, intacto. Item `DISNEY-FAST-TRACK-WHATSAPP-10A`, commit `488a452`. GO del propietario para desarrollo/CI/R1/Evidence Pack y micro-PRs Draft del alcance 10; cuatro slices (generador, CTA aislado, conexión/aviso, regresiones/CI), sin merge ni mensajes reales.
- Proyección independiente sin direcciones/POI/IDs/contacto ni extras; ORY/CDG/BVA, vuelo y recogida separados, menores/dispositivos y equipaje. Edad solo para dispositivo del operador, desconocidos explícitos y encoding único. Sin consumidores todavía.
- Tipos/lint/build Disney/7 rechazos/CSP PASS locales; 42 regresiones sintéticas PASS. CI exacta, smoke R1 y destino simulado se documentan en Evidence Pack GitHub antes de aceptación; no anticipa pruebas posteriores. Destino empresarial cotejado con SSOT/Contact/Privacidad y web oficial; sin abrir WhatsApp real ni verificar entrega.
- Direcciones exactas, etiquetas/IDs de Google, contacto y extras fuera del enlace; edades solo necesarias. Riesgo residual URL de los demás datos comunicado: no se promete ausencia de historial/registros de terceros ni recepción confirmada. Política/canal/conservación y aceptación real Web/app pendientes antes de publicar.
- Google real desactivado; WA1/F1/checkout intactos, #262/P0/R2 HOLD abierto, #264–274 sin integrar y F2 aplazado. Sin datos reales, DB/pagos/tarifas, facturación, DNS, publicación o despliegue. Pruebas/preview solo con apertura simulada.
- Próximos 3: (1) completar y verificar 10 en Drafts; (2) propietario/CTO revisa Evidence Pack y autoriza integración por separado; (3) aceptación real del canal, privacidad y publicación con GO propio, sin funciones intermedias ni activar Google.

## Disney Fast Track — 10b Botón aislado y aviso de privacidad (Draft, 2026-11-30)

- Main base `3a6ed9ab78bd3d8aa0d71d1505e136c13ab0fc3f`, intacto. Item `DISNEY-FAST-TRACK-WHATSAPP-10B`, commit `c20a4da`. GO del propietario para desarrollo/CI/R1/Evidence Pack y micro-PRs Draft del alcance 10; cuatro slices (generador, CTA aislado, conexión/aviso, regresiones/CI), sin merge ni mensajes reales.
- Un CTA síncrono sin href/preload ni seguimiento; noopener/noreferrer, error genérico y reintento sin inferir envío/recepción por popup, null, foco o retorno. Aviso de datos en URL y direcciones por chat. Aún sin montar en el formulario.
- Tipos/lint/build Disney/7 rechazos/CSP PASS locales; 45 regresiones sintéticas PASS. CI exacta, smoke R1 y destino simulado se documentan en Evidence Pack GitHub antes de aceptación; no anticipa pruebas posteriores. Destino empresarial cotejado con SSOT/Contact/Privacidad y web oficial; sin abrir WhatsApp real ni verificar entrega.
- Direcciones exactas, etiquetas/IDs de Google, contacto y extras fuera del enlace; edades solo necesarias. Riesgo residual URL de los demás datos comunicado: no se promete ausencia de historial/registros de terceros ni recepción confirmada. Política/canal/conservación y aceptación real Web/app pendientes antes de publicar.
- Google real desactivado; WA1/F1/checkout intactos, #262/P0/R2 HOLD abierto, #264–274 sin integrar y F2 aplazado. Sin datos reales, DB/pagos/tarifas, facturación, DNS, publicación o despliegue. Pruebas/preview solo con apertura simulada.
- Próximos 3: (1) completar y verificar 10 en Drafts; (2) propietario/CTO revisa Evidence Pack y autoriza integración por separado; (3) aceptación real del canal, privacidad y publicación con GO propio, sin funciones intermedias ni activar Google.

## Disney Fast Track — 10c Revisión y aviso conectados (Draft, 2026-11-30)

- Main base `3a6ed9ab78bd3d8aa0d71d1505e136c13ab0fc3f`, intacto. Item `DISNEY-FAST-TRACK-WHATSAPP-10C`, commit `7e7aa0d`. GO del propietario para desarrollo/CI/R1/Evidence Pack y micro-PRs Draft del alcance 10; cuatro slices (generador, CTA aislado, conexión/aviso, regresiones/CI), sin merge ni mensajes reales.
- Aviso visible antes de introducir datos y antes de abrir el canal; revisión editable con un único Continuar por WhatsApp. Solicitud preparada, sin éxito/acuse automático; direcciones solo locales y por concretar en el chat. Sin alterar navegación ni persistencia.
- Tipos/lint/build Disney/7 rechazos/CSP PASS locales; 45 regresiones sintéticas PASS. CI exacta, smoke R1 y destino simulado se documentan en Evidence Pack GitHub antes de aceptación; no anticipa pruebas posteriores. Destino empresarial cotejado con SSOT/Contact/Privacidad y web oficial; sin abrir WhatsApp real ni verificar entrega.
- Direcciones exactas, etiquetas/IDs de Google, contacto y extras fuera del enlace; edades solo necesarias. Riesgo residual URL de los demás datos comunicado: no se promete ausencia de historial/registros de terceros ni recepción confirmada. Política/canal/conservación y aceptación real Web/app pendientes antes de publicar.
- Google real desactivado; WA1/F1/checkout intactos, #262/P0/R2 HOLD abierto, #264–274 sin integrar y F2 aplazado. Sin datos reales, DB/pagos/tarifas, facturación, DNS, publicación o despliegue. Pruebas/preview solo con apertura simulada.
- Próximos 3: (1) completar y verificar 10 en Drafts; (2) propietario/CTO revisa Evidence Pack y autoriza integración por separado; (3) aceptación real del canal, privacidad y publicación con GO propio, sin funciones intermedias ni activar Google.

## Disney Fast Track — 10d Regresiones y aceptación sintética (Draft, 2026-11-30)

- Main base `3a6ed9ab78bd3d8aa0d71d1505e136c13ab0fc3f`, intacto. Item `DISNEY-FAST-TRACK-WHATSAPP-10D`, commit `1e83556`. GO del propietario para desarrollo/CI/R1/Evidence Pack y micro-PRs Draft del alcance 10; cuatro slices (generador, CTA aislado, conexión/aviso, regresiones/CI), sin merge ni mensajes reales.
- 49 regresiones: destino SSOT, encoding, BVA/ida-vuelta, DST, máximo de viajeros, minimización de canarios, gesto único, null/error/reintento y edición sin falsas confirmaciones. CI Disney existente ejecuta estas pruebas sin cambiar workflows ni permisos. Evidence Pack con ejemplos y QA simulado antes de aceptación.
- Tipos/lint/build Disney/7 rechazos/CSP PASS locales; 49 regresiones sintéticas PASS. CI exacta, smoke R1 y destino simulado se documentan en Evidence Pack GitHub antes de aceptación; no anticipa pruebas posteriores. Destino empresarial cotejado con SSOT/Contact/Privacidad y web oficial; sin abrir WhatsApp real ni verificar entrega.
- Direcciones exactas, etiquetas/IDs de Google, contacto y extras fuera del enlace; edades solo necesarias. Riesgo residual URL de los demás datos comunicado: no se promete ausencia de historial/registros de terceros ni recepción confirmada. Política/canal/conservación y aceptación real Web/app pendientes antes de publicar.
- Google real desactivado; WA1/F1/checkout intactos, #262/P0/R2 HOLD abierto, #264–274 sin integrar y F2 aplazado. Sin datos reales, DB/pagos/tarifas, facturación, DNS, publicación o despliegue. Pruebas/preview solo con apertura simulada.
- Próximos 3: (1) completar y verificar 10 en Drafts; (2) propietario/CTO revisa Evidence Pack y autoriza integración por separado; (3) aceptación real del canal, privacidad y publicación con GO propio, sin funciones intermedias ni activar Google.

<!-- DISNEY09-INTEGRATION-BEGIN -->
## Disney Fast Track — cierre de integración 09 (2026-11-30)

- GO expreso del propietario para #284 → #288, sincronización secuencial con main, ambas CI PASS y verificación de HEAD/padres/árbol antes de cada merge. Main base de este cierre: `4d4b01f0496d4d6cdd0bccaa4c0c98d0338c8039`. Integradas previamente: #284 → `cb953cb`; #285 → `87ece86`; #286 → `783d716`; #287 → `4d4b01f`. Cierre de #288 efectivo al integrar esta PR; no anticipa su resultado ni pruebas posteriores.
- Item en curso `DISNEY-FAST-TRACK-PLACES-09E`; solo bookkeeping de aceptación/sincronización, runtime/tests/CI preservados frente al candidato aprobado `763cbec`. Tipos/lint/build/regresiones previos conservados; CI exactas y smoke R1 consolidado, incluida entrada manual con consultas pendientes, se acreditan de nuevo en el [Evidence Pack de integración](https://github.com/geinersito/paris-luxe-journey/pull/288#issue-6702734673). Sin dispensa legacy.
- Google real continúa desactivado; la salida retenida usa CSP estricta/connect-src none, sin claves/IDs reales, almacenamiento del cliente, checkout, analytics o SW. #262/P0/R2 HOLD abierto; F1/WA1 intactos, #264–274 sin integrar y F2 aplazado. Sin alcance 10 implementado, WhatsApp, API/facturación, tarifas/DB/pagos, datos reales, DNS, publicación o despliegue. Condiciones de activación Google, logo oficial cuando corresponda y privacidad de direcciones exactas pendientes de GO específico.
- Próximos 3: (1) validación consolidada de main y Evidence Pack, deteniéndose ante fallo; (2) propietario revisa formulario/Evidence Pack consolidado; (3) preparar alcance 10 documental, con BVA/privacidad de direcciones y confirmación humana, sin implementación ni activación.

<!-- DISNEY09-INTEGRATION-END -->

## Disney Fast Track — 09e CSP y referrer preparados, activación bloqueada (Draft, 2026-11-30)

- Main base intacto `1f8c58d4969e0c46c515dfacb6601ec97d3d49f3`; commit de este slice `42ac6f6`. GO propietario solo para alcance 09 en micro-PRs Draft: cinco preocupaciones (cliente, campo, conexión/vuelo, regresiones/revisión, CSP/CI), no nuevas funciones comerciales. Sin merge ni activación real.
- Un perfil condicional deriva CSP HTML/cabeceras y referrer del mismo control de configuración; hosts explícitos, sin wildcards/unsafe. CI prueba ese perfil con valores sintéticos offline y conserva el artefacto manual estricto, sin conexiones externas. Clave/restricciones/cuotas/alertas/EEE y prueba SDK real pendientes de GO específico; no se han configurado.
- Tipos/lint/build aislado/7 rechazos/CSP PASS locales y 25 regresiones sintéticas PASS. CI exacta y R1 visual completo del conjunto se acreditan en Evidence Pack GitHub; no anticipa ejecuciones posteriores. Lint sin errores/6 avisos fast-refresh documentados. Sin dispensa R1/R2 legacy.
- #262/P0 y R2 HOLD independientes; F1/WA1 intactos, WA1 sin integrar y F2 aplazado. Sin Google Cloud, API real/facturación, WhatsApp, checkout, DB/pagos/tarifas, datos reales, DNS, publicación o despliegue.
- Próximos 3: (1) completar/validar los slices 09 autorizados; (2) revisión del propietario de Drafts/Evidence Pack, sin merge; (3) tras aceptar/integrar 09 y su autorización específica, WhatsApp/privacidad de direcciones exactas, sin funciones intermedias.

- Drafts apiladas [#284](https://github.com/geinersito/paris-luxe-journey/pull/284) → [#285](https://github.com/geinersito/paris-luxe-journey/pull/285) → [#286](https://github.com/geinersito/paris-luxe-journey/pull/286) → [#287](https://github.com/geinersito/paris-luxe-journey/pull/287) → [#288](https://github.com/geinersito/paris-luxe-journey/pull/288). Evidence Pack consolidado en #288. La corrección de clic durante carga se propaga con historial normal; CI/R1 se vuelven a exigir sobre los HEAD finales.
- HOLD de integración/activación: GO actual solo desarrollo y Drafts. CI principal remota de bases feature no se dispara; antes de cualquier merge futuro se deberá sincronizar cada PR con main y exigir CI principal + Disney contra ese HEAD.

## Disney Fast Track — 09d Regresiones y atribución de ubicaciones (Draft, 2026-11-30)

- Main base intacto `1f8c58d4969e0c46c515dfacb6601ec97d3d49f3`; commit de este slice `33beb87`. GO propietario solo para alcance 09 en micro-PRs Draft: cinco preocupaciones (cliente, campo, conexión/vuelo, regresiones/revisión, CSP/CI), no nuevas funciones comerciales. Sin merge ni activación real.
- 25 regresiones sintéticas: identidad ORY/CDG/BVA, sesiones mínimas, cargador perezoso y reintento, manual/fallo, procedencia Google por punto, consultas independientes y selección tardía tras atajos o eliminación de vuelta. Sin transmitir a Google.
- Tipos/lint/build aislado/7 rechazos/CSP PASS locales y 25 regresiones sintéticas PASS. CI exacta y R1 visual completo del conjunto se acreditan en Evidence Pack GitHub; no anticipa ejecuciones posteriores. Lint sin errores/6 avisos fast-refresh documentados. Sin dispensa R1/R2 legacy.
- #262/P0 y R2 HOLD independientes; F1/WA1 intactos, WA1 sin integrar y F2 aplazado. Sin Google Cloud, API real/facturación, WhatsApp, checkout, DB/pagos/tarifas, datos reales, DNS, publicación o despliegue.
- Próximos 3: (1) completar/validar los slices 09 autorizados; (2) revisión del propietario de Drafts/Evidence Pack, sin merge; (3) tras aceptar/integrar 09 y su autorización específica, WhatsApp/privacidad de direcciones exactas, sin funciones intermedias.

- Smoke detectó un clic perdido durante carga por cierre al perder foco; corregido en 09c (`ade88f9`). Regresión adicional de atajo/continuación con consulta pendiente PASS; repetir smoke del artefacto consolidado antes de aceptación.

## Disney Fast Track — 09c Ubicaciones y vuelos independientes (Draft, 2026-11-30)

- Main base intacto `1f8c58d4969e0c46c515dfacb6601ec97d3d49f3`; commit de este slice `4b9da1f`. GO propietario solo para alcance 09 en micro-PRs Draft: cinco preocupaciones (cliente, campo, conexión/vuelo, regresiones/revisión, CSP/CI), no nuevas funciones comerciales. Sin merge ni activación real.
- Selección por identidad pública de aeropuerto; búsquedas pendientes conservan vuelo y recogida. La dirección manual se acepta al continuar y cambios reales de aeropuerto limpian solo su vuelo, con aviso. Sin copiar datos entre tramos.
- Tipos/lint/build aislado/7 rechazos/CSP PASS locales y 17 regresiones sintéticas PASS. CI exacta y R1 visual completo del conjunto se acreditan en Evidence Pack GitHub; no anticipa ejecuciones posteriores. Lint sin errores/6 avisos fast-refresh documentados. Sin dispensa R1/R2 legacy.
- #262/P0 y R2 HOLD independientes; F1/WA1 intactos, WA1 sin integrar y F2 aplazado. Sin Google Cloud, API real/facturación, WhatsApp, checkout, DB/pagos/tarifas, datos reales, DNS, publicación o despliegue.
- Próximos 3: (1) completar/validar los slices 09 autorizados; (2) revisión del propietario de Drafts/Evidence Pack, sin merge; (3) tras aceptar/integrar 09 y su autorización específica, WhatsApp/privacidad de direcciones exactas, sin funciones intermedias.

## Disney Fast Track — 09b Campo accesible y entrada manual (Draft, 2026-11-30)

- Main base intacto `1f8c58d4969e0c46c515dfacb6601ec97d3d49f3`; commit de este slice `9fb7a8d`. GO propietario solo para alcance 09 en micro-PRs Draft: cinco preocupaciones (cliente, campo, conexión/vuelo, regresiones/revisión, CSP/CI), no nuevas funciones comerciales. Sin merge ni activación real.
- Input siempre editable, combobox por teclado, espera breve, sesiones y descarte de respuestas o selecciones obsoletas. El modo manual cancela nuevas búsquedas; errores y vacío conservan el texto. Sin consumidor todavía.
- Tipos/lint/build aislado/7 rechazos/CSP PASS locales y 17 regresiones sintéticas PASS. CI exacta y R1 visual completo del conjunto se acreditan en Evidence Pack GitHub; no anticipa ejecuciones posteriores. Lint sin errores/6 avisos fast-refresh documentados. Sin dispensa R1/R2 legacy.
- #262/P0 y R2 HOLD independientes; F1/WA1 intactos, WA1 sin integrar y F2 aplazado. Sin Google Cloud, API real/facturación, WhatsApp, checkout, DB/pagos/tarifas, datos reales, DNS, publicación o despliegue.
- Próximos 3: (1) completar/validar los slices 09 autorizados; (2) revisión del propietario de Drafts/Evidence Pack, sin merge; (3) tras aceptar/integrar 09 y su autorización específica, WhatsApp/privacidad de direcciones exactas, sin funciones intermedias.

## Disney Fast Track — 09a Cliente Places New inactivo (Draft, 2026-11-30)

- Main base intacto `1f8c58d4969e0c46c515dfacb6601ec97d3d49f3`; commit de este slice `85d0fec`. GO propietario solo para alcance 09 en micro-PRs Draft: cinco preocupaciones (cliente, campo, conexión/vuelo, regresiones/revisión, CSP/CI), no nuevas funciones comerciales. Sin merge ni activación real.
- Contrato mínimo y SDK propio lazy: solo consulta de ubicación, sesiones por interacción, sesgo regional sin restricción y formattedAddress solo al seleccionar; sin consumidor ni claves/IDs reales.
- Tipos/lint/build aislado/7 rechazos/CSP PASS locales y 14 regresiones sintéticas PASS. CI exacta y R1 visual completo del conjunto se acreditan en Evidence Pack GitHub; no anticipa ejecuciones posteriores. Lint sin errores/6 avisos fast-refresh documentados. Sin dispensa R1/R2 legacy.
- #262/P0 y R2 HOLD independientes; F1/WA1 intactos, WA1 sin integrar y F2 aplazado. Sin Google Cloud, API real/facturación, WhatsApp, checkout, DB/pagos/tarifas, datos reales, DNS, publicación o despliegue.
- Próximos 3: (1) completar/validar los slices 09 autorizados; (2) revisión del propietario de Drafts/Evidence Pack, sin merge; (3) tras aceptar/integrar 09 y su autorización específica, WhatsApp/privacidad de direcciones exactas, sin funciones intermedias.

## Disney Fast Track — cierre de integración 08 (2026-11-30)

- GO expreso del propietario para #282 → #283 con ambas CI contra main antes de cada merge. Base main de este cierre: `608c9a2800e2f3ac11fbd49687fd636cba3aa36e`, merge verificado de [#282](https://github.com/geinersito/paris-luxe-journey/pull/282), HEAD `fca1e27`. #283 sincronizada con ese main sin cambios de contenido; cierre efectivo al integrar #283. [SHA final, CI y Evidence Pack consolidado](https://github.com/geinersito/paris-luxe-journey/pull/283#issue-6700682964); no anticipa pruebas post-merge en este commit.
- Cuatro pasos ES/móvil, vuelo opcional ORY/CDG/BVA por tramo: número normalizado, llegada/salida prevista y recogida independientes, desconocidos explícitos. Ambos aeropuertos requieren movimiento si se aporta vuelo. Editar conserva datos; cambiar aeropuerto asociado/movimiento limpia solo ese vuelo con aviso; quitar vuelta descarta sus datos. DST señalado sin convertir ni calcular recogidas. No seguimiento de vuelo, solicitud enviada ni reserva creada.
- Fuentes runtime/tests/workflow preservadas respecto a `1c7ff5e`; este cierre cambia solo STATUS/IMPROVEMENTS. 11 regresiones Disney/125 existentes y R1 propio (16 observaciones funcionales/8 responsive 320/390/1280) PASS anteriores conservados; validación consolidada y CI exactas del nuevo candidato/main se acreditan en GitHub. Lint 0 errores/6 avisos fast-refresh documentados. Sin dispensa legacy/R2 ni certificación de Safari/iOS o resolución operativa completa de DST.
- Solo memoria React, sin red externa, storage del cliente, providers legacy, Stripe, Supabase, analytics o SW. F1/WA1 intactos, WA1 sin integrar, #264–274 Draft y #262 abierto/P0 con R2 HOLD independiente; F2 aplazado. Sin alcance 09/Google Places/WhatsApp, checkout, DB/pagos/tarifas, datos reales, DNS, publicación o despliegue.
- Auditoría acotada GitHub/Hostinger de esta sesión conservada, sin ruta activa observada en sus superficies ni cambios de configuración. Workflows sin cambios, solo checks/build/artefactos. No se repite acceso a paneles ni se certifican automatismos externos no inspeccionados por ausencia de registros GitHub. No se declara producción corregida.
- Próximos 3: (1) propietario revisa formulario consolidado/Evidence Pack final; (2) GO separado para alcance 09 Places New/manual permanente, CSP/privacidad y clave independiente; (3) WhatsApp completo con GO propio y privacidad de direcciones exactas resuelta. Sin funcionalidades intermedias ni inicio de 09 en este GO.

## Disney Fast Track — cierre de integración 04–07 (2026-11-30)

- GO expreso del propietario para #278 → #279 → #280 → #281, con HEAD/base/CI/árbol antes de cada merge. Base main de este cierre: `11eb8a0683c49ad1fffc566160e7d194e3b6d656`. #278 integrada en `54af2e2`, #279 en `5040769`, #280 en `11eb8a0`; cierre 07 efectivo en main al integrar #281. [SHA final y Evidence Pack](https://github.com/geinersito/paris-luxe-journey/pull/281#issue-6696172891), sin anticipar pruebas post-merge en este commit.
- Cuatro pasos locales ES/móvil: trayecto, viajeros/sillas, equipaje y revisión editable. Ida/vuelta con datos independientes, sin copiar automáticamente; volver/editar conserva el borrador y quitar vuelta descarta solo ese tramo. Edad opcional solo para dispositivo del operador y retirada al dejar de ser necesaria; cero distinto de desconocido. Sin precio/vehículo/dispositivo asignado ni solicitud enviada.
- Fuentes runtime y artefacto preservados durante la sincronización; tipos F1 solo import type, contrato intacto. 5 regresiones sintéticas y 125 tests existentes PASS documentados; R1 propio A/B/C/D con 37 observaciones y 11 responsive a anchos efectivos 390/320/1280 px conservado. CI principal/Disney exactas y validación consolidada de main se acreditan en GitHub; no dispensa R1/R2 legacy. Lint sin errores, 3 avisos fast-refresh documentados.
- Solo memoria React; sin BookingProvider/checkout, Stripe, Supabase, analytics, SW, almacenamiento del cliente o conexiones externas. Build propio/CSP/guard de módulos y 7 negativos conservados. Vuelo, Places, privacidad de direcciones y WhatsApp preparados documentalmente para GO separado, sin implementar ni relajar WA1.
- #262 abierto/P0 y R2 HOLD independiente; #264–274 siguen Draft con HEADs intactos. F1 integrado e intacto; WA1 intacto y sin integrar; F2 aplazado. Sin cambios de tarifas, backend, DB, pagos, DNS, publicación, despliegue o datos reales.
- Auditoría acotada previa GitHub/Hostinger favorable conservada; workflows solo comprueban/build/suben artefactos. No configuración ni permisos cambiados; los registros GitHub no acreditan por sí solos automatismos externos. No se declara producción corregida.
- Próximos 3: (1) revisión visual del propietario del recorrido integrado/Evidence Pack final; (2) GO separado para número de vuelo y horarios distintos de recogida; (3) GO específico para Places/manual permanente y WhatsApp con privacidad de direcciones resuelta, sin activar publicación.

## Disney Fast Track — integración controlada 01–03 (2026-11-30)

- GO expreso del propietario para #275 → #276 → #277, con HEAD/base/CI y árbol resultante antes de cada merge. Base main de este cierre: `b8bc02f692182d054b1ca8f89cdc7686862f7998`; #275 integrada en `4556b977`, #276 en `b8bc02f`. [Evidencia consolidada y SHA final](https://github.com/geinersito/paris-luxe-journey/pull/277#issue-6691532947). Este cierre se hace efectivo en main al integrar #277; no anticipa sus pruebas post-merge.
- Entregas: [#275](https://github.com/geinersito/paris-luxe-journey/pull/275) HTML/bootstrap/build independientes; [#276](https://github.com/geinersito/paris-luxe-journey/pull/276) CI Disney sobre HEAD exacto, 7 rechazos de módulos, CSP y artefacto/hash (30 días); [#277](https://github.com/geinersito/paris-luxe-journey/pull/277) pantalla ES móvil con origen/destino manuales, ORY/CDG/BVA, fecha/hora París y revisión local editable. Marca/CSS reutilizados; React state solo en memoria.
- Aceptación previa R1 propia A revisión/errores/edición, B recarga limpia, C legacy corrupto/caducado ignorado sin borrado, D Back/Forward: PASS sintético, desktop y 390/320 px; 16 comprobaciones de observaciones conservadas. 125 tests frontend, 18 Deno offline, tipos/lint y build PASS documentados; CI exacta y validación consolidada final se acreditan en GitHub, sin atribuir ejecuciones futuras a este commit. Sin checkout/providers, Stripe, Supabase, SW, analytics, envío ni storage del cliente en Disney; CSP bloquea conexiones/workers/form-action.
- Reautenticación GitHub resuelta. Auditoría GitHub/Hostinger favorable: sin ruta activa de autodespliegue observada en las superficies revisadas; workflows solo comprueban/build/suben artefactos. Lovable particular sin verificar; app instalada/README no prueban despliegue ni generan por sí solos un bloqueo. No se garantiza ausencia universal fuera del alcance; no se alteró configuración. Revisión detallada en Evidence Pack.
- #262 P0/DOING y R2 HOLD independientes; #266–274 continúan Draft. F1 integrado e intacto; WA1 intacto y sin integrar; F2 DEFERRED. Places/manual siguen requisitos futuros: sin Google, WhatsApp, pagos, direcciones privadas en enlaces ni datos reales. `disney.eliteparistransfer.com` sigue siendo objetivo sin configurar. Sin DNS, publicación, despliegue, tarifas, migraciones ni backend.
- Próximos 3: (1) completar CI/merge autorizado de #277 y validar main/artefacto/R1 consolidado, detenerse ante fallo; (2) publicar evidencia técnica/visual en GitHub para revisión comercial del propietario; (3) definir siguiente slice del formulario/Places/privacidad/WhatsApp bajo GO separado, manteniendo seguridad legacy en HOLD.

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
