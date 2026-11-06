---
{
  "articleId": "hc-mobile-backup-network",
  "locale": "es",
  "revision": 1,
  "title": "Elige Wi-Fi o datos móviles para la copia de seguridad",
  "summary": "Controla el uso de datos móviles, Wi-Fi, carga y batería baja y usa una excepción para una ejecución sin cambiar la política de las futuras copias de seguridad automáticas.",
  "category": "files",
  "articleSlug": "mobile-backup-network",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/mobile/app/backup-settings.tsx, app/(tabs)/backup.tsx, src/backup/policy.ts, background.ts, orchestrator.ts, upload/pacing.ts y pruebas específicas. No se consultó producción; publicación pendiente. Comprobación puntual el 23/10/2026: apps/mobile/src/backup/ui/CoverageRing.tsx usa common.action.startBackup (Iniciar copia de seguridad) para el inicio manual; sin cambios de comportamiento.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "red de copia de seguridad móvil",
    "copia de seguridad de fotos con Wi-Fi",
    "copia de seguridad con datos móviles",
    "almacenamiento en la nube",
    "copia de seguridad de archivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "d34974b68d3e9fa0237616ab2b9afb76646ac08578b89246374440882eb69194"
}
---
La política móvil decide si puede iniciarse una copia de seguridad automática y cuándo debe esperar una transferencia activa. Una ejecución manual puede omitir temporalmente la regla de datos móviles o carga sin debilitar la automatización futura.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-network-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" alt="Política de red: espera automática de Wi-Fi frente a confirmación manual de uso de datos móviles." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Elige la política habitual en Ajustes de copia de seguridad y decide aparte si una ejecución manual puede omitirla una vez. <a class="workflow-map-full" href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Ajustes → Copia de seguridad** y busca **Cuándo hacer una copia de seguridad**.
2. Deja **Solo con Wi-Fi** activo para impedir inicios automáticos con datos móviles. Desactívalo solo si aceptas su uso habitual; se guarda al instante.
3. Activa **Solo mientras se carga** para que las ejecuciones automáticas esperen alimentación externa. Incluso desactivado, un dispositivo sin cargador con batería por debajo del mínimo del 20 % no inicia otra ejecución.
4. Vuelve a Copia de seguridad y lee los avisos. **Esperando a que haya Wi-Fi** indica espera con datos móviles; **Sin conexión**, que se reanuda al recuperar conexión.
5. Para una ejecución puntual con datos móviles sin desactivar **Solo con Wi-Fi**, pulsa **Iniciar copia de seguridad**, revisa **¿Hacer la copia de seguridad con datos móviles esta vez?** y elige **Usar datos móviles**. El diálogo explica que solo se omite en esta ejecución.
6. Un inicio manual con **Iniciar copia de seguridad** también omite **Solo mientras se carga** para esa ejecución. Detener o completar la cola retira la excepción; después se usan los ajustes guardados.

Si se pierde la conexión, el Wi-Fi o la alimentación cuando la regla lo exige, las subidas se pausan con **En pausa · sin conexión**, **En pausa · esperando a que haya Wi-Fi** o **En pausa · esperando a que se conecte el cargador**. El análisis espera hasta 5 minutos. Si no se recupera, acaba sin errores, conserva las filas locales pendientes sin completar y permite reanudar en otra ejecución.

La regla del 20 % solo se comprueba al iniciar sin cargador. No interrumpe una transferencia en curso al bajar al 19 %. El sistema aún puede retrasar o detener trabajo en segundo plano según sus reglas de batería y programación.

Con la aplicación activa, Android usa un servicio en primer plano de sincronización de datos para la copia de seguridad. iPhone puede entregar subidas compatibles a la transferencia nativa en segundo plano si activas **Subir con la pantalla bloqueada**. Expo Go no ofrece esa transferencia nativa de iOS.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Tarjetas de dosya móvil para obtener la aplicación nativa con controles de red de copia de seguridad." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>La aplicación nativa publicada ofrece las API de red, batería y segundo plano de estos controles. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Una ejecución automática solo empieza con conexión y energía permitidas. La excepción manual confirmada usa datos móviles o prescinde del cargador, mientras **Solo con Wi-Fi** y **Solo mientras se carga** conservan sus valores para la siguiente ejecución automática.

Si **Iniciar copia de seguridad** muestra **El acceso a las fotos está desactivado. Actívalo desde la lista de la parte superior de esta pantalla.**, corrige el permiso de fototeca antes de probar la red. **No se pudo completar la copia de seguridad: <message>.** indica un problema de solicitud; los fallos de almacenamiento, pertenencia o permiso de subida también pueden pausar las copias automáticas hasta corregirlos y reintentar.

## Guías relacionadas

- [Inicia la copia de seguridad móvil con Wi-Fi](/files/mobile-photo-backup)
- [Revisa cada control de copia de seguridad](/files/mobile-backup-settings)
