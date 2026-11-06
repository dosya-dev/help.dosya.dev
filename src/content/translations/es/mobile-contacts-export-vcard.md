---
{
  "articleId": "hc-mobile-contacts-export-vcard",
  "locale": "es",
  "revision": 1,
  "title": "Exporta la copia de seguridad de contactos como vCard en el móvil",
  "summary": "Crea el VCF de copia de seguridad de contactos, identifica su nombre y contenido exactos y verifica la copia en cola en la nube antes de transferirla o restaurarla.",
  "category": "files",
  "articleSlug": "mobile-contacts-export-vcard",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/backupContacts.ts, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts y apps/mobile/src/backup/folders.ts. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "exportar contactos vCard en el móvil",
    "Flujos avanzados de contactos en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "c0bd8f413992a8771dd5f91012dee80f6c6982fb29d9afd1246b07795f2b7bc3"
}
---
Contactos exporta la agenda del móvil a un archivo vCard 3.0 y lo pone en cola para subirlo. Esta pantalla no tiene botón **Export vCard** ni selector de destino local aparte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" alt="vCard móvil: permiso de contactos, Crear copia de seguridad de contactos ahora, archivo contacts-YYYY-MM-DD.vcf, subida en cola y verificación en la nube en el espacio de trabajo activo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>vCard móvil: concede acceso a contactos, confirma el espacio de trabajo activo, crea el VCF con fecha con **Back up contacts now**, espera la subida y verifica el archivo en la nube. <a class="workflow-map-full" href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El nombre generado es `contacts-YYYY-MM-DD.vcf`, con la fecha del calendario local del móvil. Repetir la acción el mismo día crea otra fila de subida con el mismo nombre; el servicio de subida gestiona las versiones o los conflictos de nombres.

## Pasos

1. Abre **Ajustes** y elige **Contactos** en el espacio de trabajo activo.
2. Toca **Permitir el acceso a los contactos** si aparece la explicación; si lo denegaste, concede permiso en los ajustes del sistema y vuelve.
3. Comprueba el nombre del espacio de trabajo: es el destino de la copia de seguridad.
4. Toca **Crear copia de seguridad de contactos ahora** y anota el mensaje **Creando una copia de seguridad de _N_ contactos**.
5. Observa el panel de subidas hasta que se complete la subida del VCF; el aviso de entrada en cola no prueba que se haya subido.
6. En **Archivos** de la nube, abre la carpeta Contacts de copias de seguridad y confirma que el VCF con fecha exista y muestre los contactos esperados.

### Datos y tiempos

dosya lee la agenda en páginas de 100 contactos. Convierte nombres, teléfonos, correos y sus etiquetas al formato vCard 3.0, con finales de línea CRLF y sus reglas de escape. Escribe el VCF temporal en la caché y lo pone en cola con tipo MIME `text/vcard`.

La fecha de **Última copia de seguridad** se guarda al poner la subida en cola, aunque la transferencia remota aún no haya terminado. Comprueba el resultado en el panel de subidas y en el archivo de la nube. Si falla el permiso, muestra **Se denegó el permiso de contactos.**; para otros fallos, el error de origen o **No se pudo crear la copia de seguridad de los contactos.**.

Esta copia de seguridad crea un archivo del espacio de trabajo. Para copiarlo a Files, Drive, Mail u otra aplicación, abre el VCF completado en dosya y usa las acciones del visor para guardar o compartir, según su modo de bloqueo.

## Resultado esperado

Un único VCF con fecha y los contactos devueltos por el móvil entra en la cola de la carpeta Contacts del espacio de trabajo activo. Solo está listo para transferir o restaurar cuando acaba la subida y se abre correctamente en la nube.

## Guías relacionadas

- [Copia de seguridad de contactos](/files/contacts-backup)
- [Restaura contactos](/files/contacts-restore)
