---
{
  "articleId": "hc-encryption-at-rest",
  "locale": "es",
  "revision": 1,
  "title": "Comprende el cifrado en reposo y en tránsito",
  "summary": "Conoce el cifrado AES-256 de los archivos normales de dosya, la protección de las conexiones en tránsito y cuándo necesitas cifrar en el dispositivo con Vault.",
  "category": "account",
  "articleSlug": "encryption-at-rest",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado el 2026-10-15 con la política de privacidad publicada, src/pages/help.astro, src/pages/vault.astro, código actual de la API de Vault y documentación de protocolos. Explica la arquitectura. No se accedió a llaves de cifrado ni datos de clientes en producción.",
  "related": [
    "hc-vault-overview",
    "hc-vault-setup",
    "hc-sftp-connect",
    "hc-security-notifications"
  ],
  "keywords": [
    "cifrado del almacenamiento en la nube",
    "cifrado AES-256 en reposo",
    "almacenamiento de archivos cifrados",
    "subir archivos con TLS",
    "seguridad de dosya",
    "cifrado en el dispositivo"
  ],
  "sourceRevision": 1,
  "sourceHash": "d83a296dd00ed4b7db02b5c63d8f0aa9a104003ca70cfc456c5a2f1672b2750c"
}
---
Los archivos del almacenamiento normal de dosya se cifran en el servicio con **cifrado AES-256 en reposo**. Las conexiones protegen los datos al transferirlos. Los servicios HTTPS exigen **TLS 1.2 o superior** y los clientes compatibles actuales negocian **TLS 1.3**. Las sesiones SFTP usan **SSH**, no TLS.

El cifrado en reposo y el cifrado en el dispositivo resuelven problemas distintos. Los archivos normales llegan a dosya por una conexión cifrada y se protegen en el almacenamiento del servidor. **Vault** añade cifrado en el dispositivo: cifra el contenido antes de subirlo y el servicio guarda texto cifrado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/encryption-at-rest-workflow-map-2026-10-15.webp" data-light-href="/screenshots/encryption-at-rest-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/encryption-at-rest-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/encryption-at-rest-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/encryption-at-rest-workflow-map-2026-10-15.webp" alt="Capas de cifrado: transporte HTTPS o SSH, almacenamiento normal cifrado y protección de Vault en el dispositivo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Elige la opción de almacenamiento según te baste la protección del transporte y el servidor o necesites cifrar el archivo primero en tu dispositivo. <a class="workflow-map-full" href="/screenshots/encryption-at-rest-workflow-map-2026-10-15.webp" data-light-href="/screenshots/encryption-at-rest-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/encryption-at-rest-workflow-map-2026-10-15-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos: elige la protección adecuada

1. Clasifica el archivo según su sensibilidad, tus necesidades de colaboración y recuperación y las normas que deba cumplir tu organización.
2. Usa el almacenamiento normal si necesitas la interfaz de **Archivos**, vistas previas, integraciones, uso compartido y recuperación de cuenta habituales.
3. Confirma que los puntos de conexión web y API usen `https://`. Usa `sftp.dosya.dev` mediante SSH con un cliente SFTP.
4. Usa **Vault** si el contenido debe cifrarse en el dispositivo antes de llegar a dosya y puedes gestionar una contraseña de Vault y una clave de recuperación separadas.
5. Guarda la clave de recuperación de Vault fuera del navegador conectado antes de añadir contenido irreemplazable a un espacio cifrado.
6. Prueba el proceso con un archivo sin datos sensibles. Descárgalo con el cliente previsto y comprueba el archivo resultante antes de adoptar el flujo.

## Qué protege cada capa

El **cifrado en tránsito** protege la conexión entre el cliente y dosya. HTTPS usa TLS y SFTP usa SSH. Reduce la exposición en la red, pero finaliza en el servicio que recibe la solicitud.

El **cifrado en reposo** protege los objetos de archivos normales guardados con AES-256. Es protección del almacenamiento en el servidor. No implica cifrado de extremo a extremo ni impide el acceso concedido por tu cuenta, rol del espacio de trabajo, integración, clave de API o enlace para compartir.

El **cifrado de Vault en el dispositivo** protege el archivo antes de transferirlo. La contraseña de Vault o clave de recuperación desbloquea la identidad de cifrado local. Perder ambas puede hacer que el contenido sea ilegible para siempre. dosya no puede restablecer esa contraseña como la de la cuenta.

## Límites prácticos de seguridad

- Un enlace para compartir con contraseña controla el acceso del destinatario a un archivo normal. No lo convierte en texto cifrado de Vault.
- Una clave de API, conexión WebDAV, pasarela S3 o sesión SFTP solo accede al contenido normal permitido por las restricciones de cuenta, rol, espacio de trabajo y clave. Estas conexiones excluyen los archivos de Vault.
- El cifrado no protege una sesión desbloqueada de quien controla el dispositivo. Bloquea Vault, cierra sesión en equipos compartidos, activa la verificación en dos pasos y revoca las sesiones desconocidas.
- Descargar un archivo de Vault crea una copia local descifrada en el destino elegido. Protégela o elimínala según la política de tu dispositivo.

## Resultado esperado

Sabes qué protección se usa en cada etapa y quién puede desbloquear cada opción de almacenamiento. Puedes elegir entre almacenamiento normal y Vault sin confundir el cifrado del servidor con el cifrado en el dispositivo.

## Preguntas frecuentes

### ¿Se cifran todos los archivos que subo?

Los archivos normales tienen cifrado en tránsito y en reposo. Vault añade cifrado en el dispositivo antes de subirlos.

### ¿AES-256 en reposo equivale al cifrado de extremo a extremo?

No. AES-256 describe el cifrado en reposo de los archivos normales. El cifrado de extremo a extremo depende de dónde se cifre y quién tenga las llaves. Vault es el flujo de dosya diseñado para ese nivel de protección.

### ¿Qué protocolo protege el tráfico SFTP?

SFTP funciona sobre SSH. Esa sesión no usa HTTPS ni TLS.

## Guías relacionadas

- [Comprende Vault de dosya](/files/vault-overview)
- [Crea y desbloquea tu identidad de Vault](/files/vault-setup)
- [Conecta un cliente SFTP](/integrations/sftp-connect)
- [Revisa las notificaciones de seguridad](/account/security-notifications)


