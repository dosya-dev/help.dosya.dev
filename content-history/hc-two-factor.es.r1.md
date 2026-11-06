---
{
  "articleId": "hc-two-factor",
  "locale": "es",
  "revision": 1,
  "title": "Activar la verificación en dos pasos",
  "summary": "Busca Contraseña y 2FA, conecta una aplicación de autenticación, guarda los códigos de recuperación y gestiona el segundo paso de acceso.",
  "category": "account",
  "articleSlug": "two-factor",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se comprobaron la configuración de la aplicación de autenticación, la confirmación TOTP y el estado activado frente a la aplicación web local aislada y la API el 10/10/2026. Se revisaron capturas reales, sin capturar secretos de configuración ni códigos de recuperación. Los demás controles se comprobaron en el código actual. No se verificaron producción ni la configuración por correo.",
  "related": [
    "hc-sessions"
  ],
  "keywords": [
    "2FA",
    "verificación en dos pasos",
    "aplicación de autenticación",
    "códigos de recuperación",
    "inicio de sesión",
    "contraseña"
  ],
  "sourceRevision": 2,
  "sourceHash": "0ae60e1f075cf753c285cc6c9df640fbbc23cdc9514bed8f6d2d7587977ebd8b"
}
---
Abre **Perfil → Contraseña y 2FA** para añadir una aplicación de autenticación a tu cuenta. La configuración solo se completa al introducir un código generado por la aplicación y seleccionar **Verificar y activar**. Guarda los códigos de recuperación antes de cerrar el diálogo.

## Antes de empezar

- Inicia sesión en la cuenta que quieras proteger. Estos ajustes se aplican a tu cuenta, no solo al espacio de trabajo seleccionado.
- Ten en tu dispositivo una aplicación de autenticación que admita códigos temporales de seis dígitos.
- Prepara un lugar privado para guardar los códigos de recuperación, como un gestor de contraseñas accesible si pierdes el dispositivo de autenticación.
- Necesitas una contraseña para esta configuración web. Si accediste con Google, GitHub o Apple y ves **Sin configurar** junto a **Contraseña**, selecciona **Establecer una contraseña**, introduce **Contraseña nueva** y **Confirmar nueva contraseña** y completa el diálogo. Debe tener al menos ocho caracteres. Recarga la página si no aparecen los controles de configuración después de guardar.

## Pasos: conectar una aplicación de autenticación

