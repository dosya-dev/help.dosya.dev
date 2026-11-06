---
{
  "articleId": "hc-sessions",
  "locale": "es",
  "revision": 1,
  "title": "Revisa las sesiones activas",
  "summary": "Busca en Perfil los dispositivos con sesión, identifica la actual y revoca otras sesiones cuando ya no las necesites.",
  "category": "account",
  "articleSlug": "sessions",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en la app web y API locales aisladas el 10/10/2026: se revocó otro acceso real, que devolvió 401 mientras la sesión actual seguía autenticada. Se revisaron capturas reales del antes y después. Los demás tipos se comprobaron en código. No se verificó producción. Texto visual y repetido revisado según las instrucciones y capturas de esta guía; migración: apps/help/scripts/rewrite-task-copy.mjs. No se cambiaron funciones ni imágenes. Corrección limitada comprobada el 23/10/2026 con apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts y apps/api/src/lib/kv-cache.ts. Se aclaró la propagación de caché y la comprobación con peticiones nuevas, conservando credenciales vinculadas de quien hace la petición. La fecha de revisión integral y las capturas conservan su alcance original. No se hicieron acciones en cuentas de producción.",
  "related": [
    "hc-two-factor",
    "hc-api-key"
  ],
  "keywords": [
    "sesiones",
    "dispositivos",
    "cerrar sesión",
    "revocar",
    "inicio de sesión",
    "cuenta"
  ],
  "sourceRevision": 3,
  "sourceHash": "a0baa4197f9ec613202f04b0729bb91bb949202bec6b9f30e9cbba47bdb19dec"
}
---
Abre **Perfil → Sesiones** para revisar dispositivos con acceso a tu cuenta. **Actual** marca la sesión que usas. Pulsa **Revocar todas las demás sesiones** para cerrar las demás y conservar esta.

## Antes de empezar

- Inicia sesión en el dispositivo que quieras seguir usando. La revocación conserva la sesión de quien hace la petición.
- Avisa a quienes usen tu cuenta en otros dispositivos de que quizá deban iniciar sesión de nuevo. Los clientes de escritorio o móvil afectados pueden necesitarlo para continuar trabajando con autenticación.
- Completa el trabajo necesario en otros dispositivos antes de revocarlos.
- Si te preocupa un script o integración, revisa también **Perfil → Claves API**. Las claves de API se gestionan aparte de las sesiones.

## Pasos: revisa tus dispositivos

