---
{
  "articleId": "hc-cli-install",
  "locale": "es",
  "revision": 2,
  "title": "Instala la CLI de dosya",
  "summary": "Instala la CLI de dosya en macOS, Linux o Windows, verifica el ejecutable, autentícate de forma segura y consulta cómo actualizarla y desinstalarla.",
  "category": "developers",
  "articleSlug": "cli-install",
  "status": "published",
  "lastReviewed": "2026-12-04",
  "verification": "Código revisado el 14/10/2026: src/pages/developer/cli.astro; apps/cli/package.json; .github/workflows/cli-release.yml; apps/api/src/pages/api/cli/install.ts; apps/api/src/pages/api/cli/latest.ts; apps/api/src/pages/api/cli/latest.unit.test.ts; apps/api/src/middleware.ts; apps/cli/src/index.ts; apps/cli/src/config.ts; apps/cli/src/commands/auth.ts; apps/cli/src/commands/workspace.ts; apps/cli/src/commands/upgrade.ts; apps/cli/src/commands/upgrade-policy.ts; apps/cli/src/commands/uninstall.ts; apps/cli/tests/unit/upgrade-host-guard.test.ts; apps/cli/tests/unit/upgrade-manifest-guard.test.ts; apps/web/src/components/api-keys/create-key-dialog.tsx. Retirada una imagen de Zapier sin relación. Regenerada la ilustración clara/oscura de instalación de CLI: el primer paso antiguo nombraba un control CLI inexistente en Integraciones. Sin instalación ni autenticación en producción. Revisión del repositorio local y comandos sin credenciales de producción.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key"
  ],
  "keywords": [
    "instalar CLI",
    "línea de comandos",
    "versión de la CLI",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 7,
  "sourceHash": "dbba81a88a75abd511c9cdc71bd04bf69c4854f45f96960c12f26954e98cd3db"
}
---
Instala la CLI de dosya desde el servicio oficial de descargas. Ejecuta `dosya --version` y `dosya --help` antes de conectar tu cuenta. Es un ejecutable independiente: el binario instalado no necesita Node.js, npm ni Bun.

## Plataformas admitidas y requisitos previos

| Ordenador | Selector de descarga | Instalación |
| --- | --- | --- |
| Linux x86-64 | `linux` | Instalador de shell o binario descargado |
| macOS Apple Silicon | `mac-arm64` | Instalador de shell o binario descargado |
| macOS Intel | `mac-x64` | Instalador de shell o binario descargado |
| Windows x64 | `windows` | Descargar `dosya.exe` con PowerShell |

El instalador y el actualizador rechazan otras combinaciones de sistema/arquitectura. Esta configuración no ofrece binarios Linux ARM64 ni Windows ARM64. Necesitas conexión HTTPS y permiso para escribir en el directorio de instalación. Instalar o leer la ayuda no exige cuenta de dosya. Las operaciones con archivos requieren clave de API y permisos del espacio de trabajo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-install-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-install-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-install-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-install-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-install-workflow-map-2026-10-14.webp" alt="Instalación: elige la descarga oficial para tu plataforma, pon el ejecutable en PATH, ejecuta dosya --version y autentícate con la entrada de clave oculta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Instalación: elegir la descarga oficial para tu plataforma, poner el ejecutable en PATH, ejecutar dosya --version y autenticarte con la entrada de clave oculta. <a class="workflow-map-full" href="/screenshots/cli-install-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-install-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-install-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

La ilustración resume la instalación. Los comandos siguientes proceden del instalador y la documentación actuales de la CLI. No es una grabación de terminal de una instalación completada.

## Pasos: instala en macOS o Linux

Ejecuta esto en tu terminal habitual:

```sh
curl -fsSL https://api.dosya.dev/api/cli/install | sh
```

El script detecta la plataforma, descarga el binario en `/tmp/dosya`, lo hace ejecutable y lo mueve a `/usr/local/bin/dosya`. Si no se puede escribir en `/usr/local/bin`, pide a `sudo` que lo mueva. En macOS también intenta quitar el atributo de cuarentena del binario descargado. Al finalizar, muestra **dosya CLI installed successfully!** y ejecuta el comando de versión.

Si prefieres revisar el script antes de ejecutarlo, descárgalo primero a un archivo:

```sh
curl -fsSL https://api.dosya.dev/api/cli/install -o dosya-install.sh
less dosya-install.sh
sh dosya-install.sh
```

Revísalo antes del último comando. La instalación sustituye cualquier ejecutable de `/usr/local/bin/dosya`. Guarda aparte un binario anterior de confianza si necesitas volver a él. El instalador no conserva una copia de seguridad ni permite elegir versión con una opción.

