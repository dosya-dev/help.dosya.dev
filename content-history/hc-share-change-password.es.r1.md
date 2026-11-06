---
{
  "articleId": "hc-share-change-password",
  "locale": "es",
  "revision": 1,
  "title": "Cambia la contraseña de un enlace para compartir",
  "summary": "Sustituye un enlace desde la web para cortar el acceso al instante o comprende qué pasa con los destinatarios actuales al cambiar la contraseña por API sin cambiar la URL.",
  "category": "sharing",
  "articleSlug": "share-change-password",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-14 con apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/shares/[id].ts, apps/api/src/pages/api/shares/[id].unit.test.ts, apps/api/src/lib/share/apply-update.ts, apps/api/src/lib/share/update.ts, apps/api/src/lib/auth.ts, apps/api/src/lib/share/access.ts y apps/api/src/pages/api/share/[token]/unlock.ts. Se verificó que la web crea y revoca, sin editar enlaces; revocación inmediata e irreversible, API PATCH mantiene URL, cambio de contraseña reinicia contador de fallos, accesos ligados al token por 30 minutos, verificación de destinatario independiente y políticas de contraseña obligatoria/bloqueo completo que impiden quitarla. La captura inspeccionada sigue válida. Corrección puntual comprobada el 2026-10-23 con apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/pages/api/share/[token]/download-all.ts y src/components/share/ShareShell.astro. Se corrigieron campos de conjuntos y ZIP y matizaron instrucciones de descarga para no prometer controles ignorados ni imágenes derivadas universales. Fecha completa y capturas conservan su alcance. Sin acciones de compartir en producción.",
  "related": [
    "hc-password-link",
    "hc-revoke-link",
    "hc-share-preflight-private-window",
    "hc-named-recipients"
  ],
  "keywords": [
    "cambiar contraseña de enlace para compartir",
    "renovar contraseña de archivos compartidos",
    "sustituir enlace protegido con contraseña",
    "revocar URL antigua compartida",
    "acceso existente de enlace",
    "contraseña de enlace de dosya"
  ],
  "sourceRevision": 4,
  "sourceHash": "1e1a582719ee7f83c5b4bf641b615fb2b73946bc72d3da938204a62f9c288688"
}
---
La web actual de dosya no edita contraseñas de enlaces existentes. Cambiarla desde la web exige revocar la URL antigua y crear otra. Corta al instante el servicio del token antiguo y el acceso de los destinatarios.

La API puede cambiar la contraseña sin cambiar la URL. Tiene otro efecto: quienes tengan acceso de desbloqueo emitido pueden conservarlo hasta que caduque el plazo de 30 minutos. Elige el proceso según el motivo del cambio.

## Pasos

### Elige cómo renovar la contraseña

- **Revoca y sustituye** tras una divulgación accidental, al quitar destinatarios o ante cualquier evento que exija el cierre inmediato de la URL antigua.
- Usa **actualización por API sin cambiar URL** solo si importa conservarla y aceptas hasta 30 minutos restantes de acceso.
- Ninguno recupera archivos descargados, exportados o capturados.

### Antes de sustituir el enlace en la web

- Revisa nombre, URL, estado, **Acceso**, **Contraseña**, caducidad y descarga en los detalles.
- Avisa a los destinatarios activos de que la URL dejará de funcionar al confirmar.
- Elige una contraseña nueva de al menos ocho caracteres, distinta de la anterior y de tu cuenta de dosya.
- Anota los controles que debas conservar: destinatarios, caducidad, solo lectura, eliminación de metadatos, límite de descargas y título.
- Envía URL y contraseña por canales separados si puedes.

### Revoca la URL antigua

1. Abre **Compartido → Míos** y busca la fila correcta.
2. Abre los detalles y verifica **Contraseña: Configurada**.
3. Pulsa **Revocar** o **Revocar enlace**.
4. Lee la confirmación: el acceso cesa al confirmar, se conserva el registro y no se puede deshacer.
5. En **¿Revocar este enlace?**, pulsa **Revocar enlace**. El diálogo indica pérdida de acceso inmediata e irreversible.
6. Prueba en privado que la URL antigua muestre **Link revoked**.

Revocar cierra el token incluso a navegadores que lo desbloquearon. Un acceso de contraseña anterior no revive un enlace revocado: el estado se revisa antes de entregar contenido o descargas.

### Crea el enlace nuevo con contraseña

