---
{
  "articleId": "hc-mobile-install-verified-app",
  "locale": "es",
  "revision": 1,
  "title": "Instala una app móvil de dosya verificada",
  "summary": "Instala dosya desde sus enlaces oficiales de iOS, Google Play, AppGallery o APK directo. Comprueba la identidad del paquete y evita conflictos de firma.",
  "category": "account",
  "articleSlug": "mobile-install-verified-app",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026: src/pages/mobile.astro, src/lib/store-links.ts, apps/mobile/app.config.ts, apps/mobile/eas.json, apps/mobile/src/update/sideloadUpdate.ts y pruebas de enlaces de tiendas y actualizaciones. No se abrió ninguna tienda, APK ni punto de conexión de producción.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "instalar app móvil de dosya verificada",
    "configuración y permisos del móvil",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "8bb56e3fcd1b45e4dc171aa60880edcaa25609d680ea498b9941622516e4fa4d"
}
---
Usa la página móvil oficial de dosya para evitar apps con nombres similares o paquetes modificados. Los identificadores oficiales son fijos aunque cambien las imágenes de las tiendas o los números de versión.

<figure class="help-screenshot"><a href="/screenshots/mobile-install-verified-app-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-install-verified-app-help-workflow-2026-10-14.webp" alt="Instalación móvil verificada con identificadores oficiales de tienda o suma de comprobación del APK de Android." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Comprueba el identificador de plataforma antes de instalar y conserva un único canal de firma en Android. <a href="/screenshots/mobile-install-verified-app-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre `https://dosya.dev/mobile/` desde el dispositivo donde instalarás la app.
2. En iPhone o iPad, elige el botón de App Store y comprueba el ID **6796702157**, el identificador de paquete iOS `dev.dosya.app` y el nombre **Dosya: Cloud Backup & Storage**. El mínimo admitido es **iOS 15.1**.
3. En Google Play para Android, comprueba el paquete `dev.dosya`. En Huawei, sigue el enlace oficial de AppGallery al ID `C119259287`. Se admite Android desde **7.0**.
4. Para la instalación directa en Android, elige **Download .apk** en la página de dosya. Compara el SHA-256 indicado con `shasum -a 256 <file>` en macOS o Linux, o `certutil -hashfile <file> SHA256` en Windows.
5. Abre el archivo descargado. Cuando Android lo pida, permite que Chrome o Files instale desde ese origen. Vuelve y elige **Install**. Play Protect puede analizar el archivo.
6. Abre dosya e inicia sesión. Abre **Ajustes**. El valor de **Versión** del pie procede del binario instalado.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Página móvil de dosya con las opciones oficiales de instalación para iPhone y Android." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La página oficial distingue las compilaciones de tienda del APK de Android firmado directamente. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Google Play y el APK directo usan certificados de firma distintos. Android no permite instalar uno sobre el otro y puede indicar **App not installed** o `INSTALL_FAILED_UPDATE_INCOMPATIBLE`. Para cambiar de canal debes desinstalar primero: se eliminan tokens locales, caché, tareas en cola y configuración de copia de seguridad. Los archivos en la nube siguen en la cuenta.

El APK directo consulta la API de dosya para buscar un `versionCode` de Android más reciente, con un tiempo máximo de petición de **8 segundos**. Un resultado definitivo se guarda **seis horas**. Si hay una versión nueva, Ajustes muestra **La versión X está disponible** y abre la página de descarga. La app no descarga ni instala el APK en silencio. Las compilaciones de tienda nunca hacen esta consulta.

## Resultado esperado

La app se identifica como dosya.dev, abre la bienvenida o autenticación sin sesión iniciada y muestra la versión instalada en Ajustes. Instalarla no inicia sesión, no pide acceso a fotos ni cambia el almacenamiento en la nube.

## Resolución de problemas

**La suma de comprobación difiere.** Elimina el APK y descárgalo de nuevo desde la página oficial. No instales un archivo cuyo SHA-256 no coincida.

**La tienda dice que el dispositivo no es compatible.** Revisa el mínimo: iOS 15.1+ o Android 7.0+. Este repositorio no ofrece un paquete directo compatible para iPhone.

**Android no sustituye la app actual.** Conserva un canal de distribución. Termina las subidas, desinstala la copia con otra firma e instala desde Play o la página directa. Configura de nuevo el dispositivo.

## Guías relacionadas

- [Sigue la guía completa de instalación móvil](/account/mobile-install)
- [Configura permisos tras verificar la instalación](/account/mobile-permissions)
