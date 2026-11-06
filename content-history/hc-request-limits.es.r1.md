---
{
  "articleId": "hc-request-limits",
  "locale": "es",
  "revision": 1,
  "title": "Fija tipos, tamaños, cantidad y caducidad de una solicitud de archivos",
  "summary": "Elige qué acepta, dónde llegan los envíos, cuándo termina la subida y cómo se organizan carpetas por remitente.",
  "category": "sharing",
  "articleSlug": "request-limits",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificados diálogos Solicitar archivos y Editar solicitud, reglas y errores públicos, código web/API y pruebas concretas el 2026-10-12. Capturas con datos locales aislados de API actual y solicitudes ficticias. Confirmados extensión, tamaño individual, cantidad total y caducidad; aplicación del servidor; carpetas por remitente predeterminadas; carpeta por título; visibilidad y bloqueo completo del destino; almacenamiento del espacio de trabajo. No se probaron correo de producción ni grandes transferencias multiparte. Imagen y texto repetido revisados con instrucciones existentes de esta guía y tema de captura; migración: apps/help/scripts/rewrite-task-copy.mjs. Sin cambios de comportamiento ni imágenes.",
  "related": [
    "hc-file-request",
    "hc-request-password",
    "hc-request-recipients",
    "hc-request-upload",
    "hc-storage-usage"
  ],
  "keywords": [
    "límites de solicitud de archivos",
    "extensiones permitidas",
    "tamaño máximo de archivo",
    "máximo de archivos",
    "caducidad de solicitud",
    "carpetas por remitente",
    "destino de subida"
  ],
  "sourceRevision": 2,
  "sourceHash": "1cd58caa872542fbbed21aae46da2ec06a68e456aca73f84ed3f300d8058814d"
}
---
Abre **Solicitudes de archivos → Nueva solicitud**, elige **Mediante enlace** o **Por correo** y despliega **Opciones avanzadas**. **Extensiones permitidas** fija tipos, **Tamaño máximo de archivo (MB)** cada archivo y **Máx. archivos** plazas totales. La página pública muestra reglas activas antes de elegir nada.

## Antes de empezar

- Elige un destino activo accesible. Carpetas ocultas, ausentes o con bloqueo completo no reciben subidas públicas.
- Estima el mayor archivo original y cantidad total. Las pruebas también consumen plazas.
- Revisa almacenamiento disponible. Dejar los campos vacíos no evita los límites de almacenamiento ni la política del espacio de trabajo.
- Decide carpetas separadas por remitente: activadas por defecto al crear.

## Pasos: fija reglas

1. Abre **Solicitudes de archivos** y pulsa **Nueva solicitud**.
2. Elige **Mediante enlace** para URL propia o **Por correo** para invitaciones con seguimiento.
3. Pon título y mensaje claros con lo que deben enviar.
4. Elige **Caduca**: **Nunca**, **1 día**, **7 días**, **30 días** o **90 días**. Empieza en **7 días**.
5. Elige **Destino de subida**. Sin carpeta muestra **Raíz (nivel superior del espacio de trabajo)**.
6. Mantén **Guardar los archivos de cada persona en su propia carpeta** para separar: con título crea carpeta por título y dentro otra por remitente.
7. Despliega **Opciones avanzadas**.
8. Introduce **Extensiones permitidas** con comas y punto inicial, como `.pdf, .svg, .png`.
9. Fija **Tamaño máximo de archivo (MB)** para el mayor archivo individual permitido.
10. Fija **Máx. archivos** para plazas de archivos completados de toda la solicitud.
11. Genera o envía, abre la página pública en privado y verifica **Accepts**, **Per file** y **Slots**.

<figure class="help-screenshot">
  <a href="/screenshots/request-advanced-limits-2026-10-12.webp"><img src="/screenshots/request-advanced-limits-2026-10-12.webp" alt="Solicitar archivos de Brand asset collection con Opciones avanzadas: PDF, SVG y PNG, máximo de 50 MB y 12 archivos." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Revisa juntos extensión, tamaño individual y cantidad total de archivos. Carpetas por remitente organizan, no cambian aceptación. <a href="/screenshots/request-advanced-limits-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Cómo funciona cada límite

**Extensiones permitidas** compara la extensión final del archivo sin distinguir mayúsculas. Sin extensión no pasa la comprobación del navegador si hay lista. Renombrarla no convierte el contenido.

**Tamaño máximo de archivo (MB)** se aplica a un archivo, no al total de transferencia. El navegador rechaza uno seleccionado demasiado grande antes de subir; la API vuelve a comprobar antes de guardar.

**Máx. archivos** cuenta subidas completadas en toda la solicitud. La página resta subidas previas y muestra plazas restantes. Al agotarlas, cierra la zona de soltar archivos e indica que está llena.

**Caduca** guarda el plazo desde la creación o edición. Después deja de aceptar archivos. **Nunca** quita ese plazo de solicitud, pero siguen revocación, almacenamiento y controles.

## Carpetas por remitente y destino

Con carpetas por remitente, usa nombre escrito, correo de invitación verificado, correo escrito, carpeta soltada o código generado. Si dos eligen el mismo nombre, el código distingue sus carpetas.

Elegir carpeta sigue límites del espacio de trabajo. Un miembro limitado solo apunta a su rama. No permite bloqueo completo aunque el creador desbloqueara temporalmente en su sesión.

## Resultado esperado

La página indica reglas activas. Los archivos aceptados se pueden preparar y enviar. Antes de transferir se marcan las extensiones no admitidas, el exceso de tamaño, los archivos vacíos y los que superan las plazas. Los completados llegan al destino, por remitente si se activó.

## Límites y edición

- Campos avanzados vacíos no añaden restricción propia de ese campo.
- Cero quita límite de tamaño o cantidad al editar con controles actuales; API rechaza negativos y no finitos.
- Editar afecta a envíos posteriores: no cambia ni borra recibidos.
- No reserva almacenamiento: otra subida o política del espacio de trabajo puede gastar capacidad antes de finalizar.

## Solución de problemas

**Un archivo válido se marca no aceptado.** Compara extensión final con etiquetas. Exporta al formato aceptado, no solo renombres.

**Todas las plazas llenas.** Revisa subidas completadas en los detalles. Aumenta **Máx. archivos** o crea otra para más envíos.

**El archivo cumple solicitud, pero falla.** Revisa almacenamiento del espacio de trabajo, bloqueo de carpetas y estado del servicio. Tamaño de solicitud solo es un control de subida.

**No permite destino.** Confirma que la carpeta exista, sea visible a tu rol y no tenga bloqueo completo. Elige otra accesible si hace falta.

## Preguntas frecuentes

### ¿Máx. archivos es por remitente?

No. Cuenta archivos completados de todos los remitentes de la solicitud.

### ¿El tamaño máximo de archivo es de todo el lote?

No. Se aplica a cada archivo por separado.

### ¿Puedo cambiar límites tras enviar enlace?

Sí, mientras puedas gestionar la solicitud. Prueba la misma URL tras guardar: las nuevas subidas usan las reglas actualizadas.

## Guías relacionadas

- [Solicitudes de archivos](/sharing/file-request)
- [Añade contraseña a solicitud](/sharing/request-password)
- [Invita y sigue remitentes](/sharing/request-recipients)
- [Completa una subida de solicitud](/sharing/request-upload)
- [Comprende uso de almacenamiento](/uploading/storage-usage)
