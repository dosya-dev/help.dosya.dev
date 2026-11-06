---
{
  "articleId": "hc-contacts-vcard-export",
  "locale": "es",
  "revision": 1,
  "title": "Exporta contactos como vCard",
  "summary": "Crea la exportación vCard de dosya móvil, conoce los campos que admite y su destino en la nube y después descarga o comparte el archivo verificado con cuidado.",
  "category": "files",
  "articleSlug": "contacts-vcard-export",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/mobile/src/contacts/backupContacts.ts, apps/mobile/src/contacts/vcard.ts, apps/mobile/app/contacts.tsx y apps/mobile/app/(tabs)/(files)/file/[id].tsx el 14/10/2026; no se crearon exportaciones ni enlaces compartidos en producción.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "exportar contactos vCard",
    "copia de seguridad de contactos móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "d5d31d5e5de145f571c55fcc3bc498866eb539b85ed4780ccd65456f84960b6f"
}
---
Exporta los contactos con **Crear copia de seguridad de contactos ahora**. Crea una vCard en la nube; Contactos no tiene selector de exportación, opción de guardado local ni panel para compartir aparte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-vcard-export-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" alt="Exportación vCard de contactos legibles del móvil a un archivo de dosya con fecha y uso compartido opcional desde Archivos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Crea y verifica primero la vCard en la nube; después descárgala o compártela expresamente si otro destino necesita esos datos. <a class="workflow-map-full" href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Formato y privacidad

Se genera contacts-YYYY-MM-DD.vcf con fecha local y se sube como text/vcard. Los registros vCard 3.0 usan N, FN, TEL y EMAIL. Incluye nombres, teléfonos y correos no vacíos; omite fotos, cuentas, notas, organizaciones, direcciones, cumpleaños e identificadores.

## Pasos

1. Elige el espacio de trabajo y revisa toda la agenda; no hay selector de subconjuntos.
2. Abre **Ajustes** → **Contactos**, concede acceso y elige **Crear copia de seguridad de contactos ahora**.
3. No te quedes en **Creando una copia de seguridad de N contactos**: espera a que se complete la subida.
4. Abre **Archivos** → **Mobile Backup** → nombre del dispositivo → **Contacts**.
5. Compara el recuento y algunos nombres. La vista móvil estructurada admite hasta 5 MiB.
6. Usa la descarga normal o **Compartir por…** solo si lo permiten el rol y el bloqueo.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Tarjetas de dosya móvil: dónde se crea la vCard de la agenda antes de compartirla fuera." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>El móvil crea la vCard en el almacenamiento en la nube; se distribuye desde las propias acciones del archivo guardado. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Una vCard compatible con los campos admitidos aparece en la carpeta Contacts del dispositivo. Exportar no modifica los registros de origen.

Descargar o compartir crea una copia sin cifrar fuera del control del espacio de trabajo. Revocar un enlace de dosya no borra la copia guardada del destinatario.

## Solución de problemas

- **No hay botón Export.** La acción de copia de seguridad genera la exportación.
- **Falta una propiedad.** Confirma que sea un campo admitido de nombre, teléfono o correo.
- **Ya existe el nombre de hoy.** Revisa las versiones: subir otro archivo con el mismo nombre puede actualizarlo.
- **No aparece Compartir por….** El rol y modo de bloqueo deben permitir descargarlo.
- **No se importa en otra aplicación.** Verifica la integridad de la subida y usa una aplicación compatible con vCard 3.0.

## Guías relacionadas

- [Permisos del móvil](/account/mobile-permissions)
- [Ajustes de copia de seguridad móvil](/files/mobile-backup-settings)
