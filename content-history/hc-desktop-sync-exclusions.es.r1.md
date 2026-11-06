---
{
  "articleId": "hc-desktop-sync-exclusions",
  "locale": "es",
  "revision": 1,
  "title": "Excluye archivos y carpetas de la sincronización de escritorio",
  "summary": "Revisa las exclusiones por defecto visibles, añade nombres exactos o comodines admitidos antes de emparejar y verifica que se omite una muestra que cumple el patrón.",
  "category": "desktop",
  "articleSlug": "sync-exclusions",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "El 12/10/2026 se revisaron asistente actual, reglas compartidas de exclusión del análisis y vigilancia, validación IPC y patrones por defecto. La captura de Avanzado es de la aplicación macOS local. Nombres exactos, comodines de sufijo y prefijo y rutas absolutas desde la raíz se revisaron en código y pruebas unitarias; no se probó una nueva transferencia con exclusiones de extremo a extremo en producción. Se revisaron imagen y textos repetidos frente a las instrucciones y el tema de captura de esta guía; migración: apps/help/scripts/rewrite-task-copy.mjs. Sin cambios de comportamiento ni imágenes.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-desktop-sync-modes",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "exclusiones de sincronización de escritorio",
    "patrón para omitir",
    "excluir carpeta",
    "excluir node_modules",
    "comodín",
    "archivos de caché"
  ],
  "sourceRevision": 2,
  "sourceHash": "5bb5f72af2aacbc080b990b13f03433ba56528121ed351363775d645d920c30a"
}
---
Configura exclusiones en **Avanzado** al añadir una carpeta de sincronización. La lista se guarda con el emparejamiento y se aplica al análisis inicial y a la vigilancia posterior de archivos. Se omiten los elementos que cumplen el patrón: el emparejamiento no los sube, descarga ni elimina.

## Antes de empezar

- Decide si puedes omitir el elemento en ambos lados. Las exclusiones se aplican al emparejamiento, sea cual sea la dirección de transferencia del modo.
- Usa primero una carpeta desechable. Incluye un archivo que cumpla el patrón y otro de nombre parecido que no, para verificar el límite.
- Revisa los valores visibles por defecto: nombres comunes de desarrollo, sistema y temporales. Todos los visibles pueden quitarse.
- Si ya existe una copia en dosya, consérvala o gestiónala aparte. Añadir una exclusión no elimina un archivo existente en la nube.

## Pasos: añade exclusiones al crear un emparejamiento

1. Abre **Sincronización** y elige **Añadir carpeta para sincronizar**.
2. Elige la carpeta en la nube y la local y pulsa **Continuar**.
3. Elige el modo de sincronización y el tratamiento de conflictos. Continúa a **Avanzado**.
4. Revisa cada entrada de **Archivos y carpetas excluidos**.
5. Introduce un patrón admitido y pulsa **Añadir**. Repite para añadir otros.
6. Quita solo los valores por defecto que quieras incluir a propósito. **Restablecer ajustes** restaura la lista inicial.
7. Pulsa **Sincronizar** e inspecciona **Actividad** y ambas carpetas con las muestras que cumplen el patrón y las de nombre parecido que no.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-advanced-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-advanced-2026-10-10.webp" alt="Paso Avanzado del asistente de sincronización de escritorio con patrones de archivos y carpetas excluidos, entrada, Restablecer ajustes y Sincronizar." width="512" height="630" loading="lazy" decoding="async" />
  </a>
  <figcaption>La lista se ve antes de iniciar el emparejamiento. Añade un patrón cada vez o quita una entrada solo si quieres incluir los archivos que cumplen ese patrón. <a href="/screenshots/desktop-sync-advanced-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Formas de patrón admitidas

| Patrón | Qué incluye |
| --- | --- |
| `node_modules` | Archivo o carpeta con ese nombre exacto a cualquier profundidad; omitir una carpeta incluye toda su rama |
| `.env` | Nombre exacto de archivo oculto o carpeta a cualquier profundidad |
| `*.log` | Nombres acabados en `.log` |
| `test_*` | Nombres que empiezan por `test_` |
| `/bin` | Solo esa ruta absoluta exacta, no una carpeta de proyecto llamada `bin` |

