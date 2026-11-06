---
{
  "articleId": "hc-desktop-review-launch-at-login",
  "locale": "es",
  "revision": 1,
  "title": "Revisa el inicio automático al iniciar sesión",
  "summary": "Revisa el inicio automático guardado de dosya en las ediciones compatibles, prueba un inicio de sesión y diagnostica un ajuste de arranque ausente o rechazado.",
  "category": "desktop",
  "articleSlug": "desktop-review-launch-at-login",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "El 14/10/2026 se revisaron la compatibilidad del arranque y la gestión del estado aplicado en `apps/desktop/src/main/login-item.ts`, `ipc.ts`, `window-show.ts` y sus pruebas. No se probó un ciclo de inicio de sesión en producción.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "revisar inicio automático de escritorio",
    "ciclo de vida de la aplicación de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube desde escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "21108d4aa1eddff11edddbfa541c56f4546f707149419af700cc349949ada9cf"
}
---
Revisa **Iniciar al acceder** si dosya arranca sin esperarlo, no arranca o parece ignorar el interruptor guardado. La preferencia pertenece a la cuenta de usuario del sistema. No depende del espacio de trabajo activo en dosya, la suscripción ni el rol.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-review-launch-at-login-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-review-launch-at-login-help-workflow-2026-10-14.webp" alt="Flujo para revisar Iniciar al acceder, probar un inicio de sesión del sistema y comparar el resultado aplicado." width="1200" height="675" loading="lazy" decoding="async" /></a>
  <figcaption>Revisa el interruptor, la distribución y el resultado del arranque con una prueba controlada de inicio de sesión antes de cambiar otros ajustes de escritorio. <a href="/screenshots/desktop-review-launch-at-login-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Antes de empezar

- Abre **Sincronización → Ajustes** y busca la sección **App de escritorio**.
- Anota la distribución instalada y la versión del sistema. La edición de Mac App Store admite este interruptor desde macOS 13; se oculta en macOS 12 o si esa edición no puede leer una versión compatible del sistema.
- Completa o pausa las transferencias importantes antes de cerrar sesión en el ordenador: interrumpe el trabajo en curso.
- Cierra ventanas duplicadas de dosya y comprueba si otra entrada de arranque creada a mano también inicia la aplicación.

## Pasos

1. Lee **Iniciar al acceder** y su descripción, **Iniciar dosya automáticamente al iniciar sesión**. El interruptor muestra el estado de arranque aplicado por el sistema, no solo un archivo local de preferencias.
2. Cambia el ajuste una vez, espera a que se estabilice y sal de Ajustes para volver a abrirlo. La aplicación pide al sistema actualizar la entrada de inicio y relee el estado aplicado. Si rechaza registrarla, el interruptor puede seguir apagado.
3. Prueba un cierre e inicio de sesión real del sistema. Salir de dosya y volver a abrirlo no prueba la entrada de inicio.
4. En macOS o Windows, espera varios segundos a que se inicie en segundo plano y abre dosya desde el icono de la bandeja del sistema o la barra de menús. El arranque al iniciar sesión se oculta a propósito: macOS comunica `wasOpenedAsHidden`; Windows registra el argumento `--hidden`. La ventana principal no debería robar el foco.
5. Linux y las distribuciones ajenas a la tienda de Apple usan el mecanismo auxiliar habitual de Electron. El código detecta expresamente el arranque oculto en macOS y Windows: en Linux, comprueba si dosya arranca sin suponer el mismo comportamiento de la bandeja del sistema.
6. Vuelve a **Sincronización → Ajustes**. Confirma que el interruptor refleja lo que querías y busca los emparejamientos previstos en **Resumen**.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Vista general de dosya tras probar el inicio automático para confirmar la aplicación y el espacio de trabajo de sincronización." width="1200" height="630" loading="lazy" decoding="async" /></a>
  <figcaption>Tras iniciar sesión en el sistema, abre la aplicación en segundo plano y confirma el espacio de trabajo y los estados de emparejamiento previstos. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

Al activarlo en una edición compatible, dosya registra una entrada para la cuenta actual del sistema y arranca al iniciar sesión de nuevo. En macOS o Windows, queda oculto hasta abrirlo desde la bandeja del sistema o la barra de menús. Desactivarlo elimina ese arranque solicitado; no cierra sesión en dosya ni quita emparejamientos de sincronización ni borra archivos.

## Resolución de problemas

**No aparece el interruptor.** La edición aislada de Mac App Store lo oculta en macOS 12 o si no puede leer la versión del sistema. Actualiza a macOS 13 o posterior, o abre dosya a mano. Los permisos del espacio de trabajo no harán que aparezca.

**El interruptor vuelve a apagarse.** La aplicación refleja el estado aceptado por el sistema. Revisa sus controles de inicio de sesión y políticas de seguridad, e inténtalo una vez más. No hace falta reinstalar hasta descartar el rechazo del sistema.

**Parecen arrancar dos copias.** Quita accesos directos, tareas programadas o entradas de inicio añadidas aparte y deja el interruptor como único registro. En Windows, la lectura también reconoce una entrada antigua del ejecutable, lo que puede explicar una configuración anterior.

**dosya arrancó sin ventana en macOS o Windows.** Es el estado oculto previsto para el inicio automático. Usa el icono de la bandeja del sistema o la barra de menús y busca errores en Sincronización → Resumen.

## Guías relacionadas

- [Instala la aplicación de escritorio e inicia sesión](/desktop/install-and-sign-in)
- [Busca actualizaciones de escritorio](/desktop/desktop-check-updates)
