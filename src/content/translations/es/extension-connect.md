---
{
  "articleId": "hc-extension-connect",
  "locale": "es",
  "revision": 1,
  "title": "Instala y conecta Save to dosya",
  "summary": "Instala la extensión desde su ficha oficial, autoriza la conexión con tu cuenta y elige dónde guardar el contenido del navegador.",
  "category": "extension",
  "articleSlug": "install-and-connect",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se revisaron los enlaces de instalación y el código de inicio de sesión de la extensión el 10/10/2026. Se capturaron la ventana real de la extensión cargada localmente en Chrome, la página de consentimiento y el selector de carpetas actuales. Una autorización e intercambio PKCE reales mediante una API aislada emitieron la sesión de prueba; sus tokens se cargaron en la extensión para la captura. No se verificaron en producción ni en todos los navegadores la instalación desde la tienda ni el retorno nativo del navegador.",
  "related": [
    "hc-extension-save",
    "hc-sessions"
  ],
  "keywords": [
    "extensión del navegador",
    "extensión Save to dosya",
    "extensión Chrome",
    "extensión Firefox",
    "extensión Edge",
    "extensión Safari",
    "instalar",
    "conectar",
    "Permitir",
    "selector de carpetas"
  ],
  "sourceRevision": 2,
  "sourceHash": "add6ec7c0aa6ca1db768dc40a3690a51f2efbdcae1772fba4022bb3b704b5333"
}
---
Instala **Save to dosya** con los enlaces de la [página oficial de la extensión](https://dosya.dev/browser-extension/), abre su ventana en la barra del navegador y elige **Sign in with dosya**. Aprueba la conexión en la página de consentimiento de dosya y comprueba **Saving to** antes de guardar por primera vez.

## Antes de empezar

- Necesitas una cuenta de dosya y acceso a su método habitual de inicio de sesión y a la verificación en dos pasos, si está activada.
- Usa el enlace oficial de instalación de tu navegador. Comprueba allí la disponibilidad y los requisitos actuales: las fichas de las tiendas pueden cambiar.
- Elige un espacio de trabajo normal y una carpeta donde puedas añadir archivos. La lista de destinos excluye los espacios de trabajo de Vault.
- Prepara una página web normal sin datos sensibles para la primera prueba. Los ajustes del navegador, las tiendas de extensiones y otras páginas protegidas pueden impedir la captura.

## Pasos: instala la extensión

1. **Abre la página oficial de la extensión.** Ve a [Save to dosya](https://dosya.dev/browser-extension/) y elige Chrome, Firefox, Edge o Safari según tu navegador.
2. **Sigue las indicaciones de instalación del navegador.** Confirma el nombre y el origen antes de añadirla. En Safari quizá también debas activarla en los ajustes de extensiones tras instalar la aplicación que la acompaña.
3. **Busca la ventana de la barra del navegador.** Abre el menú de extensiones y elige **Save to dosya**. Fíjala a la barra si tu navegador lo permite y quieres un acceso visible.
4. **Empieza desde esa ventana.** Elige **Sign in with dosya**. Deja abierta la ventana de inicio de sesión o consentimiento hasta completar la conexión.

<figure class="help-screenshot">
  <a href="/screenshots/extension-sign-in-2026-10-10.webp">
    <img src="/screenshots/extension-sign-in-2026-10-10.webp" alt="Ventana de Save to dosya sin sesión, con Sign in with dosya bajo las funciones de imagen, texto y captura." width="360" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption>Abre Save to dosya desde la barra del navegador. El botón <strong>Sign in with dosya</strong> está cerca del pie de la ventana. <a href="/screenshots/extension-sign-in-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: autoriza la conexión de la cuenta

1. **Inicia sesión en dosya cuando se te pida.** Usa la cuenta que debe recibir el contenido guardado y completa los factores necesarios. La extensión abre el proceso de cuenta de dosya; no recoge la contraseña en su ventana.
2. **Lee la página de permisos.** Su título es **Conectar la extensión de dosya para** tu navegador. Explica que puede guardar archivos en tus carpetas, crear carpetas y crear un enlace para compartir un archivo que haya guardado.
3. **Autoriza la conexión con cuidado.** Elige **Permitir** para conectar o **Cancelar** para salir sin aprobar la solicitud. La página también indica que no puede eliminar, renombrar ni mover archivos ni gestionar tu cuenta, equipo o facturación.
4. **Vuelve a la extensión.** Abre su ventana cuando el navegador complete el retorno. Revisa el correo del encabezado y el destino de **Saving to**.

<figure class="help-screenshot">
  <a href="/screenshots/extension-consent-2026-10-10.webp">
    <img src="/screenshots/extension-consent-2026-10-10.webp" alt="Consentimiento de la extensión de dosya, titulado Connect Save to dosya for Chrome, con los permisos encima de Allow y Cancel." width="448" height="554" loading="lazy" decoding="async" />
  </a>
  <figcaption>Lee los <strong>permisos de la tarjeta central</strong> y usa <strong>Permitir</strong> al pie para autorizar la conexión de esta cuenta. <a href="/screenshots/extension-consent-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: elige el destino

1. **Abre la fila de destino.** Pulsa el botón de carpeta bajo **Saving to**. Antes de elegir una carpeta concreta, puede mostrar el destino predeterminado del espacio de trabajo.
2. **Elige el espacio de trabajo si aparece la opción.** El selector muestra una lista de espacios de trabajo cuando hay más de uno disponible.
3. **Elige una carpeta.** Usa **Search folders** para buscar un nombre y selecciónalo en **Folders**. Tras elegir destinos aparece **Recent**.
4. **Crea una carpeta si hace falta.** Introduce su nombre en **New folder here** y pulsa el botón más. La nueva carpeta será el destino. Se crea dentro del destino actual si sigues en el mismo espacio de trabajo, o en la raíz si has cambiado de espacio.
5. **Confirma la fila.** Debe mostrar el espacio de trabajo y la carpeta previstos. El cambio afecta a lo que guardes después y no mueve los archivos ya guardados.

<figure class="help-screenshot">
  <a href="/screenshots/extension-folder-picker-2026-10-10-r2.webp">
    <img src="/screenshots/extension-folder-picker-2026-10-10-r2.webp" alt="Selector de carpetas de Save to dosya con Search folders, Desktop samples en Folders y el campo New folder here." width="360" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption>Usa <strong>Search folders</strong> y la lista para elegir una carpeta de destino existente. <strong>New folder here</strong> y el botón más permiten crear una. <a href="/screenshots/extension-folder-picker-2026-10-10-r2.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

La ventana muestra el correo de tu cuenta, el destino **Saving to** previsto y los controles **Save visible screenshot** y **Save selection**. Haz una prueba pequeña con la [guía para guardar desde el navegador](/extension/save-from-browser) y abre su fila completada para revisar el archivo en dosya.

## Desconectar más adelante

Abre el engranaje <strong>Settings</strong> al pie derecho de la ventana y elige <strong>Sign out</strong> para desconectar este navegador. Cerrar sesión borra el destino, la lista reciente y las capturas pendientes de la extensión. Completa o resuelve antes lo pendiente.

Para revocar el acceso desde dosya, abre **Perfil → Sesiones**, busca la sesión de tu extensión del navegador y revócala. Cerrar sesión en una pestaña web no equivale a revocar la sesión independiente de la extensión.

## Límites

Los permisos del navegador y el consentimiento de la cuenta son independientes. Permitir en la página de cuenta conecta dosya; el navegador puede pedir aparte acceso para guardar una imagen de un sitio concreto. Concede solo el acceso necesario para tu tarea.

La extensión guarda los archivos en el almacenamiento normal y excluye espacios de trabajo de Vault. No hace copias de seguridad de todo el navegador, no sincroniza marcadores ni exporta páginas completas. Las capturas muestran Chrome; la instalación y los permisos varían según el navegador.

## Solución de problemas

**La página de cuenta indica Este enlace está incompleto.** Reinicia el inicio de sesión desde la extensión. No abras una URL de consentimiento guardada o copiada a mano.

**La conexión se canceló o no coincide con la solicitud.** Vuelve a empezar desde Sign in with dosya y completa la nueva ventana. Evita reutilizar una pestaña de retorno anterior.

**Choose a folder no hace nada en una versión antigua.** Actualiza la extensión. El código actual inicia el destino tras iniciar sesión para que puedas abrir el selector antes de capturar; las versiones anteriores podían dejar la fila sin destino.

**No hay espacios de trabajo o falta la carpeta.** Comprueba el correo y el acceso a un espacio de trabajo normal. Se excluyen los de Vault. El selector puede guardar la lista en caché hasta una hora. Si falta una carpeta nueva, espera a que se actualice o créala desde el selector.

**La ventana muestra la cuenta equivocada.** Usa Settings → Sign out al pie derecho y empieza otra conexión con la cuenta prevista.

## Preguntas frecuentes

### ¿Necesitas una clave de API?

No. La extensión usa su propio inicio de sesión con consentimiento de cuenta. Otras herramientas, como Zapier, usan claves de API.

### ¿Puede eliminar tus archivos?

La conexión no concede operaciones de eliminación, cambio de nombre o movimiento. Revisa la página real de permisos antes de autorizarla.

### ¿Puedes cambiar la carpeta para cada proyecto?

Sí. Abre Saving to y elige otro destino antes de guardar de nuevo.

## Guías relacionadas

- [Guarda imágenes, texto y capturas desde tu navegador](/extension/save-from-browser)
- [Revisa las sesiones activas](/account/sessions)
