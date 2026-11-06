---
{
  "articleId": "hc-mobile-backup-settings",
  "locale": "es",
  "revision": 1,
  "title": "Cambia los ajustes de copia de seguridad móvil",
  "summary": "Elige qué fotos y vídeos incluir en la copia de seguridad, cuándo transferirlos y qué espacios de trabajo reciben copias nuevas sin mover ni sustituir subidas anteriores.",
  "category": "files",
  "articleSlug": "mobile-backup-settings",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en el código local de apps/mobile/app/backup-settings.tsx, apps/mobile/src/backup/settings.ts, filters.ts, policy.ts, folders.ts, cleanup.ts y sus pruebas. No se consultó producción; revisión pendiente de publicación. Comprobación puntual el 23/10/2026: apps/mobile/src/backup/ui/CoverageRing.tsx usa common.action.startBackup (Iniciar copia de seguridad) para el inicio manual; sin cambios de comportamiento.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-upload-states",
    "hc-mobile-backup-network"
  ],
  "keywords": [
    "ajustes de copia de seguridad móvil",
    "copia de seguridad con Wi-Fi",
    "copia de seguridad de vídeos",
    "almacenamiento en la nube",
    "copia de seguridad de archivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "833378a181d1c13eae346ecc53aa7f1f0f77156400b31f2bbcfaef49c82c70e7"
}
---
Los **Ajustes de copia de seguridad** del móvil rigen análisis y transferencias futuros. No mueven archivos ya en el almacenamiento en la nube ni restauran originales eliminados del móvil.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-settings-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" alt="Ajustes de copia de seguridad: multimedia, fecha, tamaño, red, energía, eliminación y espacios de trabajo de destino." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ajusta primero qué incluir y confirma la siguiente copia en su carpeta fija Mobile Backup. <a class="workflow-map-full" href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En el móvil, abre **Ajustes** y elige **Copia de seguridad** para llegar a **Ajustes de copia de seguridad**.
2. En **Qué incluir**, deja activos **Fotos**, **Vídeos** o ambos. La aplicación impide desactivar el último tipo activo.
3. Abre **Carpetas del dispositivo** para usar **Todas las carpetas** o una selección. Una lista de inclusión sin carpetas no copia nada.
4. Elige **Empezar desde**: **Todo en mi fototeca**, **Solo desde hoy**, **Últimos 30 días** o **Último año**.
5. Ajusta **Omitir archivos grandes** a **Sin límite**, **Omitir archivos de más de 200 MB**, **Omitir archivos de más de 1 GB** o **Omitir archivos de más de 5 GB**. Se aplica cuando el original está disponible localmente y se conoce su tamaño en bytes.
6. En **Cuándo hacer una copia de seguridad**, ajusta **Copia de seguridad automática**, **Solo con Wi-Fi** y **Solo mientras se carga**. En iPhone, **Subir con la pantalla bloqueada** permite que la transferencia nativa continúe tras suspenderse la aplicación.
7. Si hay varios espacios de trabajo, usa **Copia de seguridad en** para elegir uno o más. Sin selección explícita, usa el activo. Una ejecución procesa los destinos por orden.
8. Revisa **Eliminar originales tras la copia de seguridad** con cuidado. Tras confirmar subidas, el sistema pide una vez eliminar los originales de esa ejecución. Si deniegas o falla, no se repite automáticamente; dosya no permite restaurar esas copias del dispositivo desde la aplicación.

No hay botón para guardar: cada cambio se escribe al instante. Cambiar filtros de tipo, fecha, carpeta o tamaño borra solo filas de análisis sin iniciar y marcas de avance del análisis. Las transferencias en cola, registros completados, fallos y omisiones previas por tamaño siguen registrados.

Las copias en la nube siempre van a `Mobile Backup/<device name>/Camera Roll/YYYY/MM`, según el mes de captura en la zona horaria local del móvil. Los ajustes de copia de seguridad permiten elegir espacio de trabajo, sin selector libre de carpeta de destino. Tu rol debe poder subir archivos y crear las carpetas que falten en esa ruta.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Opciones de descarga de dosya para instalar el cliente de iPhone o Android con los ajustes de copia de seguridad." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Instala el cliente móvil actual de la plataforma cuyos controles de segundo plano configuras. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El siguiente archivo apto sigue las reglas guardadas de tipo, fecha, tamaño, red, energía y espacio de trabajo. Cambiar el destino crea futuras copias en el nuevo espacio de trabajo; los archivos anteriores siguen donde se subieron.

Si parece ignorarse una regla nueva, espera a que acabe lo ya en cola y usa **Iniciar copia de seguridad** con una foto de prueba que ahora cumpla la regla. Un error de límite de almacenamiento, pertenencia o permiso de subida pausa las ejecuciones automáticas hasta corregir la causa y quitar la pausa con un reintento manual.

Los elementos marcados **Omitidos por tu límite de tamaño** siguen como filas históricas `skipped_large` en la versión móvil actual aunque aumentes el límite. El límite nuevo rige archivos evaluados por primera vez; si necesitas copiar ya un original omitido, usa la subida normal de Archivos.

## Guías relacionadas

- [Prepara las copias automáticas del móvil](/files/mobile-photo-backup)
- [Revisa las transferencias en curso del móvil](/files/mobile-backup-progress)
- [Elige datos móviles o Wi-Fi para transferir](/files/mobile-backup-network)
