---
{
  "articleId": "hc-mobile-contacts-restore-duplicates",
  "locale": "es",
  "revision": 1,
  "title": "Evita duplicar contactos al restaurar",
  "summary": "Evita duplicados accidentales revisando antes el VCF y el móvil: dosya añade cada tarjeta sin vista previa, combinación ni eliminación de duplicados.",
  "category": "files",
  "articleSlug": "mobile-contacts-restore-duplicates",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/restoreContacts.ts, apps/mobile/src/contacts/contactsSource.ts y apps/mobile/src/contacts/vcard.ts. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "contactos duplicados al restaurar en el móvil",
    "Flujos avanzados de contactos en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "14b61fe210632caad131cb846197a3d37d406e2a60cf03192d973392bbc24c7f"
}
---
La restauración no tiene vista previa de duplicados, regla de comparación, combinación ni control para omitir contactos existentes. Lee cada tarjeta del VCF y llama a la API del sistema para añadir cada contacto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" alt="Evitar duplicados: revisión antes de restaurar, aviso de que no se combinan contactos, una sola restauración, recuentos del resultado y limpieza en el móvil." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Evitar duplicados: revisa antes el VCF y la agenda, restaura una vez, lee los recuentos exactos y limpia en Contacts: dosya no elimina duplicados. <a class="workflow-map-full" href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Restaurar dos veces el archivo puede crear otra copia de cada contacto. Una restauración parcial puede dejar contactos añadidos y otros fallidos; repetir enseguida todo el archivo puede duplicar los que se añadieron.

## Pasos

1. Abre el VCF en dosya y usa **Ver _N_ contactos** para revisar recuento, nombres, teléfonos y correos.
2. Compara varios registros distintivos con Contacts del móvil antes de empezar.
3. Confirma el espacio de trabajo activo y el VCF deseado; si no, Contactos elige automáticamente la copia de seguridad más reciente.
4. Toca **Restaurar desde la última copia de seguridad** o **Más** → **Restaurar en el móvil** una sola vez.
5. Anota el resultado exacto **Se añadieron _N_ contactos; no se pudieron añadir _M_.** antes de decidir si es seguro seguir.
6. Usa las herramientas de duplicados de Contacts del móvil para revisar y combinar añadidos; dosya no puede deshacer ni combinar el lote.

### Qué ocurre si hay un fallo parcial

Los contactos se procesan uno a uno. Cada añadido correcto queda en el móvil. Si falla un contacto, aumenta el recuento de fallos y se procesa la siguiente tarjeta. No hay transacción ni reversión automática.

Antes de reintentar, identifica qué registros aparecieron en Contacts y cuáles no. Si se denegó el permiso, permite primero acceso a contactos; repetir sin comprobar los ya añadidos puede multiplicar los registros.

### Límites de la comparación

La copia de seguridad guarda nombres, teléfonos, correos y etiquetas. No incluye un ID duradero de contacto de dosya que pruebe que dos tarjetas son la misma persona. Por eso no es seguro combinar automáticamente nombres parecidos con teléfonos distintos.

## Resultado esperado

Cada tarjeta que dosya puede leer y añadir se convierte en un contacto nuevo del móvil; el aviso informa de éxitos y fallos. No toca los contactos existentes, pero puede haber duplicados: revísalos o combínalos con las herramientas de Contacts del móvil.

## Guías relacionadas

- [Copia de seguridad de contactos](/files/contacts-backup)
- [Restaura contactos](/files/contacts-restore)
