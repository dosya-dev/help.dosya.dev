---
{
  "articleId": "hc-workspace-folder-access",
  "locale": "es",
  "revision": 1,
  "title": "Limita a un miembro del espacio de trabajo a una carpeta",
  "summary": "Limita a un miembro a una carpeta y su contenido en la aplicación web, la sincronización de escritorio, WebDAV y la pasarela S3.",
  "category": "workspaces",
  "articleSlug": "folder-access",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisados el diálogo actual de acceso a carpetas de Equipo y el comportamiento de la carpeta de referencia del servidor con la web local, la API y sus pruebas el 12/10/2026. Los datos de captura están aislados. No se limitó a ningún miembro en producción.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-activity",
    "hc-organize-files"
  ],
  "keywords": [
    "acceso a carpetas",
    "limitar a un miembro",
    "límite de carpeta",
    "acceso del equipo",
    "carpeta WebDAV",
    "carpeta S3"
  ],
  "sourceRevision": 1,
  "sourceHash": "4cbd2afa26302658b79c1bd03fa0c72f0feb90e1f4552e53783f43bb71f7d1a7"
}
---
La restricción a una carpeta limita a un miembro a la carpeta elegida y todo su contenido. Úsala para clientes, colaboradores o equipos de proyecto que deban trabajar en una rama del espacio de trabajo sin ver el resto del árbol de archivos.

Este ajuste se aplica junto al rol del miembro. El rol determina las acciones permitidas y la restricción a una carpeta determina el alcance visible.

## Antes de empezar

- Selecciona el espacio de trabajo correcto y abre **Equipo**.
- Necesitas **Gestionar roles**.
- Debe ser otro miembro que no sea propietario. No puedes limitarte a ti mismo ni al propietario del espacio de trabajo.
- Crea y organiza antes la carpeta de destino. Debe pertenecer al mismo espacio de trabajo y no estar en la papelera.
- Revisa el rol del miembro antes de limitarlo. La restricción no añade permisos para subir, descargar, compartir o eliminar.
- Avisa al miembro antes del cambio, ya que las páginas ajenas al alcance limitado dejarán de estar disponibles.

## Pasos: limita a un miembro a una carpeta

1. Abre **Equipo** y busca al miembro en **Miembros**.
2. En los controles a la derecha de su fila, pulsa el botón de carpeta con la descripción **Configurar acceso a carpetas**.
3. En **Acceso a carpetas**, pulsa **Elegir carpeta…**.
4. Recorre el árbol del espacio de trabajo, elige la carpeta raíz que el miembro deba ver y confirma.
5. Lee **Qué cambia para esa persona**. Confirma que el alcance elegido corresponda al proyecto previsto.
6. Pulsa **Guardar**.
7. Revisa la columna del rol del miembro. Bajo el rol aparece la carpeta elegida en lugar de **Todo el espacio de trabajo**.
8. Pide al miembro que actualice o reconecte su cliente y comprueba que llegue a los archivos previstos.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-folder-access-dialog-2026-10-12.webp">
    <img src="/screenshots/workspace-folder-access-dialog-2026-10-12.webp" alt="Diálogo de acceso a carpetas de dosya para Maya Chen con selector de carpeta y explicación del alcance en la web, WebDAV y la pasarela S3." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Pulsa Elegir carpeta…, elige la raíz del árbol permitido, revisa la explicación del alcance y guarda. <a href="/screenshots/workspace-folder-access-dialog-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Qué cambia para el miembro

Tras guardar, el miembro ve la carpeta elegida y sus descendientes en la aplicación web, la sincronización de escritorio, WebDAV y la pasarela S3. Su panel, los resultados de búsqueda y las vistas de enlaces para compartir se limitan a ese árbol.

