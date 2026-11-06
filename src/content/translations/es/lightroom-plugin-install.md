---
{
  "articleId": "hc-lightroom-plugin-install",
  "locale": "es",
  "revision": 1,
  "title": "Instala el complemento de dosya para Lightroom Classic",
  "summary": "Instala el complemento de dosya desde Adobe Exchange o el ZIP en Lightroom Classic, aprueba la conexión en el navegador y verifica el espacio de trabajo. Incluye requisitos, actualizaciones y recuperación de la desconexión.",
  "category": "integrations",
  "articleSlug": "lightroom-plugin-install",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Ficha de Adobe Exchange (https://exchange.adobe.com/apps/cc/206096) añadida el 22/10/2026 tras su aprobación por Adobe. Código revisado el 14/10/2026. No se usó una cuenta de producción ni se instaló el cliente nativo. Afirmaciones del producto contrastadas con src/lib/lightroom-integration.ts; src/pages/integration/lightroom.astro; apps/lightroom/scripts/build.sh; apps/lightroom/dosya.lrdevplugin/Info.lua; apps/lightroom/dosya.lrdevplugin/DosyaUI.lua; apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua; apps/lightroom/dosya.lrdevplugin/DosyaErrors.lua; apps/lightroom/tests/account_test.lua; apps/lightroom/tests/errors_test.lua; apps/api/src/lib/lightroom/connect.ts; apps/api/src/pages/api/lightroom/connect/poll.ts; apps/api/src/pages/api/lightroom/connect/decide.ts; apps/api/src/lib/lightroom/repo.ts; apps/api/src/lib/share/create.ts; apps/lightroom/tests/static_test.lua; apps/lightroom/tests/final_fix_test.lua; apps/api/src/pages/api/lightroom/connect/start.ts; apps/api/src/pages/api/lightroom/connection.ts. Procedimiento del cliente externo contrastado con https://helpx.adobe.com/lightroom-classic/desktop/export-photos/export-presets-settings-plug-ins.html. Los esquemas claros y oscuros representan controles y resultados documentados, no capturas de la interfaz.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-choose-app"
  ],
  "keywords": [
    "instalar complemento Lightroom Classic",
    "complemento dosya.lrplugin",
    "gestión en Plug-in Manager",
    "conexión Lightroom caducada",
    "complemento para Lightroom Classic 10",
    "instalación desde Adobe Exchange"
  ],
  "sourceRevision": 6,
  "sourceHash": "f1c5d04785100f7d8feb7b2cf123b535fb6bc67b3780135e315dccd7de6e8b9c"
}
---
Instala el complemento gratuito **dosya.dev** en **Lightroom Classic 10 o posterior** para macOS o Windows. Está en Adobe Exchange y también se ofrece en ZIP. Instálalo por cualquiera de las dos vías y autoriza la conexión en el navegador. No admite Lightroom, la aplicación en la nube.

## Instala desde Adobe Exchange

