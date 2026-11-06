---
{
  "articleId": "hc-mobile-contacts-account-scope",
  "locale": "es",
  "revision": 1,
  "title": "Crea una copia de seguridad de una sola cuenta de contactos del móvil",
  "summary": "Conoce qué contactos incluye la copia de seguridad móvil de dosya, por qué no hay selector de cuentas y cómo verificar el recuento exportado antes de confiar en el VCF.",
  "category": "files",
  "articleSlug": "mobile-contacts-account-scope",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/contactsSource.ts y apps/mobile/src/contacts/backupContacts.ts. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "cuenta de contactos incluida en la copia móvil",
    "Flujos avanzados de contactos en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "8ad6494159c4558112e4850d98bf12cbfdab981a6353ef3c662c79b5050a5069"
}
---
dosya no ofrece un selector para elegir la cuenta de origen: la del dispositivo, Google, iCloud u otra. **Crear copia de seguridad de contactos ahora** lee todos los contactos que la API de contactos del sistema devuelve a dosya con el permiso concedido.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" alt="Contactos incluidos: permiso, ausencia de selector de cuentas, Crear copia de seguridad de contactos ahora, recuento comunicado y destino en el espacio de trabajo activo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Contactos incluidos: concede acceso, confirma el espacio de trabajo activo, observa que no hay selector de cuentas de origen, crea una copia de seguridad de todos los contactos devueltos y verifica el recuento. <a class="workflow-map-full" href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Si Contacts combina varias cuentas, el VCF puede incluir registros de todas. El modelo de contactos normalizado de dosya no incluye etiquetas ni identificadores de cuenta.

## Pasos

1. Abre **Ajustes**, elige **Contactos** y lee la explicación antes de tocar **Permitir el acceso a los contactos**.
2. Si denegaste acceso, permite contactos en los ajustes del sistema y vuelve a dosya.
3. Usa el selector de espacios de trabajo antes de la copia de seguridad; se escribe un VCF en el espacio de trabajo activo.
4. Revisa los orígenes de contactos visibles del móvil fuera de dosya; aquí no hay filtro de cuentas de origen.
5. Toca **Crear copia de seguridad de contactos ahora** una vez y espera **Creando una copia de seguridad de _N_ contactos**.
6. Abre la carpeta Contacts de copias de seguridad del espacio de trabajo activo y verifica el nuevo archivo `contacts-YYYY-MM-DD.vcf` antes de dar por hecho que solo incluye lo que querías.

### Qué se exporta exactamente

dosya pide páginas de 100 contactos hasta que el sistema indica que no hay más. De cada persona conserva nombre visible, nombre y apellidos si se facilitan, teléfonos y correos no vacíos. Las etiquetas de teléfono o correo ausentes pasan a `other`; un contacto sin nombre utilizable pasa a **Unnamed**.

El archivo es vCard 3.0. Esta copia de seguridad no genera campos fuera de ese conjunto, incluida la cuenta de origen. El recuento de éxito indica los contactos leídos, sin probar que sean de una sola cuenta.

### Si solo debes crear una copia de seguridad de una cuenta

Usa las herramientas de visibilidad de cuentas o exportación del móvil para crear el conjunto de origen deseado antes de iniciar dosya y verifica el VCF generado. dosya no puede elegir ni recordar una cuenta de la agenda. Evita desactivar o eliminar cuentas solo para cambiar una copia de seguridad salvo que entiendas cómo se sincronizan en el móvil.

## Resultado esperado

Un VCF con fecha entra en la cola del espacio de trabajo activo y el aviso indica cuántos contactos del sistema incluye. La copia de seguridad abarca todos los contactos visibles; no se limita a una cuenta de Google, iCloud, Exchange o del dispositivo.

## Guías relacionadas

- [Copia de seguridad de contactos](/files/contacts-backup)
- [Restaura contactos](/files/contacts-restore)
