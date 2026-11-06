---
{
  "articleId": "hc-sessions-compare-last-active",
  "locale": "es",
  "revision": 1,
  "title": "Compara los tiempos de actividad de las sesiones",
  "summary": "Compara la creación de las sesiones de navegador con el último uso móvil. Usa su antigüedad para identificar dispositivos sin confundirla con actividad continua.",
  "category": "account",
  "articleSlug": "sessions-compare-last-active",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con código local: apps/web/src/pages/profile/sessions.tsx, apps/api/src/pages/api/me/sessions/index.ts y apps/api/src/lib/auth.ts. No se probaron sesiones en producción. Corrección específica comprobada el 23/10/2026 con apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts y apps/api/src/lib/kv-cache.ts. Se corrigió la interpretación de active now: formatTimeAgo también devuelve esa etiqueta en filas no actuales de menos de 60 segundos. Actual identifica a quien hace la petición. La fecha de revisión del artículo completo y las capturas conservan su alcance original. No se actuó sobre cuentas de producción.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "comparar última actividad de sesiones",
    "gestión de sesiones activas",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "aaa99e4851149b3cbf49e0ad1503325e5d77b74e67d76f0d26fc4b6b4ec1d040"
}
---
El tiempo que muestra **Sesiones activas** no mide siempre la última actividad. En el navegador usa la creación de la sesión. En el móvil usa el último uso registrado o, si no lo hay, la creación. La credencial actual siempre indica **active now**.

<figure class="help-screenshot"><a href="/screenshots/sessions-compare-last-active-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-compare-last-active-help-workflow-2026-10-14.webp" alt="Tiempos de sesión: antigüedad de creación del navegador, último uso móvil, active now y cambio a fecha tras siete días." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Lee primero Actual. Después interpreta los tiempos de navegador y móvil según sus distintos campos del servidor. <a href="/screenshots/sessions-compare-last-active-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Perfil → Sesiones** y busca la insignia **Actual** antes de comparar tiempos.
2. Las filas de navegador muestran navegador, ubicación guardada, IP guardada y antigüedad. Las móviles muestran **dosya.dev app** y antigüedad, sin ubicación de navegador.
3. Usa **Actual** para identificar la credencial de esta petición. **active now** no lo prueba por sí solo: también aparece en una sesión de navegador no actual creada hace menos de un minuto o un token móvil con actividad registrada hace menos de un minuto.
4. El tiempo del navegador significa «la sesión se creó hace este tiempo». No se actualiza con cada clic: una sesión antigua puede seguir en uso.
5. En un móvil no actual, indica el último uso del token registrado o, si no lo hay, el inicio de sesión.
6. Compara el tiempo con tus inicios de sesión y tipo de dispositivo. Las sesiones web caducan a los 30 días. Los tokens móviles de acceso duran 1 hora y pueden renovarse durante 60 días, salvo revocación.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Sesiones activas: dos filas Unknown device, datos Firefox, Brisbane, IP, texto active now e insignia Actual." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Ambas entradas de navegador muestran Firefox, Brisbane, una IP y active now. La segunda también lleva Actual. <a href="/screenshots/sessions-review-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El tiempo se redondea hacia abajo a minutos, horas o días. Tras siete días pasa a una fecha de calendario. Actualiza antes de usar un valor cercano al límite para decidir sobre seguridad.

## Resultado esperado

Entiendes por qué aparece cada antigüedad y evitas confundir la creación de una sesión de navegador con actividad continua. Si una fila sigue sin resultarte familiar, trátala como credencial desconocida: cambia la contraseña y revoca las demás sesiones.

## Guías relacionadas

- [Revisa las sesiones activas](/account/sessions)
- [Revoca otras sesiones](/account/revoke-other-sessions)
