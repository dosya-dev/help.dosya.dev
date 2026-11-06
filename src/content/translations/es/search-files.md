---
{
  "articleId": "hc-search-files",
  "locale": "es",
  "revision": 1,
  "title": "Busca archivos en el espacio de trabajo correcto",
  "summary": "Busca nombres de archivos y carpetas desde Archivos en el espacio de trabajo y la vista activos. Si falta un elemento, borra o ajusta los filtros.",
  "category": "files",
  "articleSlug": "search-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificados la página inglesa actual de Archivos y el código web/API el 2026-10-14. La captura local aislada usa datos controlados de la API actual y confirma una búsqueda de roadmap en Acme Studio. Código y pruebas confirmaron consulta por nombre tras una pausa, ámbito de espacio de trabajo/carpeta/filtro/grupo, reinicio en primera página, coincidencia sin distinguir mayúsculas, porcentajes y guiones bajos literales, y controles de visibilidad por ocultación, bloqueo y rol. No se observaron ni se afirman indexación de contenido o resultados entre espacios. Se añadió un mapa de interfaz con los controles verificados. Revisión visual y de texto repetido respecto a las instrucciones y la captura de esta guía; migración: apps/help/scripts/rewrite-task-copy.mjs. No cambiaron el comportamiento ni las imágenes.",
  "related": [
    "hc-organize-files",
    "hc-move-rename",
    "hc-navigate-web-app",
    "hc-contact-support"
  ],
  "keywords": [
    "buscar archivos",
    "encontrar archivo",
    "nombre de archivo",
    "búsqueda de carpetas",
    "búsqueda en espacio de trabajo",
    "ámbito de búsqueda",
    "resultado de búsqueda ausente",
    "filtros"
  ],
  "sourceRevision": 3,
  "sourceHash": "2d2d6ba1427089ba692e97530e5dd5c82b6f6d6fc0adeb353307cf465f75302e"
}
---
Abre **Archivos** en el espacio de trabajo donde debería estar el elemento y usa el campo pequeño **Buscar archivos…** de la barra de Archivos. Busca nombres de archivos y carpetas en la vista actual; no contenido ni todos los espacios de trabajo juntos.

El campo grande de la cabecera busca destinos más amplios de la aplicación, como ajustes, integraciones y ayuda. Usa el de la barra de Archivos para acotar la lista de la página.

<figure class="help-screenshot"><a href="/screenshots/file-search-scope-map-2026-10-14.webp"><img src="/screenshots/file-search-scope-map-2026-10-14.webp" alt="Mapa de cuatro pasos: espacio de trabajo, vista de Archivos, consulta por nombre y comprobación del resultado." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mapa de interfaz: elige el espacio de trabajo y la vista de Archivos antes de buscar por nombre. <a href="/screenshots/file-search-scope-map-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Confirma el espacio de trabajo en el selector superior izquierdo.
- Revisa la ruta de carpetas y la selección lateral. La carpeta, el filtro de tipo o el grupo determinan la vista que acota la búsqueda.
- Empieza por una parte distintiva del nombre, no por una ruta completa supuesta.
- Otro miembro puede tener acceso a elementos que tú no ves. Los resultados respetan el rol, la ocultación y los bloqueos de carpetas.
- Si puede haberse eliminado, busca en la vista **Eliminado** adecuada solo si tu rol permite acceder.

## Pasos: busca en la vista actual de Archivos

1. Abre **Archivos**.
2. Elige el espacio de trabajo correcto.
3. Para buscar en la raíz, pulsa el icono de inicio y **Todos**. Para una carpeta, tipo o grupo concretos, abre primero esa vista.
4. Escribe parte del nombre del archivo o carpeta en **Buscar archivos…**. dosya espera una breve pausa y empieza por la primera página de coincidencias.
5. Revisa las filas y compara el nombre, el tipo, el tamaño, la fecha y el origen, cuando aparezcan esas columnas.
6. Abre el resultado para comprobar que sea el elemento previsto.
7. Vacía la búsqueda para recuperar la vista actual de carpeta o filtro.

<figure class="help-screenshot">
  <a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Archivos de dosya en el espacio de trabajo Acme Studio: roadmap en Buscar archivos y Q4 product roadmap.pdf como única fila coincidente." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>La búsqueda de la barra de Archivos acota la vista activa por nombre. El espacio de trabajo sigue siendo Acme Studio y solo aparece el PDF roadmap coincidente. <a href="/screenshots/search-files-results-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: amplía una búsqueda sin resultados