Los ajustes del espacio de trabajo, Equipo y el registro de actividad completo siguen sin estar disponibles para el miembro limitado a una carpeta. Así, los datos de administración o auditoría ajenos a la carpeta no permiten ver otras partes del espacio.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-team-overview-2026-10-12.webp">
    <img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Tabla de miembros de dosya con Whole workspace bajo dos roles y Client review bajo un rol personalizado limitado a una carpeta." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Bajo el rol de cada miembro aparece Todo el espacio de trabajo o la carpeta que sirve de referencia para su acceso. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: cambia o elimina la restricción

1. Vuelve a **Equipo** y abre **Acceso a carpetas** para el mismo miembro.
2. Para cambiar el límite, quita la selección actual de carpeta, elige otra y guarda.
3. Para que vea todo el espacio de trabajo, pulsa **Borrar**, deja vacía la selección de carpeta y pulsa **Guardar**.
4. Comprueba que la fila muestre el nombre de la nueva carpeta o **Todo el espacio de trabajo**.
5. Pide al miembro que recargue o reconecte el cliente antes de probar el nuevo alcance.

## Resultado esperado

El miembro puede abrir la carpeta elegida y sus descendientes, según su rol. Los elementos de otras partes del espacio de trabajo no aparecen en las vistas web, de escritorio o de protocolos compatibles.

La fila de Equipo indica el límite y el registro de actividad del espacio de trabajo guarda un cambio de acceso a carpetas para su revisión.

## Límites y comportamiento

- Cada miembro puede tener una restricción a una carpeta raíz, que incluye sus descendientes.
- No se puede limitar al propietario del espacio de trabajo.
- No puedes limitarte a ti mismo, ya que podrías perder el acceso necesario para revertir el cambio.
- La carpeta debe estar activa y pertenecer al mismo espacio de trabajo.
- La restricción no copia ni mueve archivos.
- No concede acciones que el rol del miembro no permita.
- Mover, eliminar o reorganizar la carpeta elegida puede afectar al acceso del miembro. Revísalo tras cambiar la estructura.
- Las claves de API e integraciones existentes siguen sujetas a sus credenciales y condiciones. Comprueba la identidad y el ámbito previstos. No des por hecho que un ajuste del miembro cambia todas las demás credenciales.

## Resolución de problemas

**No aparece el botón de carpeta.** No tienes **Gestionar roles**, es tu propia fila o la persona es el propietario.

**No se puede elegir la carpeta.** Comprueba que sea del espacio de trabajo activo y no esté en la papelera. Restáurala o créala de nuevo antes de elegirla.

**El miembro ve una zona vacía.** Comprueba que Equipo muestre la carpeta prevista, que contenga elementos activos y que el rol del miembro tenga los permisos necesarios sobre páginas y archivos.

**El miembro sigue viendo resultados antiguos.** Pídele que actualice la web y reconecte los clientes de escritorio o protocolos. Las cachés de permisos y pertenencia pueden tardar un poco en actualizarse entre conexiones activas.

**El miembro no puede abrir Equipo, Ajustes o Actividad.** Es lo previsto al limitarlo a una carpeta. Un administrador con acceso a todo el espacio de trabajo debe realizar esas tareas.

## Preguntas frecuentes

### ¿Puedo elegir varias carpetas sin relación?

No. Elige una carpeta superior común o reorganiza el espacio de trabajo para que las carpetas necesarias queden bajo una raíz controlada.

### ¿Puede el miembro limitado crear subcarpetas?

Solo si su rol concede los permisos necesarios de carpetas y subida. Los elementos creados quedan dentro del árbol limitado.

### ¿Borrar la restricción cambia el rol del miembro?

No. Restaura el alcance de todo el espacio de trabajo y conserva el rol asignado.

## Guías relacionadas

- [Elige roles integrados y personalizados del espacio de trabajo](/workspaces/roles)
- [Consulta la actividad y los detalles de auditoría del espacio de trabajo](/workspaces/activity)
- [Organiza archivos con carpetas y grupos](/files/organize-files)
