---
{
  "articleId": "hc-contacts-permission-troubleshoot",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve los problemas de permiso de contactos del móvil",
  "summary": "Recupera el acceso de dosya a los contactos, conoce cómo se solicita el permiso y vuelve a habilitar la copia de seguridad o la restauración sin exponer la agenda por sorpresa.",
  "category": "files",
  "articleSlug": "contacts-permission-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/mobile/app/contacts.tsx, apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/contacts/contactsSource.ts, restoreContacts.ts y sus pruebas el 14/10/2026; no se probaron solicitudes de permisos en dispositivos de producción.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "resolver permiso de contactos",
    "copia de seguridad de contactos móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "5fde51e8320955319727c5ed9d93b06e55ae2bce3b4b9c7970da6a081b0def15"
}
---
dosya puede pedir acceso a la agenda desde **Contactos** en el móvil o al restaurar una vCard abierta en el teléfono. El permiso del móvil y las reglas de la nube del espacio de trabajo se comprueban por separado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" alt="Recuperación de permiso de contactos: explicación de dosya, ajustes del dispositivo y controles de copia de seguridad activos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sigue el estado del permiso de dosya hasta la decisión del sistema y vuelve para confirmar que ambas acciones estén habilitadas. <a class="workflow-map-full" href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Comportamiento del permiso

Antes de concederlo, **Contactos** explica que la agenda se convierte en un .vcf del espacio de trabajo e indica **El acceso solo se activa cuando tocas «Permitir».**. Abrir la pantalla comprueba el estado sin pedir permiso. **Crear copia de seguridad de contactos ahora** y **Restaurar desde la última copia de seguridad** siguen desactivados hasta tener acceso a contactos y un espacio de trabajo activo.

En **Contactos**, **Permitir el acceso a los contactos** es el único control que puede abrir la solicitud de permiso antes de habilitar las acciones. Pasa a **Solicitando…** e ignora un segundo toque simultáneo. Tras denegar, el botón desaparece y dosya indica **Se denegó el acceso a los contactos. Puedes activarlo en los ajustes del dispositivo y volver aquí.**

Hay otra vía fuera de esa pantalla: abre un archivo `.vcf` en **Archivos**, abre sus acciones y elige **Restaurar en el móvil**. Restaurar pide permiso antes de añadir nada. Si se deniega, aparece **Se denegó el permiso de contactos.** y no se añade ningún contacto.

## Pasos

1. Abre **Ajustes** → **Contactos** en el móvil.
2. Pulsa **Permitir el acceso a los contactos** una vez y acepta la solicitud del sistema.
3. Si lo rechazaste antes, permite contactos para dosya en los ajustes del dispositivo.
4. Vuelve a dosya. La pantalla comprueba el permiso cada vez que vuelves a ella.
5. Confirma que haya un espacio de trabajo activo e inicia una copia de seguridad o una restauración. Ambas acciones de **Contactos** exigen ese espacio de trabajo y permiso de contactos; si el permiso se deniega en una fase posterior, aparece **Se denegó el permiso de contactos.**.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Tarjetas de disponibilidad de dosya móvil: el permiso de contactos corresponde a la aplicación instalada del teléfono." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>El acceso a contactos lo gestionan el cliente instalado y los ajustes de privacidad del móvil, no el sitio de ayuda del navegador. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La explicación desaparece cuando el sistema confirma acceso concedido. Con un espacio de trabajo activo, se habilitan ambas acciones de **Contactos**. El rol, bloqueo, carpeta, cuota o red aún pueden impedir la operación en la nube.

Revocar después el permiso impide nuevas lecturas y restauraciones. No elimina las vCards existentes en la nube, contactos ya añadidos al móvil ni copias compartidas desde Archivos.

## Solución de problemas

- **No vuelve la solicitud.** Permite acceso en los ajustes del dispositivo y abre Contactos de nuevo.
- **Siguen desactivados.** Elige un espacio de trabajo activo y sal y vuelve a entrar para completar la comprobación de permiso.
- **Aún falla la copia de seguridad.** Comprueba creación de carpetas, acceso de subida y almacenamiento.
- **Falla restaurar la última.** Verifica disponibilidad y acceso de descarga.

## Guías relacionadas

- [Permisos del móvil](/account/mobile-permissions)
- [Ajustes de copia de seguridad móvil](/files/mobile-backup-settings)
