---
{
  "articleId": "hc-mobile-background",
  "locale": "es",
  "revision": 1,
  "title": "Reanuda la copia de seguridad móvil en segundo plano",
  "summary": "Reanuda la copia de seguridad de fotos de dosya tras pausas por permisos, red, energía, espacio de trabajo, almacenamiento, parada manual o programación del sistema.",
  "category": "troubleshooting",
  "articleSlug": "mobile-background-backup",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026: apps/mobile/src/backup/background.ts; apps/mobile/src/backup/policy.ts; apps/mobile/src/backup/settings.ts; apps/mobile/src/backup/runState.ts; apps/mobile/src/backup/ui/engineStatus.ts; apps/mobile/src/backup/ui/CoverageRing.tsx; apps/mobile/src/backup/orchestrator.ts; apps/mobile/src/backup/ledger.ts; apps/mobile/src/onboarding/permissions.ts; apps/mobile/src/upload/uploadBlock.ts. No se probó la ejecución en segundo plano en un dispositivo físico. Solo pruebas del repositorio local; ninguna solicitud a producción.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-progress",
    "hc-storage-usage"
  ],
  "keywords": [
    "copia de seguridad móvil en pausa",
    "copia de seguridad de fotos en segundo plano",
    "esperando Wi-Fi",
    "la copia de seguridad de dosya no se ejecuta"
  ],
  "sourceRevision": 6,
  "sourceHash": "b9f19b917a473df4c9550fb7df09671ff45a29d3b96d69246b9b0d71ba3d9e77"
}
---
Comprueba primero que puedes subir una foto con dosya abierta. Si falla en primer plano, revisa los permisos, la cuenta, el espacio de trabajo, el almacenamiento o la política de archivos. Si funciona, pero no avanza con la aplicación cerrada, revisa la programación y las restricciones de segundo plano del sistema.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-background-backup-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" alt="Recuperación de la copia de seguridad móvil: lee el estado Backup, corrige el acceso a fotos y las restricciones, completa una subida en primer plano y prueba otra activación en segundo plano." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abre una copia reciente en la nube antes de probar con la aplicación cerrada. Así distingues un rechazo de transferencia de un retraso de programación del sistema. <a class="workflow-map-full" href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

Abre **Copia de seguridad** y confirma el espacio de trabajo de arriba. La etiqueta central indica qué revisar:

- **En pausa · esperando a que haya Wi-Fi**: conéctate a una red Wi-Fi o desactiva **Solo con Wi-Fi**.
- **En pausa · esperando a que se conecte el cargador**: conecta el cargador o desactiva la copia de seguridad solo mientras se carga.
- **En pausa · sin conexión**: recupera la conexión antes de reintentar.
- **Dejando que se enfríe…**: reduce la actividad y deja enfriar el móvil. Puede continuar automáticamente.
- **En pausa** con **Toca para reintentar**: hay guardado un bloqueo por error grave de subida. Corrige el motivo visible y toca una vez para desbloquear y reintentar.
- **Listo**: la copia de seguridad automática está desactivada. Actívala o iníciala a mano.
- **Protegido**: el motor está activo y en reposo. Revisa la cobertura y la última **Actividad**; no esperes un indicador constante de subida.

Si pulsaste **Detener la copia de seguridad**, los activadores automáticos siguen detenidos hasta que inicies otra vez la copia de seguridad. Reabrir la aplicación no anula esa decisión.

## Recupera el acceso y la selección de fotos

dosya necesita permiso para leer la foto o el vídeo antes de subirlo. Concede acceso a las fotos y al contenido multimedia en los ajustes del sistema de la aplicación. En iPhone, con **Limited Access** solo se copia lo seleccionado para dosya. Añade el elemento que falta a la selección permitida o amplía el acceso si eso es lo que quieres.

