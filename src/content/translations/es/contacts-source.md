---
{
  "articleId": "hc-contacts-source",
  "locale": "es",
  "revision": 1,
  "title": "Controla qué contactos del móvil incluye la copia de seguridad de dosya",
  "summary": "Conoce qué contactos incluye la copia de seguridad móvil, revisa la agenda antes de exportar y crea una copia vCard verificada en el espacio de trabajo activo de la nube.",
  "category": "files",
  "articleSlug": "contacts-source",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado el 14/10/2026 con el código local actual de Contactos, permisos del dispositivo, lectura paginada de la agenda, exportación vCard, ruta de carpetas del espacio de trabajo y restauración.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "elegir cuenta de contactos para copia de seguridad",
    "copia de seguridad de contactos del móvil en la nube",
    "copia de seguridad vCard",
    "copia de seguridad de contactos móvil",
    "contactos de dosya"
  ],
  "sourceRevision": 2,
  "sourceHash": "2dc5141d58d3960f6449c5808b6d1514b9cc1336e3b22cc936256106cd519a6a"
}
---
dosya crea una copia de seguridad de los contactos que el móvil expone mediante el permiso de agenda del sistema. La aplicación no tiene selector de cuentas Google, iCloud, Exchange, SIM o solo locales. Al tocar **Crear copia de seguridad de contactos ahora**, lee todos los contactos disponibles para ella y los escribe en un único archivo `.vcf`.

<figure class="help-screenshot"><a href="/screenshots/mobile-contacts-backup-map-2026-10-14.webp"><img src="/screenshots/mobile-contacts-backup-map-2026-10-14.webp" alt="Mapa de interfaz para permitir acceso a contactos y crear una copia de seguridad vCard." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mapa de la interfaz: confirma el espacio de trabajo, permite acceso a contactos, inicia la copia de seguridad y verifica el archivo vCard con fecha. <a href="/screenshots/mobile-contacts-backup-map-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

### Revisa el origen antes de crear la copia de seguridad

1. Abre la aplicación Contacts del móvil y revisa los contactos disponibles en el dispositivo.
2. Si permite filtrar por cuenta o lista, usa esa vista para ver de qué cuentas vienen. Filtrar la vista no cambia necesariamente lo que otras aplicaciones pueden leer.
3. Combina o quita los duplicados no deseados de la agenda antes de crear la copia de seguridad si no quieres incluirlos.
4. En dosya, confirma el espacio de trabajo activo. Las copias de seguridad se guardan allí en **Mobile Backup / [device name] / Contacts**.
5. Abre **Ajustes → Contactos** en dosya.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Opciones de descarga de dosya móvil para iPhone y Android." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Usa la aplicación móvil publicada actual para crear la copia de seguridad de contactos. El flujo funciona en el móvil porque necesita permiso para la agenda del dispositivo. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos: permite el acceso y crea la copia de seguridad vCard

1. Lee la explicación del permiso en **Contactos**.
2. Toca **Permitir el acceso a los contactos** y acepta la solicitud del sistema. dosya lo pide desde esta pantalla para que sepas por qué necesita acceso antes del diálogo del sistema.
3. Toca **Crear copia de seguridad de contactos ahora**.
4. Espera la confirmación con el número de contactos en cola y el nombre generado, como `contacts-2026-10-14.vcf`.
5. Comprueba **Última copia de seguridad** en Contactos y explora el espacio de trabajo activo para confirmar que el nuevo archivo esté en la carpeta Contacts.

La vCard contiene los nombres, teléfonos y correos disponibles. No incluye fotos ni metadatos del proveedor de la cuenta. dosya lee la agenda por páginas, por lo que incluso una lista grande se exporta en un único archivo.

## Crea una copia de seguridad de una sola cuenta

dosya no tiene selector de origen: no supongas que filtrar la lista en Contacts limita la exportación. Si necesitas una copia de seguridad de un solo proveedor, exporta esa cuenta con sus herramientas o las herramientas de gestión de contactos del móvil a un archivo `.vcf` aparte y súbelo a dosya. Así conservas el alcance deseado sin eliminar temporalmente contactos del dispositivo.

## Solución de problemas

### Si falta acceso a los contactos

Si lo denegaste, dosya indica que lo actives en los ajustes del dispositivo. Abre los ajustes de dosya en el sistema, permite acceso a contactos, vuelve a dosya y abre **Contactos**. La pantalla comprueba el permiso cada vez que vuelves a ella.

Antes de usar **Restaurar desde la última copia de seguridad**, recuerda que restaura añadiendo contactos sin combinarlos con los existentes. Revisa primero el último `.vcf`: restaurar dos veces la misma copia de seguridad puede crear duplicados.

## Resultado esperado

Contactos muestra una hora reciente en **Última copia de seguridad** y el espacio de trabajo activo tiene una copia de seguridad vCard con fecha en **Mobile Backup / [device name] / Contacts**.

## Límites y detalles importantes

dosya exporta todos los contactos que expone el sistema, sin selector por cuenta. Al restaurar se añaden sin combinarlos, por lo que puede haber duplicados.

## Guías relacionadas

- [Gestiona los permisos del móvil](/account/mobile-permissions)
- [Elige los ajustes de copia de seguridad móvil](/files/mobile-backup-settings)
