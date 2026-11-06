---
{
  "articleId": "hc-share-disable-downloads",
  "locale": "es",
  "revision": 1,
  "title": "Desactiva descargas de un enlace para compartir",
  "summary": "Sustituye una URL activa por otra de solo lectura, confirma el bloqueo de descarga de archivo o carpeta y envía la nueva dirección.",
  "category": "sharing",
  "articleSlug": "share-disable-downloads",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código local revisado el 2026-10-14 con apps/web/src/components/share-modal.tsx, apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/api/src/lib/share/access.ts, apps/api/src/lib/share/lock-gate.ts, apps/api/src/lib/share/view-only-image.ts, apps/api/src/lib/share/view-only-image.unit.test.ts, apps/api/src/lib/share/download-session.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts y pruebas de descarga concretas. Confirmados control web solo al crear, revocación inmediata definitiva, solo lectura efectivo del destino, familias de vista previa, derivados/paso directo/rechazo según formato de imagen, rechazo ZIP de carpeta, recuento de sesiones de bytes de vista previa, acceso persistente concedido al destinatario, final distinto por enlace/correo y bloqueos configurados frente a desbloqueo personal. La captura real de Opciones avanzadas sigue vigente. Corrección concreta el 2026-10-23 con apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/pages/api/share/[token]/download-all.ts y src/components/share/ShareShell.astro: campos de conjuntos y ZIP actuales. Se matizó la política para no prometer controles ignorados de conjuntos ni derivados universales. Fecha de revisión completa y capturas conservan ámbito original. Sin acciones de compartir en producción.",
  "related": [
    "hc-create-link",
    "hc-folder-link",
    "hc-revoke-link",
    "hc-share-preflight-private-window"
  ],
  "keywords": [
    "desactivar descargas de archivos compartidos",
    "enlace de archivo en nube de solo lectura",
    "compartir archivo sin botón de descarga",
    "sustituir enlace con descargas",
    "compartir carpeta de solo lectura",
    "enlace seguro de vista previa"
  ],
  "sourceRevision": 4,
  "sourceHash": "43918f00ce7c0ae3205667bb5c4bd3c44058d09ba516100e45ec3b1c4c87f68c"
}
---
La web fija **Solo lectura** al crear. Para quitar descargas de una URL existente, revócala y crea otra del mismo destino con **Solo lectura**. Cambia la dirección: todos necesitan la nueva. Usa este flujo con archivo o carpeta; el punto de conexión de conjuntos ignora solo lectura del diálogo. En un conjunto, fija y verifica solo lectura con el editor móvil antes de entregar.

## Antes de empezar

- Identifica la fila exacta activa en **Compartido → Míos**. Anota destino, destinatarios, contraseña, caducidad y límite de descargas: estos ajustes no se copian solos.
- Avisa de que la URL original termina al instante. Revocar no se deshace.
- Confirma que el formato del archivo sea compatible con la vista previa web de dosya. Solo lectura rechaza bytes adjuntos: sin vista previa apta, puede resultar inutilizable.
- Quitar la descarga dificulta guardar el archivo de la forma habitual, pero lo visible aún puede fotografiarse, transcribirse o capturarse.

## Pasos

1. Abre **Compartido**, sigue en **Míos** y localiza el enlace cuyas descargas quieras cerrar.
2. Abre los detalles y confirma **Descargas**: **Permitido**. Copia nombre del destino, no URL, como referencia.
3. Vuelve a la lista, pulsa **Revocar** y confirma. El token antiguo devuelve al instante **This share link has been revoked** y nunca se restaura.
4. En **Archivos**, busca el mismo archivo o carpeta y pulsa **Compartir**.
5. Elige **Mediante enlace** para URL pública o **Por correo** con **Solo estas personas pueden abrirlo.** marcado para verificar correos concretos.
6. Revisa **Caduca en**, despliega **Opciones avanzadas** y marca **Solo lectura.** Bloquea descargas adjuntas normales. El diálogo resume imágenes como vistas reducidas, pero los bytes dependen del formato, como se explica abajo.
7. Vuelve a poner contraseña, caducidad, destinatarios y metadatos necesarios del detalle **Compartido** antiguo: nada migra solo.
8. Sustituye con **Generar enlace** o **Enviar** según destinatarios:
   - En **Mediante enlace**, pulsa **Generar enlace**, copia la URL de **Enlace para compartir creado**, pulsa **Listo** y abre en privado.
   - En **Por correo**, pulsa **Enviar**, anota cantidad enviada y correos fallidos y deja que se reinicie y cierre. En **Compartido → Míos**, busca la fila nueva y copia la URL para probar con buzón invitado; por correo no muestra resultado de enlace generado.
