---
{
  "articleId": "hc-passkeys-remove-or-recover",
  "locale": "es",
  "revision": 2,
  "title": "Quita una llave de acceso o recupera el acceso si pierdes un dispositivo",
  "summary": "Cómo cambiar el nombre de una llave de acceso de dosya o quitarla, qué hacer si pierdes, te roban o cambias el móvil o el portátil que la guarda y cómo ayuda restablecer la contraseña.",
  "category": "account",
  "articleSlug": "passkeys-remove-or-recover",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Revisión local del código el 2026-11-27 frente a apps/web/src/pages/profile/passkeys.tsx, apps/web/src/i18n/messages/en.json, apps/api/src/pages/api/me/passkeys/[id].ts, apps/api/src/lib/passkeys/assertion.ts, apps/api/src/lib/passkeys/reset.ts, apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/auth/reset-password-code.ts, apps/api/src/lib/notifications/catalog.ts, apps/mobile/src/profile/PasskeysSection.tsx y apps/mobile/src/i18n/messages/en.json. No se renombró, quitó ni restableció ninguna llave de acceso en producción, y la aplicación móvil no se probó en un dispositivo.",
  "related": [
    "hc-passkeys",
    "hc-sessions-lost-device-response",
    "hc-password-reset"
  ],
  "keywords": [
    "quitar llave de acceso",
    "renombrar llave de acceso",
    "llave de acceso móvil perdido",
    "dispositivo robado",
    "llave de acceso quitada tras restablecer"
  ],
  "sourceRevision": 2,
  "sourceHash": "22126ca967ca5ed4b5520e1f83a8c8be307777ef22469063f6c47f32d2435b70"
}
---
Tus llaves de acceso aparecen en **Perfil → Contraseña y 2FA**, en la sección **Llaves de acceso**. Desde ahí puedes poner a cada una un nombre más claro o quitarla de tu cuenta. Quitar una llave de acceso solo impide que se use para iniciar sesión. Tu contraseña, el inicio de sesión con Google, GitHub o Apple y los ajustes de la verificación en dos pasos no cambian.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-light-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" alt="Cuatro paneles: buscar una llave de acceso en Contraseña y 2FA, cambiarle el nombre, quitar la de un dispositivo perdido y añadir otra en el dispositivo nuevo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quita primero la llave de acceso del dispositivo perdido. Después cierra sus sesiones y añade una llave de acceso en el dispositivo nuevo. <a class="workflow-map-full" href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-light-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos: cambiar el nombre de una llave de acceso

1. Abre [Contraseña y 2FA](https://app.dosya.dev/profile/password) en la web.
2. Busca la llave de acceso en la lista **Llaves de acceso** y selecciona **Renombrar**.
3. En **Renombrar llave de acceso**, escribe el nombre nuevo. Admite hasta 60 caracteres.
4. Selecciona **Guardar** y comprueba que aparece **Llave de acceso renombrada**.

El nombre solo se cambia en la web. La aplicación móvil muestra la lista, pero sin botón para renombrar.

## Pasos: quitar una llave de acceso

1. Abre **Contraseña y 2FA** y busca la llave de acceso en **Llaves de acceso**.
2. Selecciona **Quitar**. En el móvil, toca **Quitar** en la fila de la llave de acceso.
3. El diálogo **¿Lo confirmas?** muestra el nombre de la llave y avisa de que ya no servirá para iniciar sesión. Selecciona **Quitar** para confirmar.
4. Comprueba que aparece **Llave de acceso retirada**. La llave de acceso desaparece de la lista.

Te enviamos un aviso con el título **A passkey was removed from your account**. Si no la has quitado tú, cambia tu contraseña enseguida.

Quitar una llave de acceso de dosya no la borra de tu dispositivo ni de tu gestor de contraseñas. Puedes borrar tú mismo la entrada que quede allí. En cualquier caso, ya no servirá para iniciar sesión en dosya.

## Si pierdes o sustituyes un dispositivo

Revisa primero la fila de la llave de acceso. La etiqueta **Sincronizada** indica que tu gestor de contraseñas guarda una copia. Normalmente puedes seguir iniciando sesión con ella desde otro dispositivo que use el mismo gestor. Una llave de acceso sin esa etiqueta solo estaba en el dispositivo perdido.

1. **Inicia sesión de otra forma.** Usa tu correo y tu contraseña, **Continuar con Google**, **Continuar con GitHub** o **Continuar con Apple**, o una llave de acceso sincronizada en otro dispositivo. Si tienes activada la verificación en dos pasos, para esos métodos sigues necesitando tu código o un código de recuperación.
2. **Quita la llave de acceso perdida.** Abre **Contraseña y 2FA** y quita la que lleva el nombre del dispositivo perdido. La fecha de **Último uso** te puede ayudar a identificarla.
3. **Cierra las sesiones antiguas.** Puede que el dispositivo perdido siga con la sesión iniciada. Sigue [Protege dosya si pierdes un dispositivo con sesión](/account/sessions-lost-device-response) para cerrarla.
4. **Añade una llave de acceso en tu nuevo dispositivo.** Consulta [Añade una llave de acceso e inicia sesión con ella](/account/passkeys).

## Si no puedes iniciar sesión de ninguna forma

Si el dispositivo perdido era tu única forma de entrar, restablece la contraseña desde la página de inicio de sesión. Los pasos están en [Iniciar sesión y restablecer una contraseña olvidada](/account/reset-password).

Restablecer la contraseña quita todas las llaves de acceso de tu cuenta, no solo la perdida. Así ninguna llave de acceso añadida por otra persona sigue funcionando después. Te enviamos un aviso con el título **Your passkeys were removed**. Cuando vuelvas a entrar, añade llaves de acceso nuevas en los dispositivos que aún tienes.

## Resultado esperado

La llave de acceso perdida o que no quieres deja de aparecer en **Llaves de acceso** y ya no sirve para iniciar sesión. Las demás siguen funcionando, salvo que restablezcas la contraseña.

## Solución de problemas

- **No se pudo eliminar la llave de acceso.** o **No se pudo renombrar la llave de acceso.** Vuelve a cargar la página e inténtalo de nuevo.
- **Passkey not found** significa que ya se había quitado, quizá desde otro dispositivo. Vuelve a cargar la lista.
- Si una llave de acceso quitada sigue apareciendo en el aviso de inicio de sesión de tu dispositivo, es la copia de tu gestor de contraseñas. Si la eliges, aparece **We couldn't sign you in with that passkey. Try again or use another sign-in method.** Bórrala del gestor de contraseñas.

## Guías relacionadas

- [Añade una llave de acceso e inicia sesión con ella](/account/passkeys)
- [Protege dosya si pierdes un dispositivo con sesión](/account/sessions-lost-device-response)
- [Recuperar el acceso si no puedes completar el segundo paso](/account/two-factor-recovery)
