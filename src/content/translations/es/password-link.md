---
{
  "articleId": "hc-password-link",
  "locale": "es",
  "revision": 1,
  "title": "Protege con contraseña un enlace para compartir archivos",
  "summary": "Crea y prueba un enlace con contraseña para un archivo, carpeta o conjunto. Revisa la verificación privada, los límites de desbloqueo y los errores de la política del espacio de trabajo.",
  "category": "sharing",
  "articleSlug": "password-link",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-14 con apps/web/src/components/share-modal.tsx, src/components/share/ShareShell.astro, apps/api/src/lib/share/create.ts, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/auth.ts, apps/api/src/pages/api/share/[token]/unlock.ts, apps/api/src/pages/api/share/[token]/request-code.ts, apps/api/src/pages/api/share/[token]/verify-code.ts, apps/api/src/pages/api/files/[id]/share.ts, apps/api/src/pages/api/folders/[id]/share.ts y pruebas de creación, desbloqueo, códigos y acceso. Se confirmó permiso de creación, mínimo de ocho caracteres recortados, contraseña obligatoria y bloqueo completo, cinco intentos por token/IP cada 15 minutos, verificación restringida independiente con código de 15 minutos y cinco fallos, accesos de 30 minutos separados para destinatario/contraseña y entrega de imágenes según formato en Solo lectura. Las capturas siguen válidas.",
  "related": [
    "hc-create-link",
    "hc-share-change-password",
    "hc-named-recipients",
    "hc-revoke-link",
    "hc-share-preflight-private-window"
  ],
  "keywords": [
    "compartir archivos con contraseña",
    "contraseña segura de enlace para compartir",
    "enlace privado de archivos",
    "contraseña de enlace incorrecta",
    "código de verificación de destinatario",
    "acceso compartido de 30 minutos",
    "seguridad al compartir archivos"
  ],
  "sourceRevision": 3,
  "sourceHash": "b86e54b5870eeb382c1051e6ce9316148d4fa749e1530d67fa07eff726e27738"
}
---
Añade la contraseña antes de generar o enviar el enlace. Cada URL conserva sus ajustes: proteger una nueva no cambia las anteriores al mismo archivo o carpeta.

El secreto controla el acceso por ese token público. No cifra el elemento guardado, identifica al destinatario, cambia la pertenencia al espacio de trabajo ni recupera copias descargadas.

## Pasos: crea un enlace público protegido

1. Abre **Archivos** y busca el archivo, la carpeta o el conjunto.
2. Abre **Compartir** y elige **Mediante enlace**.
3. Revisa **Caduca en**. Caducidad y contraseña son controles independientes.
4. Amplía **Opciones avanzadas**.
5. Introduce el secreto en **Contraseña (opcional)**. El campo indica **Mínimo: 8 caracteres**.
6. Elige otros controles: **Solo lectura.**, **Eliminar los metadatos de las fotos.** o **Límite de descargas (opcional)**.
7. Pulsa **Generar enlace**.
8. En **Enlace para compartir creado**, copia la URL y pulsa **Listo**.

dosya elimina los espacios de la contraseña al principio y al final. Un resultado no vacío con menos de ocho caracteres devuelve **Password must be at least 8 characters**.

El rol del miembro necesita **create_share_links**. La política del espacio de trabajo puede rechazar con **Share links are disabled for this workspace**. Si exige contraseña, un campo vacío devuelve **This workspace requires a password on all share links**. Un enlace **full_lock** también exige contraseña.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp" target="_blank" rel="noopener noreferrer" aria-label="Open the full sharing-dialog password screenshot"><img src="/screenshots/share-password-2026-10-10.webp" width="454" height="748" loading="lazy" decoding="async" alt="Diálogo Share con Advanced options, contraseña Password enmascarada y Generate link listo para crear la URL protegida." /></a>
  <figcaption>Completa <strong>Contraseña (opcional)</strong> antes de <strong>Generar enlace</strong>. Solo pertenece a la URL que creas. <a href="/screenshots/share-password-2026-10-10.webp" target="_blank" rel="noopener noreferrer">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Prueba el primer acceso del destinatario

1. Abre una ventana privada nueva que nunca haya visitado esa URL.
2. Pega el enlace completo. Para un archivo, indica **This file is password protected**.
3. Escribe el secreto en **Password**.
4. Completa la verificación humana si aparece y pulsa **Unlock**.
5. Confirma el nombre de archivo, carpeta o conjunto previsto.
6. Comprueba que las vistas previas y descargas respeten los ajustes. Probar una descarga puede consumir un uso del límite.

Acertar la contraseña crea un acceso firmado de 30 minutos para ese token en el navegador. Puedes recargar sin otra petición mientras sea válido. Prueba en privado desde cero para reproducir la primera vista del destinatario.

