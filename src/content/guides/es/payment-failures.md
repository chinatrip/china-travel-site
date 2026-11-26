---
title: "Pagos fallidos en China: soluciones para extranjeros (2026)"
date: 2026-06-15
last_verified: 2026-11-26
lang: es
source_en: guides/payment-failures
source_last_verified: 2026-11-26
verified_against:
  - https://english.shanghai.gov.cn/en-BankingServices/20231215/fe3a293d065f40e0a7f740aa88edb050.html
  - https://milan.mofcom.gov.cn/AboutChina/art/2024/art_681610bb1a2b4fc3af11589ac0ca098d.html
  - https://www.tencent.com/tencent-announces-three-initiatives-to-make-inbound-payments-for-international-visitors-easier-than-ever-during-apec-2026/
  - https://english.www.gov.cn/news/202404/11/content_WS6617c858c6d0868f4e8e5f4d.html
  - https://english.beijing.gov.cn/specials/paymentservices/news/202505/t20250528_4100629.html
  - https://english.beijing.gov.cn/travellinginbeijing/essentials/inboundtourismfacilitationmeasures/202603/t20260326_4566766.html
  - https://wise.com/sg/blog/link-wise-card-alipay-wechat-china
  - https://m.unionpayintl.com/ZT/en/NHCAPP/
  - https://www.unionpayintl.com/cn/mediaCenter/newsCenter/companyNews/3016318.shtml
  - https://www.chinavigators.com/wechat-pay-foreigners-guide/
  - https://wise.com/us/blog/alipay-limit
  - https://wise.com/en-cn/blog/alipay-fee-international-cards
  - https://www.chinasurvival.com/en/blog/why-wechat-and-alipay-fail-with-foreign-numbers-and-how-to-fix-it
volatility: high
review:
  status: audited
  page_audit: 2026-06-12
  citation_check: 2026-06-15
  notes: "2026-11-26: Checked the merchant payment and fee guidance against the cited sources, including fallback instructions. Earlier review history: 2026-11-23: revisadas las transferencias, las comisiones y la promoción de Weixin Pay con las fuentes oficiales. Historial: 2026-09-17 re-verification of the fee and limit anchors, prompted by the page crossing its 90-day high-volatility threshold (94 days) and blocking --ci-mode repo-wide. The notes below asked for exactly this: 'Fees/limits are high-volatility — recheck against mobile-payment.md before update.' THE NUMBERS SURVIVED; THE ATTRIBUTIONS DID NOT. (1) The ¥200 / 3% terms are still current, and now rest on a NEWER official source than before: Beijing municipal government 2026-03-26, verbatim 'All international bank card users are eligible for a waiver of the 3 percent transaction fee on every single transaction under 200 yuan' (added to verified_against; the May-2025 notice is kept as the earlier record). Also confirmed there that the threshold is PER TRANSACTION. (2) OVERCLAIM CORRECTED: the page asserted the ¥200/3% terms for 'Alipay and WeChat' and cited the Beijing notice as confirmation. That notice — and its March 2026 successor — cover WeChat Pay ONLY. The Alipay consumer help pages reachable from global.alipay.com describe merchant settlement, not foreign-card consumer fees, and the 3% in our Wise citation is Taobao/Tmall e-commerce, not offline merchant QR. Also tried: bjchy.gov.cn overseas-cards page (HTTP 473), english.shanghai.gov.cn banking-services page (content not extractable). Alipay's terms are now stated as the uniform secondary-source report they are, explicitly not as officially confirmed. The figure was NOT changed — only the strength of the claim. (3) UNDERCLAIM CORRECTED, opposite direction: the $5,000/transaction and $50,000/year figures were attributed to Wise and hedged as verification 'may be able to increase your limit to' them. They are the regulatory ceiling raised by the State Council in April 2024, and english.www.gov.cn — already in verified_against — states them verbatim. The hedge was removed and the attribution moved to the official source. The unverified-tier figures (~$500 / ~$2,000) remain Wise-only and are still attributed that way; that Wise page is dated 2025-07-30 and self-labels as over a year old. (4) ADDED, officially sourced and previously absent: the 60-consecutive-day full waiver on daily sub-¥1,000 transactions for new WeChat Pay users, capped at ¥30 per transaction. It explains the common 'my companion was not charged' case. Added to the body and to the ¥200 FAQ. SCOPE: last_verified BUMPED to 2026-09-17 because the fee and limit anchors genuinely were re-fetched today. NOTHING ELSE was re-checked — the merchant-vs-personal-QR rule, P2P send/receive asymmetry, VPN risk-control, SMS blocking, bank-blocks-binding and all six traveler-reported items retain their 2026-06-15 status, and page_audit (2026-06-12) and citation_check (2026-06-15) are unchanged. (5) CROSS-CHECK RESULT, and it inverts what I first assumed: mobile-payment.md had ALREADY made this distinction correctly and needs no fix. Its Alipay fee table says the Beijing circular confirms the threshold for the foreign-card 3% fee, then adds verbatim that 'Alipay is widely reported to apply the same ¥200 threshold, though Alipay does not publish an Alipay-specific fee schedule confirming it (traveler-/guide-reported for Alipay specifically, not independently verified from an Alipay source)'. It also already books $5,000/$50,000 as the regulatory PBOC ceiling. So payment-failures.md was the DEGRADED copy of a distinction its sibling already drew — and this page's own notes have said 'recheck against mobile-payment.md before update' since 2026-06-15, which is exactly the check that would have caught it. Worth naming as a gate blind spot: the two pages agreed on every NUMBER, so no consistency check flags them; they differed only in how strongly each claimed its evidence, and nothing compares that. mobile-payment.md is left unmodified here (its claims are sound); it could optionally cite the 2026-03-26 notice in place of the May-2025 one. Found by /wiki-lint 2026-09-17. --- Adopted into the wiki from the site GEO page (issue #18): site-route links converted to [[wiki/...]], and the full failure table consolidated here from mobile-payment.md (issue #22 item 3). Fix iteration 1 (2026-06-15): the 9 NOT_FOUND claims from the first Type-3 run were each resolved — merchant/personal-QR + P2P (receive-only), VPN-trips-fraud, unverified-account limits, 3%-on-full-amount, SMS-blocked, bank-blocks-binding, and balance-no-surcharge are now sourced to chinavigators / Wise / China Survival Kit (added to verified_against); the multi-week refund window, the platform-risk-control silent block, the redirect-filter, the checkout-unselectable card, and the WeChat contact-vouching framing are degraded in text to 'traveler-reported, not independently verified' (Shuimu BBS, outside verified_against). Re-run Type-3 (2026-06-15): 16 supported / 0 contradicted / 6 NOT_FOUND, where all 6 NOT_FOUND are the explicitly traveler-reported items (silent risk-control block, 3-D Secure binding step, checkout-unselectable card, redirect filter, WeChat contact-vouching, multi-week refund). Fees/limits are high-volatility — recheck against mobile-payment.md before update."
