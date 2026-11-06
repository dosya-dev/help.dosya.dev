---
{
  "articleId": "hc-mobile-contacts-restore-account",
  "locale": "es",
  "revision": 1,
  "title": "Restaura contactos en la cuenta correcta del móvil",
  "summary": "Restaura el VCF más reciente del espacio de trabajo, ten en cuenta que no hay selector de cuenta y verifica los contactos añadidos y los fallos en Contacts del móvil.",
  "category": "files",
  "articleSlug": "mobile-contacts-restore-account",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/restoreContacts.ts, apps/mobile/src/contacts/contactsSource.ts y apps/mobile/src/contacts/vcard.ts. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "cuenta de restauración de contactos móvil",
    "Flujos avanzados de contactos en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "1f3df700e3063232aa4d957d46a39f72e432f56c429287a3f8df9be699866050"
}
---
**Restaurar desde la última copia de seguridad** añade contactos mediante la API de contactos del sistema. dosya no muestra selector de cuenta de destino ni envía un identificador de cuenta de Google, iCloud, Exchange o del dispositivo al crear cada contacto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" alt="Restauración de contactos: espacio de trabajo activo, Restaurar desde la última copia de seguridad, ausencia de selector de cuenta de destino, recuentos de añadidos y fallos y verificación en Contacts." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Restauración de contactos: confirma el espacio de trabajo, restaura el VCF más reciente, ten en cuenta que dosya no elige cuenta, lee los recuentos y verifica en la aplicación del móvil. <a class="workflow-map-full" href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El móvil decide dónde van los contactos nuevos según sus ajustes y la plataforma. Si importa la cuenta de destino, configura la cuenta preferida o predeterminada de contactos en el sistema antes de restaurar.

## Pasos

1. En los ajustes de Contacts del móvil, revisa la cuenta predeterminada para contactos nuevos.
2. Abre **Ajustes** de dosya, elige **Contactos** y permite acceso a contactos.
3. Confirma el espacio de trabajo activo; **Restaurar desde la última copia de seguridad** busca en su carpeta Contacts.
4. Toca **Restaurar desde la última copia de seguridad** una vez y deja la aplicación activa mientras los contactos se añaden uno a uno.
5. Lee **Se añadieron _N_ contactos** o **Se añadieron _N_ contactos; no se pudieron añadir _M_.** Un fallo no detiene las tarjetas siguientes.
6. Abre Contacts del móvil y comprueba la cuenta de destino y varios nombres, teléfonos y correos restaurados.

### Qué copia de seguridad se elige

dosya lista hasta 500 archivos de la carpeta Contacts, filtra nombres acabados en `.vcf` y elige el archivo con el mayor valor de `created_at`. Este botón no muestra vista previa ni permite elegir uno antiguo. Para restaurar un VCF concreto, ábrelo en dosya y usa **Más** → **Restaurar en el móvil**.

### Qué crea la restauración

El lector simple de copias de seguridad restaura nombre visible, nombre y apellidos, teléfonos, correos y etiquetas. Añade cada registro como contacto de tipo Person. Solo añade y no revierte cambios; quita los resultados no deseados desde Contacts.

Si se deniega permiso, dosya muestra **Se denegó el permiso de contactos.**. Si falta la carpeta Contacts o un VCF, muestra **No se encontró ninguna copia de seguridad de contactos.**. Una ejecución parcial cuenta los añadidos fallidos sin deshacer los contactos ya añadidos.

## Resultado esperado

Se añaden al móvil los contactos legibles del VCF elegido, con recuentos exactos de añadidos y fallos. La cuenta de destino depende de cómo crea contactos el sistema: dosya no tiene selector de cuenta para restaurar.

## Guías relacionadas

- [Copia de seguridad de contactos](/files/contacts-backup)
- [Restaura contactos](/files/contacts-restore)
