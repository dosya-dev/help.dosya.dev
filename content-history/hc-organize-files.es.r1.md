---
{
  "articleId": "hc-organize-files",
  "locale": "es",
  "revision": 1,
  "title": "Organiza archivos con carpetas, favoritos y grupos",
  "summary": "Usa carpetas para ubicación, favoritos para acceso rápido y grupos personales para reunir archivos y carpetas relacionados sin moverlos.",
  "category": "files",
  "articleSlug": "organize-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificados página inglesa Archivos y código web/API actuales el 2026-10-12. Capturas con espacio de trabajo local aislado de propietario, datos controlados de API actual y archivos ficticios. Confirmados crear carpeta, favoritos de archivos, grupos personales, añadir archivo/carpeta, recuentos y contenidos desplegados y que borrar grupo solo borra grupo. No se crearon, borraron ni reorganizaron datos por servicio de producción. Imagen y texto repetido revisados con instrucciones de esta guía y tema de captura; migración: apps/help/scripts/rewrite-task-copy.mjs. Sin cambios de comportamiento ni imágenes.",
  "related": [
    "hc-move-rename",
    "hc-search-files",
    "hc-navigate-web-app",
    "hc-upload-files"
  ],
  "keywords": [
    "organizar archivos",
    "carpetas",
    "favoritos",
    "marcar como favorito",
    "grupos",
    "añadir al grupo",
    "acceso rápido",
    "ubicación de archivo"
  ],
  "sourceRevision": 2,
  "sourceHash": "d5ae3eec0d96cecd3370f378b959fbc7a1c64561e56ab5334177e5a5a96c7688"
}
---
En el espacio de trabajo previsto, abre **Archivos** y elige la organización adecuada. Una carpeta fija la ubicación; un favorito da acceso rápido a un archivo; un grupo reúne archivos y carpetas de distintas ubicaciones sin mover ni copiar.

## Antes de empezar

- Confirma el espacio de trabajo en el selector superior izquierdo. Carpetas, favoritos y grupos de página pertenecen a ese contexto.
- Aprende con muestras no confidenciales.
- Para crear ubicación, tu rol debe permitir carpetas: acciones dependen de permisos.
- Decide si quieres cambiar la ubicación de almacenamiento o solo crear un acceso. Carpeta para ubicación; favorito o grupo para acceso rápido.
- Usa nombres cortos y distinguibles en barra lateral.

## Elige cómo organizar

| Opción | Qué cambia | Uso |
| --- | --- | --- |
| Carpeta | Ubicación en jerarquía del espacio de trabajo | Estructura de proyecto, límites de propiedad y rutas previsibles |
| Favorito | Acceso a archivo en **Favoritos** de tu cuenta | Lo abres a menudo |
| Grupo | Reúne archivos y carpetas personales sin cambiar ubicación | Tarea o proyecto entre varias carpetas |

<figure class="help-screenshot">
  <a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Archivos de dosya con tres carpetas, Brand guidelines marcado y grupo Q4 Launch desplegado en barra lateral." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Carpetas en lista principal. Barra lateral con favorito y grupo desplegado que reúne carpeta y archivo del espacio de trabajo. Nombres y datos locales ficticios. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: crea una carpeta

1. Ve a la ubicación de la carpeta nueva. El icono de inicio vuelve a la raíz del espacio de trabajo.
2. Pulsa **Crear carpeta**.
3. Escribe el nombre o la ruta como `Projects/Q4/Designs` para carpetas anidadas.
4. Pulsa **Crear** y espera verla.
5. Mueve elementos existentes o sube nuevos con la carpeta abierta.

Una carpeta cambia la ruta real de lo que metas dentro. Mover después es otra acción.

## Pasos: añade o quita un favorito

1. Busca el archivo en Archivos.
2. Haz clic derecho en la fila o abre el menú de tres puntos.
3. Pulsa **Añadir a favoritos**.
4. Confirma la entrada en **Favoritos** lateral y estrella junto al nombre.
5. Abre favorito para acceder rápido.
6. Quita con **Quitar de favoritos** en menú o control junto a entrada lateral.

