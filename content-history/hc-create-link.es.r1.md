---
{
  "articleId": "hc-create-link",
  "locale": "es",
  "revision": 1,
  "title": "Crea un enlace seguro para compartir archivos",
  "summary": "Crea y prueba una URL de archivos en la nube con destinatarios, contraseña, caducidad, descargas y política del espacio de trabajo adecuados.",
  "category": "sharing",
  "articleSlug": "create-link",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código local revisado el 2026-10-14 con apps/web/src/components/share-modal.tsx, apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/files/[id]/share.ts, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/lib/share/expiry.ts, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/share/downloads.ts, apps/api/src/lib/share/download-session.ts, apps/api/src/lib/share/egress.ts, apps/api/src/lib/share/lock-gate.ts, apps/api/src/lib/share/view-only-image.ts, apps/api/src/lib/share/view-only-image.unit.test.ts, rutas públicas y pruebas. Confirmados etiquetas, rol y espacio de trabajo, acceso público/restringido, contraseña/caducidad/descargas, recuento de sesiones de bytes de vista previa, imágenes de solo lectura según formato, máximos Free, bloqueo configurado/desbloqueo personal, avisos, resultados distintos por enlace/correo y título/mensaje enviados por enlace y guardados en la página. Corrección del 2026-10-23 con apps/web/src/components/share-modal.tsx:348-350,409-410; apps/api/src/pages/api/files/[id]/share.ts; apps/api/src/lib/share/create.ts:91-93,214-216,373,435 y apps/api/src/lib/share/create.unit.test.ts:505-507. Mediante enlace guarda título y mensaje recortados en el enlace. Capturas de creación y resultado inspeccionadas y vigentes.",
  "related": [
    "hc-password-link",
    "hc-named-recipients",
    "hc-share-disable-downloads",
    "hc-link-expiry",
    "hc-revoke-link",
    "hc-folder-link"
  ],
  "keywords": [
    "crear enlace seguro para compartir archivos",
    "URL para compartir archivos en nube",
    "enlace de archivo con contraseña",
    "compartir archivo con caducidad",
    "compartir en privado con destinatarios",
    "enlace de archivo de solo lectura"
  ],
  "sourceRevision": 7,
  "sourceHash": "482bc24b474aea4d1041876d83b83fd27de5b164ba971cf7a4921bc05bd350ef"
}
---
En **Archivos**, pulsa **Compartir** de un archivo ya subido. Elige **Mediante enlace** para una URL pública o **Por correo** para destinatarios concretos, configura el acceso y prueba en privado antes de enviar.

## Antes de empezar

- Verifica el espacio de trabajo activo, nombre y subida terminada. La URL apunta al elemento seleccionado; no sube un sustituto.
- Tu rol de miembro necesita permiso **Crear enlaces para compartir**. Si está limitado a una carpeta, solo comparte en su rama.
- Un destino oculto parece ausente a quien no lo ve. **Contraseña** con bloqueo completo en el destino o una carpeta superior impide crear un enlace público aunque tengas sesión con desbloqueo personal temporal.
- Decide si puede reenviarse. **Mediante enlace** abre a cualquiera con URL, sujeto a contraseña, caducidad y controles. **Por correo** puede restringir a correos verificados.
- No pongas URL confidenciales ni contraseñas en solicitudes públicas o capturas.

## Pasos

### Elige quién puede abrir

1. En **Archivos**, busca el archivo ya subido y pulsa **Compartir** en menú de fila/tarjeta o clic derecho.
2. Verifica el nombre bajo **Compartir**.
3. Elige la vía:
   - **Mediante enlace** muestra **Cualquiera que tenga el enlace puede acceder a este archivo.** Crea URL de acceso por posesión, sin invitación.
   - **Por correo** admite hasta 50 direcciones válidas distintas. Deja activada **Solo estas personas pueden abrirlo.** para compartir en privado: cada visitante introduce correo invitado y código de un solo uso recibido allí.
4. El código dura 15 minutos y admite cinco errores. Verificar concede hasta 30 minutos. Reenviar solo la URL no añade destinatario.

<figure class="help-screenshot">
  <a href="/screenshots/share-by-link-2026-10-10.webp">
    <img src="/screenshots/share-by-link-2026-10-10.webp" alt="Compartir project-notes.txt con Mediante enlace, Caduca en 7 días y Generar enlace listo." width="454" height="394" loading="lazy" decoding="async" />
  </a>
  <figcaption>Usa <strong>Mediante enlace</strong> para URL pública, verifica <strong>Caduca en</strong> y genera solo tras confirmar destino. <a href="/screenshots/share-by-link-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