9. Confirma que el archivo compatible abre sin descarga. La vista previa apta de solo lectura consume una plaza configurada al servir primeros bytes. Range del mismo archivo reutiliza esa plaza solo dentro de la misma sesión firmada de una hora. No pruebes bytes de un enlace de una plaza destinado a otro. En carpeta, navega por el árbol visible y confirma que no hay **Download all**.
10. Distribuye manualmente el nuevo **Mediante enlace**. En **Por correo**, **Enviar** ya envió invitaciones: corrige fallos. En ambos, actualiza mensajes, marcadores o documentos que apuntaban al token **Revocado**.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp">
    <img src="/screenshots/share-password-2026-10-10.webp" alt="Opciones avanzadas de Compartir para un enlace nuevo, con Solo lectura bajo contraseña." width="454" height="748" loading="lazy" decoding="async" />
  </a>
  <figcaption>Marca <strong>Solo lectura.</strong> antes de generar la URL nueva: el ajuste es del nuevo enlace y no modifica otro existente. <a href="/screenshots/share-password-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

La dirección original está revocada definitivamente. La nueva abre vistas compatibles sin descargar archivos ni archivos comprimidos de carpetas, indica **Descargas: Solo lectura** en los detalles del propietario y es la única URL para acceso futuro.

## Qué verá el destinatario

- La descarga normal se rechaza con **This file is view-only. Downloads are not allowed.**
- El archivo comprimido de carpeta, con **This folder is view-only. Downloads are not allowed.**
- Documentos, medios e imágenes compatibles aún abren en línea. JPEG, PNG y HEIC se recodifican a WebP de hasta 1.600 px en lado mayor.
- WebP, AVIF, GIF, SVG, BMP e ICO no tienen decodificador de servidor en esta vía: el navegador recibe bytes originales en línea. Solo lectura no garantiza ocultarlos para todo formato de imagen compatible.
- Se puede navegar por la carpeta sin ZIP. Abrir una vista previa apta de un descendiente consume una plaza si hay máximo: solo lectura no evita ese recuento.
- Formatos sin vista previa no se hacen descargables por poseer la URL.
- Las copias descargadas antes de revocar siguen en dispositivos; solo lectura no las recupera.

El bloqueo configurado del destino también influye. Un archivo en **Solo lectura** del espacio de trabajo sigue así aunque el enlace para compartir no lo eligiera. Un destino o antecesor cambiado a **Contraseña** con bloqueo completo inutiliza el enlace público; no pide al destinatario la contraseña interna.

## Bloqueos y acceso concedido al desbloquear

El desbloqueo personal de carpeta o archivo solo sirve para ese miembro con sesión: no reduce las restricciones del acceso público. No permite compartir destino con bloqueo completo, descargar en solo lectura ni reactivar enlace público mientras siga el bloqueo configurado.

Cambiar el bloqueo configurado afecta al espacio de trabajo más ampliamente. Pide al propietario autorizado que decida si cambia el destino o mantenlo protegido y comparte una copia adecuada.

## Solución de problemas

**No aparece Solo lectura.** Despliega **Opciones avanzadas** en **Compartir** actual. Si no puedes crear enlaces, confirma permiso **Crear enlaces para compartir** de tu rol y política del espacio de trabajo.

**La URL antigua aún muestra contenido en pestaña abierta.** Una página ya cargada no prueba revocación. Recarga o abre la URL exacta en privado: la API debe rechazar el nuevo acceso.

**Aún hay botón de descarga.** Compara dirección completa con la nueva de **Compartido → Míos** y confirma **Descargas: Solo lectura** en detalle. Varios enlaces pueden ir al mismo destino; cambiar uno no cambia otros.

**No se previsualiza.** El modo de solo lectura puede estar bien aplicado, pero el formato no ser apto para mostrarse en línea. JPEG, PNG y HEIC mayores de 32 MiB o no decodificables se rechazan sin recurrir al original. Convierte o entrega una copia compatible si deben seguir desactivadas las descargas.

**Falta ZIP de carpeta, pero abren vistas individuales.** Es normal en solo lectura. La primera sesión lógica de bytes de cada vista aún consume plaza configurada. Si no es solo lectura, revisa recuento de descargas, cuota de transferencia Free y límites del archivo comprimido ZIP de 10.000 entradas y 5 GiB.

## Preguntas frecuentes

### ¿Puedo reactivar descargas en la misma URL?

La web actual no edita el campo en el mismo enlace. Revoca y crea otro con **Solo lectura** desmarcado. La API autenticada permite más cambios, pero no amplía los controles actuales de la web.

### ¿Solo lectura impide capturas?

No. Cambia bytes y controles servidos por dosya; no evita capturar contenido mostrado en el dispositivo.

### ¿Una contraseña desactiva descargas?

No. La contraseña controla la entrada. Marca **Solo lectura** aparte para permitir vista previa sin descargar tras desbloquear.

## Guías relacionadas

- [Crea y prueba un enlace](/sharing/create-link)
- [Comparte una carpeta con una URL](/sharing/folder-link)
- [Revoca un enlace definitivamente](/sharing/revoke-link)
- [Prueba la vista de destinatario en privado](/sharing/share-preflight-private-window)
