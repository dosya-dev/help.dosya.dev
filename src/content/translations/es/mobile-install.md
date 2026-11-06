---
{
  "articleId": "hc-mobile-install",
  "locale": "es",
  "revision": 1,
  "title": "Instala la app móvil de dosya",
  "summary": "Instala dosya en iOS 15.1+ o Android 7.0+ desde la tienda oficial o el APK Android admitido. Verifica la compilación antes de iniciar sesión.",
  "category": "account",
  "articleSlug": "mobile-install",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026: src/pages/mobile.astro, src/lib/store-links.ts, apps/mobile/app.config.ts, apps/mobile/eas.json, apps/mobile/src/lib/appVersion.ts y pruebas de enlaces a tiendas. No se repitió la instalación en un teléfono físico ni se hicieron peticiones reales a tiendas o descargas de producción.",
  "related": [
    "hc-choose-app",
    "hc-mobile-signin",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "instalar app móvil de dosya",
    "app de almacenamiento en la nube para iPhone",
    "app Android de copia de seguridad de archivos",
    "descargar APK de dosya",
    "almacenamiento en la nube Google Play"
  ],
  "sourceRevision": 6,
  "sourceHash": "ab579627befd8b36fdbebcde601d29384a0df1cca390db7aef952ebd89008d65"
}
---
La app móvil de dosya admite **iOS 15.1 o posterior** y **Android 7.0 o posterior**. En iPhone se distribuye por App Store. En Android puedes instalar desde Google Play, Huawei AppGallery o el APK directo actual enlazado por dosya.

Usa los botones de `https://dosya.dev/mobile/`. Evita buscar por nombre. Los destinos de esos botones identifican la app de iPhone con el ID de App Store `6796702157`, el paquete Android con `dev.dosya` y la compilación directa como el último archivo de la API de dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-install-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-install-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-install-workflow-map-2026-10-14.webp" alt="Instalación móvil: elige el origen oficial, comprueba la compatibilidad y abre dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Empieza en la página de descargas para móviles, elige el canal de tu plataforma y verifica la compilación instalada en Ajustes. <a class="workflow-map-full" href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-install-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

### iPhone o iPad

1. Abre `https://dosya.dev/mobile/` y busca la tarjeta **iPhone**.
2. Confirma iOS 15.1 o posterior y pulsa **Download on the App Store**.
3. Comprueba el destino: ID de App Store `6796702157` y el nombre **Dosya: Cloud Backup & Storage**.
4. Instala con la confirmación habitual de Apple.
5. Abre dosya. Debe aparecer la bienvenida sin sesión o la autenticación. Instalar la app no solicita por sí solo acceso a la fototeca.

### Android desde una tienda

1. En la misma página, usa **Get it on Google Play** para el paquete `dev.dosya`. En Huawei sin Play, usa el distintivo de AppGallery, ID `C119259287`.
2. Confirma Android 7.0 o posterior y deja que la tienda instale la app.
3. Mantén la instalación de Google Play o AppGallery en ese canal para recibir allí las actualizaciones de dosya.

### Android con el APK directo

1. Pulsa **Download .apk** en la página móvil de dosya. Si muestra SHA-256, compáralo antes de instalar con `shasum -a 256 <file>` en macOS o Linux, o `certutil -hashfile <file> SHA256` en Windows.
2. Abre el APK desde la notificación del navegador o **Files → Downloads**.
3. Cuando Android pregunte qué app puede instalar aplicaciones desconocidas, permite la que abrió el archivo, como Chrome o Files, y vuelve.
4. Pulsa **Install** y permite el análisis de Play Protect si se ofrece.
5. Abre dosya y comprueba después en **Ajustes** el valor **Versión** instalado. La app lo lee del binario instalado.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Página de descarga móvil de dosya con tarjetas de disponibilidad para iPhone y Android." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>La página móvil separa la vía de App Store de las tiendas Android y la descarga directa. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La app se abre como **dosya.dev**, muestra su número de compilación en **Ajustes** y ofrece el inicio de sesión móvil. No cambia archivos en la nube, pertenencias ni contenido de espacios de trabajo hasta que te autentiques y actúes.

## Canales de Android

- Google Play firma con una llave distinta de la del APK directo. Android no instala uno sobre el otro y puede indicar **App not installed** o `INSTALL_FAILED_UPDATE_INCOMPATIBLE`.
- Para cambiar entre Play y el canal directo debes desinstalar la copia actual. Se borran del teléfono tokens locales, archivos en caché, tareas en cola y configuración de copias de seguridad. Los archivos ya en dosya siguen en el almacenamiento en la nube.
- Google Play no actualiza el APK directo. La app busca versiones directas nuevas cada pocas horas y muestra una opción en **Ajustes** si hay alguna.
- Retirar el permiso de instalación al origen del APK no desinstala dosya. Android lo volverá a pedir cuando ese origen tenga que instalar otro APK.
- Este proyecto no admite paquetes directos para iOS. En dispositivos Apple usa App Store.

## Solución de problemas

**La tienda dice que el dispositivo no es compatible.** Comprueba la versión del sistema: se exige iOS 15.1+ o Android 7.0+.

**Android indica «App not installed».** Si mezclas Play y APK directo, completa las subidas en la nube, desinstala la app actual e instala desde el canal elegido. Deberás iniciar sesión y configurar de nuevo las copias de seguridad.

**El APK no coincide con la suma de comprobación.** Bórralo y descarga otra copia desde la página móvil oficial. No instales un archivo cuyo SHA-256 sea distinto.

**No aparece la versión en Ajustes.** Reabre la compilación de distribución instalada. La app lee la versión del paquete en ejecución, sin deducirla de la configuración.

## Guías relacionadas

- [Elige la app de dosya adecuada](/account/choose-app)
- [Inicia sesión en dosya desde el móvil](/account/mobile-sign-in)
- [Gestiona los permisos del móvil](/account/mobile-permissions)
