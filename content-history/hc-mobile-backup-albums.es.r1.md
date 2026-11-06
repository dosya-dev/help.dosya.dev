---
{
  "articleId": "hc-mobile-backup-albums",
  "locale": "es",
  "revision": 1,
  "title": "Elige álbumes para la copia de seguridad móvil",
  "summary": "Elige carpetas de Android o álbumes de iPhone, conoce los límites del acceso parcial a la fototeca y verifica qué archivos entrarán en futuros análisis de copia de seguridad.",
  "category": "files",
  "articleSlug": "mobile-backup-albums",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado en el código local de apps/mobile/app/backup-folders.tsx, apps/mobile/src/backup/albumDefaults.ts, scanner.ts, filters.ts y settings.ts, con sus pruebas unitarias. Esta revisión del artículo aún no ha llegado a producción.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "álbumes para copia de seguridad móvil",
    "copia de seguridad de carpetas del dispositivo",
    "selección de álbumes de fotos",
    "almacenamiento en la nube",
    "copia de seguridad de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "fb3c1a875098b498fad1ab80db8ae68814f4cdac6fc8d7a4680a8465f61f6c9f"
}
---
**Carpetas del dispositivo** limita qué parte de la fototeca examinarán los análisis siguientes. Android expone carpetas como Camera, Screenshots, Downloads y las de chats; iPhone, álbumes que pueden solaparse.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-albums-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" alt="Selección de álbumes y carpetas: todas las carpetas incluidas, lista de inclusión y aviso de selección vacía." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Elige los orígenes accesibles cuyas fotos y vídeos pueden entrar en futuros análisis de copia de seguridad. <a class="workflow-map-full" href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Ve a **Ajustes → Copia de seguridad → Carpetas del dispositivo**. La aplicación lee la fototeca y muestra **Leyendo la fototeca…** mientras carga los álbumes.
2. Revisa nombres y recuentos **Elementos: N**. La lista omite los orígenes vacíos y muestra primero los más grandes.
3. En **Carpetas del dispositivo**, activa solo los orígenes que quieras incluir. El pie indica cuántos elementos has elegido del total accesible.
4. Deja todos activos para usar **Todas las carpetas**. Así se incluyen automáticamente nuevas carpetas de Android y álbumes posteriores.
5. Si los desactivas todos, se guarda una lista de inclusión vacía y aparece **No has seleccionado ninguna carpeta, así que no se hará ninguna copia de seguridad. Activa al menos una.** Activa al menos uno antes de esperar otra subida.
6. Vuelve a Copia de seguridad. Cambiar filtros borra las filas de análisis pendientes y reinicia la marca de avance del análisis: la siguiente ejecución vuelve a evaluar la fototeca accesible con la nueva selección. No toca el trabajo ya en cola o subido.

Al instalar por primera vez en Android, dosya busca carpetas Camera o DCIM y las elige por defecto. Si no las reconoce, incluye todas deliberadamente y pide revisarlas una vez, sin excluir archivos en silencio. Las instalaciones anteriores a los filtros también conservan todo incluido hasta que elijas.

iPhone incluye toda la fototeca accesible por defecto. Los álbumes pueden solaparse; un archivo puede estar en varios o ninguno. Al analizar los álbumes seleccionados, dosya evita añadir el mismo archivo dos veces en una ejecución. Elegir dos álbumes con una misma foto no crea dos copias en la nube.

El acceso del sistema es el límite externo. Con Limited Photos de iOS o fotos seleccionadas de Android 14, dosya solo lista lo autorizado, aunque elijas **Todas las carpetas**. Copia de seguridad muestra **Acceso limitado a las fotos** y puede abrir los ajustes del dispositivo para ampliarlo. Si no puede leer álbumes, muestra **No se han encontrado carpetas. Permite el acceso a las fotos para elegir qué incluir en la copia de seguridad.**

Elegir carpetas no elige la ruta de la nube. Los archivos aptos van a `Mobile Backup/<device name>/Camera Roll/YYYY/MM` en cada espacio de trabajo configurado. Excluir una carpeta del dispositivo no elimina sus copias de la nube ni los originales del móvil.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Opciones de instalación móvil para probar la selección de carpetas en Photos de iPhone o MediaStore de Android." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Los álbumes siguen el modelo de fototeca del cliente instalado de iOS o Android. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Copia de seguridad refleja los orígenes elegidos accesibles para el sistema. Un archivo nuevo apto en uno activo entra en cola en la siguiente ejecución permitida; uno que solo esté en un origen desactivado queda fuera de la copia de seguridad.

Compruébalo con dos archivos nuevos sin datos sensibles, sin fiarte de archivos antiguos en la nube: pon uno en un origen incluido y otro solo en uno excluido. Las subidas existentes siguen visibles sea cual sea la selección actual.

## Guías relacionadas

- [Inicia la copia de una fototeca móvil](/files/mobile-photo-backup)
- [Configura reglas de multimedia y destino](/files/mobile-backup-settings)
