---
{
  "articleId": "hc-share-download-control",
  "locale": "es",
  "revision": 1,
  "title": "Elige el acceso de descarga de un enlace",
  "summary": "Elige descarga normal, Solo lectura o límite de descargas al crear un enlace de dosya y prueba después el resultado para el destinatario.",
  "category": "sharing",
  "articleSlug": "share-download-control",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisados el diálogo web Compartir, Solo lectura, límite de descargas, lista Compartido, panel de estadísticas, aplicación de descargas al destinatario y API de creación con código local y pruebas el 2026-10-14. La web no edita enlaces existentes: cambiar política exige revocar y sustituir. La captura usa archivo de muestra aislado. Corrección concreta el 2026-10-23 con apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/pages/api/share/[token]/download-all.ts y src/components/share/ShareShell.astro: campos de creación de conjuntos y entrega ZIP actuales. Se matizó la política general para no prometer controles ignorados en conjuntos ni derivados de imagen universales. Fecha de revisión completa y capturas conservan ámbito original. No se compartió en producción.",
  "related": [
    "hc-create-link",
    "hc-share-disable-downloads",
    "hc-share-preflight-private-window"
  ],
  "keywords": [
    "control de descarga de archivos compartidos",
    "enlace compartido de solo lectura",
    "limitar descargas de archivos",
    "compartir archivos sin descarga",
    "compartir archivos seguros en la nube"
  ],
  "sourceRevision": 3,
  "sourceHash": "e33aa68d870f36455ba4ccd67b1e16b88b925364e9b3fb610c52a4a04288ece4"
}
---
Elige cómo recibe el destinatario un archivo o carpeta. Fija la política de descarga antes de generar el enlace y prueba la página final. La web actual no edita la política de un enlace activo: cambiarla exige una URL nueva.

## Antes de empezar

- Confirma espacio de trabajo y archivo o carpeta exactos. Estos controles de creación no se aplican a conjuntos: su punto de conexión ignora solo lectura y límite de descargas. Usa un enlace de archivo o carpeta, o edita el conjunto creado en el móvil y verifica los controles guardados antes de entregarlo.
- Decide si necesita el original, vista previa o número limitado de descargas.
- Prueba una política nueva con contenido no confidencial.
- No incluyas contraseñas ni URL sin publicar en capturas o mensajes a soporte.

## Elige el control adecuado

| Ajuste | Qué recibe el destinatario | Cuándo usarlo |
| --- | --- | --- |
| Enlace normal | Puede usar los controles de descarga disponibles. | Necesita copia local original. |
| **Solo lectura** | Abre contenido compatible sin botón de descarga. Depende del formato: los decodificadores compatibles reducen imágenes; algunos formatos sirven los bytes originales en línea. | Basta revisar y no quieres que dosya ofrezca descargar el original. |
| **Límite de descargas** | Descarga hasta alcanzar el número entero fijado. | Un número de sesiones lógicas de entrega de bytes debe cerrar la entrega; vistas previas aptas también pueden consumir plaza. |

Puedes combinar el límite con otros ajustes de creación. No elijas **Solo lectura** si esperas que el destinatario descargue el original.

## Pasos: fija descargas de un enlace nuevo

1. En **Archivos**, confirma el espacio de trabajo y selecciona el archivo o la carpeta exactos.
2. Elige **Compartir** y **Mediante enlace** o **Por correo**.
3. Fija caducidad y destinatarios concretos necesarios.
4. Abre **Opciones avanzadas**.
5. Para solo vista previa, marca **Solo lectura**. La explicación debe indicar que no hay botón de descarga y que lo visible aún puede capturarse.
6. Para permitir descargas con número fijo, deja **Solo lectura** desactivado e introduce un entero de al menos 1 en **Límite de descargas**. Si queda vacío, no se configura ningún límite.
7. Revisa ajustes de contraseña, metadatos, título y mensaje; genera o envía el enlace.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp"><img src="/screenshots/share-password-2026-10-10.webp" alt="Diálogo Compartir de dosya con Opciones avanzadas desplegadas, Contraseña y casilla Solo lectura antes de generar enlace." width="454" height="748" loading="lazy" decoding="async" /></a>
  <figcaption>Despliega <strong>Opciones avanzadas</strong> antes de generar. Marca <strong>Solo lectura</strong> para omitir el botón de descarga del destinatario. <a href="/screenshots/share-password-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Prueba la experiencia de destinatario

1. Abre el enlace final en una ventana privada sin sesión de propietario.
2. Supera contraseña o verificación de destinatario si se piden.
3. Con **Solo lectura**, confirma que abre sin botón de descarga.
4. Prueba un enlace limitado solo con contenido inocuo y si puedes consumir un uso. Confirma la descarga y revisa estadísticas.
5. Vuelve a **Compartido**, abre el enlace exacto y revisa **Controles del enlace** a la derecha. Debe indicar **Descargas: Solo lectura** o **Descargas: Permitido**, según corresponda.

## Resultado esperado

El enlace abre al destinatario previsto y sigue la política de creación. El modo de solo lectura omite la descarga; un enlace permitido sirve el archivo hasta el límite configurado, si lo hay. El detalle informa del estado de descarga correspondiente.

## Cambia un enlace existente

La web guarda la política de descarga al crear el enlace. Para cambiar uno activo:

1. Abre **Compartido → Míos** e identifica el enlace por recurso, fecha de creación y URL.
2. Anota los controles que debas conservar: destinatarios, contraseña, caducidad, quitar metadatos, límite de descargas y título.
3. Revoca el antiguo.
4. Crea otro del original con nueva política y controles necesarios.
5. Prueba ambas URL. La antigua debe indicar no disponible o revocada; la nueva, el comportamiento previsto.
6. Envía la nueva URL y avisa de que se retiró la anterior.

## Límites y detalles importantes

- **Solo lectura** quita las vías de descarga de dosya compatibles. No impide capturas, fotos, grabar pantalla ni copiar información visible a mano.
- El límite cuenta sesiones lógicas de entrega de bytes, incluidas vistas previas aptas; no prueba que se haya guardado un archivo local completo. Tu prueba como destinatario puede consumir usos.
- Vistas previas y formatos compatibles varían por navegador. Si no se previsualiza un formato, solo lectura puede resultar menos útil.
- Revocar y sustituir cambia URL: marcadores y mensajes antiguos no se actualizan solos.
- Política del espacio de trabajo, bloqueos, caducidad, destinatarios y plan pueden imponer más controles.

## Solución de problemas

**No aparece Solo lectura.** Crea un enlace nuevo en la web actual y despliega **Opciones avanzadas**. Si sigue sin aparecer, revisa rol y política del espacio de trabajo.

**El destinatario aún ve el botón de descarga Download.** Comprueba que abrió la URL nueva. Abre el enlace desde **Compartido** y confirma **Descargas**.

**La descarga se agotó antes de lo previsto.** Revisa límite y estadísticas. Pruebas del propietario o actividad repetida pueden haber gastado usos.

**No se previsualiza el archivo.** Prueba un enlace inocuo del mismo formato. Si no es compatible, elige una entrega acorde a lo que necesita el destinatario sin prometer revisión en solo lectura.

## Guías relacionadas

- [Crea un enlace para compartir](/sharing/create-link)
- [Desactiva descargas de un enlace existente](/sharing/share-disable-downloads)
- [Prueba un enlace en ventana privada](/sharing/share-preflight-private-window)
