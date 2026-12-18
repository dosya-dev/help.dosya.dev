---
{
  "articleId": "hc-mobile-files-app-iphone",
  "locale": "es",
  "revision": 1,
  "title": "Usa dosya en la app Archivos del iPhone",
  "summary": "Encuentra dosya.dev en Ubicaciones de la app Archivos, abre y guarda ahí archivos del espacio de trabajo y descubre qué cambia con el Bloqueo de app activado.",
  "category": "files",
  "articleSlug": "mobile-files-app-iphone",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisión local del código el 2026-12-18 frente a apps/mobile/targets/files-provider/{FileProviderExtension,Enumerators,Item,ProviderErrors,expo-target.config}.swift/js, apps/mobile/targets/_core/{APIClient,AppLock}.swift, apps/mobile/modules/dosya-files-provider/ios/{DosyaFilesProviderModule,AppLockState}.swift, apps/mobile/src/filesProvider/{link,appLock}.ts, apps/mobile/app/_layout.tsx, apps/mobile/src/auth/authStore.ts y apps/mobile/app.config.ts. No se probó en un iPhone físico: los textos de los menús de Archivos de iOS (Explorar, Editar, Eliminar descarga) vienen de iOS, no del código de dosya, y lo rápido que aparecen los cambios de otros dispositivos depende de cuándo pide iOS las actualizaciones.",
  "related": [
    "hc-mobile-biometric-lock",
    "hc-mobile-offline-files",
    "hc-restore-deleted",
    "hc-mobile-signout",
    "hc-vault-overview"
  ],
  "keywords": [
    "dosya en la app Archivos del iPhone",
    "ubicación dosya.dev en Archivos",
    "abrir archivos de dosya en otras apps",
    "guardar en dosya desde el iPhone",
    "File Provider dosya",
    "dosya.dev no aparece en Archivos",
    "dosya.dev is locked en Archivos"
  ],
  "sourceRevision": 1,
  "sourceHash": "dd1fc29016c37afb267e1b0274a835885fb26d9ad7e599f96c73b7e6692b5476"
}
---
En un iPhone con iOS 16 o posterior, la aplicación de dosya añade a la app Archivos de Apple una ubicación llamada **dosya.dev**. A través de ella, otras aplicaciones pueden abrir los archivos de tu espacio de trabajo, y tú puedes guardarlos, renombrarlos, moverlos y eliminarlos sin abrir antes dosya. No hay nada que activar en dosya: al iniciar sesión se añade la ubicación y al cerrar sesión se quita.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" alt="Cuatro paneles: iniciar sesión en dosya, encontrar dosya.dev en Ubicaciones de Archivos, abrir un espacio de trabajo y comprobar un archivo guardado en la aplicación de dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Archivos lee y escribe en los mismos espacios de trabajo que ves en la aplicación de dosya, salvo en Vault. <a class="workflow-map-full" href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué ves

Dentro de **dosya.dev**, cada espacio de trabajo del que eres miembro es una carpeta de nivel superior. Los espacios de trabajo de Vault nunca aparecen, porque sus archivos están cifrados en tu dispositivo y Archivos no puede desbloquearlos. Si dos espacios de trabajo tienen el mismo nombre, uno lleva una etiqueta corta entre corchetes para que Archivos los distinga.

- Las carpetas que están bajo un bloqueo de carpeta no aparecen. Un archivo con bloqueo propio aparece en la lista, pero al abrirlo se indica que está bloqueado y se te pide que uses la aplicación dosya.dev.
- Los espacios de trabajo en sí no se pueden renombrar, mover ni eliminar desde Archivos, y no puedes añadir elementos junto a ellos. Elige primero un espacio de trabajo.

## Qué puedes hacer

- **Abrir:** un archivo se descarga al tocarlo. iOS guarda esa copia en el móvil hasta que eliminas la descarga o cierras sesión.
- **Guardar y editar:** los archivos que guardas en una carpeta de un espacio de trabajo se suben a dosya. Las ediciones hechas en otra aplicación se suben como una versión nueva. Si alguien cambió el archivo después de que lo abrieras, tu edición se guarda a su lado como «nombre (conflicted copy)» en lugar de sustituir su trabajo.
- **Nombres repetidos:** un archivo nuevo con un nombre que ya existe se guarda, por ejemplo, como «Report 2.pdf».
- **Mover:** se puede mover dentro de un mismo espacio de trabajo. Mover entre espacios de trabajo no está permitido, así que copia el elemento.
- **Eliminar:** eliminar en Archivos mueve el elemento a Eliminado en dosya, desde donde puedes restaurarlo.
- Los nombres de carpeta no pueden contener / ni \\. Los paquetes de aplicaciones y los alias no se aceptan. Comprímelos antes en un .zip.

## Pasos

1. Inicia sesión en la aplicación de dosya en tu iPhone y déjala abierta un momento para que configure la ubicación.
2. Abre la app Archivos y toca **Explorar**. Busca **dosya.dev** en Ubicaciones.
3. Si no aparece, toca el botón de más opciones en la parte superior de Explorar, elige **Editar**, activa **dosya.dev** y toca **OK**.
4. Toca **dosya.dev**, después el espacio de trabajo que quieras, y ve a una carpeta.
5. Toca un archivo para abrirlo, o guarda en esta carpeta un archivo desde otra aplicación.
6. Abre la misma carpeta en la aplicación de dosya y comprueba que el archivo está ahí con el tamaño que esperas.

## Con el Bloqueo de app activado

Si usas el **Bloqueo de app** en dosya, Archivos lo respeta. Cuando se aplica el bloqueo, la ubicación muestra «dosya.dev is locked. Open the dosya.dev app and unlock it.» y no se muestra, abre ni sube nada. Una eliminación hecha con el bloqueo activo se rechaza y el elemento vuelve. Una subida que empezó antes del bloqueo termina. Desbloquea dosya y vuelve a Archivos para continuar.

## Resultado esperado

**dosya.dev** muestra tus espacios de trabajo en Ubicaciones, los archivos se abren en las aplicaciones que elijas y lo que guardas ahí aparece en la misma carpeta de la aplicación de dosya.

## Guías relacionadas

- [Usa dosya en el selector de archivos de Android](/files/mobile-android-file-picker)
- [Configurar un PIN y el desbloqueo biométrico en el móvil](/account/mobile-biometric-lock)
- [Guardar archivos sin conexión en el móvil](/files/mobile-offline-files)
- [Restaura archivos y carpetas eliminados](/files/restore-deleted)
- [Cierra sesión y borra los datos locales de la cuenta móvil](/account/mobile-signout)
