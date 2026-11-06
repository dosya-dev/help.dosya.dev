---
{
  "articleId": "hc-cancel-account-deletion",
  "locale": "es",
  "revision": 1,
  "title": "Cancela la eliminación programada de tu cuenta",
  "summary": "Cancela durante los 30 días de recuperación para conservar la cuenta y los archivos. Entiende por qué la suscripción cancelada anteriormente sigue cancelada.",
  "category": "account",
  "articleSlug": "cancel-account-deletion",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en apps/web/src/pages/profile/delete.tsx, apps/web/src/components/deletion-banner.tsx, apps/api/src/pages/api/me/delete-cancel.ts, apps/api/src/pages/api/me.ts y apps/api/src/lib/account/preview.ts. No se actuó sobre cuentas, correo ni proveedores de facturación de producción. Corrección específica del código comprobada el 22/10/2026 con apps/api/src/pages/api/me.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/pages/api/me/delete.password.unit.test.ts, apps/web/src/pages/profile/delete.tsx, apps/api/src/lib/account/preview.ts y apps/api/src/lib/account/purge.ts: programar conserva la credencial de quien lo solicita y las vinculadas del mismo dispositivo, y revoca las demás. La destrucción afecta a espacios de trabajo propios sin otros miembros. La fecha de revisión del artículo completo y las capturas conservan su alcance original. No se actuó sobre cuentas ni facturación.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "cancelar eliminación de cuenta",
    "plazo de recuperación de 30 días",
    "recuperar cuenta de dosya",
    "eliminación de cuenta de almacenamiento en la nube"
  ],
  "sourceRevision": 7,
  "sourceHash": "8505dfacfacf4c356fe1b3dede74e98ffdec251bfde91d4f9ef473f4c0f1b1ff"
}
---
Confirmar la eliminación la programa para **30 días** después. No borra archivos de inmediato. Al volver a iniciar sesión, dosya muestra un aviso persistente con la fecha exacta y los días restantes. Debes cancelar expresamente: iniciar sesión para descargar un último archivo no cancela la eliminación.

Usa **Cancelar eliminación** antes de la fecha programada. Cancelar borra las fechas y el contador de intentos de eliminación, invalida los códigos sin usar y conserva en su estado actual la cuenta, los espacios de trabajo afectados y los archivos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cancel-account-deletion-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" alt="Recuperación de cuenta con eliminación programada: fecha del aviso persistente y control Cancelar eliminación en Perfil antes del límite." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lee la fecha del aviso, abre la página de eliminación y cancela mientras siga abierto el plazo de 30 días. <a class="workflow-map-full" href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Usa la cuenta cuya eliminación está programada. La sesión o token que usaste al programarla y sus credenciales vinculadas siguen activos. Se revocan las otras sesiones de navegador, tokens móviles y credenciales de extensiones vinculadas. En la sesión de navegador que la programó, continúa sin volver a iniciar sesión. Desde otro dispositivo, inicia sesión en esa cuenta.
2. Lee el aviso: **Tu cuenta se eliminará el [date]. Quedan [n] días.** Pulsa su enlace **Cancelar eliminación**.
3. En **Perfil → Eliminar cuenta**, confirma que indica **Eliminación programada** y la misma fecha. También dice **Aún no se ha eliminado nada.**
4. Elige **Cancelar eliminación**. No necesitas código por correo ni confirmar la contraseña para detener la destrucción.
5. Espera a **Eliminación cancelada — Tu cuenta no se eliminará.**
6. Confirma que desaparece la sección programada. El aviso general debería desaparecer al actualizarse la cuenta. Recarga una vez si sigue visible temporalmente.
7. Abre un espacio de trabajo previsto y un archivo conocido para comprobar el acceso.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Identidad del perfil para confirmar el correo de la cuenta cuya eliminación programada se cancela." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Comprueba el correo del perfil tras volver a iniciar sesión para cancelar la eliminación de la cuenta prevista. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué conserva la cancelación

La revisión cuenta los archivos, incluidos los de la papelera, de los espacios de trabajo que se destruirían con la cuenta. Los subidos a espacios de otras personas no cuentan en esa destrucción y se conservan bajo una identidad de cuenta eliminada. Cancelar antes de la depuración mantiene la cuenta y los datos que aún existan tal como están.

Programar la eliminación también intenta cancelar la suscripción de Stripe de inmediato para evitar cobros durante la recuperación. **Cancelar eliminación no reanuda la suscripción.** Tras recuperar la cuenta, abre Facturación y comprueba si necesitas una nueva suscripción u otra capacidad de pago.

Al llegar la fecha, un proceso que se ejecuta cada hora puede iniciar la eliminación definitiva. Una vez eliminados la cuenta y los datos de sus espacios de trabajo propios sin otros miembros, soporte no puede reconstruirlos con esta acción. Considera la fecha indicada como límite. No esperes a la última hora.

## Resolución de problemas

**No deletion is scheduled for this account.** indica que el servidor ya no tiene una fecha pendiente. Actualiza el perfil y confirma el correo de la sesión. Puede haberse cancelado o completado la eliminación.

Si el botón muestra otro error y sigue el aviso, reintenta desde una sesión normal de navegador. Las claves de API no pueden cancelar la eliminación. Al contactar con soporte, indica la fecha exacta y el error, sin contraseñas, códigos de eliminación ni cookies de sesión.

## Resultado esperado

Desaparecen el aviso y la fecha programada. La cuenta y los archivos restantes en la nube siguen accesibles. Facturación indica si debes iniciar de nuevo el servicio de pago.

## Guías relacionadas

- [Actualiza los ajustes del perfil](/account/profile-settings)
- [Revisa las sesiones](/account/sessions)
