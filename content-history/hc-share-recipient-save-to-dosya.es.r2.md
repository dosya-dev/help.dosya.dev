---
{
  "articleId": "hc-share-recipient-save-to-dosya",
  "locale": "es",
  "revision": 2,
  "title": "Guarda un archivo compartido en tu propio dosya",
  "summary": "Copia un archivo, una carpeta o un conjunto de archivos que alguien compartió contigo en un espacio de trabajo tuyo, y descubre por qué Guardar en dosya a veces no aparece o falla.",
  "category": "sharing",
  "articleSlug": "share-recipient-save-to-dosya",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Revisión local del código el 2026-11-27 frente a apps/web/src/pages/save-share.tsx, apps/web/src/pages/save-share.test.tsx, apps/web/src/router.tsx, apps/web/src/lib/post-auth-path.ts, apps/web/src/i18n/messages/en.json, src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/save.ts, apps/api/src/lib/share/shared-files.ts, apps/api/src/lib/share/egress.ts y apps/api/src/lib/share/downloads.ts. Para esta guía no se hizo ningún guardado real, y el regreso tras registrarse no se probó de principio a fin.",
  "related": [
    "hc-share-recipient-open-link",
    "hc-share-recipient-download-file",
    "hc-share-recipient-password"
  ],
  "keywords": [
    "guardar en dosya",
    "guardar archivo compartido",
    "copiar enlace compartido a mi cuenta",
    "añadir carpeta compartida a mis archivos",
    "enlace compartido a espacio de trabajo"
  ],
  "sourceRevision": 2,
  "sourceHash": "7f6fbd344dfd10991d620101408000341f060fd3afd786638389da2429f19c13"
}
---
Cuando alguien te envía un enlace para compartir de dosya, puedes quedarte con tu propia copia sin descargarla antes. **Guardar en dosya** copia el contenido del enlace directamente en uno de tus espacios de trabajo. Funciona con un solo archivo, con una carpeta compartida y con un enlace de varios archivos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-save-to-dosya-help-workflow-2026-11-27.webp" data-light-href="/screenshots/share-recipient-save-to-dosya-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/share-recipient-save-to-dosya-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-save-to-dosya-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-save-to-dosya-help-workflow-2026-11-27.webp" alt="Cuatro paneles: seleccionar Guardar en dosya, comprobar el elemento compartido, elegir el espacio de trabajo y la carpeta y guardar la copia." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La copia guardada es tuya y cuenta para tu propio almacenamiento. <a class="workflow-map-full" href="/screenshots/share-recipient-save-to-dosya-help-workflow-2026-11-27.webp" data-light-href="/screenshots/share-recipient-save-to-dosya-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/share-recipient-save-to-dosya-help-workflow-2026-11-27-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Dónde está el botón

Abre el enlace para compartir. Si pide una contraseña o un código enviado por correo, complétalo primero. La [guía para abrir un enlace para compartir](/sharing/share-recipient-open-link) explica esos pasos previos.

Cuando se muestre el contenido, mira la barra de la parte inferior de la página. **Guardar en dosya** está junto a **Descargar** y **Copiar enlace**.

El botón no aparece en dos casos:

- El enlace es de **Solo lectura**. Para guardar hace falta el archivo original, así que no es posible.
- El espacio de trabajo de quien lo envía usa su propia identidad visual en la página del enlace y ha ocultado el botón.

## Pasos: guardar el contenido compartido

1. Selecciona **Guardar en dosya**. Se abre la aplicación web de dosya.
2. Si no has iniciado sesión, inicia sesión o crea una cuenta gratuita. Después, dosya te devuelve a la página de guardado.
3. Revisa la tarjeta de arriba. Muestra el nombre del archivo o de la carpeta, su tamaño o su contenido, y **Shared by** con el nombre de quien lo envía. Debajo aparece el título o la nota que haya añadido.
4. En **Espacio de trabajo**, elige el espacio de trabajo que recibirá la copia.
5. En **Carpeta**, el punto de partida es **Raíz**. Selecciona **Cambiar**, abre la carpeta que quieras y selecciona **Usar esta carpeta**.
6. Selecciona **Save to** seguido del nombre del espacio de trabajo. Mientras se hace la copia, el botón dice **Saving to**.

