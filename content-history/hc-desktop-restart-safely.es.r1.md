---
{
  "articleId": "hc-desktop-restart-safely",
  "locale": "es",
  "revision": 1,
  "title": "Reinicia la aplicación de escritorio de forma segura",
  "summary": "Cierra dosya de forma ordenada y vuelve a abrirlo para conservar el estado de sincronización, volver a poner operaciones en cola y borrar recepciones parciales.",
  "category": "desktop",
  "articleSlug": "desktop-restart-safely",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local con apps/desktop/src/main/index.ts, apps/desktop/src/main/quit-state.ts, apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/lan-receive.ts y apps/desktop/src/main/vault-save.ts. No se reinició ningún proceso de cliente de producción.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "reiniciar escritorio de forma segura",
    "ciclo de vida de la aplicación de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube desde escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "52fc8499bd8b636c3bac2970c1ad74fe391addeaad5d712835b020fd8904ec80"
}
---
Cerrar la ventana suele ocultar dosya en la bandeja. Para reiniciarlo de verdad, usa **Salir de dosya** o Salir del menú de la aplicación. Así el motor de sincronización y los destinos de recepción tienen un plazo limitado para completar la limpieza.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-restart-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" alt="Cuatro paneles: anota el estado de sincronización, elige Salir de dosya, deja cinco segundos para la limpieza y verifica operaciones reencoladas al reabrir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sal expresamente, permite la limpieza durante su plazo y confirma que las operaciones que quedaron en ejecución vuelven a estar pendientes. <a class="workflow-map-full" href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Antes de empezar**

- Guarda el trabajo de otros editores: dosya no puede conservar cambios sin guardar de otra aplicación.
- Anota el estado del emparejamiento afectado y el número `N archivos sin sincronizar` para comparar al reabrir.

## Pasos

1. Revisa **Sincronización → Resumen** y anota transferencias activas, estados de emparejamientos y errores por archivo. Puedes pausar a propósito, pero no hace falta para que el motor guarde los cambios sobre la marcha.
2. Abre el menú de bandeja o barra de menús y pulsa **Salir de dosya**, o usa Salir del sistema operativo. Cerrar la ventana no prueba que el proceso haya acabado.
3. Espera hasta cinco segundos a que se cierre. dosya detiene observadores y sondeos, libera el acceso a carpetas y cancela recepciones LAN y destinos de texto sin cifrar de Vault antes de completar el cierre limitado.
4. Abre dosya e inicia sesión si la anterior ya no es válida. El motor no arranca sin sesión y cambiar de cuenta quita emparejamientos antiguos para evitar exponer datos entre cuentas.
5. Vuelve a **Sincronización → Resumen**. Las operaciones que el proceso dejó en `running` vuelven a pendiente al arrancar; los emparejamientos habilitados se reanudan salvo pausa global.
6. Verifica el estado previo y registro de errores del emparejamiento. Los destinos LAN o Vault interrumpidos no deberían quedar como archivos parciales que parezcan completos. Reintenta las operaciones de origen que aún requieran entrega.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Vista general de dosya tras salir por completo y reabrir, para confirmar la sesión y el contexto de sincronización reanudado." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Al reabrir, compara cuenta, espacio de trabajo, estado del emparejamiento y trabajo pendiente con lo anotado antes de salir. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Los cambios de sincronización completados siguen registrados: el motor los escribe según ocurren. Las operaciones interrumpidas vuelven a pendiente, sin depender de guardar al acabar el proceso.

Si dosya solo desaparece en la bandeja, elige **Salir de dosya** de nuevo. Forzar el cierre desde el sistema puede omitir la limpieza normal de cinco segundos; aun así, el próximo arranque reencola las operaciones que quedaron en ejecución.

## Guías relacionadas

- [Instala la aplicación de escritorio e inicia sesión](/desktop/install-and-sign-in)
- [Busca actualizaciones de escritorio](/desktop/desktop-check-updates)
