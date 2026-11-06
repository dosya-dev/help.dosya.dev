---
{
  "articleId": "hc-navigate-web-app",
  "locale": "es",
  "revision": 1,
  "title": "Oriéntate en la app web",
  "summary": "Usa el selector de espacios de trabajo, la barra lateral y la búsqueda para acceder a archivos, subidas, uso compartido, equipo, integraciones y ajustes de dosya.",
  "category": "account",
  "articleSlug": "navigate-web-app",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente en la app web en inglés el 12/10/2026 con una cuenta aislada de propietario y dos espacios de trabajo de ejemplo. La captura confirmó el panel inicial cargado, búsqueda global, entradas Panel, Archivos, Subidas, Compartido, Vault, Equipo, Integraciones y Ajustes, indicador de almacenamiento, nombre del espacio de trabajo activo y acciones del selector. Se comprobó la interfaz en un área visible de escritorio de 1160 por 900. Los menús con restricciones de rol y de pantallas móviles estrechas se confirmaron en código actual y pruebas de permisos existentes, sin nuevas capturas para esta guía. Se revisaron imagen y texto repetido frente a las instrucciones y el tema de la captura de esta guía. Migración: apps/help/scripts/rewrite-task-copy.mjs. Sin cambios en comportamiento ni imágenes del producto.",
  "related": [
    "hc-upload-files",
    "hc-create-link",
    "hc-file-request",
    "hc-invite-team"
  ],
  "keywords": [
    "navegación por la app web",
    "panel",
    "Archivos y Subidas",
    "selector de espacios de trabajo",
    "buscar archivos",
    "barra lateral",
    "ajustes"
  ],
  "sourceRevision": 2,
  "sourceHash": "5636f6a15f40321d783ae7b7703a194c7b4d17a77b0e71b53c3853505ab89724"
}
---
La app web de dosya muestra el espacio de trabajo activo arriba a la izquierda, destinos habituales en la barra lateral izquierda y la búsqueda en la parte superior. Revisa el nombre antes de subir, compartir o cambiar ajustes: cada espacio de trabajo tiene sus archivos, miembros, integraciones y políticas.

El menú puede variar según tu rol. Un propietario suele ver todos los destinos del espacio de trabajo. Un rol personalizado o una pertenencia limitada a una carpeta puede ocultar páginas o mostrar solo contenido accesible a ese rol.

## Antes de empezar

