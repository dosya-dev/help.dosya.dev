---
{
  "articleId": "hc-mobile-biometric-lock",
  "locale": "es",
  "revision": 1,
  "title": "Activa el bloqueo biométrico de la app",
  "summary": "Protege la app móvil con un dato biométrico registrado en el dispositivo, prueba el bloqueo tras pasar a segundo plano y recupera el acceso si deja de estar disponible.",
  "category": "account",
  "articleSlug": "mobile-biometric-lock",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado el 14/10/2026 en el código local de apps/mobile/app/security.tsx, apps/mobile/src/auth/biometric.ts, apps/mobile/src/auth/BiometricGate.tsx, apps/mobile/src/auth/purge.ts y sus pruebas Jest específicas. No se probaron el diálogo biométrico ni la alternativa del sistema en un dispositivo físico o servicio de producción.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "bloqueo biométrico de dosya",
    "app de almacenamiento en la nube con Face ID",
    "bloqueo con huella en Android",
    "seguridad de la cuenta móvil",
    "desbloquear dosya"
  ],
  "sourceRevision": 6,
  "sourceHash": "1674ebc8d5784b7d71cb6711bf51fa759eca64c013bd17160c64d4f2cc5bda22"
}
---
**Desbloqueo biométrico** protege la interfaz de dosya con la sesión iniciada en un móvil. Usa los datos biométricos ya registrados en el sistema operativo. No sustituye la contraseña ni activa la verificación en dos pasos, ni cambia el cifrado de archivos en la nube ni revoca sesiones.

Toda cuenta con la sesión iniciada puede usarlo, con cualquier plan o rol del espacio de trabajo. dosya oculta toda la sección **Bloqueo de app** si el dispositivo indica que no tiene hardware biométrico o ninguna identidad registrada.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14.webp" alt="Proceso desde el interruptor de Seguridad hasta la prueba de desbloqueo al volver de segundo plano." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Activa la preferencia local, pasa dosya a segundo plano y vuelve para verificar el bloqueo real. <a class="workflow-map-full" href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Registra Face ID, Touch ID o un dato biométrico compatible con Android en los ajustes de seguridad del móvil.
- Inicia sesión en la cuenta de dosya que quieras proteger mientras la app esté abierta.
- Recuerda la contraseña de dosya y conserva cualquier método de recuperación de la verificación en dos pasos. El bloqueo de app no recupera la cuenta.
- Termina o pausa tareas con archivos sensibles antes de probarlo para que cancelar el diálogo no interrumpa una acción que revisabas.

## Pasos

1. En dosya, abre **Ajustes**.
2. Elige **Seguridad**, con la descripción **Contraseña, 2FA y desbloqueo biométrico**. La pantalla se titula **Contraseña y 2FA**.
3. En **Bloqueo de app**, activa **Desbloqueo biométrico**. La preferencia se guarda al instante. La implementación actual no pide confirmar el registro en ese momento.
4. Pasa dosya completamente a segundo plano abriendo otra app. Mostrar solo el diálogo biométrico del sistema crea un estado inactivo, no un paso real a segundo plano. Por eso, tras desbloquearse, dosya no repite el diálogo en bucle.
5. Vuelve a dosya. El sistema muestra el diálogo con **Desbloquea dosya.dev**.
6. Completa la comprobación biométrica registrada. Si se cancela o falla, dosya muestra **Bloqueado** y un botón **Desbloquear**. Púlsalo para reintentar.
7. Vuelve a **Ajustes → Seguridad** y confirma que **Desbloqueo biométrico** sigue activado tras reiniciar la app con normalidad.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Identidad del perfil de dosya para verificar qué cuenta tiene la sesión iniciada y está protegida por el bloqueo local." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Comprueba la identidad del perfil antes de probar un bloqueo local en un móvil compartido. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Al volver a la app después de haberla pasado a segundo plano, se exige autenticación local antes de mostrar las pestañas con la sesión iniciada. Si se supera, la app se abre al instante. Si se cancela o falla, queda visible **Bloqueado** con otra acción **Desbloquear**.

## Consecuencias para el dispositivo y la cuenta

- La preferencia se guarda en el almacenamiento seguro de la instalación. Cerrar sesión o borrar los datos al cambiar de cuenta conserva la preferencia a propósito: también protege la siguiente cuenta del móvil.
- Si el hardware biométrico deja de estar disponible o se eliminan todos los datos registrados, dosya permite entrar sin bloqueo para evitar un acceso imposible. Regístralos otra vez en el sistema y revisa el interruptor.
- La app no envía una plantilla biométrica a dosya. El puente de autenticación local de Expo solo devuelve si la comprobación del sistema se superó.
- El bloqueo se aplica al iniciar la app y al volver de segundo plano. Es independiente del token de acceso de una hora y de la sesión móvil renovable de 60 días.
- Desactivar el interruptor quita la preferencia local al instante y no exige permiso del espacio de trabajo.

## Solución de problemas

**Falta la sección Bloqueo de app.** Solo se muestra si el sistema indica que hay hardware compatible y un dato biométrico registrado. Configúralo en los ajustes de seguridad del sistema y vuelve a **Contraseña y 2FA**.

**No apareció un diálogo al activar el interruptor.** Es lo previsto. Pasa dosya a segundo plano, vuelve y prueba el bloqueo.

**Sigue la pantalla Bloqueado.** Pulsa **Desbloquear** y completa el diálogo del sistema. Si la identidad registrada ya no funciona, cierra dosya, vuelve a configurarla o quítala en los ajustes del sistema y abre la app. Sin datos biométricos utilizables, se abre sin bloqueo para revisar el interruptor.

**Cambiar de cuenta no desactivó la opción.** El bloqueo es local a propósito. Desactiva **Desbloqueo biométrico** en la sesión nueva si no conviene al nuevo usuario.

## Guías relacionadas

- [Inicia sesión en dosya desde el móvil](/account/mobile-sign-in)
- [Revisa y revoca sesiones](/account/sessions)
- [Cambia de cuenta en la app móvil](/account/mobile-switch-account)