Abre la [ficha oficial de dosya para Lightroom Classic en Adobe Exchange](https://exchange.adobe.com/apps/cc/206096) e instálalo gratis. La aplicación de escritorio Creative Cloud instala el complemento en Lightroom Classic. No tienes que descomprimir ni añadir carpetas. Reinicia Lightroom Classic si estaba abierto y continúa en el paso 2 de abajo.

## O instala desde el ZIP

Descarga [dosya-lightroom.zip](https://dosya.dev/downloads/lightroom/dosya-lightroom.zip) de dosya. La versión empaquetada es **0.1.0**. Descomprímela y mueve `dosya.lrplugin` a una carpeta local permanente con acceso de lectura, por ejemplo una de complementos de Lightroom en tu carpeta de usuario. Lightroom lo ejecuta desde esa ubicación: moverlo o borrarlo después rompe la entrada instalada. Selecciona la carpeta extraída, no el ZIP ni un archivo Lua. La carpeta de desarrollo del repositorio se llama `.lrdevplugin`. El instalador publicado usa `.lrplugin`.

Necesitas una cuenta de dosya y un espacio de trabajo donde tu pertenencia permita **Subir archivos**, **Crear carpetas** y **Crear enlaces para compartir**. Una pertenencia limitada a una carpeta no puede autorizar esta conexión a todo el espacio de trabajo. El complemento usa tu plan de almacenamiento, no añade almacenamiento de Adobe. Free permite **5 enlaces para compartir activos** y un máximo de **7 días** por enlace de galería. Los planes de pago eliminan esos límites de enlaces. Las fotos y originales siguen sujetos al almacenamiento y las políticas de subida del espacio de trabajo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-light-href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-dark-href="/screenshots/lightroom-plugin-install-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-plugin-install-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" alt="Instalación de Lightroom: extrae dosya.lrplugin, añádelo en Plug-in Manager, aprueba el código del navegador y comprueba el espacio de trabajo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Añade la carpeta publicada antes de usar Connect... Después, Check connection confirma la cuenta y el espacio de trabajo de destino. <a class="workflow-map-full" href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-light-href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-dark-href="/screenshots/lightroom-plugin-install-process-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos: añade el complemento y conecta

1. Si usaste el ZIP, elige **File → Plug-in Manager** en Lightroom Classic, pulsa **Add**, busca `dosya.lrplugin` y selecciónalo. Si usaste Adobe Exchange, basta con abrir **File → Plug-in Manager**.
2. Selecciona **dosya.dev** en la lista de complementos instalados. Revisa Status y actívalo si Lightroom lo desactivó. El panel de dosya debe mostrar **dosya account**, inicialmente **Not connected**, con **Connect...**, **Check connection** y **Disconnect**.
3. Pulsa **Connect...**. Lightroom muestra **Connect to dosya** y **Waiting for approval in your browser, code …**. Se abre la aprobación de dosya en el navegador. Inicia sesión ahí, comprueba que es la solicitud que acabas de iniciar, compara el código y elige el espacio de trabajo de las galerías. Aprueba solo esa solicitud. Introduce la contraseña de dosya en el navegador, nunca en el complemento.
4. Deja Lightroom abierto mientras espera. La solicitud caduca a los **10 minutos**. Las consultas normales son cada **3 segundos**. Cancelar o denegar detiene ese intento. Si funciona, aparece **Connected to dosya**, con **Connected as …, workspace …**.
5. Pulsa **Check connection**. Si funciona, indica **dosya connection works** y actualiza cuenta, espacio de trabajo y uso de almacenamiento. Corrige un espacio de trabajo equivocado antes de publicar.

La aprobación crea una clave de API exclusiva con acceso completo, habilitada para la API y fijada al espacio de trabajo aprobado. Cuenta para el máximo de claves de API de tu cuenta y no tiene caducidad configurada. Lightroom guarda el secreto con su servicio de contraseñas y los datos de conexión no secretos en preferencias. La clave no amplía los permisos de tu rol. No pegues otra clave de API manualmente en este flujo.

## Verifica el resultado

Cierra y abre Plug-in Manager, selecciona **dosya.dev** y ejecuta **Check connection** otra vez. La cuenta y el espacio de trabajo deben seguir siendo correctos. Instalar y autorizar no crea ninguna galería por sí solo.

Para verificar la publicación aparte, configura un servicio **dosya.dev** en **Publish Services**, crea una colección publicada de prueba, añade una foto no confidencial y pulsa **Publish**. Confirma el archivo o galería en ese espacio de trabajo. El segundo servicio, **dosya Archive (originals)**, archiva originales y archivos asociados XMP. No copia el catálogo de Lightroom ni el historial de edición. Conserva tu copia de seguridad habitual del catálogo.

## Resuelve fallos de instalación o conexión

| Qué ves | Qué hacer |
| --- | --- |
| dosya no aparece en Plug-in Manager | Confirma que usas Classic. Con Adobe Exchange, comprueba que Creative Cloud terminó la instalación y reinicia Classic. Con ZIP, descomprímelo y añade la carpeta `dosya.lrplugin` real. Si se movió, añade su nueva ubicación permanente. |
| **The connection request expired. Start again.** | Pulsa Connect... para obtener otro código y aprueba en diez minutos. No reutilices la pestaña caducada. |
| **The connection was declined in the browser.** | Empieza de nuevo solo si querías autorizar esta conexión al espacio de trabajo. |
| **This connection request was already used. Start again.** | Vuelve a Lightroom e inicia otra solicitud. La autorización es de un solo uso. |
| Rechazo por máximo de claves de API | Revoca una clave sin usar en **Perfil → Claves API** o revisa el máximo del plan. Reintenta la conexión. Navegador y complemento explican el límite. |
| **dosya connection expired or was revoked. Reconnect in File &gt; Plug-in Manager.** | Reconecta tras comprobar que la revocación fue intencionada. Una comprobación autenticada fallida borra el secreto local obsoleto. |
| **Could not reach dosya securely (…)** | Revisa reloj del sistema, confianza en certificados, filtros de URL/red y conexión HTTPS. No omitas la validación de certificados. |
| **Network problem talking to dosya (…)** | Restablece la conexión y reintenta. Los errores temporales de consulta se reintentan hasta que caduca la solicitud. Los errores de certificados necesitan corrección. |

En **dosya troubleshooting**, **Write a debug log (keys and passwords are never written)** activa el registro de diagnóstico. Al informar del fallo, incluye el error exacto y las versiones del complemento y Classic. No compartas el secreto de una clave de API.

## Actualiza, desactiva o elimina

No hay actualizador interno. Si usaste Adobe Exchange, actualiza o elimina desde Creative Cloud. Con ZIP, descarga otro ZIP oficial, termina las publicaciones o el archivado de originales en curso, cierra Classic y sustituye la carpeta instalada, en la misma ubicación, por el nuevo paquete extraído. Abre Lightroom y verifica versión y Check connection. El identificador del complemento no cambia: reinstalar código no solicita revocar la conexión ni borrar archivos en línea. Conserva el paquete anterior hasta comprobar que funciona el nuevo.

Desactivar o eliminar la entrada impide que Lightroom ejecute el complemento. No revoca la clave del servidor. Para desconectar del todo, pulsa **Disconnect** primero. La confirmación dice **The key Lightroom uses is deleted in dosya. Galleries and files stay online.** Sin conexión, el complemento olvida la clave local aunque falle su eliminación en el servidor. Revoca la clave exclusiva en dosya al recuperar la conexión. Gestiona aparte las galerías y sus enlaces si quieres retirarlos. Borrar la carpeta local del complemento no elimina esos archivos.

## Resultado esperado

Classic carga el complemento publicado y Check connection identifica el espacio de trabajo de dosya deseado. Publicar y archivar originales siguen siendo acciones aparte que inicias tras comprobar la instalación.

## Guías relacionadas

- [Configura un servicio de publicación Lightroom](/integrations/lightroom-configure-publish-service)
- [Elige una aplicación de dosya](/account/choose-app)