1. **Busca los ajustes de seguridad.** Abre el **Menú de la cuenta** del avatar en la barra superior, selecciona **Perfil** y después **Contraseña y 2FA** en la navegación del perfil. También puedes abrir [Contraseña y 2FA](https://app.dosya.dev/profile/password) directamente. El título de la página es **Contraseña y 2FA**.
2. **Inicia la configuración.** En la fila **Verificación en dos pasos**, selecciona **Activar aplicación de autenticación**. El diálogo **Configurar aplicación de autenticación** muestra un código QR y un secreto de configuración.
3. **Añade la cuenta a tu aplicación de autenticación.** Usa su control para añadir cuentas y escanea el QR. Si no puedes escanearlo, usa la configuración manual con el secreto que aparece debajo. Mantén privados el QR y el secreto.
4. **Confirma la conexión.** Introduce el código actual de la aplicación en **Código de 6 cifras** y selecciona **Verificar y activar**. Abrir el diálogo QR no basta para activar la verificación en dos pasos.
5. **Guarda los códigos de recuperación.** Cuando el diálogo cambie a **Códigos de recuperación**, usa **Copiar todo** o **Descargar** para guardarlos en privado. **Descargar** crea un archivo de texto llamado `dosya-recovery-codes.txt`. Cada código sirve una vez si pierdes el acceso a la aplicación.
6. **Finaliza y comprueba el estado.** Selecciona **Listo**. Los ajustes deben mostrar **App de autenticación**, **Activada mediante una aplicación de autenticación.** y una fila **Códigos de recuperación** con los códigos restantes.

<figure class="help-screenshot">
  <a href="/screenshots/two-factor-start-2026-10-10.webp">
    <img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Ajustes de seguridad del perfil antes de activar: 1 señala la navegación de contraseña y 2FA; 2, el botón de activar la aplicación de autenticación." width="1440" height="820" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Abre **Contraseña y 2FA** en **Perfil**. <strong>2.</strong> Selecciona **Activar aplicación de autenticación** en la fila **Verificación en dos pasos**. <a href="/screenshots/two-factor-start-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

La verificación en dos pasos con una aplicación de autenticación queda activada. Si al iniciar sesión se pide un segundo paso, introduce el código actual de seis dígitos de la aplicación en **Verificación en dos pasos** y selecciona **Verificar**.

Si no puedes usar la aplicación en ese momento, selecciona **Usar un código de recuperación**, introduce un código sin usar en **Código de recuperación** y selecciona **Usar código de recuperación**. Márcalo como usado en tu copia guardada.

<figure class="help-screenshot">
  <a href="/screenshots/two-factor-enabled-2026-10-10.webp">
    <img src="/screenshots/two-factor-enabled-2026-10-10.webp" alt="Ajustes de seguridad del perfil activados: 1 señala la navegación de contraseña y 2FA; 2, la etiqueta de aplicación de autenticación; 3, los códigos de recuperación con 10 de 10 restantes." width="1440" height="820" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Vuelve a **Contraseña y 2FA** para revisar la configuración. <strong>2.</strong> **App de autenticación** es el método activado. <strong>3.</strong> Comprueba cuántos códigos de recuperación quedan. Los códigos se mantienen privados. <a href="/screenshots/two-factor-enabled-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Sustituir los códigos o desactivar 2FA

Para sustituir el conjunto de códigos de recuperación, vuelve a **Contraseña y 2FA**, selecciona **Regenerar códigos**, introduce **Contraseña actual** y selecciona **Regenerar**. Los códigos anteriores quedan invalidados. Guarda los nuevos con **Copiar todo** o **Descargar** y selecciona **Listo**.

Para desactivar el segundo paso, selecciona **Desactivar** en la fila **Verificación en dos pasos**, introduce **Contraseña actual** y selecciona **Desactivar 2FA**. Comprueba que aparece **Desactivada** y que el estado de la fila de ajustes se ha actualizado.

## Limitaciones

- La verificación en dos pasos y el cifrado de Vault son funciones distintas. Activar el segundo paso no mueve archivos a Vault ni cambia su cifrado.
- Los códigos de recuperación sirven para la verificación en dos pasos con una aplicación de autenticación. No son la contraseña de tu cuenta ni una credencial de recuperación de Vault.
- La página ofrece **Activar 2FA por correo**. Si falla la configuración, usa la aplicación de autenticación o contacta con soporte por una vía privada.
- Revisa también los dispositivos con sesión abierta. Consulta [Revisar las sesiones activas](/account/sessions).

## Solución de problemas

Si **Verificar y activar** sigue sin estar disponible, introduce los seis dígitos. Si falla la verificación, usa un código nuevo de la entrada correcta en la aplicación de autenticación y revisa los ajustes de hora del dispositivo. Si se pide iniciar la configuración, cierra el diálogo y vuelve a empezar desde **Activar aplicación de autenticación**.

Si no puedes desactivar la verificación en dos pasos o regenerar códigos, usa la contraseña actual de tu cuenta de dosya. La contraseña de una cuenta vinculada de Google, GitHub o Apple es otra credencial.

Si tienes sesión abierta, usa el [soporte privado](https://app.dosya.dev/support). Si no puedes iniciar sesión, usa el [formulario público de contacto](https://dosya.dev/contact/). Describe el paso que falla y el error. Nunca envíes tu contraseña, el QR, el secreto de configuración, el código de verificación actual ni los códigos de recuperación.

## Preguntas frecuentes

### ¿Basta con escanear el QR para activar 2FA?

No. Introduce el código de la aplicación y selecciona **Verificar y activar**. La pantalla de códigos de recuperación y el estado actualizado **App de autenticación** confirman que has completado la configuración.

### ¿Puedo volver a ver mis códigos de recuperación originales?

Los ajustes muestran cuántos quedan, pero no revelan los códigos originales. Si tienes sesión abierta y la contraseña de la cuenta, usa **Regenerar códigos** para sustituirlos. Guarda los nuevos, ya que los antiguos dejan de funcionar.

### ¿Qué pasa si pierdo el dispositivo de autenticación?

Usa un código de recuperación guardado y sin usar en la verificación de inicio de sesión. Si conservas una sesión en otro dispositivo, mantenla disponible mientras revisas tus opciones. El equipo de soporte puede investigar el problema por una vía privada. Esta guía no garantiza que puedas recuperar el acceso sin verificar la cuenta.

## Guías relacionadas

- [Revisar las sesiones activas](/account/sessions)
- [Ver el tutorial existente de verificación en dos pasos](https://dosya.dev/tutorials/turn-on-two-factor-login/)
- [Conocer el proceso independiente de Vault](https://dosya.dev/vault/)