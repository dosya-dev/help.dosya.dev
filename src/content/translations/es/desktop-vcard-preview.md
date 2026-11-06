---
{
  "articleId": "hc-desktop-vcard-preview",
  "locale": "es",
  "revision": 1,
  "title": "Previsualiza una vCard en escritorio",
  "summary": "Revisa contactos en una vista previa VCF, busca en los campos leídos, copia valores exactos y consulta cuándo los enlaces externos de contactos envían datos.",
  "category": "desktop",
  "articleSlug": "desktop-vcard-preview",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/desktop/src/renderer/components/files/VCardView.tsx, apps/desktop/src/renderer/lib/vcard.ts, apps/desktop/src/renderer/lib/file-type.ts y apps/desktop/src/main/index.ts. Se verificaron las rutas VCF/VCard, análisis en el proceso de interfaz, campos de búsqueda entre contactos, confirmación de copia de 1,2 segundos, política de enlaces HTTP/HTTPS y estados exactos de carga/error. No se encontró una prueba específica de vCard en escritorio. No se repitieron pruebas de comportamiento en producción.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "vista previa de vCard en escritorio",
    "visor de archivos de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube de escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "6610e81e88e776fa395a2e560a39c00bb9f81c76d8e951521705bd6bf80de754"
}
---
El visor descarga un archivo `.vcf` o `.vcard` y lee sus contactos dentro de la interfaz de escritorio. Revisar o buscar es de solo lectura. No importa contactos a una agenda.

<figure class="help-screenshot"><a href="/screenshots/desktop-vcard-preview-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vcard-preview-help-workflow-2026-10-14.webp" alt="Vista previa vCard con búsqueda entre contactos, detalles leídos, acciones de copia y enlaces externos." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Las tarjetas leídas son de solo lectura. Copiar o abrir enlaces externos tiene efectos de privacidad distintos. <a href="/screenshots/desktop-vcard-preview-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Abre un archivo de contactos que puedas ver. Trata sus datos como sensibles: copiar deja el valor exacto en el portapapeles del sistema. Abrir un mapa o una web puede enviarlo a un servicio externo.

## Pasos

1. Abre el archivo y espera mientras aparece **Cargando contacto…**.
2. Revisa nombre, cargo, organización, teléfonos, correos, direcciones postales, webs, cumpleaños, nota y foto incrustada de la tarjeta elegida si existen esos campos.
3. Si hay varios contactos, usa **Buscar contactos**. Busca por nombre completo, correo, teléfono y organización. Sin coincidencias, aparece **Sin resultados**.
4. Elige una dirección para abrir su destino HTTP/HTTPS de Google Maps o una web para abrirla en el navegador del sistema. La política de escritorio bloquea `tel:` y `mailto:`. Usa el botón de copia del teléfono o correo, sin esperar que se abra una aplicación de llamadas o correo.
5. Para el valor literal, usa el botón de copia del campo. La confirmación dura unos **1,2 segundos**.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Archivos de dosya en escritorio para elegir el VCF original sin importar sus contactos." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Revisar este archivo no crea registros en la agenda ni una versión nueva de dosya. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Google Maps recibe la dirección incluida en su URL. Las webs reciben una visita normal del navegador. Limpia después el portapapeles si esos datos no deben quedar disponibles para otras aplicaciones locales.

## Resultado esperado

El visor separa cada contacto leído y solo muestra los campos presentes. La vista previa no crea archivos de dosya, registros de contactos ni versiones.

## Resolución de problemas

**«No se pudo leer este archivo de contacto.»** indica que falló la solicitud del original o el análisis vCard. Comprueba que el archivo sea texto vCard válido y que tu sesión tenga acceso. Abre de nuevo la vista previa.

Si faltan datos esperados, revisa el original en otra herramienta vCard. El visor no puede mostrar un campo ausente o mal formado en el archivo subido.

Si pulsar un teléfono o correo no hace nada, es la restricción de navegación externa del escritorio. Pasa el puntero por la fila y elige **Copiar** para usarlo en otra aplicación.

## Guías relacionadas

- [Instala la aplicación de escritorio](/desktop/install-and-sign-in)
- [Previsualiza archivos](/files/preview-files)
