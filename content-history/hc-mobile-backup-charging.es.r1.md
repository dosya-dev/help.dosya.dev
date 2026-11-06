---
{
  "articleId": "hc-mobile-backup-charging",
  "locale": "es",
  "revision": 1,
  "title": "Mantén la copia de seguridad en marcha mientras se carga",
  "summary": "Usa Solo mientras se carga para las copias de seguridad automáticas. Conoce la excepción del inicio manual y la espera de cinco minutos al desconectar la alimentación.",
  "category": "files",
  "articleSlug": "mobile-backup-charging",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/app/backup-settings.tsx, apps/mobile/src/backup/policy.ts, apps/mobile/src/backup/orchestrator.ts y apps/mobile/app/(tabs)/backup.tsx. No se probó en producción; revisión pendiente de publicación. Comprobación puntual el 23/10/2026: apps/mobile/src/backup/ui/CoverageRing.tsx usa common.action.startBackup (Iniciar copia de seguridad) para el inicio manual; sin cambios de comportamiento.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "copia de seguridad móvil durante la carga",
    "controles de copia de seguridad móvil",
    "Ayuda de dosya",
    "transferencia de archivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "104db1ca23abb4f97bb0fc4328d0ac5272933a2fd3f10335132986f0939a86e0"
}
---
**Solo mientras se carga** controla inicios automáticos y esperas durante la ejecución. Una prueba manual con **Iniciar copia de seguridad** omite deliberadamente el requisito de carga para esa ejecución.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-charging-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" alt="Mapa en tema claro: ajustes de copia de seguridad móvil, regla de carga, verificación del estado de ejecución y actualización." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El flujo abre los ajustes de copia de seguridad móvil, cambia la regla de carga, revisa cómo explica las pausas el estado y vuelve a abrir la vista. <a class="workflow-map-full" href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Ajusta la regla automática**

La copia de seguridad automática también comprueba conexión, **Solo con Wi-Fi** y un mínimo del 20 % de batería sin cargador. El porcentaje solo condiciona el inicio; no pausa una ejecución por bajar del 20 % al 19 %.

## Pasos

1. Abre la aplicación móvil, elige el espacio de trabajo deseado y ve a **Ajustes de copia de seguridad**.
2. En **Cuándo hacer una copia de seguridad**, activa **Solo mientras se carga**. Deja activada la opción **Copia de seguridad automática** si quieres que el trabajo programado comience con esa regla.
3. Desconecta la alimentación antes del inicio automático y confirma que no empiece. El motivo de política es **waiting-for-charge**; la interfaz de Copia de seguridad muestra **En pausa · esperando a que se conecte el cargador**.
4. Conecta un cargador reconocido y mantén disponibles red y permisos de fototeca. El sistema decide la siguiente oportunidad de segundo plano: cargar no garantiza una ejecución inmediata.
5. En una ejecución automática pequeña activa, desconecta la alimentación. El control de subidas entra en **waiting for charger** y espera hasta cinco minutos; si no vuelve la alimentación, acaba sin errores y las filas locales sin completar siguen aptas para otra ejecución.


**Excepción de ejecución manual**

Tocar **Iniciar copia de seguridad** omite la regla de carga en esa ejecución sin cambiar el ajuste guardado. Úsalo si quieres continuar sin cargador deliberadamente. También puede ofrecer omitir la regla de solo Wi-Fi una vez para usar datos móviles: lee la solicitud antes de seguir.

Detener o agotar la espera no borra originales pendientes. Confirma los bytes copiados en **Archivos** antes de usar cualquier opción de eliminar tras la copia de seguridad o borrar originales por tu cuenta.

## Resultado esperado

El trabajo automático solo empieza según la regla de carga guardada. Una ejecución interrumpida muestra espera del cargador y acaba a los cinco minutos; la copia de seguridad manual sigue siendo una excepción explícita.

## Guías relacionadas

- [Configura la copia de seguridad móvil](/files/mobile-photo-backup)
- [Cambia sus ajustes](/files/mobile-backup-settings)