1. Abre **Archivos** y busca el mismo archivo, carpeta o conjunto.
2. Abre compartir y elige **Por correo** para invitados o **Mediante enlace** para quien reciba la URL.
3. Fija la caducidad y abre **Opciones avanzadas**.
4. Introduce el valor nuevo en **Contraseña (opcional)**; el campo indica **Mínimo: 8 caracteres**.
5. Vuelve a aplicar **Solo lectura**, **Eliminar los metadatos de las fotos.**, **Límite de descargas (opcional)**, **Título (opcional)** y destinatarios según necesites.
6. Pulsa **Generar enlace** o **Enviar**.
7. En una ventana privada nueva, confirma que la contraseña antigua devuelve **Incorrect password** y la nueva desbloquea.
8. Envía URL y contraseña nuevas a los destinatarios y actualiza mensajes, documentos o automatizaciones con la dirección revocada.

Al sustituir un conjunto, el punto de conexión de creación aplica contraseña, caducidad, destinatarios, título y mensaje, pero ignora solo lectura, eliminación de metadatos y límite de descargas del diálogo. Fija y verifica el modo de solo lectura o el máximo requerido en el editor móvil antes de entregarlo. No supongas que se aplicaron las casillas al crear.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp"><img src="/screenshots/share-password-2026-10-10.webp" alt="Diálogo Share con Advanced options, contraseña nueva introducida y Generate link disponible." width="454" height="748" loading="lazy" decoding="async" /></a>
  <figcaption>Introduce el secreto nuevo en <strong>Opciones avanzadas</strong> antes de <strong>Generar enlace</strong>. En la web se crea otra URL. <a href="/screenshots/share-password-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Acceso de destinatarios tras sustituir

La URL revocada deja de funcionar al instante, incluso con su cookie de contraseña. La nueva usa otro token: no hereda accesos anteriores de destinatario ni contraseña. Los invitados deben verificar su correo en la nueva URL restringida e introducir contraseña si ambos controles están activos.

La contraseña nueva no altera permisos del espacio de trabajo: controla solo el enlace público nuevo. Las copias locales ya guardadas se conservan.

## Cambios de contraseña por API sin cambiar URL

`PATCH /api/shares/:id` fija otra contraseña conservando token y URL. Debes poder gestionar el enlace: ser miembro con `view_all_shares` o su creador con un rol que incluya `view_own_shares`.

Una actualización sin cambiar URL:

- guarda el hash del valor nuevo, nunca texto sin cifrar;
- reinicia el contador de fallos y el bloqueo temporal del enlace;
- exige ocho caracteres como mínimo si no está vacía;
- conserva URL, contador de descargas, destinatarios y controles no modificados;
- exige la nueva para desbloqueos nuevos;
- no invalida una cookie emitida: el acceso firmado se liga al token, no al hash de contraseña.

El acceso de contraseña dura 30 minutos. Quien desbloqueó justo antes del cambio puede seguir hasta que caduque. Revoca y sustituye si no aceptas ese intervalo.

## Reglas del espacio de trabajo y bloqueo

- El espacio de trabajo puede exigir contraseña. Quitarla devuelve `share_password_required`.
- Un enlace con bloqueo completo debe conservarla. Vaciarla devuelve `share_lock_mode_needs_password`, salvo que la misma actualización cambie antes el modo.
- Uno revocado devuelve **This link has been revoked and can no longer be changed**. Crea otro.
- Se limita la frecuencia de fallos: cinco intentos por token/IP cada 15 minutos y bloqueo por fallos consecutivos del enlace.
- La verificación del correo sigue siendo independiente. Cambiar la contraseña no añade ni quita invitados.

## Resultado esperado

Al sustituir en la web, confirma que la URL antigua esté revocada y la nueva pida la contraseña nueva en una ventana privada. Revisa su fila e indicador en **Compartido → Míos**.

Para API, prueba la misma URL en un navegador sin cookies anteriores del enlace. Verifica que falle la contraseña antigua y funcione la nueva. Cuenta los 30 minutos de vigencia de accesos emitidos antes del cambio.

## Solución de problemas

**No hay botón de cambiar contraseña.** Es normal en la web actual. Revoca y crea otro enlace.

**La URL antigua aún muestra contenido tras cambiar por API.** Puede conservar acceso de desbloqueo. Espera su caducidad de 30 minutos o revoca para cortar al instante.

**La contraseña antigua parece abrir la URL nueva.** Confirma el token nuevo y usa una ventana privada nueva. Una sesión desbloqueada puede confundir pruebas API con la misma URL.

**La nueva URL abre sin contraseña.** Revisa el indicador en **Compartido → Míos**. Si falta, revoca esa URL y crea otra completando Contraseña antes de enviar.

**Un invitado no abre el enlace nuevo.** Confirma su correo en la lista nueva. Debe verificarlo primero e introducir después la contraseña.

## Guías relacionadas

- [Añade contraseña a un enlace](/sharing/password-link)
- [Revoca un enlace para compartir](/sharing/revoke-link)
- [Prueba un enlace en privado](/sharing/share-preflight-private-window)
- [Restringe a destinatarios concretos](/sharing/named-recipients)
