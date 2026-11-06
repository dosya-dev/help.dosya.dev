---
{
  "articleId": "hc-lock-hide",
  "locale": "es",
  "revision": 1,
  "title": "Bloquea u oculta un archivo y comprende el acceso",
  "summary": "Elige solo lectura, contraseña u ocultación por rol para un archivo y conoce cómo afecta al acceso en el espacio de trabajo y a los enlaces para compartir.",
  "category": "files",
  "articleSlug": "lock-and-hide",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificados la página inglesa actual de Archivos, diálogos de bloqueo y ocultación, código web/API y pruebas específicas de acceso el 2026-10-12. Las capturas usan un espacio de trabajo local aislado de propietario con datos controlados de la API actual y miembros ficticios. Se confirmaron modos desbloqueado, solo lectura y contraseña; mínimo de ocho caracteres y acceso de una hora; ocultación para todos, usuarios y roles; permiso de ocultación; herencia de carpetas; y exclusión de descendientes ocultos o con bloqueo completo en enlaces de carpeta. No se usaron archivos ni destinatarios reales de producción. Comprobación puntual el 2026-10-23: apps/api/src/pages/api/files/[id]/editor-config.ts, apps/api/src/lib/repo/file-rename.ts, file-move.ts y file-delete.ts confirman que la concesión temporal de lectura con contraseña no cambia el bloqueo propio ni autoriza esas modificaciones; se aclaró la tabla. Se conserva la fecha original de revisión integral; no se cambió acceso en producción.",
  "related": [
    "hc-file-comments",
    "hc-folder-link",
    "hc-named-recipients",
    "hc-review-duplicates"
  ],
  "keywords": [
    "bloquear archivo",
    "ocultar archivo",
    "solo lectura",
    "bloqueo con contraseña",
    "oculto para usuarios",
    "oculto para roles",
    "exclusiones de enlaces de carpeta",
    "acceso a archivos"
  ],
  "sourceRevision": 2,
  "sourceHash": "059013c560ba553e28a9b14c357dc8a8f52fdd3cbdc1d20125b1ac0f80d4f407"
}
---
Bloquear controla qué se puede hacer tras encontrar un elemento. Ocultar controla si ciertos miembros del espacio de trabajo pueden encontrarlo o abrirlo. Usa **Solo lectura** o **Contraseña** para mantenerlo visible con acceso más limitado, y **Ocultar** para que desaparezca para todos, usuarios o roles concretos.

Estos controles limitan el acceso normal. Todo lo mostrado en pantalla puede fotografiarse o capturarse: solo lectura no impide las capturas de pantalla.

## Antes de empezar

- Elige el espacio de trabajo correcto y compara roles con un elemento de prueba inocuo.
- Tu rol necesita permiso de bloqueo u ocultación, según la acción. Si falta en el menú del archivo, pide al propietario o administrador que revise el rol.
- Decide si quieres impedir descargas, exigir contraseña u ocultar el elemento a ciertos miembros: usan controles distintos.
- Revisa los enlaces existentes. El bloqueo completo con contraseña los detiene mientras siga activo; solo lectura y ocultación tienen otros efectos.

## Pasos: elige un modo de bloqueo

1. Abre **Archivos** y busca el archivo o carpeta.
2. Abre su menú y pulsa **Bloquear**. Si ya está bloqueado, puede decir **Desbloquear**, pero abre el mismo diálogo de acceso.
3. Elige un modo:
   - **Desbloqueado**: quien ya tiene acceso puede abrir, descargar y trabajar con el elemento.
   - **Solo lectura**: permite vista previa, pero impide descargar y editar. En carpetas permite navegar y previsualizar el contenido, sin descargarlo.
   - **Contraseña**: exige contraseña para abrir. En una carpeta también impide añadir contenido mientras tenga bloqueo completo.
4. Con **Contraseña**, introduce al menos ocho caracteres. Cambiar una contraseña sustituye la anterior.
5. Aplica el cambio y confirma el icono de bloqueo en la fila.

<figure class="help-screenshot">
  <a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Diálogo Bloquear archivo de dosya para el PDF ficticio Launch review: Desbloqueado, Solo lectura y Contraseña, con Solo lectura elegido." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Elige el acceso necesario. Solo lectura mantiene el elemento visible sin permitir descargar ni editar; Contraseña exige un secreto para abrir. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

Una contraseña aceptada concede acceso al miembro durante una hora, sin quitar el bloqueo guardado. En archivos, esta concesión de lectura no autoriza toda modificación: el editor rechaza el modo propio **Contraseña**; renombrar, mover y eliminar rechazan un bloqueo propio hasta que un gestor autorizado lo quite. El bloqueo completo de carpeta también se hereda en sus descendientes. Quítalo para recuperar el acceso normal del espacio de trabajo.

## Ocultar elementos a miembros del espacio de trabajo