Con una carpeta compartida, dosya crea una carpeta nueva con el mismo nombre dentro de la carpeta que elegiste. Sus subcarpetas también se copian. La página te lo indica antes de guardar.

## Resultado esperado

Aparece un mensaje con **Saved to**, el nombre de tu espacio de trabajo y el número de archivos guardados. Después, dosya abre **Archivos** en el lugar donde quedó la copia.

Si algunos archivos no se pudieron copiar, el mismo mensaje indica el primero y el motivo. Los demás se guardan con normalidad.

## Qué implica guardar

- **Es una copia completa.** Los archivos pasan a estar en tu espacio de trabajo. Si quien lo envió hace cambios después o revoca el enlace, tu copia no se ve afectada.
- **Usa tu almacenamiento.** Lo copiado cuenta para la cuota del espacio de trabajo donde lo guardaste, igual que una subida.
- **Cuenta como una descarga.** Quien lo envió ve una descarga en su enlace, pero no dónde la guardaste. En un enlace con límite de descargas, cada guardado gasta una descarga, sin importar cuántos archivos incluya.
- **Puede que se quiten los datos de las fotos.** Si quien lo envió decidió eliminar los metadatos de las fotos, las fotos guardadas llegan sin ubicación, cámara ni hora de captura.

## Cuando se rechaza el guardado

**Open the link and unlock it first.** El enlace pide una contraseña o la confirmación de un correo invitado, y este navegador aún no ha superado ese paso. Selecciona **Abrir página para compartir**, desbloquéalo y vuelve a seleccionar **Guardar en dosya**. La [guía de contraseñas](/sharing/share-recipient-password) tiene consejos para ese paso.

**The sender turned off downloads.** El enlace es de solo lectura. Puedes verlo en la página del enlace, pero no guardarlo.

**This link has no downloads left.** Cada guardado cuenta como una descarga y ya se ha agotado el límite que fijó quien lo envió. Pídele que lo amplíe o que te envíe un enlace nuevo.

**This link cannot be opened.** El enlace ha caducado o se ha eliminado. Solo quien lo envió puede darte uno que funcione.

**Your role cannot add files.** Elegiste un espacio de trabajo en el que no tienes permiso para subir archivos. Elige otro espacio de trabajo o pide permiso de subida a un administrador de ese espacio. Para guardar una carpeta compartida también necesitas permiso para crear carpetas.

**You have no workspace to save into.** Crea un espacio de trabajo y vuelve a abrir el enlace.

**The workspace is out of space.** dosya cancela el guardado entero antes de copiar nada. Libera espacio o elige un espacio de trabajo con más espacio libre.

**The owner's daily share allowance is used up.** Los enlaces de un plan gratuito tienen una cuota diaria de transferencia. Vuelve a intentarlo más tarde.

## Límites de tamaño de un guardado

| Límite | Valor |
| --- | --- |
| Archivos en un guardado | 200 |
| Tamaño total de un guardado | 10 GiB |
| Carpetas recreadas de una carpeta compartida | 1000 |
| Guardados por cuenta | 30 por hora |

Si un enlace supera alguno de estos límites, pide a quien lo envió que lo divida en enlaces más pequeños. También puedes descargar los archivos y subirlos tú, como explica la [guía de descarga](/sharing/share-recipient-download-file).

## Archivos que se omiten

Un guardado puede completarse aunque se omitan algunos archivos. Para cada uno se indica el motivo, por ejemplo:

- Quien lo envió desactivó las descargas de ese archivo concreto.
- Había que quitar los metadatos de la foto, pero ese formato no lo permite o la foto es demasiado grande.
- Tu espacio de trabajo bloquea ese tipo de archivo, o el archivo supera lo que tu plan permite para un solo archivo.
- El archivo ya no está en el almacenamiento de quien lo envió.

Si se omiten todos los archivos, no se guarda nada y la página explica el motivo en rojo.

## Guías relacionadas

- [Abre un enlace de dosya por primera vez](/sharing/share-recipient-open-link)
- [Descarga un archivo permitido desde un enlace](/sharing/share-recipient-download-file)
- [Resuelve un enlace para compartir no disponible](/sharing/unavailable-link)