### Configura caducidad y descargas

1. Revisa **Caduca en**. La web ofrece **1 hora**, **24 horas**, **7 días**, **30 días**, **90 días**, **Fecha personalizada…** y **Nunca**.
2. Fecha personalizada: al menos un minuto después de la hora actual y hasta 3.650 días. La política del espacio de trabajo puede acortarla sin aviso y dar valor inicial; comprueba la caducidad guardada.
3. Despliega **Opciones avanzadas** y aplica solo lo necesario:
   - **Contraseña (opcional)**: ocho caracteres o más tras recortar espacios, independiente del correo.
   - **Solo lectura.** bloquea adjunto normal y sirve vistas aptas en línea. JPEG, PNG y HEIC se recodifican a WebP de hasta 1.600 px en lado mayor. WebP, AVIF, GIF, SVG, BMP e ICO no tienen ese decodificador y pueden mostrarse como bytes originales: solo lectura no garantiza ocultar originales de toda imagen. Lo visible aún se captura.
   - **Eliminar los metadatos de las fotos.** quita ubicación, cámara y fecha de captura al entregar; no cambia el original del espacio.
   - **Límite de descargas (opcional)**: entero de 1 a 10.000. Primera sesión apta de bytes de vista previa o descarga consume una plaza, incluso en solo lectura. Range del mismo archivo en su sesión firmada de una hora reutiliza plaza; otro navegador o sesión posterior puede consumir otra.
4. También muestra **Título (opcional)**. **Mediante enlace** guarda **Título (opcional)** y mensaje recortados y los muestra al destinatario. Pon un título claro si el nombre no identifica la entrega; verifica valores en **Compartido** tras crear.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp">
    <img src="/screenshots/share-password-2026-10-10.webp" alt="Opciones avanzadas de enlace seguro de archivo: contraseña, Solo lectura, eliminar metadatos y límite de descargas." width="454" height="748" loading="lazy" decoding="async" />
  </a>
  <figcaption>Abre <strong>Opciones avanzadas</strong> para combinar contraseña, solo lectura, quitar metadatos y límite numérico de descargas antes de crear URL. <a href="/screenshots/share-password-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

### Crea y verifica la entrega

1. En **Mediante enlace**, genera y copia; en **Por correo**, envía invitaciones:
   - En **Mediante enlace**, pulsa **Generar enlace**, espera **Enlace para compartir creado**, usa el icono de copia y pulsa **Listo**. Si copia automáticamente, confirma **Enlace copiado — Enlace para compartir copiado al portapapeles.**
   - En **Por correo**, pulsa **Enviar**. El aviso cuenta direcciones enviadas y enumera fallos. Reinicia y cierra; no muestra **Enlace para compartir creado** ni resultado de copia.
2. En **Compartido → Míos**, inspecciona la fila guardada. Los detalles indican acceso, caducidad, contraseña y **Descargas: Permitido** o **Solo lectura**. También permite obtener URL tras cerrar envío.
3. Prueba la URL pública copiada en privado. Para restringida por correo, recupera la URL de **Compartido → Míos** y usa buzón invitado que reciba código.
4. Confirma archivo de destino, contraseña, verificación, caducidad y descarga previstos. No cargues el contenido al probar una entrega de una plaza: incluso vista apta consume la única. Usa al menos dos si la sesión de prueba y la del destinatario deben acceder a bytes.
5. Distribuye **Mediante enlace** solo después; manda contraseña aparte si es viable. **Por correo** ya envió: corrige y reintenta direcciones fallidas sin esperar resultado de enlace generado.

<figure class="help-screenshot">
  <a href="/screenshots/share-created-2026-10-10.webp">
    <img src="/screenshots/share-created-2026-10-10.webp" alt="Resultado Enlace para compartir creado con URL, icono de copia y Listo." width="454" height="331" loading="lazy" decoding="async" />
  </a>
  <figcaption>Copia dirección completa antes de <strong>Listo</strong>; prueba esa misma en privado como destinatario. <a href="/screenshots/share-created-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

La fila nueva aparece en **Compartido → Míos** con destino, caducidad final, contraseña, ámbito de destinatarios y modo de descarga. El visitante privado llega al archivo previsto y supera todos los controles antes de recibir bytes protegidos.

