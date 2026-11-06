---
{
  "articleId": "hc-desktop-launch-login",
  "locale": "es",
  "revision": 1,
  "title": "Inicia dosya automáticamente al acceder al ordenador",
  "summary": "Activa dosya al iniciar sesión en el sistema operativo, verifica el arranque oculto en macOS o Windows y ten listos los emparejamientos de sincronización sin abrirla a mano.",
  "category": "desktop",
  "articleSlug": "desktop-launch-login",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Etiqueta del ajuste y registro de inicio revisados en `apps/desktop/src/renderer/pages/SyncPage.tsx`, `main/ipc.ts` y `main/window-show.ts` el 14/10/2026. El arranque en producción sigue sin probarse.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "iniciar escritorio al acceder al ordenador",
    "ciclo de vida de la aplicación de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "c57b16ce234b0f25f132364e4d4ecd3a1653c7035cc7d4bdbf2a9f018e560bb2"
}
---
Activa **Iniciar al acceder** para que dosya arranque en este ordenador al iniciar sesión en el sistema operativo. En macOS y Windows, el inicio automático es deliberadamente oculto para que la sincronización se prepare sin poner la ventana principal delante de otras aplicaciones.

<figure class="help-screenshot">
  <a class="workflow-map-link" href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14-dark.webp">
    <picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-launch-login-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" alt="Activación de Iniciar al acceder y comprobación del arranque oculto de dosya tras volver a iniciar sesión." width="1200" height="675" loading="lazy" decoding="async" /></picture>
  </a>
  <figcaption>Activa el inicio con el sistema en Ajustes de dosya, prueba un inicio de sesión y revisa Sincronización → Resumen. <a class="workflow-map-full" href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Antes de empezar

- Inicia sesión en escritorio y confirma que los emparejamientos de sincronización sean los que debe ejecutar este ordenador.
- Usa la cuenta del sistema operativo que necesita el inicio automático. El ajuste es por usuario del ordenador, no por espacio de trabajo de dosya.
- La versión de Mac App Store requiere macOS 13 o posterior. La descarga directa de macOS y las versiones ajenas a la tienda de Apple usan el asistente habitual de inicio.
- Guarda el trabajo antes de cerrar sesión para verificar. Conviene pausar la sincronización si los archivos están cambiando.

## Pasos

1. Abre **Sincronización** en la barra lateral, pulsa **Ajustes** y baja hasta **App de escritorio**.
2. Activa **Iniciar al acceder**. Debajo aparece **Iniciar dosya automáticamente al iniciar sesión**. Se aplica de inmediato: **Guardar ajustes** guarda valores como las transferencias simultáneas; no hace falta pulsarlo para registrar el inicio automático.
3. Sal de Ajustes y vuelve a abrirlo. Confirma que siga activado. La aplicación lee el estado del sistema operativo: si está desactivado, no se aplicó el registro.
4. Cierra la sesión actual del sistema y vuelve a iniciarla. En macOS y Windows no esperes ver la ventana principal: el arranque registrado es oculto.
5. Abre dosya desde el icono de la bandeja del sistema o la barra de menús. Ve a **Sincronización → Resumen** y confirma el estado esperado de cada emparejamiento. **Sincronizado**, **En curso**, **En pausa**, **Desconectado**, **En espera**, **Requiere atención** y **Requiere permiso** son resultados distintos: el arranque automático no anula pausas ni errores.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Espacio de trabajo tras arrancar al iniciar sesión, con navegación para abrir Sincronización → Resumen y revisar los emparejamientos." width="1100" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>Tras iniciar sesión, abre la aplicación oculta en segundo plano y verifica el espacio de trabajo antes de confiar en la sincronización automática. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

dosya arranca una vez tras iniciar sesión en el sistema. En macOS o Windows queda en la bandeja del sistema o la barra de menús hasta abrirlo. Los emparejamientos activados quedan disponibles para el motor de sincronización según su modo, permisos, preferencia de batería, red y pausas guardadas. Activar el arranque no crea emparejamientos ni mueve archivos por sí solo.

Desactivar **Iniciar al acceder** solo cambia futuros inicios de sesión en el ordenador. No cierra el proceso actual ni desactiva emparejamientos guardados ni revoca la sesión de dosya ni borra contenido local o en la nube.

## Solución de problemas

**Falta Iniciar al acceder.** La versión de Mac App Store no puede registrar su servicio en macOS 12 y oculta el interruptor. Actualiza el ordenador a macOS 13 o posterior, o abre dosya a mano tras iniciar sesión.

**El interruptor no se queda activado.** El sistema operativo no ha indicado que el inicio esté activo. Comprueba sus ajustes de inicio automático y las políticas del dispositivo; repite la acción en dosya.

**La sincronización sigue En pausa tras arrancar.** Una pausa global manual persiste. Usa **Reanudar todo**. Las pausas de 30 minutos, 1 hora, 4 horas u 8 horas se reanudan al vencer el plazo guardado; arrancar no las cancela.

**La aplicación aparece delante al iniciar sesión.** En las vías admitidas de macOS y Windows, el inicio lleva una señal de ocultación. Confirma que dosya arrancó desde su registro de inicio, no desde otro atajo o lanzador.

## Guías relacionadas

- [Instala escritorio](/desktop/install-and-sign-in)
- [Diagnostica la sincronización](/desktop/sync-issues)
