---
{
  "articleId": "hc-mobile-backup-setup",
  "locale": "es",
  "revision": 1,
  "title": "Configura la copia de seguridad automática de fotos del móvil",
  "summary": "Permite acceso a fotos, elige el período inicial, inicia la copia de seguridad automática y confirma que las copias a resolución completa lleguen al espacio de trabajo correcto.",
  "category": "files",
  "articleSlug": "mobile-photo-backup",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/mobile/src/onboarding/OnboardingFlow.tsx y steps/PhotoAccessStep.tsx, ChooseStep.tsx, FirstBackupStep.tsx, backup/orchestrator.ts y folders.ts. No se usó producción como prueba; despliegue pendiente. Comprobación puntual el 23/10/2026: apps/mobile/src/backup/ui/CoverageRing.tsx usa common.action.startBackup (Iniciar copia de seguridad) para iniciar manualmente; sin cambios de comportamiento.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings",
    "hc-storage-usage",
    "hc-mobile-backup-albums",
    "hc-mobile-backup-attention"
  ],
  "keywords": [
    "copia de seguridad automática de fotos",
    "copia de seguridad del móvil",
    "copia de seguridad del carrete",
    "almacenamiento en la nube",
    "copia de seguridad de archivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "f75c4750042baa00b46ef7abc035aed6b9c3cc9b05529777463d325d5e379556"
}
---
La configuración inicial activa la copia de seguridad automática e intenta transferir de inmediato a resolución completa. Necesitas acceso a la fototeca, almacenamiento del espacio de trabajo y un rol que pueda subir archivos y crear carpetas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-photo-backup-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" alt="Primera copia de seguridad móvil: espacio de trabajo, permiso de fotos y subida inicial a la nube." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Crea o elige el espacio de trabajo, autoriza la fototeca, elige qué incluir y observa la primera ejecución de la copia de seguridad. <a class="workflow-map-full" href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Inicia sesión en la aplicación móvil. Si la cuenta no tiene espacio de trabajo, en **Nombre del primer espacio de trabajo** indica un nombre, elige su **Ubicación** de almacenamiento y pulsa **Continuar**. La ubicación se elige una vez.
2. En **Activar copia de seguridad de fotos**, pulsa **Continuar**. El siguiente diálogo es la solicitud real de permiso de iOS o Android. dosya copia los originales a resolución completa, sin reducirlos para la copia de seguridad.
3. Concede **Full Access** para incluirlo todo. Admite acceso limitado de iOS y a fotos seleccionadas de Android, pero solo puede examinar lo que exponga el sistema.
4. En **Qué incluir en la copia de seguridad**, activa **Fotos**, **Vídeos** o ambos. Elige **Desde siempre**, **12 meses** o **Desde hoy**. La aplicación calcula el número de elementos y los bytes, y avisa **Supera lo que admite tu plan** si la estimación supera la capacidad total del espacio de trabajo.
5. Pulsa **Iniciar copia de seguridad**. La aplicación guarda la opción de usar solo Wi-Fi activada y la de copiar solo durante la carga desactivada, aplica las carpetas predeterminadas de la plataforma, activa la copia de seguridad automática e inicia la primera ejecución.
6. Deja esta pantalla visible hasta ver progreso en **Copia en curso** o que acabe. Pulsa **Listo** para usar el resto de la aplicación; la pestaña Copia de seguridad sigue disponible para progreso y reintentos.
7. Abre **Archivos** en el mismo espacio de trabajo y sigue `Mobile Backup/<device name>/Camera Roll/YYYY/MM`. Año y mes usan la fecha de captura en la zona horaria local del móvil.

En Android recién configurado, dosya intenta elegir carpetas reconocibles Camera o DCIM. Si no identifica ninguna con seguridad, incluye todas y luego pide que revises la elección. En iPhone empieza con toda la fototeca accesible: los álbumes se solapan y algunos archivos no tienen álbum.

Si deniegas permiso, muestra **Acceso a fotos desactivado**. Usa **Abrir ajustes** o sigue `Ajustes → dosya.dev → Fotos → Acceso completo` en iPhone y `Ajustes → Aplicaciones → dosya.dev → Permisos → Fotos y vídeos` en Android. **Seguir sin copia de seguridad** deja disponibles subir, explorar, compartir y Vault, pero no permite la copia de seguridad automática de fotos.

El sistema programa el trabajo automático. dosya pide un intervalo mínimo de 15 minutos; Android WorkManager e iOS BGTaskScheduler deciden cuándo empezar. Con la aplicación activa, los cambios en los archivos multimedia esperan unos 2 segundos para agruparse. Las ventanas de tareas de iOS dedican unos 120 segundos a preparar archivos; el trabajo con fototecas grandes continúa en ejecuciones posteriores.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Tarjetas de instalación de dosya para iPhone y Android, necesaria para configurar la copia de seguridad automática de fotos." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Usa la versión móvil de tu plataforma: permisos y funcionamiento en segundo plano difieren entre iOS y Android. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

**Copia de seguridad automática activada** aparece tras guardar los ajustes y se empiezan a copiar los originales aptos al espacio de trabajo elegido. Los archivos del móvil siguen intactos salvo que después actives **Eliminar originales tras la copia de seguridad** y aceptes la solicitud de eliminación del sistema.

Si la primera ejecución dice **No se pudo iniciar la copia de seguridad.**, acaba la configuración con **Listo**, corrige acceso, almacenamiento, pertenencia o permisos del rol y usa **Iniciar copia de seguridad** en Copia de seguridad. El motor recuerda huellas de archivo por espacio de trabajo; otra ejecución puede enlazar un elemento ya subido sin reenviar sus bytes.

## Guías relacionadas

- [Permite acceso a la fototeca](/account/mobile-permissions)
- [Ajusta las futuras copias de seguridad](/files/mobile-backup-settings)
- [Comprueba el uso de almacenamiento del espacio de trabajo](/uploading/storage-usage)
- [Elige álbumes del dispositivo aptos](/files/mobile-backup-albums)
- [Resuelve los avisos del panel](/files/mobile-backup-attention)
