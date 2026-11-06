---
{
  "articleId": "hc-sessions-location-context",
  "locale": "es",
  "revision": 1,
  "title": "Revisa la ubicación y la IP de una sesión",
  "summary": "Interpreta la ubicación y la IP de las sesiones de dosya teniendo en cuenta VPN, operador y posibles errores de geolocalización antes de decidir si no reconoces un inicio de sesión.",
  "category": "account",
  "articleSlug": "sessions-location-context",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con el código local de apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/lib/geo.ts y apps/api/src/lib/notifications/request-context.ts. No se probó el comportamiento de sesiones en producción.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "contexto de ubicación de sesiones",
    "revisión de sesiones y seguridad de la cuenta",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "8ec507e81f57228a7c67ac8d2b5a746b6461231fb8e03fa89735a6ee02e9a9cf"
}
---
Las sesiones del navegador pueden mostrar ubicación e IP guardadas al iniciar sesión. Las filas de la aplicación móvil no muestran esos campos en la lista actual. La ubicación es una pista derivada de la IP, no el GPS del dispositivo.

<figure class="help-screenshot"><a href="/screenshots/sessions-location-context-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-location-context-help-workflow-2026-10-14.webp" alt="Mapa de revisión de ubicación de sesión: compara ubicación del navegador, IP, dispositivo, antigüedad y explicaciones de VPN u operador." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Para comprobar la ubicación, combina los metadatos guardados del navegador y la hora del aviso antes de decidir si cambiar la contraseña y revocar sesiones. <a href="/screenshots/sessions-location-context-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Perfil → Sesiones** e identifica tu fila **Actual**.
2. En las filas del navegador, lee los metadatos tras su nombre. dosya une los valores disponibles en este orden: ubicación guardada, dirección IP y antigüedad de la sesión.
3. Si falta ubicación o IP, se omite. Una fila más corta no demuestra que la sesión sea segura.
4. Compara la dirección con tu casa, oficina, salida de VPN, pasarela del operador móvil o proxy de empresa. Distintos dispositivos de una red compartida pueden usar una IP pública.
5. Compara la ubicación con el dispositivo y la hora. Una ciudad correcta no demuestra que la sesión sea legítima. Una ciudad lejana puede ser un error de la base de datos.
6. Si el conjunto de datos no te resulta familiar, cambia la contraseña y pulsa **Revocar todas las demás sesiones**. Guarda la hora absoluta, navegador, sistema operativo e IP del aviso de seguridad para soporte.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Dos filas de navegador Unknown device con Firefox, Brisbane, IP y active now. La inferior tiene la insignia Current." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Las filas capturadas muestran ciudad e IP entre la etiqueta Firefox y la hora de actividad actual. <a href="/screenshots/sessions-review-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

La lista puede mostrar una IP sin procesar junto a una ubicación amplia. Ninguna revela la posición física exacta del dispositivo. La fila del navegador no sigue tus desplazamientos tras iniciar sesión.

## Resultado esperado

Clasificas la ubicación del navegador como coherente, explicable o sospechosa usando varios campos. Evalúas las filas móviles por su etiqueta de aplicación y antigüedad. Retiras credenciales sospechosas sin basarte solo en la geografía.

## Guías relacionadas

- [Revisa las sesiones activas](/account/sessions)
- [Notifica actividad sospechosa](/account/suspicious-activity)
