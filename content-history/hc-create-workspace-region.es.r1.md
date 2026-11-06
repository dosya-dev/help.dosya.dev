---
{
  "articleId": "hc-create-workspace-region",
  "locale": "es",
  "revision": 1,
  "title": "Crea un espacio de trabajo y elige su ubicación de almacenamiento",
  "summary": "Conoce el espacio de trabajo personal creado automáticamente, crea otro y elige la ubicación permanente de almacenamiento antes de añadir archivos.",
  "category": "workspaces",
  "articleSlug": "create-and-choose-region",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se verificó el flujo actual en inglés para crear espacios de trabajo el 12/10/2026 con una cuenta de propietario aislada. Durante la captura en directo se buscó en el catálogo de ubicaciones, se eligió Sydney Australia, se envió el formulario, se confirmó el nuevo espacio de trabajo mediante la API con default_region ap-southeast-2 y se reabrió desde el selector de dos espacios de trabajo. Las pruebas de API del código actual cubren ubicaciones sugeridas, códigos de región válidos y desconocidos, selección alternativa, pertenencia del propietario, comprobaciones de asignación de almacenamiento, límites de espacios de trabajo y rechazo de cambios de ubicación tras crearlos. No se probaron la migración de archivos entre regiones ni la ubicación de objetos en producción. Se revisaron los elementos visuales y el texto repetido con las instrucciones existentes de esta guía y el contenido de la captura; migración: apps/help/scripts/rewrite-task-copy.mjs. No cambiaron el comportamiento del producto ni las imágenes.",
  "related": [
    "hc-navigate-web-app",
    "hc-invite-team",
    "hc-upload-files",
    "hc-webdav-connect"
  ],
  "keywords": [
    "crear espacio de trabajo",
    "ubicación de almacenamiento",
    "región de almacenamiento",
    "selector de espacios de trabajo",
    "región de Sídney",
    "límite de almacenamiento del espacio de trabajo",
    "ubicación de los datos"
  ],
  "sourceRevision": 2,
  "sourceHash": "c3712fbdbb1da8eb4dedb75ef66158e1539e5a2ab3f5aad8d5147150b96937e5"
}
---
Cada cuenta nueva recibe un espacio de trabajo personal automáticamente. dosya elige su ubicación a partir de los datos geográficos de la solicitud de registro. Si no hay datos de ubicación, usa la ubicación alternativa de la plataforma.

Al crear otro espacio de trabajo, eliges su ubicación de almacenamiento en el formulario. La elección es permanente para ese espacio y los archivos nuevos usan esa ubicación. Compruébala antes de crearlo y de subir datos sujetos a requisitos geográficos o contractuales.

## Antes de empezar

- Inicia sesión en la aplicación web y decide si necesitas un espacio de trabajo separado. Puede bastar con una carpeta en uno existente si los archivos, el equipo y las políticas pueden mantenerse juntos.
- Calcula el almacenamiento que vas a asignar. El límite opcional del espacio de trabajo no puede superar la cantidad sin asignar que muestra el formulario.
- Elige la ubicación según tus requisitos operativos, contractuales y legales. El nombre de una ciudad no certifica por sí solo el cumplimiento de una ley o norma.
- No subas archivos hasta confirmar el nombre y la ubicación del nuevo espacio de trabajo. La ubicación no se puede editar después de crearlo.

## Conoce tu primer espacio de trabajo personal

El registro con contraseña o con un proveedor de identidad compatible crea un espacio de trabajo llamado **Personal** como parte de la cuenta. Tras verificarla o iniciar sesión con el proveedor, el flujo de bienvenida abre ese espacio de trabajo.

No eliges esta primera ubicación en el formulario de registro. dosya usa la ubicación más cercana sugerida por el catálogo a partir de los datos de la solicitud. Si necesitas una ubicación concreta, crea otro espacio de trabajo con ella antes de subir los archivos afectados.

## Pasos: crea otro espacio de trabajo

1. Selecciona el nombre del espacio de trabajo actual arriba en la barra lateral izquierda.
2. Elige **Create new workspace**. También puedes abrir **Panel de espacios de trabajo** y empezar desde allí.
3. Introduce un **Nombre del espacio de trabajo** claro de hasta 80 caracteres. La vista previa muestra las iniciales que aparecerán en el selector.
4. Elige un color para distinguirlo de los demás espacios de trabajo de tu cuenta.
5. En **Ubicación**, revisa la sugerencia preseleccionada. Si necesitas una entrada concreta, busca por ciudad, país o código de región y selecciona su fila.
6. Si quieres, introduce un **Storage limit** en GB. Deja **Sin límite** si no necesitas un límite propio del espacio de trabajo dentro del almacenamiento disponible de la cuenta.
7. Revisa el nombre, la ubicación y la asignación. Selecciona **Crear espacio de trabajo**.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-location-picker-2026-10-12.webp"><img src="/screenshots/workspace-location-picker-2026-10-12.webp" alt="Formulario para crear un espacio de trabajo con Onboarding samples como nombre y Sydney Australia como ubicación de almacenamiento." width="448" height="780" loading="lazy" decoding="async" /></a>
  <figcaption>La búsqueda acota el catálogo a una ciudad o país. En este ejemplo aislado, Sydney corresponde al código de región <strong>ap-southeast-2</strong>. <a href="/screenshots/workspace-location-picker-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

Tras crearlo, dosya activa el nuevo espacio de trabajo y abre su panel. Si está vacío, muestra la pantalla inicial de subida. Confirma el nombre arriba en la barra lateral antes de añadir un archivo.

