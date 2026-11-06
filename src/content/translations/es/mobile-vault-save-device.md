---
{
  "articleId": "hc-mobile-vault-save-device",
  "locale": "es",
  "revision": 1,
  "title": "Guarda un archivo de Vault en el móvil",
  "summary": "Exporta un archivo descifrado de Vault a un destino móvil de confianza, conoce las reglas según la plataforma y el tamaño y elimina las copias sin cifrar al acabar.",
  "category": "files",
  "articleSlug": "mobile-vault-save-device",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente con apps/mobile/app/(tabs)/vault/file.tsx, apps/mobile/app/(tabs)/vault/space/[id]/[folderId].tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/cache.ts y apps/mobile/src/files/saveToDevice.ts. No se probó el funcionamiento en producción durante esta actualización de la documentación.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "guardar archivo de Vault en móvil",
    "Vault en la aplicación móvil",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "9ff6e189b46c31411257860ce790783ab7788ef79f0499e6ca99c091b32cc97f"
}
---
**Guardar en el dispositivo** cruza el límite de privacidad de Vault. dosya descifra el archivo en la caché de la sesión y lo exporta sin cifrar a una ubicación controlada por el móvil u otra aplicación. Bloquear Vault no puede borrar esa copia exportada.

<figure class="help-screenshot"><a href="/screenshots/mobile-vault-save-device-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-vault-save-device-help-workflow-2026-10-14.webp" alt="Exportar en Vault móvil: de un archivo cifrado de un espacio a un destino de confianza." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Revisa el destino antes de permitir que los datos descifrados de Vault salgan de la caché privada de dosya. <a href="/screenshots/mobile-vault-save-device-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Desbloquea Vault y abre el archivo en su espacio. Cualquier miembro actual que pueda descifrarlo puede exportarlo desde el móvil. Esta acción no consulta la tabla de roles normales del espacio de trabajo.
- Confirma que la política permite una copia sin cifrar en el dispositivo. Fotos, Archivos, Descargas, proveedores externos y copias de seguridad pueden conservarla de forma independiente.
- Deja espacio libre para el archivo descifrado de la caché de Vault y el archivo exportado final.
- Ten en cuenta el tamaño: Android solo escribe directamente archivos no multimedia cuyo tamaño indicado sea de hasta 64 MiB. Los documentos mayores usan el panel para compartir mediante transferencia continua.

## Pasos

1. En una carpeta del espacio, abre el archivo y espera a que sus fragmentos cifrados se descarguen y descifren correctamente.
2. Pulsa **Guardar en el dispositivo** en la barra inferior. Si el documento no se puede previsualizar, su tarjeta también ofrece **Guardar** cuando el archivo local esté listo.
3. Completa el **proceso de destino** nativo:
   - Las imágenes y vídeos piden permiso y se guardan en Fotos o Galería.
   - Los documentos de Android de hasta 64 MiB piden una carpeta con permiso de escritura.
   - Los documentos de iOS abren el panel del sistema para compartir, donde está **Save to Files**.
   - Los documentos de Android de más de 64 MiB abren el panel para compartir mediante transferencia continua. Elige allí la ubicación final.
4. Confirma el aviso: **Guardado en tu galería**, **Guardado en tu móvil**, **Elige dónde guardarlo** o **Es demasiado grande para guardarlo directamente. Elige dónde guardarlo.**.
5. Abre y comprueba el archivo exportado. Elimínalo del destino externo cuando ya no necesites sus datos sin cifrar.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Vista general de Vault con Bloquear para usar tras exportar y comprobar una copia móvil descifrada." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Bloquea Vault tras exportar para borrar la caché de la sesión de dosya. Elimina por separado las copias guardadas fuera de la aplicación. <a href="/screenshots/vault-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El destino recibe un archivo independiente sin cifrar. La entrada cifrada sigue en su espacio de Vault, consume el mismo almacenamiento y continúa disponible para los demás miembros. Ningún bloqueo, revocación de pertenencia o eliminación de Vault posterior puede retirar una copia ya exportada.

## Solución de problemas

**Aparece «No se pudo descargar nombredearchivo.»** No se puede exportar hasta completar el descifrado local. Recupera la conexión y el almacenamiento libre y abre el archivo de nuevo. El cliente reintenta tres veces los errores de red y 5xx de fragmentos, con esperas de 500 ms, 1,5 segundos y 4 segundos.

**El selector se cierra sin guardar el archivo.** Cancelar se considera una decisión y esta pantalla no muestra un error. Inicia **Guardar en el dispositivo** otra vez y completa el diálogo del sistema operativo.

**Se ha bloqueado el acceso a la fototeca.** El método de guardado crea el mensaje **dosya necesita permiso para añadir fotos a tu galería.** Esta pantalla de Vault trata ese resultado `SaveCancelled` como un selector cerrado y no muestra ningún aviso. Si no se guarda nada ni aparece un error, permite a dosya añadir fotos a la fototeca en los ajustes del sistema y vuelve a usar **Guardar en el dispositivo**.

**Aparece el panel para compartir en vez del selector de carpetas de Android.** El archivo no es multimedia y su tamaño indicado supera 64 MiB. dosya evita cargar en memoria JavaScript su representación base64, aproximadamente un tercio mayor.

**Bloquear no eliminó la copia exportada.** Es lo esperado. Bloquear borra `/vault` de la caché de dosya y cancela las transferencias actuales de Vault. No puede actuar sobre Fotos, Archivos, Descargas, tarjetas SD u otros proveedores.

## Guías relacionadas

- [Configura Vault](/files/vault-setup)
- [Gestiona miembros de Vault](/files/vault-member-access)
