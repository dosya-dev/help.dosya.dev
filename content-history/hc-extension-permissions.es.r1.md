---
{
  "articleId": "hc-extension-permissions",
  "locale": "es",
  "revision": 1,
  "title": "Comprende los permisos de Save to dosya en el navegador",
  "summary": "Revisa el acceso a la cuenta, los permisos del navegador y la solicitud para imágenes de cada sitio antes de decidir qué autorizar.",
  "category": "extension",
  "articleSlug": "extension-permissions",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con apps/extension/wxt.config.ts, src/lib/manifest-hooks.ts, permissions.ts, popup/components/PermissionBanner.tsx y apps/web/src/pages/connect/extension.tsx: permisos de instalación, acceso opcional por origen y límites del consentimiento. Solo pruebas locales; no se hizo ninguna solicitud en producción. Comprobación puntual el 23/10/2026: apps/extension/src/entrypoints/popup/components/PermissionBanner.tsx pasa el array completo de patrones mostrados a requestOrigins de apps/extension/src/lib/permissions.ts; Allow solicita juntos todos los orígenes y Not now elimina toda la lista guardada. No se solicitaron permisos en producción. Revisión visual puntual el 23/10/2026: se inspeccionó extension-permissions-workflow-map-2026-10-14.webp; solo se ajustaron el texto alternativo y el pie a los cuatro paneles reales de gestor, acceso a sitios, correspondencia con funciones y resultado guardado. No se cambió la imagen.",
  "related": [
    "hc-extension-connect",
    "hc-extension-page-permission-denied",
    "hc-sessions"
  ],
  "keywords": [
    "permisos de Save to dosya",
    "acceso a sitios de extensión del navegador",
    "permiso activeTab",
    "permiso opcional para servidor",
    "privacidad de extensión"
  ],
  "sourceRevision": 8,
  "sourceHash": "18ccde29c00dbf690f52f6256c3d91d535108e3e7677211d49c60ae3de5329fb"
}
---
Save to dosya usa tres accesos distintos: funciones del navegador, consentimiento de cuenta en dosya y acceso opcional al servidor de imágenes si bloquea un guardado. Revísalos por separado: aprobar uno no concede los otros dos sin aviso.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-permissions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-permissions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" alt="Cuatro paneles: abrir el gestor de extensiones, revisar accesos y permisos antes de activar, relacionarlos con las capturas y confirmar los ajustes guardados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abre el gestor de extensiones, revisa los permisos y el acceso a sitios antes de activar, relaciónalos con las capturas que usarás y vuelve a abrir la vista para confirmar lo guardado. <a class="workflow-map-full" href="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-permissions-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Funciones del navegador en la extensión publicada

El manifiesto solicita estos permisos para funciones concretas:

| Permiso del navegador | Para qué lo usa Save to dosya |
| --- | --- |
| **activeTab** y **scripting** | Leer texto seleccionado o capturar el área visible al activar la extensión en la pestaña actual. |
| **contextMenus** | Añadir acciones para guardar imágenes, texto seleccionado o capturas visibles. |
| **storage** y **unlimitedStorage** | Guardar autorización, destino, bytes capturados y cola de reintentos en el navegador. |
| **identity** | Completar el retorno protegido de autorización de dosya cuando el navegador admite esa API. |
| **notifications** | Informar de guardados completados y fallos en plataformas con notificaciones de extensión. |
| **alarms** | Revisar subidas en cola cada minuto y limpiar cada hora. |
| **offscreen** | Mantener subidas de Chromium fuera de la ventana. Firefox sube en segundo plano y Safari usa su alternativa compatible. |

Los orígenes obligatorios son `https://api.dosya.dev/*` y `https://app.dosya.dev/*`. El paquete de tienda elimina el acceso general a sitios de los permisos de instalación. El acceso a otros orígenes `http` o `https` es opcional y solo se solicita para el servidor afectado si no se puede obtener una imagen por otro medio.

Las versiones para Firefox exigen Firefox 140 o posterior. Su declaración en la tienda indica información de autenticación y contenido web: la extensión conserva el token de sesión y solo sube el contenido que eliges guardar.