description: "¿Falla el pago con Alipay o WeChat Pay? Pide el código del comercio en chino, comprueba el método de pago y consulta el mensaje del banco."
faqs:
  - q: "¿Por qué falla el pago con una tarjeta extranjera vinculada?"
    a: "La tarjeta extranjera vinculada sirve para compras en comercios que la acepten. Si al escanear se abre una transferencia personal, pide el código de cobro del comercio. Si el banco rechaza la compra, consulta su aviso. Si el estado del pago no está claro, revisa el historial y pregunta al cajero si ha cobrado antes de volver a intentarlo."
  - q: "¿Qué hago si el código abre una transferencia personal?"
    a: "Pide el código QR del comercio o muestra tu código de pago al cajero. Puedes usar efectivo si el comercio no acepta tu tarjeta."
  - q: "¿Qué hago si aparece un error de conexión?"
    a: "Comprueba la conexión y el historial de pagos. Confirma con el comercio si ha cobrado antes de volver a intentarlo."
  - q: "¿Pueden rechazarme un pago por ser de 200 yuanes?"
    a: "En una compra con tarjeta extranjera vinculada, la comisión estándar de la plataforma es cero hasta 200 yuanes inclusive. Por encima de 200 yuanes es el 3 % del importe total. Las promociones pueden reducirla y tu banco puede cobrar comisiones aparte. Comprueba el total antes de confirmar. El importe por sí solo no explica un rechazo."
  - q: 'Mi tarjeta funcionaba bien y de repente dejó de hacerlo, ¿qué pasó?'
    a: "Comprueba si la aplicación muestra un límite de gasto o pide verificar tu identidad. Si el banco rechaza la compra, consulta su aviso. Si no sabes si se ha cobrado, revisa el historial y confírmalo con el cajero antes de repetir. Si el pago ha fallado, pregunta si aceptan la otra aplicación o efectivo."
category: guide
---

# ¿Por qué falló mi pago en China? Solución de problemas para extranjeros