Vuelve a **Copia de seguridad → Qué se incluye en la copia de seguridad** y revisa los filtros de álbum, tipo, fecha y tamaño. Lo excluido no cuenta en el total de cobertura ni pasa a pendiente. Si no se puede obtener el archivo de un elemento, como un original de iCloud no disponible o una foto ahora restringida, se reintentará en otra ejecución y se señalará para que lo revises.

## Revisa las reglas de energía y red

Por defecto, se usa solo Wi-Fi, no se exige cargador y, sin él, solo se empieza con un 20 % de batería o más. Ese mínimo condiciona el inicio. Una subida activa se pausa si cambia la conexión, el Wi-Fi o el requisito de cargar. Bajar del mínimo de batería durante la ejecución no pausa por sí solo esa transferencia.

El sistema decide cuándo se ejecuta el trabajo en segundo plano. dosya solicita un intervalo mínimo de 15 minutos, pero Android e iOS pueden retrasarlo por batería, temperatura, red o programación. Los 15 minutos son el mínimo solicitado, no una promesa de entrega.

Permite la actividad y el uso de datos en segundo plano para dosya en los ajustes del dispositivo. Si necesitas una copia continua, desactiva la optimización de batería de la aplicación que impida el trabajo programado. En iPhone, las subidas compatibles pueden seguir mediante la transferencia nativa con el móvil bloqueado. Android usa el servicio de copia de seguridad en primer plano durante la transferencia. Forzar el cierre o una restricción del sistema puede impedir futuras activaciones.

## Prueba la subida en primer plano

1. Mantén dosya abierta en **Copia de seguridad**, con red permitida y energía suficiente.
2. Elige una foto reciente y no confidencial que entre en los filtros.
3. Inicia o reintenta la copia de seguridad una vez. Observa **Analizando…**, la actividad en cola y el estado de subida por archivo.
4. Si ves un rechazo por almacenamiento, pertenencia, permiso de subida, extensión bloqueada o tamaño de archivo, corrígelo en el espacio de trabajo indicado. La ejecución en segundo plano no elude las políticas del servidor.
5. Espera a que salga de pendiente/en cola. Abre **Archivos** en ese espacio de trabajo y abre la copia de la nube.

Cada elemento ilegible o fallido tiene un máximo de cinco intentos automáticos. Después queda contado como fallido hasta que abras esa vista y reintentes expresamente. Los marcados como **demasiado grandes** no se reintentan hasta cambiar el filtro de tamaño o el original. Reintentar sin cambiar ese límite no hace admisibles los mismos bytes.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Página de disponibilidad móvil de dosya para identificar el cliente iPhone o Android instalado antes de revisar los ajustes de segundo plano de cada plataforma." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Sigue las instrucciones del sistema de la plataforma instalada. Los ajustes de permisos del navegador no controlan la copia de seguridad nativa de fotos. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Tras subir la muestra en primer plano, deja activa la copia de seguridad automática y crea una foto nueva e inocua que cumpla los filtros. Bloquea el móvil o sal de la aplicación normalmente, sin forzar el cierre. Reabre dosya más tarde: registra el trabajo completado en segundo plano y comprueba lo pendiente. Revisa **Actividad** y abre la copia nueva de la nube en **Archivos**.

Se omite la ejecución en segundo plano si no hay sesión iniciada, la copia automática está desactivada, no hay espacio de trabajo de destino, detuviste el motor, una regla impide ejecutar o un error grave de subida exige reintento manual. Si funciona en primer plano pero falla tras varias oportunidades en segundo plano, abre una solicitud privada de soporte con el modelo, las versiones del sistema y de dosya, el estado visible de Copia de seguridad, el espacio elegido, las reglas de energía y red, la hora aproximada de la prueba y si forzaste el cierre. No adjuntes fotos privadas salvo que soporte facilite un método de transferencia aprobado.

## Guías relacionadas

- [Gestiona los permisos del móvil](/account/mobile-permissions)
- [Sigue el progreso de la copia de seguridad](/files/mobile-backup-progress)
- [Consulta el uso de almacenamiento](/uploading/storage-usage)
