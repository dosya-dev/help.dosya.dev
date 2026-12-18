---
{
  "articleId": "hc-mobile-android-file-picker",
  "locale": "es",
  "revision": 1,
  "title": "Usa dosya en el selector de archivos de Android",
  "summary": "Elige dosya.dev en el selector de archivos del sistema Android para abrir, guardar y editar archivos del espacio de trabajo desde otras aplicaciones, y descubre cómo influye el Bloqueo de app.",
  "category": "files",
  "articleSlug": "mobile-android-file-picker",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisión local del código el 2026-12-18 frente a apps/mobile/modules/dosya-files-provider/android/src/main/AndroidManifest.xml and java/dev/dosya/filesprovider/{DosyaDocumentsProvider,Catalog,Rows,ApiClient,Uploader,Names,AppLock,UploadFailureNotice}.kt, apps/mobile/src/filesProvider/{link,appLock}.ts y apps/mobile/src/auth/authStore.ts. No se probó en un móvil Android físico: los menús del selector cambian según la versión de Android y el fabricante, y que una aplicación ofrezca renombrar, mover o eliminar depende de esa aplicación.",
  "related": [
    "hc-mobile-biometric-lock",
    "hc-restore-deleted",
    "hc-mobile-signout",
    "hc-vault-overview"
  ],
  "keywords": [
    "selector de archivos de Android dosya",
    "abrir un archivo de dosya desde otra aplicación en Android",
    "guardar en dosya desde Android",
    "dosya.dev en Archivos de Android",
    "Storage Access Framework dosya",
    "Unlock the dosya.dev app to continue",
    "was not saved to dosya.dev"
  ],
  "sourceRevision": 1,
  "sourceHash": "2099c499cbc5d7e8d063c667a8bba9eda5eaf19fbebcc6a1c1718ab21052adc4"
}
---
En Android, la aplicación de dosya añade **dosya.dev** al selector de archivos del sistema, la pantalla que muestran otras aplicaciones cuando abres o guardas un documento. Desde ahí, una aplicación puede leer un archivo de tus espacios de trabajo, guardar uno nuevo en ellos o guardar cambios. No tienes que activarlo: aparece en cuanto instalas la aplicación de dosya y funciona mientras tienes la sesión iniciada.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" alt="Cuatro paneles: abrir un selector de archivos desde otra aplicación, elegir dosya.dev, recorrer un espacio de trabajo y comprobar el archivo guardado en dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Otras aplicaciones llegan a tus espacios de trabajo a través del selector, de documento en documento. <a class="workflow-map-full" href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué muestra el selector

En **dosya.dev** ves como carpeta cada espacio de trabajo del que eres miembro. Los espacios de trabajo de Vault no aparecen, porque solo la aplicación de dosya puede descifrarlos. Si no tienes la sesión iniciada, la entrada dice «Open the dosya.dev app to sign in» (el mensaje aparece en inglés).

- Las carpetas que están bajo un bloqueo de carpeta no se muestran. Un archivo con bloqueo propio aparece en la lista, pero no se puede abrir ni editar desde otra aplicación.
- Aquí no puedes crear, renombrar ni quitar espacios de trabajo. Abre un espacio de trabajo antes de guardar.

## Leer, guardar y editar

- **Abrir:** la primera vez, el archivo se descarga en la caché de la aplicación de dosya y se abre desde esa copia hasta que el archivo cambie. Al cerrar sesión se vacía la caché.
- **Guardar uno nuevo:** guardar en una carpeta de un espacio de trabajo sube el archivo. Si el nombre ya existe, dosya añade un número, por ejemplo «Notes 2.txt».
- **Editar:** los cambios se suben cuando la otra aplicación cierra el archivo. Si mientras tanto otra persona ha guardado una versión más reciente, tu edición se conserva al lado como una copia en conflicto independiente.
- **Subidas fallidas:** si una edición no se puede subir, recibes una notificación titulada «name was not saved to dosya.dev», en inglés, con el nombre del archivo en lugar de «name». En Android 13 y versiones posteriores, dosya necesita permiso para enviar notificaciones. Vuelve a guardar el archivo cuando tengas conexión.
- **Renombrar, mover y eliminar:** los gestores de archivos que lo ofrecen pueden usarlo. Los movimientos se quedan dentro de un mismo espacio de trabajo, y eliminar mueve el elemento a Eliminado en dosya.

## Pasos

1. Inicia sesión en la aplicación de dosya en tu móvil Android.
2. En otra aplicación, elige abrir, adjuntar o guardar un archivo para que aparezca el selector del sistema.
3. Abre el menú lateral del selector y selecciona **dosya.dev**.
4. Elige un espacio de trabajo y ve a la carpeta que quieras.
5. Selecciona un archivo para abrirlo, o guarda tu documento en esta carpeta.
6. En la aplicación de dosya, abre la misma carpeta y comprueba que el archivo está ahí.

## Con el Bloqueo de app activado

Si tienes configurado el **Bloqueo de app** en dosya, el selector lo respeta. Mientras dosya está bloqueada, la entrada dosya.dev sigue en el menú con la línea «Unlock the dosya.dev app to continue», y no se puede mostrar, abrir, guardar, renombrar, mover ni eliminar nada. Una subida que ya se había entregado termina. Desbloquea la aplicación de dosya y vuelve al selector.

## Resultado esperado

El selector muestra **dosya.dev** con tus espacios de trabajo, la otra aplicación abre o guarda el archivo que elegiste y la aplicación de dosya muestra ese mismo archivo en esa carpeta.

## Guías relacionadas

- [Usa dosya en la app Archivos del iPhone](/files/mobile-files-app-iphone)
- [Configurar un PIN y el desbloqueo biométrico en el móvil](/account/mobile-biometric-lock)
- [Restaura archivos y carpetas eliminados](/files/restore-deleted)
- [Cierra sesión y borra los datos locales de la cuenta móvil](/account/mobile-signout)
