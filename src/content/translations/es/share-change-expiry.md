---
{
  "articleId": "hc-share-change-expiry",
  "locale": "es",
  "revision": 1,
  "title": "Amplía o acorta la caducidad de un enlace",
  "summary": "Edita el plazo de un enlace activo o caducado sin revocar en la app móvil. Conserva la URL con los máximos de caducidad del espacio de trabajo y Free.",
  "category": "sharing",
  "articleSlug": "share-change-expiry",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código verificado localmente el 2026-10-14 con apps/mobile/app/shares/[id].tsx, apps/mobile/src/share/EditShareSheet.tsx, apps/mobile/src/share/expiry.ts, apps/api/src/pages/api/shares/[id].ts, apps/api/src/lib/share/update.ts y apps/api/src/lib/share/apply-update.ts. No se editó ningún enlace en producción.",
  "related": [
    "hc-create-link",
    "hc-password-link"
  ],
  "keywords": [
    "cambiar caducidad de enlace",
    "caducidad de enlace compartido",
    "ampliar acceso de archivo compartido",
    "compartir archivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "9468b51c4908d81891851b2f47ac276d9934008ebee22bfea1a16af8c93125e1"
}
---
La app nativa puede cambiar el mismo enlace si no está revocado, incluso si ha caducado. Guardar otra caducidad mantiene token y URL entregados y aplica el plazo nuevo al instante. La web actual muestra caducidad en Compartido, pero no ofrece este editor.

<figure class="help-screenshot"><a href="/screenshots/share-change-expiry-help-workflow-2026-10-14.webp"><img src="/screenshots/share-change-expiry-help-workflow-2026-10-14.webp" alt="Edición de caducidad en detalle móvil de dosya: Editar, elegir nuevo plazo y Guardar cambios." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Cambia la duración del registro existente para que toda copia de la URL enviada siga el plazo guardado. <a href="/screenshots/share-change-expiry-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Quién puede editar el enlace

En iPhone o Android, abre **Compartido**, elige **Míos** y el enlace. El creador necesita **Ver enlaces compartidos propios**; **Ver todos los enlaces compartidos** permite editar el ajeno. El destino debe seguir en el ámbito del espacio de trabajo del miembro. Un revocado no tiene **Editar** y devuelve **This link has been revoked and can no longer be changed** si lo intenta un cliente antiguo.

Opciones de caducidad: **1 hora**, **24 horas**, **7 días**, **30 días**, **90 días**, **Elegir fecha** y **Nunca**. La fecha personalizada debe quedar al menos un minuto después y hasta 3.650 días desde que guardes. El máximo del espacio de trabajo reduce sin aviso una opción mayor, incluido **Nunca**. Para un creador Free, el cambio también se limita a siete días desde editar.

## Pasos

1. En móvil, abre **Compartido** y el enlace cuyo plazo quieras cambiar.
2. Confirma nombre de archivo y **Caduca** actual en los detalles.
3. Toca **Editar**; usa el selector **Caduca** de **Editar este enlace**.
4. Elige un valor predefinido. Para fecha exacta, **Elegir fecha**, fija calendario y revisa **Funciona hasta el ...**.
5. Revisa avisos de otros controles cambiados. Cambiar solo la caducidad no quita la contraseña ni cambia los destinatarios o el modo de solo lectura.
6. Toca **Guardar cambios**. Si se guarda, muestra **Enlace cambiado** y cierra.
7. Vuelve a abrir los detalles y lee el plazo resultante. Usa el guardado: no supongas que **Nunca** o una fecha lejana eludió el máximo del plan o espacio de trabajo.

<figure class="help-screenshot"><a href="/screenshots/share-links-overview-2026-10-13.webp"><img src="/screenshots/share-links-overview-2026-10-13.webp" alt="Lista Compartido con estado y caducidad para localizar un enlace no revocado y editarlo en móvil." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La lista distingue activos, próximos a caducar, caducados y revocados. Caducados se editan; revocados son definitivos. <a href="/screenshots/share-links-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué cambia para los destinatarios

Ampliar un plazo activo alarga el uso de la misma dirección. Ampliar uno caducado no revocado más allá de ahora reactiva esa URL: no crea otra. Acortarlo puede cerrar el acceso a todos al pasar el nuevo instante. **Nunca** quita la fecha solo si el espacio de trabajo y plan lo permiten. No reenvía correo ni avisa a externos: comunica tú un cambio de plazo relevante.

Si dejas el calendario de caducidad incompleto, dice **Falta la fecha. Indica cuándo caduca.** Una fecha pasada o demasiado cercana da **Expiry must be at least a minute in the future**; una excesiva, **Expiry cannot be more than 3650 days from now**. **Aún no se ha cambiado nada.** deja **Guardar cambios** desactivado.

## Resultado esperado

Los detalles muestran la caducidad final guardada y toda copia de la URL la respeta. La dirección no cambia ni se crea otro enlace.

## Guías relacionadas

- [Crea un enlace para compartir](/sharing/create-link)
- [Añade una contraseña](/sharing/password-link)
