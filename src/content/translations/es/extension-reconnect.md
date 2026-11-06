---
{
  "articleId": "hc-extension-reconnect",
  "locale": "es",
  "revision": 1,
  "title": "Reconecta Save to dosya tras cerrarse la sesión de la extensión",
  "summary": "Inicia una autorización nueva en el navegador, aprueba el consentimiento de dosya y confirma la cuenta y la carpeta de destino antes de volver a capturar.",
  "category": "extension",
  "articleSlug": "extension-reconnect",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con apps/extension/src/lib/auth/sign-in.ts, auth/refresh.ts, popup/components/SignedOut.tsx y apps/web/src/pages/connect/extension.tsx: nuevo intercambio PKCE, plazo pendiente de cinco minutos, etiquetas de consentimiento, acceso limitado y comprobación de identidad al volver. Solo se usaron pruebas del repositorio local; no se hizo ninguna solicitud en producción.",
  "related": [
    "hc-extension-connect",
    "hc-extension-save-folder",
    "hc-sessions"
  ],
  "keywords": [
    "reconectar Save to dosya",
    "sesión cerrada en extensión del navegador",
    "sesión de extensión caducada",
    "iniciar sesión con dosya",
    "autorización de extensión"
  ],
  "sourceRevision": 6,
  "sourceHash": "e23cbd3090c20b6014cd224a6cdac57751343d191b8aa17b9bb527f5fa0c94ba"
}
---
La extensión mantiene una sesión de dosya independiente de la web. Reconecta cuando vuelva a la pantalla de inicio de sesión o una notificación compatible indique **Signed out of dosya** y **Sign in again from the popup**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-reconnect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-reconnect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" alt="Recorrido desde la ventana de la extensión sin sesión hasta el consentimiento de la cuenta y la restauración del destino Saving to." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Empieza en la ventana sin sesión, aprueba la solicitud de dosya recién abierta y, al volver, revisa el correo y la fila <strong>Saving to</strong>. <a class="workflow-map-full" href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-reconnect-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de reconectar

- Completa el inicio de sesión en la cuenta que debe recibir las capturas, incluido cualquier paso de llave de acceso o verificación en dos pasos.
- Abre la extensión en el perfil del navegador donde la instalaste. Otro perfil tiene su propio almacenamiento y sus propias sesiones.
- Deja los elementos fallidos como están hasta restablecer la conexión de la cuenta. Si no, un reintento acabará en **Signed out**.

## Pasos: reconectar la cuenta

1. Abre **Save to dosya** desde la barra del navegador y elige **Sign in with dosya**.
2. Si el navegador pregunta si la extensión puede acceder a `api.dosya.dev` y `app.dosya.dev`, autoriza esos dos orígenes de dosya. Rechazarlo deja la sesión cerrada y muestra **dosya needs permission to reach api.dosya.dev to save files**.
3. Completa el inicio de sesión habitual en la ventana o pestaña abierta. La extensión recibe el resultado autorizado, nunca la contraseña que introduces en la página de la cuenta.
4. En **Conectar la extensión de dosya para [browser]**, revisa los accesos y elige **Permitir**. La conexión puede guardar archivos, crear carpetas y crear un enlace para compartir un archivo que haya guardado. No puede eliminar, renombrar ni mover contenido, cambiar la cuenta ni gestionar el equipo o la facturación.
5. Vuelve a la extensión. En Safari, la pestaña muestra primero **La extensión de dosya ya está conectada** y **Puedes cerrar esta pestaña.**. Ciérrala y vuelve a abrir la ventana de la barra del navegador.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Ventana conectada de Save to dosya con correo de la cuenta, destino Saving to y dos botones de captura del navegador." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Si la conexión se completa, la pantalla de inicio de sesión deja paso al correo, el selector de destino y los controles para guardar. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Confirma la sesión restaurada

Comprueba el correo del encabezado y lee el espacio de trabajo y la carpeta completos de **Saving to**. Un token caducado suele dejar guardado el destino anterior en este navegador, pero la carpeta puede haberse renombrado, eliminado o vuelto inaccesible durante la desconexión.

Haz una captura del área visible sin datos sensibles y sigue su fila en **Recent saves**. La marca verde indica que se completó la subida a la nube; elegir esa fila abre el archivo en dosya. Los elementos fallidos conservan **Retry now**. Reinténtalos solo cuando la nueva cuenta y el destino sean correctos.

## Resultado esperado

La ventana de la barra muestra el correo previsto, un destino **Saving to** accesible y controles de captura activos. Una captura de prueba pequeña llega una sola vez a esa carpeta y se abre desde su fila completada de Recent saves.

## Si la reconexión no se completa

**La ventana sigue mostrando el inicio de sesión.** Usa el botón actual **Sign in with dosya**, en lugar de un marcador de consentimiento o una pestaña de retorno antiguos. Un intento pendiente sigue vigente cinco minutos. Si abandonas uno, espera a que pase ese plazo y vuelve a empezar desde la extensión.

**La página de consentimiento indica Este enlace está incompleto.** Ciérrala. La extensión proporciona los valores obligatorios de estado y retorno; no puedes reparar a mano una dirección copiada.

**La página indica Too many requests.** La autorización permite 10 intentos en 15 minutos por sesión web. Deja de pulsar el botón y vuelve a intentarlo cuando pase ese plazo.

**Al volver aparece la cuenta equivocada.** Abre **Settings** en la extensión y elige **Sign out**. Después autoriza la cuenta prevista. Cerrar sesión expresamente borra el destino, las carpetas recientes, las capturas pendientes y la caché de carpetas de esa instalación. Resuelve antes el trabajo pendiente que quieras conservar.

**Una sesión revocada vuelve siempre al estado sin sesión.** En la web, revisa **Perfil → Sesiones** para localizar la sesión de la extensión. Inicia otra autorización tras confirmar que la sesión antigua se revocó deliberadamente.

## Guías relacionadas

- [Instala y conecta Save to dosya](/extension/install-and-connect)
- [Elige el destino de la extensión del navegador](/extension/extension-save-folder)
- [Revisa las sesiones activas](/account/sessions)