1. **Abre Perfil.** Pulsa **Menú de la cuenta** en el avatar de la barra superior y elige **Perfil**.
2. **Busca Sesiones.** Pulsa **Sesiones** en la navegación del perfil o abre [la página de sesiones](https://app.dosya.dev/profile/sessions). Busca **Sesiones activas**.
3. **Identifica esta sesión.** Busca la insignia **Actual**. Úsala como referencia antes de cerrar otras sesiones.
4. **Revisa las demás filas.** Comprueba etiquetas y detalles. En sesiones web pueden incluir navegador, ubicación, IP y tiempo relativo, si están disponibles. Las filas móviles identifican la app de dosya.
5. **Decide cuáles conservar.** Distintos accesos web pueden crear filas separadas aunque sean del mismo dispositivo físico. Investiga las etiquetas desconocidas: no demuestran por sí solas la identidad de una persona.

<figure class="help-screenshot">
  <a href="/screenshots/sessions-review-2026-10-10.webp">
    <img src="/screenshots/sessions-review-2026-10-10.webp" alt="Sesiones activas con dos filas: la marca 1 señala Actual y la 2, Revocar todas las demás sesiones." width="1160" height="730" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Identifica con Actual la sesión que quieras conservar. <strong>2.</strong> Pulsa Revocar todas las demás sesiones para cerrar los otros accesos. <a href="/screenshots/sessions-review-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: cierra otras sesiones

1. **Quédate en el dispositivo que conservarás.** Confirma **Actual** junto a su fila.
2. **Pulsa Revocar todas las demás sesiones.** Aparece bajo la lista si hay más de una sesión. En la web actual inicia la revocación directamente, sin otro diálogo de confirmación.
3. **Espera el resultado.** Una petición correcta muestra **Sesiones revocadas** y **Se ha cerrado tu sesión en todos los demás sitios.** La lista se recarga.
4. **Comprueba el acceso restante.** Tu sesión sigue disponible. Tras propagarse la invalidación de la caché, los dispositivos revocados deben autenticarse otra vez en una petición nueva. También puede conservarse una extensión del sistema vinculada al dispositivo actual.

Para cerrar la sesión del navegador actual, abre **Menú de la cuenta** y pulsa **Cerrar sesión**.

<figure class="help-screenshot">
  <a href="/screenshots/sessions-revoked-2026-10-10.webp">
    <img src="/screenshots/sessions-revoked-2026-10-10.webp" alt="Sesiones activas tras revocar, con una fila restante. La marca 1 señala Actual." width="1160" height="730" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> La sesión actual sigue disponible tras revocar el otro acceso de prueba. <a href="/screenshots/sessions-revoked-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

Has revisado las sesiones activas y cerrado las demás si lo solicitaste. La revocación afecta a las otras sesiones web y credenciales móviles gestionadas por esta acción de la cuenta. No borra tu cuenta ni tus archivos.

## Limitaciones

- La página web ofrece **Revocar todas las demás sesiones**, pero no un control individual **Revoke** junto a cada dispositivo.
- Las etiquetas se deducen de datos del cliente. Puede aparecer **Unknown device** o **Mobile app** si no permiten identificarlo mejor.
- La lista no es un historial completo de accesos ni un registro de actividad. En filas web no actuales, el tiempo relativo parte de la creación de la sesión. No demuestra la última acción del dispositivo.
- Se conserva la sesión actual y pueden conservarse sus extensiones vinculadas. No exige que quede exactamente una fila.
- La invalidación de la caché empieza al revocar. Otro entorno aislado de ejecución activo o caché perimetral puede conservar brevemente la autorización. Comprueba el rechazo con una petición autenticada nueva desde un dispositivo controlado que revoques.
- Revocar no borra archivos ya descargados en ese dispositivo. Las claves de API y enlaces para compartir tienen controles propios.

## Solución de problemas

Si falta el botón, comprueba si solo hay una sesión. Es lo previsto: no quedan otras sesiones de la lista que revocar.

Si aparece **No se pudo revocar.**, lee el mensaje adjunto y comprueba la conexión. Si caducó tu sesión, vuelve a iniciar sesión, vuelve a **Sesiones** y revisa la lista antes de reintentar.

Si aparece **No hay sesiones** sin esperarlo, comprueba la conexión y recarga. La pantalla vacía no demuestra que los demás dispositivos hayan cerrado sesión: confirma el resultado tras cargar correctamente.

Acude al [soporte privado](https://app.dosya.dev/support) si no reconoces un dispositivo o falla repetidamente la revocación. Comparte en privado su etiqueta y el error. Oculta IP y otros datos personales en capturas públicas.

## Preguntas frecuentes

### ¿Revocar todas las demás sesiones cierra esta sesión?

La acción conserva la sesión de quien hace la petición. Usa **Cerrar sesión** en **Menú de la cuenta** si quieres cerrar la sesión del navegador actual.

### ¿Por qué hay varias filas del mismo tipo de dispositivo?

Las filas representan sesiones o credenciales de apps, no dispositivos físicos únicos. Varios accesos en un Mac pueden crear varias filas **Mac**.

### ¿También detiene una herramienta que use una clave de API?

Las claves de API tienen su propia página. Ve a **Perfil → Claves API**, busca la clave y usa **Revocar** si esa credencial debe dejar de funcionar. Consulta [la gestión de claves de API](/developers/api-key).

## Guías relacionadas

- [Activa la verificación en dos pasos](/account/two-factor)
- [Gestiona claves de API](/developers/api-key)
- [Mira el tutorial de sesiones existente](https://dosya.dev/tutorials/review-your-sessions/)
