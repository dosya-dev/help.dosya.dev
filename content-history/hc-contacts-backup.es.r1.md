---
{
  "articleId": "hc-contacts-backup",
  "locale": "es",
  "revision": 1,
  "title": "Crea una copia de seguridad de los contactos del móvil",
  "summary": "Exporta todos los contactos del móvil que dosya puede leer a una vCard con fecha, sigue la subida en cola y verifica el archivo en la nube sin fiarte solo del recuento inicial.",
  "category": "files",
  "articleSlug": "contacts-backup",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/backupContacts.ts, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts y apps/mobile/src/backup/folders.ts el 14/10/2026; no se iniciaron subidas en producción.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "copia de seguridad de contactos",
    "copia de seguridad de contactos móvil",
    "Ayuda de dosya",
    "transferencia de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "dd63a614a6c971224154459beb02c19e81acf191213404b53ad967847941aafd"
}
---
La copia de seguridad móvil crea una vCard en la nube con todos los contactos de la agenda que dosya puede leer. Es una copia manual puntual, sin sincronización continua.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-backup-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-backup-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" alt="Copia de seguridad de contactos: permiso, lectura por páginas, creación de vCard, puesta en cola y verificación en la nube." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sigue la lectura de la agenda hasta una vCard con fecha y distingue la entrada en cola del guardado completo en la nube. <a class="workflow-map-full" href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-backup-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de crear la copia de seguridad

Elige antes el espacio de trabajo. El rol debe poder crear carpetas y subir archivos. El destino es **Mobile Backup** → nombre del dispositivo → **Contacts**. dosya reutiliza carpetas de nombre idéntico.

Lee 100 contactos por página y conserva nombres, teléfonos y correos no vacíos. Genera vCard 3.0 con tipo MIME text/vcard; omite fotos y demás campos.

## Pasos

1. Revisa la agenda: no hay selección por contacto.
2. Abre **Ajustes** → **Contactos** y permite el acceso.
3. Pulsa **Crear copia de seguridad de contactos ahora** una vez. La etiqueta pasa a **Creando copia…**.
4. Anota **Creando una copia de seguridad de N contactos**. El nombre es contacts-YYYY-MM-DD.vcf con fecha local.
5. Observa la cola de subida. **Última copia de seguridad** se registra al ponerla en cola, antes del éxito en el servidor.
6. Verifica el archivo en la carpeta Contacts del dispositivo. Otra copia de seguridad ese día usa el mismo nombre y puede crear una versión de un archivo visible existente sin bloqueo.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Tarjetas de dosya móvil que identifican la aplicación instalada que lee los contactos y pone su vCard en cola para la nube." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>El cliente móvil lee los contactos; Archivos y el estado de subida confirman que la exportación llegó al almacenamiento en la nube. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Una vCard entra en la cola del espacio de trabajo activo y aparece en la carpeta de ese dispositivo al completarse. La agenda de origen sigue igual.

La copia contiene datos personales legibles. La papelera guarda los bytes hasta su eliminación definitiva según las reglas del espacio de trabajo.

## Solución de problemas

- **Acciones desactivadas.** Concede permiso de contactos del sistema.
- **No se crean carpetas.** Revisa el rol y la visibilidad de Mobile Backup.
- **Errores de subida.** Resuelve el problema indicado de política, cuota, bloqueo, nombre o red.
- **Cambió Última copia de seguridad, pero no aparece el archivo.** Esa fecha solo prueba la entrada en cola; revisa su estado y el historial del archivo.

## Guías relacionadas

- [Permisos del móvil](/account/mobile-permissions)
- [Ajustes de copia de seguridad móvil](/files/mobile-backup-settings)