- Inicia sesión en [app.dosya.dev](https://app.dosya.dev/) desde un navegador actual.
- Si perteneces a varios espacios de trabajo, identifica cuál contiene el archivo o equipo que quieres gestionar.
- Termina u omite el recorrido de bienvenida si tapa el panel. Puedes usar la barra lateral mientras un espacio de trabajo vacío muestra su pantalla de primera subida.
- Usa las etiquetas que veas en tu cuenta. Pregunta al propietario si una guía cita una página que tu rol no muestra.

## Pasos para navegar por la app web

1. Lee el nombre del espacio de trabajo sobre la barra lateral y cambia si no es el destino previsto.
2. Elige la página para tu tarea: **Subidas** para transferir, **Archivos** para copias completadas y **Compartido** para actividad de uso compartido existente.
3. Usa la búsqueda superior si sabes el nombre del archivo o carpeta, pero no dónde está.
4. Revisa de nuevo el título y el espacio de trabajo activo antes de crear, mover, compartir o borrar nada.
5. Usa el control de perfil para la seguridad de la cuenta y **Ajustes** en la barra lateral para los ajustes del espacio de trabajo.

## Interpreta la pantalla principal

<figure class="help-screenshot">
  <a href="/screenshots/web-app-navigation-2026-10-12.webp"><img src="/screenshots/web-app-navigation-2026-10-12.webp" alt="Panel inicial de dosya cargado con el espacio de trabajo activo, barra lateral de escritorio, búsqueda global y opciones de primera subida." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>El espacio de trabajo activo aparece sobre la barra lateral. Un espacio de trabajo vacío abre el panel inicial con opciones de subida, importación y conexión. <a href="/screenshots/web-app-navigation-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

Usa cada zona para la tarea correspondiente:

| Zona | Para qué sirve |
| --- | --- |
| **Panel** | Vista general del espacio de trabajo. Si está vacío, ofrece primeras subidas e importaciones. Si ya tiene uso, muestra almacenamiento y actividad reciente. |
| **Archivos** | Explora archivos y carpetas completados en la nube. Renombra, mueve, previsualiza, descarga y organiza si tu rol lo permite. |
| **Subidas** | Inicia una subida de archivo o carpeta y sigue su progreso. Puede aparecer aquí antes de completarse y estar en Archivos solo al completarse. |
| **Compartido** | Revisa enlaces y otra actividad de uso compartido disponible para tu cuenta. Crea enlaces con los controles del archivo o carpeta. |
| **Vault** | Abre contenido cifrado de Vault. Tiene sus propios procesos de desbloqueo y recuperación, aparte de los archivos normales del espacio de trabajo. |
| **Equipo** | Revisa miembros, invitaciones y roles del espacio de trabajo activo. Puede ocultarse si tu rol no tiene acceso al equipo. |
| **Integraciones** | Conecta importaciones, automatizaciones y clientes de archivos compatibles del espacio de trabajo activo o la cuenta. |
| **Ajustes** | Gestiona datos y políticas del espacio de trabajo activo que tu rol pueda cambiar. El menú del perfil ofrece controles de perfil y seguridad de toda la cuenta. |

El indicador de almacenamiento al pie de la barra lateral corresponde al espacio de trabajo activo. Ayuda a entender por qué falla una subida en un espacio de trabajo y otro aún tiene capacidad.

## Archivos y Subidas son distintos

Usa **Subidas** para iniciar y seguir una transferencia. Usa **Archivos** para trabajar con la copia que llegó correctamente a dosya.

Un archivo grande puede figurar en la cola como pendiente, en subida o con error sin aparecer como archivo completado. Al completarse, abre **Archivos** y confirma el nombre, el tamaño y el destino. La barra de progreso por sí sola no prueba que la copia final en la nube esté lista.

Consulta el proceso completo en [Sube archivos y carpetas](/uploading/files-and-folders).

## Cambia de espacio de trabajo con seguridad

1. Elige el nombre del espacio de trabajo en lo alto de la barra lateral.
2. Revisa **Tus espacios de trabajo**. Una marca señala el actual. Cada fila muestra el nombre y el almacenamiento disponible si se conoce.
3. Elige el espacio de trabajo previsto. dosya vuelve a su panel mientras carga sus datos.
4. Confirma el nombre nuevo sobre la barra lateral antes de subir, compartir o abrir Ajustes.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-switcher-navigation-2026-10-12.webp"><img src="/screenshots/workspace-switcher-navigation-2026-10-12.webp" alt="Selector con dos espacios de trabajo de ejemplo y una marca junto al espacio de trabajo activo Onboarding samples." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>La marca identifica el espacio de trabajo activo. <strong>Panel de espacios de trabajo</strong> gestiona pertenencias a nivel de cuenta. <strong>Crear espacio de trabajo</strong> abre el proceso de creación. <a href="/screenshots/workspace-switcher-navigation-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

Cambiar de espacio de trabajo no mueve ni copia archivos. Si falta uno tras el cambio, vuelve al espacio de trabajo anterior y revisa su página Archivos antes de darlo por borrado.

## Búsqueda y controles de perfil

Usa la búsqueda superior para buscar archivos y carpetas disponibles para tu cuenta en el contexto actual. No revela contenido que tu rol del espacio de trabajo o tu restricción de carpeta no permitan.

El control de perfil de la esquina superior derecha abre acciones de toda la cuenta: perfil, seguridad y cerrar sesión. Los Ajustes de la barra lateral afectan al espacio de trabajo seleccionado. Los de perfil y seguridad afectan a la cuenta en la que has iniciado sesión. Comprueba dónde estás antes de cambiar nombres, sesiones o políticas.

## Límites de navegación en pantallas estrechas

En un navegador del tamaño de un móvil, abre el control de navegación para ver los mismos destinos principales. La barra lateral puede reducirse a iconos con un ancho intermedio. Confirma dónde estás con el título y el nombre del espacio de trabajo activo tras abrir un enlace.

Con teclado, recorre enlaces y botones con Tab y actívalos con Enter o Espacio. El atajo de búsqueda aparece dentro del campo en navegadores de escritorio compatibles.

## Resultado esperado

El nombre del espacio de trabajo previsto sigue visible, cada entrada lateral abre su página y la búsqueda solo devuelve elementos disponibles para ese espacio de trabajo y rol. Las subidas completadas aparecen en Archivos. Cambiar de espacio de trabajo actualiza el árbol visible sin mover datos.

## Solución de problemas

**Falta una entrada de esta guía.** Tu rol puede no permitir esa página. Confirma el espacio de trabajo activo y pregunta al propietario qué rol o restricción de carpeta se aplica. Vault e Integraciones también pueden depender de la cuenta o del plan.

**Faltan archivos tras cambiar de espacio de trabajo.** Lee el nombre sobre la barra lateral. Cambiar de espacio de trabajo activa otro, sin combinar sus listas de archivos.

**El panel está vacío.** Un espacio de trabajo nuevo o vacío muestra a propósito la pantalla de primera subida. Sube una muestra inocua, importa desde un servicio conectado, pega una URL compatible o conecta un cliente.

**Ves la subida, pero no el archivo.** Abre Subidas, espera a que termine o revisa el error. Luego comprueba el destino correcto en Archivos.

**La búsqueda no encuentra un elemento.** Confirma el espacio de trabajo activo, prueba el nombre exacto y explora la carpeta prevista. Si tu acceso está limitado a una carpeta, solo ves la rama permitida.

**La página sigue cargando.** Revisa el [estado de dosya](https://status.dosya.dev/), recarga una vez y prueba otra página. Si el problema persiste, contacta con soporte privado e indica la página, la hora, el navegador y el error visible. No incluyas contraseñas ni enlaces privados para compartir.

## Preguntas frecuentes

### ¿Cambiar de espacio de trabajo mueve mis archivos?

No. Cambia el espacio de trabajo que muestra la app web. Los archivos siguen en su espacio de trabajo original.

### ¿Por qué otro miembro ve más entradas?

El acceso a las páginas depende del rol y las restricciones de carpeta. Los propietarios y administradores pueden ver controles distintos a los de lectores o roles personalizados.

### ¿Dónde gestiono mi cuenta en lugar del espacio de trabajo?

Usa el control de perfil superior derecho para tareas de perfil y seguridad de toda la cuenta. Usa **Ajustes** en la barra lateral para el espacio de trabajo activo.

### ¿Dónde creo un enlace para compartir?

Abre el archivo o carpeta en **Archivos** y usa su acción para compartir. Consulta [Crea un enlace para compartir](/sharing/create-link) o [Comparte una carpeta con un enlace](/sharing/folder-link).

## Guías relacionadas

- [Sube archivos y carpetas](/uploading/files-and-folders)
- [Crea un enlace para compartir](/sharing/create-link)
- [Solicitudes de archivos](/sharing/file-request)
- [Invita a personas a un espacio de trabajo](/workspaces/invite-team)