1. Abre el menú del elemento y pulsa **Ocultar**.
2. Elige la regla:
   - **Visible** quita la ocultación.
   - **Oculto para todo el mundo** oculta a miembros normales sin permiso para gestionar ocultos.
   - **Oculto para personas concretas** permite elegir miembros concretos del espacio de trabajo.
   - **Oculto para roles concretos** aplica la regla a todos los miembros de los roles elegidos.
3. Si eliges usuarios o roles, marca al menos uno. No puedes elegirte a ti ni a tu propio rol en el diálogo.
4. Pulsa **Aplicar**.
5. Abre **Archivos → Oculto** para revisar elementos que puedes gestionar y compara el resultado con la cuenta de un miembro de prueba afectado.

<figure class="help-screenshot">
  <a href="/screenshots/file-hide-by-role-2026-10-12.webp"><img src="/screenshots/file-hide-by-role-2026-10-12.webp" alt="Ocultar archivo en dosya con Oculto para roles concretos y el rol ficticio Contractor seleccionado." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Ocultar por rol quita el elemento a miembros de ese rol. Quienes tienen permiso para gestionar archivos ocultos siguen viéndolos. <a href="/screenshots/file-hide-by-role-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Límites de acceso y comparación

| Ajuste | Aparece en Archivos | Vista previa | Descarga o edición | Enlaces existentes |
| --- | --- | --- | --- | --- |
| Desbloqueado | Sí, si el acceso normal lo permite | Sí | Sí, si el rol lo permite | Conservan sus propios ajustes |
| Solo lectura | Sí | Sí | No permite descargar ni editar el elemento protegido | Solo vista previa; aún se puede capturar la pantalla |
| Contraseña | Sí, con icono de bloqueo | Tras desbloquear | Descarga tras desbloquear y con los demás permisos; editar o modificar puede exigir quitar el bloqueo | Dejan de funcionar con bloqueo completo del destino |
| Oculto | No para la persona afectada | No | No | Los descendientes ocultos o bloqueados se excluyen de enlaces de carpeta; también se controla el acceso directo |

En todas las filas se aplican los permisos del rol, las restricciones de acceso y las reglas de carpetas superiores. Bloquear u ocultar no concede acceso que antes no existiera.

## Enlaces de carpeta y descendientes ocultos

Al crear un enlace para compartir una carpeta, el diálogo Compartir indica cuántos elementos ocultos o bloqueados de la rama se excluirán. Puedes crear el enlace con el resto. Un archivo oculto no debe aparecer solo porque se comparta su carpeta superior.

También se comprueba si un elemento pasa a estar oculto o con bloqueo completo tras crear el enlace: el acceso público se vuelve a evaluar; el enlace original no es una vía permanente para eludirlo.

## Resultado esperado

El modo de bloqueo cambia las acciones permitidas sin ampliar la pertenencia al espacio de trabajo. La ocultación quita el elemento y sus descendientes protegidos a los miembros afectados y las vías de uso compartido. Quienes pueden gestionar ocultos siguen viéndolos para cambiar o quitar la regla.

## Solución de problemas

**No aparece Bloquear u Ocultar.** Puede faltarte el permiso correspondiente, el elemento puede estar en Eliminado o la vista no admitir la modificación. Vuelve a Archivos activos y pide al propietario que revise tu rol.

**Un miembro aún ve un elemento oculto.** Comprueba que elegiste su rol actual o su cuenta exacta. Quien tiene permiso para gestionar ocultos los ve expresamente. Las reglas de padre e hijo pueden diferir: revisa toda la cadena de carpetas.

**El enlace de carpeta incluye menos archivos.** Reabre Compartir y revisa el recuento excluido. Se omiten descendientes ocultos y con bloqueo completo. Quita solo la protección prevista y crea o prueba de nuevo el enlace.

**La contraseña ya no funciona.** Comprueba si otro gestor cambió o quitó el bloqueo. Las contraseñas se sustituyen; no se conserva una lista. Introduce la actual y recuerda que el acceso caduca tras una hora.

**Solo lectura permite capturas.** Es normal: quita las vías de descarga y edición compatibles; no puede controlar la cámara ni las herramientas de captura del sistema operativo de otro dispositivo.

## Preguntas frecuentes

### ¿Puede un archivo oculto aparecer en un enlace de carpeta?

Debe excluirse para quien no pueda verlo. El diálogo Compartir de carpeta indica los descendientes ocultos y bloqueados que no se incluirán.

### ¿Solo lectura impide las capturas de pantalla?

No. Impide las acciones de descarga y edición compatibles y conserva la vista previa. Todo lo visible en pantalla puede capturarse.

### ¿Ocultar equivale a eliminar?

No. El elemento sigue activo en el espacio de trabajo. Oculto controla quién lo ve; Eliminado es un estado recuperable de la papelera.

## Guías relacionadas

- [Comenta archivos y gestiona respuestas](/files/comments-and-replies)
- [Comparte una carpeta con un enlace](/sharing/folder-link)
- [Comparte con destinatarios de correo concretos](/sharing/named-recipients)
- [Revisa duplicados exactos antes de quitar copias](/files/review-duplicates)
