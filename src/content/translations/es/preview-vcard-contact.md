---
{
  "articleId": "hc-preview-vcard-contact",
  "locale": "es",
  "revision": 1,
  "title": "Vista previa de un archivo de contactos vCard",
  "summary": "Consulta uno o varios contactos vCard, verifica los campos leídos, edita valores compatibles con seguridad y conserva los datos no mostrados al guardar una versión nueva.",
  "category": "files",
  "articleSlug": "preview-vcard-contact",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/vcard-viewer.tsx, apps/web/src/lib/vcard.ts, apps/web/src/lib/vcard.test.ts y apps/mobile/src/contacts/vcardFile.ts. No se modificaron archivos de contactos en producción ni se realizó ninguna acción en producción.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "vista previa de contactos vCard",
    "Vistas previas de documentos y datos",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "8411ec110a9e96d192f2b3a15c8de6d4b4f79e8f8e5ec241d451302515f9ed49"
}
---
dosya reconoce archivos terminados en VCF o vCard antes de abrir el visor de texto general. La vista web lee una o varias tarjetas y puede mostrar nombres, organización, cargo, teléfonos, correos, direcciones, URL, cumpleaños, notas y una foto integrada.

<figure class="help-screenshot"><a href="/screenshots/preview-vcard-contact-help-workflow-2026-10-14.webp"><img src="/screenshots/preview-vcard-contact-help-workflow-2026-10-14.webp" alt="Vista previa vCard: búsqueda de contactos, campos leídos, Editar, Guardar y confirmación de la nueva versión." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Revisa los campos leídos antes de elegir Editar: Guardar sube una versión nueva del archivo de contactos. <a href="/screenshots/preview-vcard-contact-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Confirma el espacio de trabajo activo, el nombre y la versión elegida. La vista previa es de solo lectura; **Guardar** en el editor de contactos sustituye el contenido actual por una versión nueva del archivo.
- Trata teléfonos, direcciones, notas, cumpleaños y fotos integradas como datos personales. Abrir enlaces puede pasar información a la aplicación de teléfono, correo, mapas o navegador.
- El móvil solo lee una vCard en su interfaz de contactos si el archivo no supera 5 MiB. Con archivos mayores evita el análisis síncrono. La web obtiene el contenido vCard sin aplicar ese límite del móvil.

## Pasos

1. Abre el archivo VCF o vCard desde **Archivos** y espera a que desaparezca **Cargando contacto…**.
2. Si hay varios contactos, usa **Buscar contactos**. Busca por nombre mostrado, correo, teléfono u organización; si no hay coincidencias, indica **Sin resultados**.
3. Elige un contacto y compara nombre, organización o cargo, teléfonos, correos, dirección, URL, cumpleaños, nota y foto visibles con el origen previsto.
4. Revisa el destino antes de abrir un enlace de teléfono, correo, mapa o URL. Pasa el puntero sobre un campo y elige **Copiar** si necesitas el valor literal.
5. Para cambiar campos compatibles, elige **Editar**. En la web puedes editar filas de **Nombre**, **Teléfono** y **Correo**; los tipos de teléfono son mobile, home, work, main, fax u other, y los de correo home, work u other.
6. Elige **Guardar**. Si se guarda, indica **Guardado** y **Contacto guardado como versión nueva.** La dirección, organización, notas, foto y demás propiedades sin tocar se conservan al generar la vCard.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Marco del visor de dosya para confirmar el nombre y la versión de un archivo vCard antes de editar sus datos de contacto." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Comprueba la identidad en el visor para no cambiar una copia de seguridad de contactos con el mismo nombre de otra carpeta o versión. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Errores y recuperación

**No se pudo leer este archivo de contacto.** aparece si falla la descarga o no se reconoce ninguna entrada vCard. Descarga el original y busca `BEGIN:VCARD`. El cierre `END:VCARD` es estándar, pero este visor no lo exige: acepta una tarjeta iniciada sin cerrar si contiene al menos una propiedad separada por dos puntos. También reconoce un bloque cerrado `BEGIN:VCARD`/`END:VCARD` vacío como tarjeta sin nombre.

Al iniciar el guardado puede aparecer **No se pudo guardar** con **No se pudo iniciar la subida**; al subir, puede indicar **No se pudo guardar.**. El contacto mostrado no cambia si falla cualquiera de las solicitudes. Tras guardar con éxito, usa **Versiones** para examinar o restaurar la versión anterior del archivo.

## Resultado esperado

dosya muestra los contactos y campos esperados sin importarlos a la agenda del dispositivo. Si la edición se guarda con éxito, crea una versión recuperable en la nube y conserva los campos que el editor no mostraba.

## Guías relacionadas

- [Vista previa de archivos](/files/preview-files)
- [Examina archivos comprimidos](/files/archive-preview)
