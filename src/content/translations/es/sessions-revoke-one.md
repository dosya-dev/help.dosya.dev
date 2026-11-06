---
{
  "articleId": "hc-sessions-revoke-one",
  "locale": "es",
  "revision": 1,
  "title": "Revoca una sesión de dosya que no reconozcas",
  "summary": "Cierra la sesión de un dispositivo desconocido desde Sesiones en dosya móvil. Conserva la sesión del dispositivo actual y de todos los demás.",
  "category": "account",
  "articleSlug": "sessions-revoke-one",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado y validado en local a partir de apps/mobile/app/sessions.tsx, apps/mobile/src/profile/api.ts, apps/api/src/pages/api/me/sessions/[id].ts y packages/test-harness/tests/me-sessions.int.test.ts. La inspección no hizo solicitudes a cuentas ni servicios de producción.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "revocar una sesión de dosya",
    "cerrar sesión en un dispositivo desconocido",
    "seguridad de sesiones móviles",
    "cuenta de almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "92b95a226d5e2085099fcf411478876a12b2d9cc7779f6d9119f0cb12587cc1b"
}
---
Revoca la sesión de un solo dispositivo si no reconoces una entrada y confías en las demás. La aplicación móvil actual de dosya ofrece esta acción en cada fila salvo la actual. La página web **Sesiones activas** solo ofrece **Revocar todas las demás sesiones**. Para revocar una sesión concreta, usa Sesiones en el móvil.

La lista incluye sesiones del navegador y tokens de la aplicación móvil. El móvil marca su propia fila como **Este dispositivo** y oculta ahí el control para cerrar sesión. Así se evita usar la revocación como un cierre de sesión encubierto.

<figure class="help-screenshot"><a href="/screenshots/sessions-revoke-one-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-revoke-one-help-workflow-2026-10-14.webp" alt="Flujo de Sesiones en el móvil: identifica un dispositivo desconocido y cierra solo su sesión, conservando la actual." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Identifica el dispositivo desconocido por su nombre y actividad. Usa solo el control de cierre de sesión de esa fila. <a href="/screenshots/sessions-revoke-one-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En dosya móvil, abre **Perfil → Sesiones**.
2. Localiza primero **Este dispositivo**. Conserva esa fila como referencia de confianza.
3. Compara el nombre y los metadatos de las demás filas. Los del navegador pueden incluir navegador, ubicación guardada o IP y última actividad. Las entradas de la aplicación indican **dosya.dev app**.
4. En la única fila que no reconoces, pulsa el icono de cerrar sesión. Su etiqueta de accesibilidad es **Cerrar sesión en [device]**.
5. Espera al aviso **Se cerró la sesión en el dispositivo.**.
6. Actualiza la lista. La fila elegida debe desaparecer. **Este dispositivo** y las demás filas de confianza deben seguir ahí.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Detalles de sesiones activas para distinguir un dispositivo desconocido de la sesión de dosya de confianza." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Usa como indicios el dispositivo y su actividad reciente. Varios perfiles del navegador pueden tener nombres de dispositivo similares. <a href="/screenshots/sessions-review-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué ocurre en el dispositivo elegido

Revocar una sesión del navegador la elimina y borra su caché de autenticación. Revocar un token móvil revoca su familia, incluidas las sesiones vinculadas que creó, como el acceso de su extensión de Archivos. El dispositivo debe iniciar sesión de nuevo para acceder a archivos protegidos o datos de la cuenta.

El servidor rechaza la credencial actual del navegador o móvil con **Cannot revoke your current session. Use logout instead.** Si la fila no existe o ya finalizó, devuelve **Session not found**. Los ID de sesión se limitan a la cuenta actual. Una sesión de otra cuenta también se indica como no encontrada.

Revocar no borra las descargas que ya están guardadas en el dispositivo. Si lo has perdido o te lo han robado, cambia también la contraseña de la cuenta y revisa enlaces públicos, claves de API y aplicaciones conectadas.

## Resolución de problemas

Si aparece **No se pudieron cargar las sesiones.**, pulsa **Reintentar**. Si la web no permite cerrar una sesión concreta, no supongas que esa fila está protegida. Usa el móvil o la acción general de la web para cerrar todas las demás sesiones.

Si la fila reaparece tras revocarla correctamente, la persona o el dispositivo ha iniciado sesión de nuevo. Trata un inicio desconocido repetido como actividad sospechosa y protege de inmediato el método de identificación.

## Resultado esperado

El dispositivo elegido desaparece de Sesiones y debe autenticarse de nuevo. El dispositivo actual y todas las sesiones que no elegiste siguen activos.

## Guías relacionadas

- [Revisa las sesiones](/account/sessions)
- [Responde a la actividad sospechosa](/account/suspicious-activity)