Los patrones son reglas simples de nombres, no un lenguaje completo de expresiones regulares. Un comodín intermedio como `foo*bar` pasa al vigilante de archivos, pero el analizador inicial solo admite nombres exactos, `*.suffix`, `prefix*` y rutas absolutas exactas. Usa las formas documentadas para que el análisis inicial y la vigilancia actúen igual.

## Verifica que el patrón sea correcto

Para `*.log`, crea `excluded.log` y `included.log.txt` en la carpeta local de prueba. Tras el primer ciclo, el archivo `.log` debe faltar en el destino en la nube y el de nombre parecido debe aparecer. Si se registra un motivo de omisión, búscalo en **Actividad**.

Para una regla de carpeta como `cache`, pon un archivo inocuo en `cache/` y otro en `cache-copy/`. Se omite el directorio exacto `cache` con toda su rama; `cache-copy` debe seguir siendo apto.

## Límites y archivos existentes

Una exclusión controla qué considera este emparejamiento para transferir. No elimina una copia que ya esté en la nube ni la oculta de Archivos con carácter retroactivo. Gestiona el elemento existente aparte tras confirmar que ya no lo necesitas.

Resumen no permite editar exclusiones guardadas. Para cambiarlas, pausa el emparejamiento, anota modo y destinos, quítalo y recréalo con la lista prevista. Los archivos locales y en la nube se conservan al quitarlo, pero el nuevo emparejamiento hace otra comparación.

## Elementos técnicos que siempre se omiten

El motor siempre omite sus marcadores temporales de sincronización, bloqueos transitorios de Office o editores, copias de editor acabadas en `~`, archivos asociados AppleDouble de macOS y las raíces virtuales reales `/proc`, `/sys`, `/dev` y `/run`. Estas protecciones no aparecen como preferencias que puedas quitar.

## Resultado esperado

La muestra que cumple el patrón queda fuera de la transferencia y la de nombre parecido se transfiere normalmente. El emparejamiento finaliza sin tratar la exclusión como error de archivo.

## Resolución de problemas

**El patrón omitió demasiado.** Compáralo con las formas admitidas y prueba un nombre parecido. Conserva las copias importantes, quita el emparejamiento y recréalo con un patrón más concreto.

**Un archivo que cumple el patrón ya está en la nube.** La exclusión no lo borró. Se subió antes, por otra vía o pertenece a otro emparejamiento. Revisa Actividad y gestiona esa copia aparte.

**No se omitió un archivo.** Confirma que el patrón estaba antes de pulsar **Sincronizar** y que el archivo está en la carpeta local del emparejamiento. Revisa las mayúsculas y usa una forma de patrón documentada.

**Quité un valor por defecto y aún se omite.** Algunos elementos transitorios y virtuales del sistema siempre se omiten por seguridad. Para otros nombres, revisa si también cumplen otro patrón de la lista.

**Necesito cambiar la lista guardada.** Anota carpeta en la nube, ruta local y modo. Pausa y quita el emparejamiento y recréalo con las exclusiones corregidas.

## Preguntas frecuentes

### ¿Una exclusión elimina archivos que ya están en dosya?

No. Excluye los elementos que cumplen el patrón de futuras transferencias del emparejamiento. Los archivos existentes en la nube se conservan hasta gestionarlos aparte.

### ¿Puedo excluir una ruta absoluta del sistema sin excluir carpetas de proyecto del mismo nombre?

Sí. La barra inicial exige la ruta absoluta exacta. `/bin` no incluye la carpeta `bin` de un proyecto.

### ¿Son las exclusiones una política de copias de seguridad?

No. Definen las transferencias de este emparejamiento de sincronización. Guarda copias de seguridad aparte de lo importante, incluido lo que excluyas.

## Guías relacionadas

- [Configura la sincronización](/desktop/sync-folder)
- [Elige un modo de escritorio](/desktop/sync-modes)
- [Diagnostica con Problemas y Actividad](/desktop/sync-issues)
