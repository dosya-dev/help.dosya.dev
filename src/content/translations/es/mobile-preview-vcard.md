---
{
  "articleId": "hc-mobile-preview-vcard",
  "locale": "es",
  "revision": 1,
  "title": "Abre una vCard en el móvil",
  "summary": "Consulta una vCard integrada en el móvil hasta el límite de texto de 200 KiB, abre su lector de contactos y conoce el límite independiente de análisis de 5 MiB.",
  "category": "files",
  "articleSlug": "mobile-preview-vcard",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/src/viewer/useFilePreview.ts, apps/mobile/src/viewer/viewerModel.ts, apps/mobile/src/viewer/stages/ContactsStage.tsx, apps/mobile/src/contacts/vcardFile.ts y apps/mobile/app/(tabs)/(files)/file/[id]/contacts.tsx. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "vista previa vCard en el móvil",
    "Vistas previas de documentos en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "9c488b6e21a1f4bc233dda9245e41a15742b141a95cee494a827e00e9f918a67"
}
---
Un archivo `.vcf` solo entra en la vista previa de contactos integrada si no supera 200 KiB. La primera pantalla muestra hasta cuatro tarjetas en vez del texto `BEGIN:VCARD`; **View contact** o **Ver contactos** abre el lector con búsqueda.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" alt="vCard en el móvil: comprobar el límite integrado de 200 KiB, abrir Ver contactos, usar sus acciones y guardar un archivo sin bloqueo como versión nueva." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El flujo distingue el límite de carga del visor de 200 KiB del límite posterior de análisis del lector de contactos de 5 MiB. <a class="workflow-map-full" href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

La vista previa muestra el nombre visible de cada contacto y su primer teléfono, correo, organización o **Sin número**. Si hay más de cuatro tarjetas, añade **y _N_ más**. La ruta de contactos rechaza contenido de más de 5 MiB, pero ese límite posterior no aumenta el límite de carga del visor de 200 KiB.

## Pasos

1. Abre el archivo `.vcf` en **Archivos** y comprueba que el tamaño mostrado no supera 200 KiB para la vista previa integrada.
2. Revisa las cuatro tarjetas de la vista previa y el total de contactos restantes antes de abrir la lista completa.
3. Toca **Ver 1 contacto** o **Ver _N_ contactos** para abrir el lector.
4. En el lector vCard, busca un nombre, teléfono, correo u organización sin importar nada a la agenda del dispositivo.
5. Toca un teléfono o correo en el lector solo si quieres pasarlo al marcador o a la aplicación de correo. Abrir el VCF no importa nada.
6. Si el archivo no tiene bloqueo, elige **Guardar cambios** solo si quieres una versión nueva en la nube. Los campos ocultos sin modificar se conservan.

Los archivos con bloqueo completo que aún requieren contraseña y los mayores de 200 KiB permanecen en el visor, donde la alternativa para texto grande ofrece descargar en vez de analizar. La ruta de contactos tiene su propio límite de 5 MiB para acceso directo o ya iniciado. Un archivo de solo lectura se abre sin edición. Sin bloqueo, puedes editarlo en dosya, pero guardar sube una versión VCF nueva: no añade tarjetas a Contactos del móvil de forma silenciosa.

## Resultado esperado

Un VCF dentro del límite del visor de 200 KiB muestra nombres y campos útiles sin importarlos al dispositivo. Los archivos mayores quedan en la alternativa de descarga. Una edición deliberada crea una versión nueva en dosya.

## Guías relacionadas

- [Explora archivos en el móvil](/files/mobile-browse-files)
- [Descarga en el móvil](/files/mobile-download-file)
