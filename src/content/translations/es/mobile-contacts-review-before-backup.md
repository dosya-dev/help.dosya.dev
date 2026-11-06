---
{
  "articleId": "hc-mobile-contacts-review-before-backup",
  "locale": "es",
  "revision": 1,
  "title": "Revisa los contactos antes de la copia de seguridad móvil",
  "summary": "Revisa qué campos de contactos exporta dosya, comprueba antes la agenda del móvil y verifica la vCard en cola antes de dar por hecha la copia de seguridad.",
  "category": "files",
  "articleSlug": "mobile-contacts-review-before-backup",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts y apps/mobile/src/viewer/stages/ContactsStage.tsx el 14/10/2026; no se accedió a datos de contactos en producción.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "revisar contactos antes de la copia de seguridad móvil",
    "Flujos avanzados de contactos en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "7365dfaf745622db3f7c8a0457ef44ff0fd74b2d2afa9d68a1a76270922c727e"
}
---
dosya no tiene selector de contactos ni lista previa. **Crear copia de seguridad de contactos ahora** lee todos los contactos devueltos por el sistema: revisa antes la agenda del móvil.

<figure class="help-screenshot"><a href="/screenshots/mobile-contacts-review-before-backup-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-contacts-review-before-backup-help-workflow-2026-10-14.webp" alt="Revisa antes de la copia de seguridad: campos admitidos, exportación de todos los contactos, recuento en cola y vCard en la nube" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Revisa la agenda antes de leer todos los contactos y luego la vCard subida; el recuento en cola no prueba que se haya completado. <a href="/screenshots/mobile-contacts-review-before-backup-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Campos incluidos

dosya pide nombre visible, nombre, apellidos, teléfonos y correos en páginas de 100. Si falta el nombre visible, usa nombre y apellidos y, si no, **Unnamed**. Omite números o correos vacíos; las etiquetas vacías pasan a other.

La vCard excluye cuenta de origen, identificadores, direcciones, organizaciones, cumpleaños, notas, relaciones, fotos y propiedades personalizadas. No hay selector de cuentas ni casillas por contacto.

## Pasos

1. En Contacts del móvil, revisa nombres representativos, teléfonos y correos necesarios y duplicados.
2. Corrige los registros no deseados o incompletos antes de exportar todos los contactos legibles.
3. Elige el espacio de trabajo de destino, abre **Ajustes** → **Contactos** y concede acceso.
4. Elige **Crear copia de seguridad de contactos ahora**. **Creando una copia de seguridad de N contactos** indica cuántos contactos se convirtieron a vCard y entraron en cola; no confirma la subida.
5. Cuando acabe la cola, abre **Archivos** → **Mobile Backup** → nombre del dispositivo → **Contacts**.
6. Abre la vCard con fecha. Hasta 5 MiB, el móvil muestra hasta cuatro nombres, **y N más** y el recuento completo.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Aplicación de dosya móvil para leer toda la agenda y revisar después la vCard." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Usa el cliente móvil para leer la agenda y verificar el archivo de contactos resultante. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La vCard guardada contiene cada contacto legible, con los campos admitidos de nombre, teléfono y correo. El recuento y los contactos de muestra coinciden con la agenda deseada.

Revisar no cambia nada. Quitar contactos de origen puede sincronizarse con su proveedor; usa sus herramientas de recuperación si las necesitas.

## Solución de problemas

- **No aparece selección.** El flujo actual exporta toda la agenda legible.
- **El recuento es excesivo.** Revisa cuentas vinculadas y duplicados en el móvil.
- **Falta un campo.** Confirma que sea un nombre, teléfono o correo admitido.
- **No llega ningún archivo.** Revisa permiso de subida, cuota, carpeta y errores de cola.

## Guías relacionadas

- [Copia de seguridad de contactos](/files/contacts-backup)
- [Restaura contactos](/files/contacts-restore)
