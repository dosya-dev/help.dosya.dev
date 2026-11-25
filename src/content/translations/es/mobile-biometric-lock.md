---
{
  "articleId": "hc-mobile-biometric-lock",
  "locale": "es",
  "revision": 2,
  "title": "Configurar un PIN y el desbloqueo biométrico en el móvil",
  "summary": "Protege la app con un PIN de seis dígitos, añade Face ID o huella y recupera el acceso si olvidas el PIN.",
  "category": "account",
  "articleSlug": "mobile-biometric-lock",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Traducción española cotejada el 08/11/2026 con la revisión 7 en inglés, el glosario es-ES y las etiquetas traducidas del producto. La versión inglesa detalla las fuentes y los límites de la comprobación. No se probó este procedimiento en un dispositivo físico ni en una cuenta real.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "configurar un pin y el desbloqueo biométrico en el móvil"
  ],
  "sourceRevision": 7,
  "sourceHash": "3c6e6dc7e9aa0ee2656c91f8b577798ec3932c64805ca95717a90ecd826541f7"
}
---
**Bloqueo de app** protege la sesión de dosya en este móvil con un PIN de seis dígitos. Después puedes añadir Face ID o el desbloqueo por huella. Es independiente de la contraseña de tu cuenta y de la verificación en dos pasos.

## Pasos: configura el PIN

1. Abre **Ajustes → Seguridad**. La pantalla se llama **Contraseña y 2FA**.
2. En **Bloqueo de app**, activa **Pedir un PIN**.
3. En **Elige un PIN de 6 dígitos**, escribe el nuevo PIN.
4. En **Repite el PIN**, escríbelo otra vez. Si no coincide, vuelve a empezar.
5. En **Bloquear tras**, elige **Inmediatamente**, **1 minuto**, **5 minutos**, **15 minutos** o **1 hora**. El valor inicial es **1 minuto**.
6. Cambia a otra app durante al menos el intervalo elegido. Vuelve a dosya e introduce el PIN para comprobar el bloqueo.

Al abrir la app de nuevo se pide el desbloqueo aunque hayas elegido un intervalo más largo. Puedes configurar un PIN sin hardware biométrico.

## Añade Face ID o la huella

1. Configura Face ID, Touch ID o una huella compatible en los ajustes del móvil.
2. Configura antes un PIN de dosya siguiendo los pasos anteriores.
3. Vuelve a **Ajustes → Seguridad → Bloqueo de app** y activa **Desbloqueo biométrico**.
4. Completa la comprobación biométrica del sistema. La opción se activa solo si la comprobación termina correctamente.
5. Deja la app en segundo plano durante el intervalo elegido y comprueba el desbloqueo al volver.

Si la lectura biométrica falla o se cancela, escribe tu PIN de dosya. El código del propio móvil no sustituye ese PIN. Si no aparece la opción biométrica, comprueba que tienes un PIN de dosya y una biometría compatible registrada. Quitar la biometría del móvil no desactiva el bloqueo por PIN.

Una instalación antigua que usaba solo biometría puede mostrar **Bloqueo de app: crea un PIN** después de un desbloqueo biométrico correcto. Configura y confirma el PIN o elige **Desactivar el bloqueo** si ya no quieres esta protección.

## Cambia o desactiva el bloqueo

Abre **Ajustes → Seguridad → Bloqueo de app → Cambiar PIN**, escribe el PIN actual y confirma el nuevo.

Para desactivar el bloqueo, desactiva **Pedir un PIN** y escribe el PIN actual. Esto también desactiva la biometría. Al cerrar sesión se borra el bloqueo. La próxima vez que inicies sesión en este móvil no se usará el PIN antiguo.

## Si has olvidado el PIN

1. En la pantalla del PIN, elige **¿PIN olvidado?**.
2. Lee la confirmación. Si continúas, se cerrará la sesión en este móvil, se desactivará el bloqueo y se borrarán los datos locales de la cuenta, incluidas las copias sin conexión. Los archivos de tu cuenta en la nube no cambian.
3. Elige **Cerrar sesión** solo cuando estés listo para iniciar sesión de nuevo con tu método habitual y la verificación en dos pasos, si se exige.
4. Inicia sesión, configura un PIN nuevo en **Ajustes → Seguridad** y vuelve a guardar los archivos que necesites sin conexión.

Después de diez intentos fallidos, dosya cierra la sesión en este móvil y borra el bloqueo. Reiniciar la app no reinicia el contador. Usa **¿PIN olvidado?** en lugar de seguir probando combinaciones.

## Resultado esperado

Al volver después del intervalo elegido, dosya pide el desbloqueo. Puedes usar el PIN y, si está activada, la biometría para abrir la misma sesión.

## Guías relacionadas

- [Iniciar sesión en dosya desde el móvil](/account/mobile-sign-in)
- [Revisar y revocar sesiones](/account/sessions)
- [Cambiar de cuenta en la app móvil](/account/mobile-switch-account)
