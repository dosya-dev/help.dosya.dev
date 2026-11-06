---
{
  "articleId": "hc-desktop-install",
  "locale": "es",
  "revision": 1,
  "title": "Instala la aplicación de escritorio e inicia sesión",
  "summary": "Descarga la aplicación para tu sistema operativo, inicia sesión en tu cuenta y comprueba el espacio de trabajo antes de configurar la sincronización de carpetas.",
  "category": "desktop",
  "articleSlug": "install-and-sign-in",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Inicio de sesión y selección de espacio de trabajo verificados con la aplicación macOS 3.1.1 compilada localmente y una API real aislada el 10/10/2026. Capturas reales revisadas. Instrucciones oficiales de descarga comprobadas; no se probaron Windows, Linux, instalación desde tiendas ni acceso a producción. Revisión visual y de texto repetido según las instrucciones y capturas de esta guía; migración: apps/help/scripts/rewrite-task-copy.mjs. Sin cambios de comportamiento ni imágenes.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-desktop-sync-modes",
    "hc-sessions"
  ],
  "keywords": [
    "escritorio",
    "instalar",
    "descargar",
    "instalación en macOS",
    "instalación en Windows",
    "instalación en Linux",
    "iniciar sesión",
    "espacio de trabajo"
  ],
  "sourceRevision": 2,
  "sourceHash": "c80287e49905ad97ac3203ffc5dff9a05ad5c215f7f0e97da59f96efeedb4cf9"
}
---
Descarga dosya de la [página oficial de escritorio](https://dosya.dev/desktop/#downloads), instala el paquete para tu sistema operativo e inicia sesión con tu cuenta de dosya. Comprueba el selector de espacios de trabajo de la parte superior de la barra lateral antes de subir archivos o añadir una carpeta de sincronización.

## Antes de empezar

- Ten una cuenta de dosya y tu método habitual de acceso. Si usas verificación en dos pasos, ten a mano la aplicación de autenticación u otro factor exigido.
- Consulta los requisitos actuales en la página de descarga. Las versiones, los sistemas compatibles y la disponibilidad en tiendas pueden cambiar: usa las opciones que muestre.
- Elige una carpeta pequeña de muestra para la primera sincronización. Instalar e iniciar sesión no empareja automáticamente todas las carpetas del ordenador.
- Si tu organización controla la instalación de software, sigue el proceso que haya aprobado.

## Pasos: descarga e instalación

1. **Abre la sección oficial de descarga.** Ve a [Get the app](https://dosya.dev/desktop/#downloads). La página elige el sistema operativo según tu navegador. Si se equivoca, usa **Windows**, **macOS** o **Linux**.
2. **Elige el paquete para este ordenador.** Usa la descarga o tienda indicada para tu sistema. Comprueba la arquitectura y los requisitos, no elijas solo por el nombre del archivo.
3. **Instala la aplicación.** En Windows, ejecuta el instalador y sigue las indicaciones. En macOS, abre la imagen de disco, copia la aplicación a Applications y ábrela allí. En Linux, sigue las instrucciones de la página: AppImage necesita permiso de ejecución y el paquete Debian usa el instalador de paquetes del sistema. Si instalas desde una tienda, sigue sus indicaciones.
4. **Comprueba cualquier aviso inesperado del instalador.** Confirma el origen y compara la suma de comprobación SHA-512 con las instrucciones de **Checksum and requirements**. Si la verificación falla, descarga otra copia de la página oficial y deja de usar el paquete que no coincide.
5. **Abre dosya.** Sigue las pantallas introductorias o pulsa **Omitir introducción** para iniciar sesión.

## Pasos: inicia sesión y comprueba el espacio de trabajo

1. **Usa tu cuenta actual.** En **Hola de nuevo**, introduce **Correo** y **Contraseña** y pulsa **Iniciar sesión**. Si usas un proveedor, pulsa **Continuar con Google**, **Continuar con GitHub** o **Continuar con Apple**, según corresponda, y completa el proceso en el navegador.
2. **Completa la verificación adicional.** Sigue las indicaciones de verificación en dos pasos si aparecen. No crees otra cuenta por no tener un factor: usa tu método de recuperación configurado o contacta con soporte.
3. **Comprueba la cuenta.** Tu nombre y correo aparecen abajo en la barra lateral. Confirma que son de la cuenta cuyos archivos quieres usar.
4. **Comprueba el espacio de trabajo de destino.** Abre su nombre arriba en la barra lateral y elige el que quieras. Un espacio de trabajo de equipo puede tener permisos y límites de almacenamiento distintos del personal.
5. **Elige la siguiente tarea.** Usa **Archivos** para explorar, **Subir** para una transferencia manual o **Sincronización** para emparejar una carpeta local. Sigue la guía de configuración antes de añadir una carpeta de trabajo importante.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sign-in-2026-10-10.webp">
    <img src="/screenshots/desktop-sign-in-2026-10-10.webp" alt="Inicio de sesión de escritorio con los campos Correo y Contraseña, el botón Iniciar sesión y opciones de proveedores." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>El botón <strong>Iniciar sesión</strong> está bajo Correo y Contraseña. Los botones de proveedores están más abajo en la misma pantalla. <a href="/screenshots/desktop-sign-in-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/desktop-workspace-2026-10-10.webp">
    <img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Panel tras iniciar sesión, con el espacio de trabajo Help guide samples arriba a la izquierda y la cuenta de muestra abajo a la izquierda." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Comprueba el <strong>espacio de trabajo arriba a la izquierda</strong> y la <strong>cuenta abajo a la izquierda</strong> antes de transferir. La barra lateral contiene Archivos, Subir y Sincronización. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

Se abre el panel con la cuenta correcta en la barra lateral y el destino elegido en el selector de espacios de trabajo. Abre **Archivos** y confirma que reconoces las carpetas. Si la cuenta es nueva, es normal que la lista de archivos esté vacía.

Iniciar sesión es el punto de partida. Añade y comprueba el emparejamiento de sincronización aparte: estos pasos no seleccionan ninguna carpeta local.

## Limitaciones

Las capturas muestran la aplicación macOS actual con una cuenta de muestra desechable. Los diálogos de instalación y permisos varían según plataforma y origen de instalación. No se probaron el acceso con proveedores ni los instaladores de todos los sistemas para esta guía.

La aplicación necesita red para iniciar sesión y operar en la nube. La sincronización depende también del acceso al espacio de trabajo elegido y del almacenamiento disponible. La sincronización de carpetas normal y **Vault** son procesos separados: elegir una carpeta no la convierte en carpeta de Vault.

## Solución de problemas

**La descarga es para otro sistema.** Elige la plataforma correcta en Get the app y comprueba los requisitos de arquitectura antes de volver a descargar.

**No puedes iniciar sesión.** Confirma el correo y tu método habitual. Usa **Recuperar contraseña** si accedes con contraseña. Si usas un proveedor, prueba su botón. Sigue las indicaciones de verificación en dos pasos cuando corresponda.

**Aparece un error de conexión al iniciar sesión.** Comprueba que el ordenador tenga red y que la VPN, el proxy o el cortafuegos permitan las conexiones de dosya. Consulta el [estado del servicio](https://status.dosya.dev/) y reintenta cuando vuelva la conexión.

**El panel muestra otros archivos.** Comprueba el correo de la cuenta y el selector de espacios de trabajo. Si falta un espacio de equipo, pide a su propietario que confirme tu pertenencia y permisos.

**El proceso del proveedor termina en el navegador, pero la aplicación sigue sin sesión.** Vuelve a dosya, comprueba si el navegador propuso reabrirla y reintenta desde el botón de acceso de la aplicación. Envía el error y el sistema operativo a [soporte](https://dosya.dev/contact/), sin contraseñas, códigos de verificación ni tokens de sesión.

## Preguntas frecuentes

### ¿Necesito otra cuenta para escritorio?

No. Usa la misma cuenta que en la aplicación web.

### ¿Se suben las carpetas del ordenador al iniciar sesión?

No. Elige archivos para subirlos a mano o crea un emparejamiento de sincronización de una carpeta local.

### ¿Puedo alternar entre archivos personales y de equipo?

Comprueba el selector de espacios de trabajo antes de cada emparejamiento de sincronización.

## Guías relacionadas

- [Configura la sincronización de escritorio](/desktop/sync-folder)
- [Elige un modo de sincronización](/desktop/sync-modes)
- [Revisa las sesiones activas](/account/sessions)
