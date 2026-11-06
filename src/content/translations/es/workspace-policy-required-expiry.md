---
{
  "articleId": "hc-workspace-policy-required-expiry",
  "locale": "es",
  "revision": 1,
  "title": "Exige caducidad en los enlaces para compartir del espacio de trabajo",
  "summary": "Fija una duración máxima de los enlaces del espacio de trabajo, prueba cómo se acortan los plazos más largos o Nunca y distingue el límite de la caducidad predeterminada.",
  "category": "workspaces",
  "articleSlug": "workspace-policy-required-expiry",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Texto y comportamiento verificados en apps/web/src/pages/settings.tsx, components/share-modal.tsx, apps/api/src/pages/api/workspaces/[id]/settings.ts, lib/share/expiry.ts, create.ts, update.ts y sus pruebas. Inspección solo del repositorio, sin cambiar políticas de producción.",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "política del espacio de trabajo de caducidad obligatoria",
    "aplicación de políticas del espacio de trabajo",
    "política de caducidad de enlaces para compartir",
    "almacenamiento en la nube para equipos"
  ],
  "sourceRevision": 5,
  "sourceHash": "403893c8b2768d366aa93ba1054e21e20b74387475fa97943ed0d61075fef702"
}
---
dosya exige caducidad mediante **Caducidad máxima de enlaces para compartir**. Si fijas una duración positiva, los enlaces nuevos no pueden ser permanentes. Si eliges una fecha posterior o **Nunca**, el plazo se reduce sin aviso al máximo del espacio de trabajo.

Este límite es distinto de **Caducidad predeterminada de enlaces para compartir**. El predeterminado preselecciona una opción que puedes cambiar al compartir. El máximo es el límite final del servidor.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-required-expiry-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-policy-required-expiry-help-workflow-2026-10-14.webp" alt="Proceso de caducidad de enlaces: fija el máximo del espacio de trabajo y comprueba que un enlace nuevo con Nunca se acorte hasta ese límite." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Elige un valor positivo en **Caducidad máxima de enlaces para compartir**, guarda y comprueba la caducidad real devuelta para un enlace de prueba. <a href="/screenshots/workspace-policy-required-expiry-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Controles disponibles

Ajustes ofrece estos máximos: **Sin límite**, **1 día**, **7 días**, **30 días**, **90 días** y **1 año**. **Sin límite** quita el límite del espacio de trabajo. No obliga a crear enlaces permanentes: el diálogo sigue empezando con el valor predeterminado.

**Caducidad predeterminada de enlaces para compartir** ofrece **7 días (estándar)**, **1 día**, **7 días**, **30 días**, **90 días** y **1 año**. Sin valor predeterminado del espacio de trabajo, el diálogo web empieza en 7 días. El valor guardado debe ser entero de 1 a 3.650 días y no superar el máximo del espacio de trabajo.

Los roles integrados Propietario y Administrador pueden editar ambos campos. Un rol personalizado necesita **Acceder a Ajustes** y **Gestionar ajustes**. El límite se aplica a enlaces para compartir de archivos, carpetas, conjuntos y los creados por correo por el servicio común.

## Pasos

1. Activa el espacio de trabajo previsto y abre **Ajustes → Seguridad**.
2. Busca **Caducidad máxima de enlaces para compartir**, cuya descripción dice **Limitar el tiempo de validez de los enlaces para compartir.**
3. Elige la mayor duración permitida por la política de la organización y pulsa Guardar a su lado.
4. Fija **Caducidad predeterminada de enlaces para compartir** en un valor igual o inferior al máximo. Usa el valor predeterminado para orientar el uso normal, no como límite obligatorio.
5. Abre un archivo sin datos confidenciales y crea un enlace de prueba. En **Caduca en**, elige a propósito **Nunca** o una fecha posterior al máximo.
6. Completa el enlace y revisa su caducidad real en Compartido o en sus estadísticas. El servidor debe devolver una fecha y hora no posterior a `creation time + maximum days`.
7. Edita el enlace de prueba e intenta superar de nuevo el máximo. Cambiar la caducidad aplica la misma regla del espacio de trabajo y conserva el token.
8. Pulsa **Revocar** en el enlace de prueba tras anotar el resultado. Un enlace revocado ya no se puede editar.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Referencia de Ajustes de Seguridad del espacio de trabajo con caducidad máxima y predeterminada de enlaces para compartir en filas separadas." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>El máximo impone un límite superior. El valor predeterminado de la fila contigua solo fija la opción inicial del diálogo para compartir. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Plazos y enlaces existentes

El máximo se calcula al crear el enlace o editar su caducidad. Un límite de 7 días es la hora Unix actual más 7 × 86.400 segundos. La fecha elegida debe estar al menos 60 segundos en el futuro y no superar 3.650 días desde ahora.

Guardar un máximo nuevo del espacio de trabajo no modifica los enlaces anteriores sin editar. Un enlace permanente o de larga duración conserva su fecha guardada hasta que se edite la caducidad, se revoque o caduque. Revisa los enlaces actuales por separado al endurecer la política.

Quienes crean enlaces con un plan gratuito ya tienen un límite de uso razonable de siete días, aunque el campo del espacio de trabajo muestre **Sin límite**. Si se aplican ambos límites, prevalece la caducidad más temprana.

El destinatario solo puede usar el enlace hasta la caducidad final guardada, no hasta el plazo excesivo que intentó fijar el creador. Como el ajuste es silencioso, revisa la respuesta de creación correcta. El éxito no demuestra que se conserve la fecha solicitada.

## Resolución de problemas

**You don't have permission: manage settings.** Obtén acceso a Ajustes y **Gestionar ajustes** o pide a un Propietario o Administrador que aplique el límite.

**default share expiry cannot be longer than this workspace's share link cap of … days.** Baja el valor predeterminado al máximo o menos, o sube antes el máximo.

**default share expiry days must be a whole number between 1 and 3650, or empty for no default.** Usa una opción predefinida o vacía el valor. El máximo del espacio de trabajo sigue siendo independiente.

**Expiry must be at least a minute in the future.** Elige una fecha posterior. Las diferencias de reloj entre cliente y servidor pueden invalidar una fecha casi inmediata.

**Expiry cannot be more than 3650 days from now.** Elige una fecha anterior. El máximo absoluto de 10 años se aplica aunque **Caducidad máxima de enlaces para compartir** muestre **Sin límite**.

**Un enlace anterior sigue mostrando Nunca.** El máximo no es retroactivo. Ajusta la caducidad del enlace a la política o revócalo y créalo de nuevo.

## Resultado esperado

Todos los enlaces nuevos del espacio de trabajo caducan como máximo en el plazo configurado, aunque se intente elegir **Nunca**. El valor predeterminado sigue siendo una preferencia inicial visible. Los enlaces antiguos se revisan de forma expresa, sin dar por hecho que hayan cambiado.

## Guías relacionadas

- [Fija políticas del espacio de trabajo](/workspaces/policies)
- [Elige roles](/workspaces/roles)