Para descargar a mano, usa `https://api.dosya.dev/api/cli/latest?platform=linux` y sustituye `linux` por el selector de la tabla. Cambia el nombre del archivo a `dosya`, hazlo ejecutable en Unix y ponlo en un directorio ya incluido en PATH. La [página pública de la CLI](https://dosya.dev/developer/cli/) es la referencia de instalación, no un control **Integrations → CLI** de la aplicación.

## Instala en Windows

En PowerShell, descarga el ejecutable x64 y muévelo a la carpeta de usuario documentada para PATH:

```powershell
curl.exe -fsSL -o dosya.exe "https://api.dosya.dev/api/cli/latest?platform=windows"
Move-Item dosya.exe "$env:LOCALAPPDATA\Microsoft\WindowsApps\"
dosya --version
dosya --help
```

Usa `curl.exe`: llama al ejecutable, no al alias `curl` de PowerShell. Este directorio de usuario evita instalar como administrador. Comprueba que está en PATH si no se encuentra `dosya`. Si `Move-Item` indica que ya existe el destino, identifica el binario y guarda una copia antes de sustituirlo a propósito. No sobrescribas sin avisar un ejecutable desconocido.

## Confirma qué ejecutable se usa

```sh
dosya --version
dosya --help
dosya upload --help
```

La salida de versión empieza por `dosya` y continúa con el número de versión instalado. La ayuda lista comandos y opciones sin iniciar sesión. En macOS/Linux, `command -v dosya` muestra el ejecutable elegido por el shell. En PowerShell, usa `Get-Command dosya`. Un binario antiguo anterior en PATH puede prevalecer incluso tras instalar correctamente.

Ante **command not found**, abre un terminal nuevo tras cambiar PATH y revisa el directorio de instalación. Prueba la ubicación documentada con `/usr/local/bin/dosya --version` en Unix o `& "$env:LOCALAPPDATA\Microsoft\WindowsApps\dosya.exe" --version` en Windows. Si funciona ahí, corrige PATH sin reinstalar una y otra vez.

## Conecta tu cuenta y espacio de trabajo

1. Abre [Perfil → Claves API](https://app.dosya.dev/profile/api), selecciona **Crear clave API**, pon un nombre específico para la CLI y elige permisos para tus tareas. Para explorar y subir, usa **Acceso completo**: ese ámbito también permite operaciones destructivas donde tu rol las admita.
2. En **Restricciones y caducidad**, permite **API REST** si eliges protocolos concretos. Deja **Carpeta** sin definir. Una clave normal fijada a una carpeta no admite solicitudes REST de la CLI y se rechaza con **This API key is anchored at a folder and can only be used over WebDAV or the S3 gateway**. Revisa espacio de trabajo, caducidad y límites de uso. Selecciona **Generar clave** y guarda la clave completa `dos_` mientras se muestra: el prefijo no autentica.
3. Ejecuta `dosya auth login` y pega la clave en **Enter API key:**. La entrada interactiva la oculta. Si funciona, aparece **Authenticated as** con tu nombre y correo.
4. Ejecuta `dosya workspace list` y después `dosya workspace use ws_example` con un ID real devuelto. Fija el espacio de trabajo por defecto para futuros comandos. `--workspace` explícito prevalece.

La CLI guarda una configuración local, no perfiles de inicio de sesión con nombre. Por defecto usa `~/.dosya/config.json`. Con `XDG_CONFIG_HOME`, la guarda en el subdirectorio `dosya` de esa ruta. Iniciar sesión conserva el espacio de trabajo por defecto existente. El archivo contiene la clave y solo el propietario puede leerlo en Unix. Para automatizar, proporciona `DOSYA_API_KEY` de forma privada o pasa un secreto por stdin a `dosya auth login --key -`. No pongas la clave literal en argumentos ni en el historial del shell. `DOSYA_API_BASE` prevalece sobre la dirección de API guardada, normalmente `https://api.dosya.dev`.

## Actualiza, vuelve a una versión anterior o desinstala

Ejecuta `dosya upgrade` desde el binario instalado. Consulta el manifiesto más reciente, verifica el SHA-256 publicado y sustituye el ejecutable en su ubicación actual. **Already on latest version** indica que no hacía falta sustituirlo. Rechaza una suma de comprobación ausente o mal formada. Si los bytes difieren, muestra **Checksum mismatch - refusing to install**. Puede necesitar permiso de escritura. El tiempo de espera es de **30 segundos** para el manifiesto y **5 minutos** para la descarga.

Se rechaza un servidor de API configurado que no sea de confianza salvo autorización expresa. Restaura la API oficial para una actualización normal. `--force` permite reinstalar o bajar a una versión que ofrezca el servidor, no elegir una versión histórica. Guarda aparte un binario de confianza para volver a él. Sustituir el ejecutable no migra ni borra la configuración local. Las descargas más recientes pueden quedar en caché hasta **1 hora** tras publicarse. Confirma la versión real después de actualizar.

`dosya uninstall` pide confirmación y elimina el ejecutable instalado y todo el directorio de configuración, incluidos inicio de sesión y espacio de trabajo por defecto guardados. No hay comando para deshacerlo. No elimina archivos de la nube ni revoca la clave de API en el servidor. Revócala en Perfil si el ordenador debe perder acceso. Desinstalar desde una copia del código solo borra la configuración. `dosya upgrade` rechaza ejecutarse desde una copia del código.

**Unsupported platform** indica que no hay versión para el sistema detectado. **No CLI build found for** un selector indica que falta ese archivo binario. Reintenta la descarga oficial más tarde. Ante **Authentication failed: invalid API key.**, revisa la clave completa, la caducidad y la revocación sin descargar de nuevo la CLI.

## Resultado esperado

El shell elige el ejecutable oficial, que muestra versión y ayuda y se autentica con la cuenta prevista. Instalar no crea archivos en el espacio de trabajo. El valor guardado por defecto solo se aplica después de elegirlo.

## Guías relacionadas

- [Sube un directorio con la CLI](/developers/cli-upload-directory)
- [Gestiona las claves de API](/developers/api-key)
