---
{
  "articleId": "hc-sessions-recognize-device",
  "locale": "es",
  "revision": 1,
  "title": "Reconoce los dispositivos en tus sesiones de dosya",
  "summary": "Interpreta las etiquetas de dispositivo y navegador en las sesiones de dosya, compara filas de la app y la web e identifica tus credenciales antes de revocarlas.",
  "category": "account",
  "articleSlug": "sessions-recognize-device",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificación local de código en apps/api/src/pages/api/me/sessions/index.ts y apps/api/src/lib/share/user-agent.ts. No se probó el comportamiento de sesiones en producción. Corrección puntual comprobada el 23/10/2026 en apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts y apps/api/src/lib/kv-cache.ts. Se precisaron las etiquetas nativas según classifyDevice y Mobile app si se desconoce la clasificación. La fecha de revisión completa y las capturas mantienen su alcance original. No se actuó sobre cuentas de producción.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "reconocer dispositivos en sesiones",
    "Revisión de sesiones y seguridad de la cuenta",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "c96af18d1c2e4a3e7cf73382c305ea06030b9a5b51cc42fce40548b2c47da69d"
}
---
dosya obtiene las etiquetas de dispositivos del navegador a partir del agente de usuario guardado. Describen lo que declara el software, sin verificar la identidad física. Las herramientas de privacidad pueden restarles precisión.

<figure class="help-screenshot"><a href="/screenshots/sessions-recognize-device-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-recognize-device-help-workflow-2026-10-14.webp" alt="Cómo reconocer dispositivos: Actual, navegador, plataforma, filas de la app móvil, contexto de IP y antigüedad de las credenciales." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Usa las etiquetas del agente de usuario como pistas. Si una fila no tiene explicación, cambia la contraseña o revócala. <a href="/screenshots/sessions-recognize-device-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Perfil → Sesiones** e identifica primero la fila con **Actual**.
2. El análisis reconoce Firefox, Edge, Chrome y Safari. Si no corresponde a ninguno, el campo del navegador pasa a **Unknown**.
3. La clasificación reconoce iPhone, iPad, teléfono/tablet Android, Mac, Windows PC y Linux. Lo demás figura como **Unknown device**.
4. Una fila de token nativo conserva la plataforma reconocida, como iPhone o Android Phone. Si se desconoce la clasificación del agente, usa **Mobile app**. En ambos casos, los metadatos indican **dosya.dev app**.
5. Compara la etiqueta, la ubicación o IP y la hora. Dos navegadores del mismo ordenador pueden tener credenciales distintas. Iniciar sesión de nuevo puede crear otra fila.
6. El orden por sí solo no identifica el dispositivo. Las filas se ordenan por creación, aunque los metadatos móviles pueden usar una actividad posterior del token.
7. Si no reconoces una fila, protege la cuenta sin esperar a que caduque la sesión web a los 30 días o la renovación móvil a los 60 días.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Sesiones activas de dosya con dos Unknown device, Firefox, Brisbane, IP, active now y un distintivo Actual." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Cada una de las dos filas de la captura combina etiqueta de dispositivo con navegador, ciudad, IP y actividad visibles. <a href="/screenshots/sessions-review-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Esta lista web no muestra números de serie, nombres del dispositivo del sistema operativo ni modelos físicos precisos.

## Resultado esperado

Puedes explicar el tipo de credencial, la clase de dispositivo, el navegador o app y las horas de cada fila que reconoces. Trata toda entrada sin explicación como un incidente de seguridad y elimínala cambiando la contraseña o revocando las demás sesiones.

## Guías relacionadas

- [Revisa las sesiones activas](/account/sessions)
- [Informa de actividad sospechosa](/account/suspicious-activity)