## Qué permite el consentimiento de cuenta

Elegir **Sign in with dosya** abre la página **Conectar la extensión de dosya para [browser]**. Su botón **Permitir** emite una sesión de extensión que permite:

- guardar archivos en carpetas a las que tengas acceso;
- crear carpetas si tu rol en el espacio de trabajo lo permite;
- crear un enlace para compartir un archivo guardado por la extensión.

La conexión limitada no puede eliminar, renombrar ni mover archivos, cambiar ajustes de cuenta, gestionar miembros del equipo ni controlar la facturación. Revoca después la sesión desde **Perfil → Sesiones** si esa instalación ya no debe conectarse.

## Cuándo aparece una solicitud para un sitio

Guardar texto seleccionado y capturar el área visible usan el acceso a la pestaña activa concedido por tu clic o atajo. No necesitan acceso permanente a todos los sitios.

Una imagen puede alojarse en un origen distinto al de la página. Si se bloquean tanto la solicitud en segundo plano como la alternativa desde la página, se conserva la fila fallida. La ventana enumera todos los servidores bloqueados guardados, separados por comas, en este mensaje:

> A site blocked saving an image. Allow dosya to read images from [hosts]?

Revisa todos los servidores antes de elegir **Allow**. La acción solicita juntos todos los patrones HTTP(S) mostrados en una sola petición de permisos y reintenta automáticamente las filas bloqueadas cuyos orígenes coinciden con la lista aprobada. **Not now** descarta toda la lista guardada y deja las filas fallidas para que decidas cuándo reintentarlas. El acceso a esos orígenes no autoriza dominios ajenos.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Ventana conectada: captura y selección usan el acceso a la pestaña activa; guardar imágenes empieza desde la indicación de clic derecho." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Las dos acciones actúan sobre la pestaña que activas expresamente. El guardado de imágenes es una acción independiente y puede solicitar acceso limitado a un servidor. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos: revisar el acceso actual

1. Abre el gestor de extensiones del navegador y elige **Save to dosya**.
2. Revisa los permisos o el acceso a sitios. El texto varía según el navegador, pero cada sitio autorizado manualmente debe corresponder a un servidor de imágenes conocido.
3. Compara los dos orígenes obligatorios de dosya con los orígenes opcionales de sitios.
4. Abre **Perfil → Sesiones** en dosya y confirma que la sesión corresponde a esta instalación.

Quita el acceso opcional a un sitio cuando ya no haga falta. Otra imagen de ese servidor puede fallar y mostrar de nuevo **Allow**. Quitar los dos orígenes de dosya impide iniciar sesión y subir. No podrás reconectar hasta que el navegador los autorice otra vez.

## Resultado esperado

El navegador conserva acceso a los orígenes de la aplicación y la API de dosya. Cualquier otro origen autorizado tiene una finalidad conocida de guardado de imágenes. La sesión sigue limitada a guardar, crear carpetas y compartir un archivo.

## Solución de fallos de permisos

**La ventana indica dosya needs permission to reach api.dosya.dev to save files.** Acepta la solicitud del navegador para los dos orígenes oficiales y pulsa de nuevo **Sign in with dosya**.

**La captura indica This page cannot be captured.** Usa una web normal. Los ajustes del navegador, las tiendas de extensiones, las URL internas y algunos documentos protegidos impiden los scripts de extensión o las capturas de pestaña visible.

**El aviso de imagen vuelve tras Allow.** Confirma que el servidor sigue ofreciendo la imagen y que el navegador guardó su permiso. La página puede cargarla desde otro servidor CDN, por lo que cambiar el origen puede exigir otra decisión.

**El archivo llega a dosya, pero no se crea la carpeta.** El acceso del navegador funciona. Al rol del espacio de trabajo le falta **Crear carpetas**. Pide a un administrador que cree la carpeta o cambie el rol.

## Guías relacionadas

- [Instala y conecta Save to dosya](/extension/install-and-connect)
- [Resuelve un permiso de página denegado](/extension/extension-page-permission-denied)
- [Revisa las sesiones activas](/account/sessions)
