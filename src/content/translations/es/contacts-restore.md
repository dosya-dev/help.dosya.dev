---
{
  "articleId": "hc-contacts-restore",
  "locale": "es",
  "revision": 1,
  "title": "Restaura contactos en un móvil",
  "summary": "Restaura una vCard elegida o la última añadiendo contactos, conoce el riesgo de duplicados y los fallos parciales y verifica con seguridad el número exacto añadido en el móvil.",
  "category": "files",
  "articleSlug": "contacts-restore",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/restoreContacts.ts, apps/mobile/src/contacts/vcard.ts y apps/mobile/app/(tabs)/(files)/file/[id].tsx el 14/10/2026; no se modificaron agendas en producción. Revisión de búsqueda el 22/10/2026: apps/mobile/src/backup/folders.ts busca esta instalación, su nombre de dispositivo antiguo y otros dispositivos; apps/mobile/app/contacts.tsx elige el .vcf con mayor created_at solo en la primera carpeta Contacts encontrada.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "restaurar contactos",
    "copia de seguridad de contactos móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 7,
  "sourceHash": "ab72c82e2b59b8b5a17782d506c7939524de3868655af3fe1f510a4fed755fbe"
}
---
Restaurar añade registros de una vCard de dosya sin combinarlos con los existentes. Restaurar dos veces la misma copia de seguridad puede crear duplicados.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-restore-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-restore-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" alt="Restauración por adición: elección de la última copia de seguridad, inserciones sucesivas, fallos parciales y riesgo de duplicados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confirma la vCard antes de añadir contactos: si uno falla, no se deshacen los añadidos anteriores. <a class="workflow-map-full" href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-restore-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Elige el origen

**Restaurar desde la última copia de seguridad** busca en **Mobile Backup** del espacio de trabajo activo: esta instalación, su nombre antiguo y otros dispositivos por nombre. Usa el primero que contenga **Contacts**, pide hasta 500 elementos allí, conserva los .vcf y elige el archivo con el mayor valor de created_at de esa carpeta. No compara fechas de copias de seguridad entre dispositivos. Si falta contenido, muestra **No se encontró ninguna copia de seguridad de contactos.**. Esta vía exige una URL descargable.

Para una vCard concreta, ábrela en Archivos del móvil y elige **Restaurar en el móvil**. Aparece para extensión .vcf o tipo MIME text/vcard. Los bytes de vista previa de solo lectura permiten restaurar aunque no se pueda guardar; desbloquea antes un bloqueo completo.

## Pasos

1. Comprueba fecha, algunos nombres y recuento del archivo.
2. Concede permiso de contactos para insertar registros.
3. Restaura la última copia de seguridad o usa **Restaurar en el móvil** del archivo elegido.
4. Mantén dosya activo mientras se añaden uno a uno.
5. Lee **Se añadieron N contactos** o el resultado parcial **Se añadieron N contactos; no se pudieron añadir M.**
6. Verifica nombres, teléfonos y correos en Contacts del móvil.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Página de dosya móvil: la aplicación que inserta los contactos de la vCard de la nube en la agenda del teléfono." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>La restauración se ejecuta en el móvil: cada tarjeta leída se entrega al proveedor de contactos del dispositivo. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Cada tarjeta compatible se convierte en un contacto nuevo con los nombres, teléfonos y correos leídos. Se ignoran propiedades desconocidas; una inserción fallida no detiene las siguientes.

dosya no permite deshacer la restauración ni revierte los contactos ya añadidos si hay fallos. La vCard no cambia. Eliminar los añadidos en Contacts puede sincronizarse con su proveedor.

## Solución de problemas

- **Permiso denegado.** Activa el acceso en los ajustes del dispositivo.
- **No hay copia de seguridad.** Comprueba el espacio de trabajo y la carpeta del dispositivo, o abre un archivo concreto.
- **Se añadieron 0 contactos.** Confirma bloques completos BEGIN:VCARD y END:VCARD.
- **Algunos fallaron.** No hay lista de fallos por contacto; compara manualmente.
- **Error al restaurar.** Revisa disponibilidad, bloqueo, red y acceso de descarga antes de reintentar: puedes duplicar los ya añadidos.

## Guías relacionadas

- [Permisos del móvil](/account/mobile-permissions)
- [Ajustes de copia de seguridad móvil](/files/mobile-backup-settings)