<figure class="help-screenshot">
  <a href="/screenshots/password-recipient-2026-10-10.webp" target="_blank" rel="noopener noreferrer" aria-label="Open the full recipient password-prompt screenshot"><img src="/screenshots/password-recipient-2026-10-10.webp" width="660" height="600" loading="lazy" decoding="async" alt="Página pública del archivo: This file is password protected, con Password y Unlock marcados para la contraseña." /></a>
  <figcaption>El destinatario introduce la contraseña y pulsa <strong>Unlock</strong>. Es distinto de iniciar sesión en dosya. <a href="/screenshots/password-recipient-2026-10-10.webp" target="_blank" rel="noopener noreferrer">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/password-unlocked-2026-10-10.webp" target="_blank" rel="noopener noreferrer" aria-label="Open the full unlocked-file header screenshot"><img src="/screenshots/password-unlocked-2026-10-10.webp" width="400" height="80" loading="lazy" decoding="async" alt="Cabecera del archivo público desbloqueada con project-notes.txt tras aceptar la contraseña." /></a>
  <figcaption>Verifica el nombre tras desbloquear para no probar la contraseña copiada en otra URL. <a href="/screenshots/password-unlocked-2026-10-10.webp" target="_blank" rel="noopener noreferrer">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Límites de intentos de contraseña

El punto de conexión de contraseña permite cinco intentos por token e IP cada 15 minutos. Mantiene además un bloqueo por fallos consecutivos del enlace frente a intentos distribuidos entre IP. Los errores incluyen **Incorrect password** y **Too many attempts, try again later.**

No sigas adivinando. Confirma URL y contraseña con el remitente por un canal privado conocido. Repetir puede bloquear al destinatario correcto hasta que termine el bloqueo o el propietario cambie la contraseña por API.

La contraseña distingue mayúsculas. Se quitan espacios iniciales y finales antes de verificar.

## Combina contraseña y destinatarios concretos

En **Compartir → Por correo**, marca **Solo estas personas pueden abrirlo.** para restringir el enlace. Tener URL y contraseña ya no basta:

1. El destinatario introduce el correo que recibió el enlace.
2. **Send code** devuelve el mismo mensaje genérico para invitados y no invitados, sin revelar la lista.
3. Un invitado recibe seis dígitos que caducan a los 15 minutos.
4. El código permite cinco fallos. Si caduca o acumula cinco fallos, pide otro.
5. La verificación crea un acceso de destinatario independiente de 30 minutos.
6. Si también hay contraseña, después se pide y crea su propio acceso de 30 minutos.

Los dos accesos usan cookies y sujetos firmados distintos. Verificar el correo no sustituye la contraseña; la contraseña no elude la verificación de destinatario.

Las invitaciones de solicitudes públicas de archivos usan otro modelo: su URL atribuye las subidas a un correo sin código de verificación por correo.

## Entrega y conserva los datos de acceso con seguridad

Envía la URL probada y la contraseña exacta por canales de confianza separados si puedes. Quien consiga ambas puede reenviarlas, salvo restricción a destinatarios concretos.

Abre **Compartido → Míos** tras entregar y verifica destino, indicador de contraseña, caducidad, modo de acceso y descarga. Revisa enlaces anteriores al mismo elemento. Revoca los que deban cesar: cierra el token al instante sin vuelta atrás.

La contraseña no elimina las copias descargadas. **Solo lectura.** quita controles normales y entrega contenido apto en línea. JPEG, PNG y HEIC se recodifican a WebP con lado mayor de hasta 1.600 px. WebP, AVIF, GIF, SVG, BMP e ICO pueden entregarse en línea con sus bytes originales. Solo lectura no garantiza ocultarlos en toda imagen previsualizable. Lo visible se puede capturar.

## Cambia o quita la contraseña después

La web actual no edita contraseñas de enlaces existentes. Revoca la URL y crea otra con el secreto nuevo. Corta el acceso al instante porque usa otro token.

La API actualiza un enlace activo conservando URL. Los nuevos desbloqueos exigen la nueva contraseña; un acceso emitido puede valer el resto de sus 30 minutos. No puede quitarse si la política del espacio de trabajo la exige o el enlace usa bloqueo completo.

Sigue [Cambia la contraseña de un enlace](/sharing/share-change-password) para ambos procesos.

## Solución de problemas

**Falta la petición de contraseña.** Usa una ventana privada nueva y confirma que copiaste la URL protegida, no otra anterior sin protección.

**La contraseña correcta recibe error de enlace privado.** Verifica primero el correo invitado. El servidor comprueba ese control antes de la contraseña.

**Sigue abierto tras cambiar contraseña por API.** El navegador puede tener acceso válido de 30 minutos. Revoca para cortar al instante.

**El enlace protegido caducó o se revocó.** La contraseña no lo reabre. El remitente debe ampliar el plazo de un enlace activo editable o crear otro tras revocar.

**El elemento no está disponible.** Puede estar borrado, bajo un bloqueo completo u oculto al creador. El propietario debe corregir su estado o crear otro enlace.

## Resultado esperado

Un destinatario público nuevo debe introducir la contraseña antes de ver contenido. Un destinatario restringido debe demostrar primero que controla el buzón invitado y después introducir contraseña si ambos controles están activos.

## Guías relacionadas

- [Crea un enlace seguro para compartir archivos](/sharing/create-link)
- [Cambia la contraseña de un enlace](/sharing/share-change-password)
- [Restringe el enlace a destinatarios concretos](/sharing/named-recipients)
- [Revoca un enlace para compartir archivos](/sharing/revoke-link)
- [Prueba un enlace en privado](/sharing/share-preflight-private-window)