**¿Falla un solo código QR?** La tarjeta extranjera vinculada sirve para compras en comercios que la acepten. Si al escanear se abre una transferencia personal, pide el código de cobro del comercio. Si el banco rechaza la compra, consulta su aviso. Si el estado del pago no está claro, revisa el historial y pregunta al cajero si ha cobrado antes de volver a intentarlo.

**Para mostrar al cajero:** 请问有商家收款码吗？ («¿Tiene un código de cobro del comercio?»). Lleva efectivo de reserva. [Guía de pagos de Shanghái](https://english.shanghai.gov.cn/en-BankingServices/20231215/fe3a293d065f40e0a7f740aa88edb050.html)

## ¿Por qué falla mi pago con Alipay o WeChat Pay?

Busca tu síntoma:

| Síntoma | Causa probable | Solución |
|---|---|---|
| El código del vendedor abre una transferencia | La tarjeta extranjera está vinculada para compras | Pide el código del comercio o muestra el tuyo al cajero |
| Error de red | Estado del pago pendiente de confirmar | Revisa el historial y pregunta al cajero antes de repetir |
| El banco rechaza la compra | El emisor puede indicar el motivo | Comprueba el total que aparece en la app y el aviso del banco |
| Límite alcanzado enseguida / bloqueado pronto | Cuenta **sin verificación de pasaporte** (las cuentas extranjeras no verificadas tienen un tope de ~$500/transacción y ~$2,000/año; la verificación lo eleva — Wise) | Completa la verificación de identidad dentro de la app |
| Una tarjeta que antes funcionaba deja de estar disponible | Comprueba si la aplicación muestra un límite o pide verificar tu identidad | Sigue las indicaciones de la aplicación o del banco. Si no te indica el motivo, contacta con el servicio de ayuda. |
| Vinculación de la tarjeta rechazada en la configuración | Tu **banco de origen la bloquea** como fraude en el extranjero ("your home bank might block it as overseas fraud" — China Survival Kit); a veces interviene un paso de aprobación 3-D Secure (reportado por viajeros, no verificado de forma independiente) | Llama a tu banco; avísale primero de tu viaje a China |
| El código de verificación por SMS nunca llega | Tu operador marca los servidores de SMS chinos como spam y bloquea el mensaje ("the SMS black hole" — China Survival Kit) | Reenvíalo; si persiste, regístrate con un operador extranjero antes de llegar |
| La tarjeta no aparece entre los métodos de pago | Puede que la compra no admita esa tarjeta | Pregunta si el comercio acepta el pago directo con su código o si puedes pagar en efectivo. |
| Una app de terceros redirige a Alipay/WeChat pero solo aparecen tarjetas nacionales | El flujo de redirección pasa por un filtro que excluye las tarjetas extranjeras, incluso si ya hay una vinculada a la billetera (reportado por viajeros, no verificado de forma independiente — Shuimu BBS 2026-05-11) | Abre Alipay/WeChat directamente y completa el pago desde allí |
| Registro de WeChat atascado en "pide a un amigo que escanee" | Un paso de aval por un contacto, que según se informa se activa a menudo en los registros con número extranjero (reportado por viajeros, no verificado de forma independiente) | Busca un contacto que cumpla los requisitos antes de llegar; según se informa, el servicio de atención al cliente de WeChat dentro de la app puede desbloquearlo, aunque puede tardar varios días (reportado por viajeros) — consulta [[wiki/concepts/mobile-payment.md]] para las condiciones del aval |
| El reembolso no ha llegado | Los reembolsos transfronterizos deben pasar por la conversión de divisa y los controles de cumplimiento, por lo que pueden tardar (un plazo concreto de varias semanas es reportado por viajeros, no verificado de forma independiente) | Reclama primero al comercio, en segundo lugar a la app y en tercer lugar al emisor de la tarjeta |

## ¿Qué hago si el código abre una transferencia personal?

Pide el código QR del comercio o muestra tu código de pago al cajero. Puedes usar efectivo si el comercio no acepta tu tarjeta. En Alipay, abre Pay/Collect si el comercio tiene lector. [Guía de Shanghái](https://english.shanghai.gov.cn/en-BankingServices/20231215/fe3a293d065f40e0a7f740aa88edb050.html)

## ¿Qué hago si aparece un error de conexión?

Comprueba la conexión y el historial de pagos. Confirma con el cajero si ha cobrado antes de volver a intentarlo. Si la aplicación indica que el banco ha rechazado la compra, consulta la aplicación de tu banco o llama al número de tu tarjeta.

## ¿Pueden rechazarme un pago por ser de 200 yuanes?

En una compra con tarjeta extranjera vinculada, la comisión estándar de la plataforma es cero hasta 200 yuanes inclusive. Por encima de 200 yuanes es el 3 % del importe total. Las promociones pueden reducirla y tu banco puede cobrar comisiones aparte. Comprueba el total antes de confirmar. El importe por sí solo no explica un rechazo. Por ejemplo, la comisión estándar sobre 201 yuanes es de 6,03 yuanes. [Guía de pagos del Ministerio de Comercio](https://milan.mofcom.gov.cn/AboutChina/art/2024/art_681610bb1a2b4fc3af11589ac0ca098d.html)

Si vinculas por primera vez una tarjeta internacional a Weixin Pay, la exención dura 90 días naturales consecutivos desde tu primera transacción. Cubre hasta 1.000 yuanes de gasto diario que cumpla las condiciones. Consulta la oferta en la aplicación. [Anuncio de Tencent](https://www.tencent.com/tencent-announces-three-initiatives-to-make-inbound-payments-for-international-visitors-easier-than-ever-during-apec-2026/)

## Mi tarjeta funcionaba y de repente dejó de hacerlo, ¿por qué?

Comprueba si la aplicación muestra un límite de gasto o pide verificar tu identidad. Si el banco ha rechazado la compra, consulta su aviso o pregunta al emisor por esa transacción. Si no sabes si se ha cobrado, revisa el historial y confírmalo con el cajero antes de volver a intentarlo.

- Si el pago ha fallado, pregunta al comercio si acepta la otra aplicación, efectivo o una tarjeta física.
- Si la tarjeta sigue sin estar disponible y la aplicación no indica el motivo, contacta con el servicio de ayuda antes de desvincularla.
- Asegúrate de que tu **verificación de identidad con pasaporte** esté completa. Las cuentas extranjeras no verificadas tienen un tope bajo — Wise informa de aproximadamente **$500 por transacción / $2,000 al año**. El techo para cuentas verificadas no es una estimación de terceros sino un límite regulatorio, elevado en abril de 2024 y recogido textualmente en `english.www.gov.cn`: "The single transaction limit for overseas visitors using mobile payments on payment platforms has now been raised from 1,000 U.S. dollars to **5,000 dollars**. The annual cumulative transaction cap has been increased from 10,000 dollars to **50,000 dollars**". La verificación no es que "pueda" subirte el límite — te sitúa en ese techo publicado.
- Recurre al **efectivo** o, en los establecimientos cubiertos (hoteles de 3 estrellas o más, atracciones 4A/5A, complejos turísticos nacionales/provinciales), a un **pago con tarjeta extranjera en el terminal de pago**.

## ¿Cuál es mi alternativa cuando nada funciona?

En orden aproximado:

1. **La otra aplicación de pago.** Pregunta al comercio si acepta Alipay o WeChat Pay antes de cambiar.
2. **Efectivo** — lleva ¥200-500 en billetes pequeños; imprescindible en ciudades de segundo y tercer nivel, taxis y puestos callejeros.
3. **Pago con tarjeta extranjera en el terminal de pago** — según la circular de abril de 2024 liderada por el PBOC, todos los hoteles turísticos de 3 estrellas o más, las atracciones turísticas nacionales 4A/5A y los complejos turísticos nacionales/provinciales deben aceptar tarjetas bancarias extranjeras en el terminal de pago (fuente: english.www.gov.cn, abril de 2024); pide hablar con el encargado si un establecimiento cubierto se niega.
4. **Recibir de un local** — un amigo chino puede enviar RMB a tu saldo de la billetera (chinavigators confirma que recibir es posible para las cuentas con tarjeta extranjera, aunque enviar no lo sea); el saldo se gasta directamente como RMB, y el recargo por tarjeta extranjera no se le aplica (Wise: la comisión del 3% se cobra "only charged on the amount paid by credit card", no sobre el saldo de la cuenta de Alipay).
5. **UnionPay "Nihao China"** — la app oficial de UnionPay para visitantes extranjeros (lanzada el 19 de diciembre de 2025; admite la recarga desde tarjetas internacionales Visa/Mastercard/UnionPay — fuente: UnionPay International, consultado el 2026-06-12); trátala como respaldo, no como opción principal.

## Véase también

- [[wiki/concepts/mobile-payment.md]] — configuración completa de Alipay/WeChat, comisiones, límites
- [[wiki/concepts/foreign-exchange.md]] — cajeros automáticos, límites de efectivo, dónde funcionan las tarjetas
- [[wiki/concepts/internet-connectivity.md]] — datos móviles y opciones de eSIM