## Confirma el resultado

1. Selecciona el nombre del espacio de trabajo para reabrir el selector.
2. Confirma que el nuevo nombre aparece en **Tus espacios de trabajo** con la marca de activo.
3. Abre **Ajustes** y revisa el resumen del espacio de trabajo. La ubicación se muestra como información, sin permitir editarla.
4. Sube un archivo de prueba inofensivo solo cuando el nombre y la ubicación sean correctos.
5. Vuelve al selector y elige otro espacio de trabajo para confirmar que cada uno conserva sus archivos, uso de almacenamiento, miembros y ajustes.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-switcher-navigation-2026-10-12.webp"><img src="/screenshots/workspace-switcher-navigation-2026-10-12.webp" alt="Selector con Help guide samples y Onboarding samples y la marca del espacio de trabajo activo." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>La marca de activo confirma el destino de la próxima subida o cambio de ajustes. Cambiar de contexto no transfiere archivos entre estos espacios de trabajo. <a href="/screenshots/workspace-switcher-navigation-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

El nuevo espacio de trabajo aparece en el selector, se activa y muestra en su información la ubicación elegida al crearlo. Tiene su propio árbol de archivos vacío, sus propios registros de pertenencia y sus ajustes, listo para comprobarlo con una subida de prueba.

## Elige una ubicación

La ubicación se elige para todo el espacio de trabajo. Cada archivo normal que subes tiene asignada la ubicación de ese espacio. El selector agrupa las entradas por continente y permite buscar por ciudad, país o código de región.

Usa una ubicación cercana si tu prioridad es la latencia, pero considera dónde trabajan los colaboradores y los requisitos de tu organización. La ruta de transferencia de una solicitud y la ubicación del almacenamiento permanente son conceptos distintos. Un punto de red cercano no cambia la ubicación elegida para el espacio de trabajo.

El formulario web impide elegir códigos de región desconocidos y la API los rechaza. Si la lista de ubicaciones no carga, el formulario puede dejar que el servidor elija su sugerencia actual para no bloquear la creación del espacio de trabajo de forma permanente. Si la ubicación es importante para ti, espera a que cargue el catálogo y elígela expresamente.

## Límites de almacenamiento y propiedad

El límite opcional restringe el almacenamiento que puede usar ese espacio de trabajo. No añade almacenamiento a la cuenta. La pantalla de creación muestra el total del plan y lo que queda sin asignar. Se rechazan los valores superiores al resto disponible.

Quien crea el espacio de trabajo se convierte en su propietario. Después, usa **Equipo** para invitar a miembros y asignar roles adecuados. Los roles no fusionan cuentas ni copian archivos de otro espacio de trabajo.

Las cuentas y los planes pueden limitar cuántos espacios de trabajo tiene una persona en propiedad. Si ese límite impide la creación, revisa los espacios de trabajo sin usar o el plan actual en vez de enviar el mismo formulario una y otra vez.

## Solución de problemas

**El botón Crear espacio de trabajo no está disponible.** Introduce un nombre que no esté vacío y elige una ubicación de la lista cargada. Si el catálogo ha fallado, usa **Reintentar** y espera a que cargue.

**No aparece la ubicación que necesito.** Busca la ciudad, el país y el código de región conocido. No elijas una ciudad de nombre parecido sin confirmar que cumple tu requisito. Contacta con soporte privado si el catálogo no ofrece la ubicación necesaria.

**Se rechaza el límite de almacenamiento.** Introduce un número positivo que no supere la cantidad sin asignar que aparece. Un límite del espacio de trabajo no crea capacidad por encima del plan de la cuenta.

**He creado el espacio de trabajo en la ubicación equivocada.** Detente antes de subir más archivos. La ubicación es permanente y no se puede editar en los ajustes. Antes de reorganizar datos, contacta con soporte privado e indica el nombre del espacio de trabajo y lo que necesitas. No des por hecho que cambiar una etiqueta mueve los datos existentes.

**No veo mis archivos anteriores.** El nuevo espacio de trabajo empieza con su propio árbol de archivos. Abre el selector y vuelve al anterior. Crear espacios de trabajo o cambiar entre ellos no mueve archivos.

**No veo Create new workspace.** Tu cuenta o plan pueden haber alcanzado el límite de propiedad, o la interfaz actual puede estar restringida. Abre **Panel de espacios de trabajo** y revisa la acción disponible. Contacta con soporte si no está claro el motivo.

## Preguntas frecuentes

### ¿Puedo cambiar la ubicación del espacio de trabajo después?

No. La aplicación web actual considera permanente la ubicación del espacio de trabajo tras crearlo y rechaza los cambios.

### ¿Cambiar de espacio de trabajo cambia dónde se guardan los archivos?

No. Cambia la vista activa. Los archivos existentes permanecen en su espacio de trabajo original.

### ¿El límite de almacenamiento opcional compra más almacenamiento?

No. Fija un máximo dentro de la asignación disponible de la cuenta. Los controles del plan y de facturación determinan el almacenamiento total disponible.

### ¿Por qué se creó mi primer espacio de trabajo sin este selector?

El registro crea automáticamente un espacio de trabajo personal con la ubicación sugerida por la solicitud. Si necesitas una ubicación concreta, crea otro espacio de trabajo antes de subir archivos.

## Guías relacionadas

- [Navega por la aplicación web](/account/navigate-web-app)
- [Invita a otras personas a un espacio de trabajo](/workspaces/invite-team)
- [Sube archivos y carpetas](/uploading/files-and-folders)
- [Conecta con dosya mediante WebDAV](/integrations/webdav)