1. Vacía la búsqueda.
2. Pulsa el icono de inicio para volver a la raíz del espacio de trabajo actual.
3. Elige **Todos** si está seleccionado **Documentos**, **Vídeos**, **Imágenes**, **Compartido**, **Oculto**, **Eliminado** o un grupo.
4. Busca una parte más corta y distintiva del nombre. Las coincidencias no distinguen mayúsculas y minúsculas.
5. Abre las carpetas probables y repite la búsqueda si el elemento no está en la raíz.
6. Cambia de espacio solo si el elemento pertenece a otro y repite allí la búsqueda.
7. Si otro miembro lo ve y tú no, pide al propietario del espacio que revise tu rol, las restricciones de acceso a carpetas, las reglas de ocultación y el bloqueo de carpeta.

## Resultado esperado

La lista muestra archivos y carpetas cuyo nombre coincide con la consulta dentro de la vista activa. Vaciar la consulta recupera esa vista sin cambiar de espacio de trabajo.

Abrir un resultado abre el elemento existente. Buscar no lo copia, mueve ni cambia sus permisos.

## Límites de búsqueda y visibilidad

- Se busca en el espacio de trabajo activo; para ver resultados de otro, cambia a él.
- La carpeta actual limita la lista a esa carpeta. Vuelve al inicio o abre otra si el elemento está en otro lugar.
- Los filtros de tipo, grupos y vistas de Eliminado y Oculto conservan su ámbito durante la consulta por nombre.
- Se buscan nombres guardados de archivos y carpetas. Esta guía no afirma que se busque texto completo en PDF, documentos, archivos comprimidos, imágenes ni metadatos multimedia.
- Los elementos ocultos o inaccesibles mantienen sus restricciones. Buscar no permite eludir roles, restricciones de carpeta ni bloqueos.
- `%` y `_` se tratan como caracteres literales del nombre, no como comodines.
- Cambiar la consulta vuelve a la primera página para que una página anterior no oculte las primeras coincidencias.

## Solución de problemas

**Ningún archivo coincide con tu búsqueda.** Vacía el campo, pulsa inicio y **Todos** y busca una parte más corta del nombre. Comprueba si estabas en una carpeta, grupo o filtro de tipo.

**El archivo aparece en un espacio de trabajo, pero no en otro.** Sus contenidos son independientes. Cambia al espacio al que pertenece el archivo; cambiar de contexto no lo mueve.

**Un compañero encuentra el archivo y tú no.** Compara primero el espacio de trabajo y la carpeta exactos. Después pide al propietario que revise el acceso, la ocultación, el bloqueo y cualquier rol limitado a una carpeta.

**Encuentra el nombre, pero no palabras del documento.** Esta búsqueda de Archivos usa nombres. Abre una vista previa compatible y usa sus controles internos, o descarga el archivo y búscalo con una aplicación local adecuada.

**La lista parece demasiado limitada.** Sal de la vista activa de Documentos, Vídeos, Imágenes, Compartido, Oculto o Eliminado, o del grupo activo, y repite la búsqueda.

**Un archivo renombrado ya no coincide con la consulta antigua.** Busca su nombre guardado actual. Renombrarlo cambia lo que indexa y muestra la búsqueda por nombre.

## Preguntas frecuentes

### ¿Puedo buscar archivos en otro espacio de trabajo?

Sí, tras cambiar a ese espacio de trabajo. Archivos busca en un único espacio activo cada vez.

### ¿Archivos busca dentro de los documentos?

Este flujo busca nombres de archivos y carpetas. No afirma que se indexe el texto completo del contenido de los documentos.

### ¿Por qué falta un archivo si conozco su nombre?

Suele deberse a otro espacio de trabajo o carpeta, un filtro o grupo activo, el estado Eliminado/Oculto o restricciones de acceso. Amplía la vista en ese orden antes de pedir ayuda.

## Guías relacionadas

- [Organiza archivos con carpetas, favoritos y grupos](/files/organize-files)
- [Mueve y renombra archivos o carpetas](/files/move-and-rename)
- [Navega por la aplicación web](/account/navigate-web-app)
- [Contacta con soporte con información útil](/troubleshooting/contact-support)
