---
{
  "articleId": "hc-mobile-backup-battery-restrictions",
  "locale": "es",
  "revision": 1,
  "title": "Revisa las restricciones de batería que pausan la copia de seguridad",
  "summary": "Diagnostica la copia de seguridad móvil con restricciones de batería. Distingue las reglas de inicio de dosya, la programación del sistema, las esperas activas y las excepciones manuales.",
  "category": "files",
  "articleSlug": "mobile-backup-battery-restrictions",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuentes revisadas localmente el 14/10/2026: apps/mobile/src/backup/policy.ts, apps/mobile/src/backup/background.ts, apps/mobile/app/(tabs)/backup.tsx y apps/mobile/app/backup-settings.tsx. No se probó en producción. Revisión pendiente de publicación. Etiqueta comprobada el 23/10/2026: apps/mobile/src/backup/ui/CoverageRing.tsx usa common.action.startBackup (Iniciar copia de seguridad) para iniciar manualmente. Sin cambios de comportamiento.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-background"
  ],
  "keywords": [
    "restricciones de batería copia de seguridad móvil",
    "Recuperación de la copia de seguridad móvil",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "3234a32dda9b4011bc477ae54bea863dd1f537f2e58eb4c1c5230f5c1baac20c"
}
---
dosya comprueba sus reglas de energía. iOS y Android deciden por separado cuándo permiten trabajar en segundo plano. Diagnostica cada capa por separado. Un único interruptor de batería no puede forzar una copia de seguridad inmediata.

<figure class="help-screenshot"><a href="/screenshots/mobile-backup-battery-restrictions-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-backup-battery-restrictions-help-workflow-2026-10-14.webp" alt="Flujo oscuro de cuatro pasos: ajustes de copia de seguridad, permiso de segundo plano, prueba con la aplicación abierta y cargando y revisión de la cola." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El flujo abre los ajustes de copia de seguridad, permite trabajar en segundo plano, mantiene la aplicación abierta y cargando y comprueba que la cola avance de nuevo. <a href="/screenshots/mobile-backup-battery-restrictions-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Reglas de energía de dosya**

Una ejecución automática no se inicia sin cargador por debajo del mínimo integrado del 20 % de batería. Ese umbral no es ajustable. **Solo mientras se carga** añade el requisito de cargar. Bajar del 20 % no pausa una ejecución ya iniciada: las esperas durante ella comprueban la conexión y los ajustes de solo Wi-Fi y solo cargando.

## Pasos

1. Abre **Copia de seguridad** y lee el estado antes de cambiar los ajustes del sistema. Confirma el espacio de trabajo activo y si espera al cargador, al Wi-Fi o a una conexión.
2. En **Ajustes de copia de seguridad** del móvil, revisa **Copia de seguridad automática**, **Solo con Wi-Fi**, **Solo mientras se carga** y **Subir con la pantalla bloqueada**. Anota sus valores originales.
3. Revisa los ajustes de batería y segundo plano de dosya en el sistema operativo. Los nombres cambian según el sistema y el fabricante. Usa las etiquetas del sistema instalado, sin suponer una ruta universal.
4. Para una prueba controlada, deja dosya abierto, conecta el cargador y copia un elemento no sensible. **Iniciar copia de seguridad** inicia una ejecución manual: omite el requisito de cargar para esa ejecución. Confirmar el uso de datos móviles puede omitir temporalmente el requisito de Wi-Fi sin cambiar las preferencias guardadas.
5. Verifica la copia en **Archivos** en la nube antes de borrar nada del móvil. Después de la prueba, reactiva las restricciones que quieras.


**Límites del segundo plano**

dosya solicita un intervalo mínimo de 15 minutos en segundo plano, pero el sistema decide cuándo se ejecuta. iOS da unos 120 segundos para preparar las subidas de la tarea programada. **Subir con la pantalla bloqueada** activa el transporte nativo con el dispositivo bloqueado, donde es compatible. No está disponible en Expo Go. Android usa un servicio en primer plano mientras hay trabajo activo.

Cambiar los ajustes de batería no garantiza un reinicio inmediato. Siguen haciendo falta una ventana permitida, red, acceso a las fotos, acceso al espacio de trabajo y almacenamiento.

## Resultado esperado

El elemento de prueba avanza con la aplicación abierta y el móvil conectado a la corriente. Después, la copia de seguridad automática se reanuda cuando lo permiten las reglas guardadas y la programación del sistema.

## Guías relacionadas

- [Reintenta errores de copia de seguridad](/files/mobile-backup-retry-failed)
- [Resuelve problemas de copia en segundo plano](/troubleshooting/mobile-background-backup)
