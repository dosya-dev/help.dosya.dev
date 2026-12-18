---
{
  "articleId": "hc-album-share",
  "locale": "es",
  "revision": 1,
  "title": "Comparte un álbum con tu equipo o mediante un enlace",
  "summary": "Da a los miembros del espacio de trabajo acceso de lector, colaborador o editor a un álbum, o envía un enlace público al álbum con contraseña, caducidad y comentarios.",
  "category": "files",
  "articleSlug": "album-share",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisión local del código el 2026-12-18 frente a apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* y apps/desktop/src/renderer/pages/album/AlbumLayout.tsx. No se probaron en producción la página pública del álbum que ven los visitantes ni la frecuencia de los correos de comentarios.",
  "related": [
    "hc-album-create",
    "hc-password-link",
    "hc-link-expiry",
    "hc-revoke-link"
  ],
  "keywords": [
    "compartir álbum",
    "enlace de álbum",
    "compartir fotos con la familia",
    "permisos del álbum",
    "colaborador de álbum",
    "comentarios en el álbum",
    "revocar enlace de álbum"
  ],
  "sourceRevision": 1,
  "sourceHash": "0547652e9e064569fdc384a0ef71121d3b97e9312cf3c3eb76ec83382a9f4ac3"
}
---
Un álbum se puede compartir de dos formas. Los miembros de tu espacio de trabajo pueden recibir un rol en él y encontrarlo en **Compartido conmigo**. Las personas de fuera del espacio de trabajo pueden abrirlo desde un enlace, si los enlaces están activados en el espacio de trabajo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-share-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-share-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-share-help-workflow-2026-12-18.webp" alt="Cuatro paneles: abrir Compartir en un álbum, elegir miembros y roles, crear un enlace y comprobar quién tiene acceso." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Los miembros ven el álbum dentro de dosya. Un enlace permite verlo a personas de fuera del espacio de trabajo. <a class="workflow-map-full" href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-share-help-workflow-2026-12-18-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Roles para los miembros

- **Lector:** ve el álbum y sus fotos.
- **Colaborador:** además puede añadir fotos y subirlas al álbum.
- **Editor:** además puede cambiarle el nombre, cambiar su tipo, quitar fotos, escribir pies de foto y compartirlo.

Solo el propietario puede eliminar el álbum. Los propietarios y administradores del espacio de trabajo no ven el álbum privado de otro miembro, así que compartirlo es la única forma de enseñárselo.

## Pasos

1. Abre el álbum y selecciona **Compartir**. Tienes que ser su propietario o editor.
2. Activa **Todos en este espacio de trabajo** para compartirlo con todos los miembros, o marca los miembros que quieras.
3. Da a cada persona un rol: **Lector**, **Colaborador** o **Editor**.
4. Guarda y revisa la tarjeta del álbum. Ahora indica «Compartido» con el número de personas.
5. Pide a una persona que abra **Álbumes** y seleccione **Compartido conmigo**.
6. Confirma que ve el álbum con el rol que querías, por ejemplo que un lector no tiene el botón **Añadir fotos**.

Un álbum se puede compartir con hasta 100 entradas. Si tu rol no puede ver la lista de miembros, el cuadro de diálogo lo indica, y aun así puedes compartirlo con todo el espacio de trabajo.

## Compartir por enlace

Si el espacio de trabajo permite enlaces de álbum, los propietarios y editores que pueden crear enlaces para compartir ven **Compartir por enlace…** en el menú **⋯** del álbum. El cuadro de diálogo **Compartir este álbum por enlace** te deja elegir:

- **Permitir descargas** o **Solo lectura**
- una **Contraseña** y un plazo en **Caduca**, de 1 hora a 90 días, o sin caducidad
- un **Límite de descargas**
- **Eliminar los metadatos de las fotos**, activado de forma predeterminada, que quita de las descargas los datos de la cámara y de la ubicación
- **Mostrar lugares**, que requiere tener desactivada la eliminación de metadatos
- **Comentarios** y **Corazones** de los visitantes, y **Avisarme de comentarios nuevos**

Cada enlace tiene **Copiar enlace**, **Código QR** y **Revocar enlace**. Revocar desactiva el enlace para siempre. Un álbum puede tener 20 enlaces a la vez. **Actividad del enlace** muestra los comentarios. **Bloquear visitante** oculta los comentarios de un visitante al resto sin avisarle. Los correos de comentarios llegan como máximo una vez por hora y álbum.

Si la carpeta del álbum está en Eliminado, sus enlaces se pausan hasta que se restaure la carpeta.

## Resultado esperado

Las personas que elegiste ven el álbum con los controles adecuados, y el enlace solo se abre con la contraseña y hasta la caducidad que fijaste.

## Guías relacionadas

- [Crea y gestiona álbumes](/files/album-create)
- [Revoca un enlace para compartir](/sharing/revoke-link)