## Límites de plan y espacio de trabajo

- Un creador Free puede tener cinco enlaces activos entre espacios de trabajo. Rechazo exacto: **The free plan allows 5 active share links at a time. Revoke one, let one expire, or upgrade for unlimited links.**
- Free se limita a siete días aunque elijas **Nunca** o más. Prevalece el máximo menor del espacio.
- Revocados y caducados no ocupan plazas activas.
- Tráfico público de cuenta Free tiene 10 GiB por día UTC. Al agotarse: **This link's owner has reached their free plan's daily share-transfer allowance. Try again later - or the owner can upgrade for unmetered sharing.**
- El espacio puede desactivar enlaces, exigir contraseña y fijar caducidad predeterminada o máxima.
- Varios archivos: de 1 a 100. Seleccionar 101 da **Maximum 100 files per share link**.

Los límites se aplican a lo guardado, no solo al formulario. Verifica la fila final en **Compartido** antes de distribuir.

## Bloqueo, ocultación y cambios posteriores

Crear un enlace público ignora a propósito el desbloqueo temporal del miembro. Si el archivo o una carpeta superior tiene **Contraseña** con bloqueo completo, un autorizado debe quitar o cambiar el bloqueo o compartir una copia separada. Un oculto parece ausente al rol que no lo ve.

Si recibe **Contraseña** con bloqueo completo o se oculta al creador después de crear la URL, se bloquea el acceso público al abrir. Quitar ese estado puede reabrir enlace sin modificar ni revocar. Revocar sí termina el token para siempre.

**Solo lectura** del destino también impone el modo de solo lectura aunque el enlace permita descargar. Desbloqueo personal nunca evita estas decisiones públicas.

## Revocación y efectos irreversibles

En **Compartido → Míos**, localiza la fila exacta, pulsa **Revocar enlace para compartir** y confirma **Revocar**. Solicitudes posteriores devuelven al instante **This share link has been revoked**. No se reactiva: crea otro si debe volver el acceso.

Revocar no borra archivo original, recupera copias descargadas, retira correo entregado ni cambia otras URL del mismo destino. Revisa todas las filas si debe dejar de compartirse en cualquier lugar.

## Solución de problemas

**Generar enlace dice que no se puede compartir o falta contraseña.** Sigue política del espacio de trabajo indicada por mensaje exacto. Solo un administrador autorizado debe cambiar esos controles.

**Caducidad menor en Compartido.** Free y espacio de trabajo acortan opciones mayores. Comunica la fecha guardada.

**Archivo bloqueado o ausente.** Confirma visibilidad a tu rol y ausencia de bloqueo completo configurado por encima. Repetir contraseña de desbloqueo personal no autoriza token público persistente.

**Un destinatario privado no avanza.** Debe usar el correo invitado exacto. Los códigos caducan a los 15 minutos; uno nuevo sustituye al anterior. Tras cinco errores, pide otro.

**Límite agotado antes.** Tu vista previa o descarga privada puede gastar plaza. Range del mismo archivo en sesión firmada de una hora cuenta junto; otro navegador, archivo o sesión posterior puede consumir otra.

**Mensaje de transferencia Free.** Espera al reinicio de la cuota del día UTC o cambia el plan de la cuenta propietaria. Otro enlace del mismo propietario Free no crea cuota aparte.

## Preguntas frecuentes

### ¿Necesita cuenta un destinatario público?

No. **Mediante enlace** abre la página pública según controles de URL. **Por correo** restringido prueba el control de un buzón invitado sin exigir pertenencia al espacio de trabajo.

### ¿Puedo editar tras enviar la URL?

La API autenticada actualiza varios ajustes en el mismo enlace; web actual crea y revoca. Usa controles presentes y prueba tras cada cambio.

### ¿Es igual contraseña de enlace y bloqueo completo?

No. La del enlace protege esa URL. **Contraseña** con bloqueo completo se configura en destino o árbol de carpetas del espacio de trabajo y bloquea creación o acceso público aunque el miembro desbloquee temporalmente.

## Guías relacionadas

- [Protege un enlace con contraseña](/sharing/password-link)
- [Restringe a destinatarios concretos](/sharing/named-recipients)
- [Desactiva descargas con Solo lectura](/sharing/share-disable-downloads)
- [Fija y verifica caducidad](/sharing/link-expiry)
- [Revoca URL compartida](/sharing/revoke-link)
- [Comparte carpeta en nube](/sharing/folder-link)