Quitar un favorito no borra, mueve ni renombra el archivo. El menú web actual los ofrece para archivos: usa un grupo para acceder a una carpeta.

## Pasos: crea y llena un grupo

1. En **Grupos** de la barra Archivos, pulsa **+**.
2. Pon nombre y color. El color distingue, no controla acceso.
3. Pulsa **Crear grupo**.

<figure class="help-screenshot">
  <a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Nuevo grupo con nombre Client handoff y fila de colores elegibles." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Pon nombre al grupo y elige su color lateral. Es un organizador personal: no concede acceso a contenido. <a href="/screenshots/organize-create-group-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

4. Busca el archivo o la carpeta.
5. Clic derecho o menú de tres puntos: **Añadir al grupo**.
6. Elige el grupo. Repite con otros, aunque estén en distintas carpetas del espacio de trabajo.
7. Pulsa el nombre lateral para abrir la vista plana Archivos. La flecha junto al grupo despliega el contenido en la barra.

<figure class="help-screenshot">
  <a href="/screenshots/organize-add-to-group-2026-10-12.webp"><img src="/screenshots/organize-add-to-group-2026-10-12.webp" alt="Añadir al grupo para Budget forecast.xlsx con Q4 Launch disponible." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Elige grupo que referencie el elemento. Añadir hoja de cálculo a Q4 Launch no la mueve de carpeta. <a href="/screenshots/organize-add-to-group-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Las carpetas muestran la jerarquía del espacio de trabajo en la lista principal Archivos. Favoritos van bajo **Favoritos**; grupos, bajo **Grupos**, con cantidad y desplegable de archivos/carpetas reunidos.

Abrir un grupo da vista plana de sus elementos. Conservan carpetas originales y cada entrada hace referencia al original, no a una segunda copia almacenada.

## Límites y permisos

- Favoritos y grupos son personales. No cambian permisos de otro miembro ni revelan algo sin acceso previo.
- Añadir a grupo no duplica bytes ni consume almacenamiento otra vez.
- Borrar un grupo quita el grupo y sus accesos; archivos y carpetas siguen donde estaban.
- Un oculto o dentro de carpeta que ya no abres puede desaparecer de favoritos o grupos hasta recuperar visibilidad.
- Un grupo es una colección plana, no un destino. Subir o crear carpeta desde su vista sigue flujo de app y añade resultado al grupo.
- Nombre de grupo: hasta 100 caracteres. Nombres/rutas de carpeta tienen reglas propias.

## Solución de problemas

**No hay Añadir a favoritos.** Abre el menú de un archivo activo en Archivos web. Solo ofrece favoritos de archivos; para una carpeta usa un grupo.

**Lista de grupos vacía.** Crea con **+** y reabre **Añadir al grupo** del archivo o carpeta.

**No se movió.** Añadir favorito o grupo no mueve. Usa **Mover a…** para cambiar carpeta real.

**Desapareció favorito o elemento de grupo.** Revisa espacio de trabajo y acceso al original. Un acceso organizativo no revela ocultos, borrados, bloqueados ni restringidos por permiso.

**Borrar grupo no borró archivos.** Es intencionado: contiene referencias. Borra o mueve originales desde Archivos si eso quieres.

**Barra estrecha u oculta.** En ordenador, amplía barra Archivos con flecha. En pequeño, usa navegación y menús disponibles: puede situar herramientas tras navegación compacta.

## Preguntas frecuentes

### ¿Añadir un archivo a grupo lo mueve?

No. Sigue en la carpeta original; el grupo añade una referencia personal al mismo elemento.

### ¿Un favorito crea otra copia?

No. Un favorito es un acceso al archivo existente sin más almacenamiento.

### ¿Un grupo admite archivos y carpetas?

Sí. Añade cada archivo o carpeta desde el menú. La vista de grupo los reúne sin sustituir la jerarquía de carpetas.

## Guías relacionadas

- [Mueve y renombra archivos o carpetas](/files/move-and-rename)
- [Busca en espacio de trabajo correcto](/files/search-files)
- [Navega por la web](/account/navigate-web-app)
- [Sube archivos y carpetas en web](/uploading/files-and-folders)
