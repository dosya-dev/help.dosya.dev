---
{
  "articleId": "hc-identity-methods",
  "locale": "es",
  "revision": 1,
  "title": "Revisar la identidad de la cuenta y los métodos de inicio de sesión",
  "summary": "Confirma el correo y si existe una contraseña. Añade de forma segura el inicio con correo y contraseña a una cuenta creada con OAuth sin perder el acceso.",
  "category": "account",
  "articleSlug": "identity-and-sign-in",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en apps/web/src/pages/profile/identity.tsx, apps/web/src/pages/profile/password.tsx, apps/api/src/pages/api/me.ts, apps/api/src/pages/api/me/password.ts y apps/web/src/pages/login.tsx. La revisión se limitó al código: no se enviaron solicitudes reales de inicio de sesión ni al proveedor.",
  "related": [
    "hc-profile-settings",
    "hc-password-reset",
    "hc-two-factor"
  ],
  "keywords": [
    "métodos de inicio de sesión de dosya",
    "establecer contraseña de cuenta",
    "iniciar sesión con Google GitHub Apple",
    "identidad de la cuenta"
  ],
  "sourceRevision": 6,
  "sourceHash": "66735c4313bad699f6e05a4832995311f683919741e479d488dd760f46bf0c5f"
}
---
dosya admite correo y contraseña y **Continuar con Google**, **Continuar con GitHub** y **Continuar con Apple** en la página de inicio de sesión. El perfil no ofrece una lista de proveedores conectados ni un botón para desconectarlos. Muestra el correo verificado de la cuenta y si tiene una contraseña utilizable.

Una cuenta creada con Google, GitHub o Apple puede mostrar **Contraseña — Sin configurar**. En ese estado, **Establecer una contraseña** añade el inicio con correo y contraseña a la misma cuenta sin eliminar el acceso con el proveedor. La contraseña debe tener **de 8 a 256 caracteres**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" alt="Revisión de identidad: correo verificado, estado de contraseña y prueba segura de inicio en una ventana privada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confirma el correo en <strong>Identidad</strong>, revisa <strong>Contraseña y 2FA</strong> y prueba la contraseña recién añadida en una ventana privada. <a class="workflow-map-full" href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Perfil → Identidad** y lee **Dirección de correo**. La etiqueta **Verificado** indica que la dirección guardada ha completado la verificación; **Sin verificar**, que aún no lo ha hecho.
2. Abre **Perfil → Contraseña y 2FA**.
3. Si la fila **Contraseña** ofrece **Cambiar contraseña**, la cuenta ya admite el inicio de sesión con correo y contraseña.
4. Si muestra **Sin configurar**, selecciona **Establecer una contraseña**. Introduce **Contraseña nueva** y **Confirmar nueva contraseña**, con un mínimo de 8 y un máximo de 256 caracteres.
5. Selecciona **Establecer una contraseña** en el diálogo. El mensaje de éxito dice **Contraseña establecida — Ahora también puedes iniciar sesión con tu correo y contraseña.**
6. Mantén abierta la sesión actual y usa una ventana privada del navegador para iniciar sesión con el correo de **Identidad** y la contraseña nueva.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Identidad del perfil con el correo que debe coincidir con la cuenta de la prueba de inicio de sesión." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Usa la <strong>Dirección de correo</strong> exacta que aparece aquí para probar la contraseña. Cambiar el nombre visible no cambia esta identidad. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Reglas y efectos

Las cuentas creadas con OAuth no necesitan una contraseña actual para establecer la primera. Si ya tienen contraseña, deben usar **Cambiar contraseña** e introducir **Contraseña actual**. Al actualizarla, se conserva la credencial con la que se hace la solicitud y se revocan las demás sesiones de navegadores y móviles. Prepárate para volver a iniciar sesión en esos dispositivos.

No puedes activar la verificación en dos pasos desde el perfil web sin tener contraseña, ya que para desactivarla después debes verificarla. Establece primero la contraseña y configura luego la verificación en dos pasos por correo o con una aplicación de autenticación.

La etiqueta de último uso del inicio de sesión se guarda en ese navegador y es solo una ayuda. No es un inventario fiable de los proveedores de identidad vinculados a la cuenta.

## Solución de problemas

**Las contraseñas no coinciden** indica que los dos valores nuevos son distintos. **Contraseña demasiado corta** aparece con menos de 8 caracteres. Si falla la prueba en una ventana privada, mantén la sesión original abierta, confirma de nuevo el correo y usa [Restablecer una contraseña](/account/reset-password) en vez de seguir probando al azar.

## Resultado esperado

Conoces el correo verificado y el estado de la contraseña. Cualquier contraseña nueva permite acceder a esa misma cuenta sin eliminar el acceso con Google, GitHub o Apple.

## Guías relacionadas

- [Actualizar los ajustes del perfil](/account/profile-settings)
- [Restablecer una contraseña](/account/reset-password)
- [Usar la verificación en dos pasos](/account/two-factor)