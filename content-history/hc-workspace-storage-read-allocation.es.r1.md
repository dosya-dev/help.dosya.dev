---
{
  "articleId": "hc-workspace-storage-read-allocation",
  "locale": "es",
  "revision": 1,
  "title": "Interpreta la asignación de almacenamiento del espacio de trabajo",
  "summary": "Interpreta el almacenamiento usado, total y libre del espacio de trabajo. Distingue su límite máximo del margen disponible de la cuenta: la asignación no reserva espacio.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-read-allocation",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en local el 14/10/2026 con apps/api/src/lib/quota.ts, pages/api/workspaces/index.ts, workspaces/[id]/index.ts, workspaces/[id]/upload-limits.ts, apps/web/src/components/layout/dashboard-sidebar.tsx y las pruebas de vista de almacenamiento. No se hizo ninguna solicitud a producción.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "interpretar asignación de almacenamiento del espacio de trabajo",
    "controles de almacenamiento del espacio de trabajo",
    "cuota de almacenamiento del espacio de trabajo",
    "almacenamiento en la nube para equipos"
  ],
  "sourceRevision": 5,
  "sourceHash": "593d49f7dd8ac1a51439946a1c73bc1ab4625410306303f11a1741630f20cce5"
}
---
El selector de espacios de trabajo resume cuánto almacenamiento puede usar realmente cada uno. Lee **usado**, **total** y **libre** juntos: se aplican a la vez el límite del espacio de trabajo y el almacenamiento de la cuenta del propietario.

Un límite no reserva bytes. **Libre** es el menor valor entre el margen del espacio de trabajo y el almacenamiento restante de la cuenta del propietario. Otros espacios de trabajo de esa cuenta pueden reducirlo aunque este no haya cambiado.

<figure class="help-screenshot"><a href="/screenshots/workspace-storage-read-allocation-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-storage-read-allocation-help-workflow-2026-10-14.webp" alt="Lectura del almacenamiento del espacio de trabajo: bytes usados, total mostrado, espacio libre efectivo y margen disponible compartido de la cuenta del propietario." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Usa la línea **libres de total** del selector para saber cuánto puedes subir. Revisa **Límites máximos** para saber si el total procede de un límite del espacio de trabajo. <a href="/screenshots/workspace-storage-read-allocation-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Cómo se calculan los valores

| Campo | Cálculo |
| --- | --- |
| **usado** | Bytes no negativos imputados al espacio de trabajo. El contenido en la papelera cuenta hasta que se vacía de forma permanente. |
| **total** | Límite explícito del espacio de trabajo en bytes, si lo hay. Si no, almacenamiento efectivo de la cuenta del propietario. |
| **libre** | `max(0, min(total − workspace used, account limit − usage across all owned workspaces))`. |
| **límite** | **Límite total de almacenamiento del espacio de trabajo** × 1.073.741.824 bytes, o ausente si el espacio de trabajo no tiene límite. |
| **uso de la cuenta** | Suma de los contadores de almacenamiento usado en todos los espacios de trabajo propiedad de la misma cuenta. |

La interfaz usa unidades binarias: 1 MB son 1.048.576 bytes, 1 GB son 1.073.741.824 bytes y 1 TB son 1.099.511.627.776 bytes. Los valores de al menos 1 GB se redondean. Usa los bytes exactos al probar cerca de un límite.

## Pasos

1. Abre el selector de espacios de trabajo y localiza el previsto por su nombre e icono.
2. Anota la línea **… libres de …**. El primer valor es el espacio libre efectivo; el segundo, el total descrito antes.
3. Cambia a ese espacio de trabajo y abre **Ajustes → Límites máximos** si tu rol tiene **Acceder a Ajustes**.
4. Lee **Límite total de almacenamiento del espacio de trabajo**. Si está vacío, el total sigue el almacenamiento de la cuenta del propietario. No significa cero bytes.
5. Compara el **margen disponible del límite del espacio de trabajo** con el restante de toda la cuenta del propietario. El menor explica el espacio libre del selector.
6. Revisa **Almacenamiento por miembro** si una persona no puede subir aunque quede espacio libre. Esa regla suma los bytes del miembro y el archivo entrante.
7. En automatizaciones o clientes propios, consulta la respuesta upload-limits del espacio de trabajo. `storage_remaining_bytes` es orientativo: su caché puede tener 60 segundos de antigüedad. El servidor decide con los bytes medidos.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Desglose de almacenamiento de dosya: uso del espacio de trabajo y almacenamiento asignado restante en la cuenta del propietario." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Todos los espacios de trabajo de la cuenta comparten su margen disponible. El límite de un espacio de trabajo solo afecta a sus propias escrituras. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Ejemplos

Una cuenta tiene 100 GB en total y 80 GB usados entre sus espacios de trabajo. El espacio de trabajo A tiene un límite de 50 GB y usa 20 GB. Su límite deja 30 GB, pero la cuenta solo deja 20 GB. Por eso A muestra 20 GB libres.

Una cuenta tiene 500 GB en total y usa 100 GB. El espacio de trabajo B tiene un límite de 25 GB y usa 24 GB. La cuenta tiene un margen disponible de 400 GB, pero al espacio de trabajo le queda 1 GB. Por eso muestra 1 GB libre.

Enviar un archivo de 5 GB a la papelera no cambia de inmediato el contador de uso. Eliminar definitivamente ese contenido libera almacenamiento. Moverlo a otro espacio de trabajo de la misma cuenta puede cambiar ambos contadores, pero no reduce el uso total de la cuenta.

## Resuelve lecturas inesperadas

**El espacio de trabajo parece vacío, pero queda poco espacio libre.** Otro espacio de trabajo de la misma cuenta consume el almacenamiento compartido. Abre **Panel de espacios de trabajo** en la cuenta para localizar el uso de sus espacios de trabajo.

**El total es un número redondo menor que el plan.** Hay un **Límite total de almacenamiento del espacio de trabajo** explícito. Solo alguien con **Acceder a Ajustes** y **Cambiar límite total de almacenamiento** puede cambiarlo.

**Se alcanza un límite de subida, pero queda espacio libre.** Mira **Almacenamiento por miembro**, **Tamaño máximo de archivo al subir**, las reglas de extensiones y los límites de la credencial. La cifra de almacenamiento solo cubre la capacidad total de la cuenta y del espacio de trabajo.

**El valor no refleja una transferencia reciente.** Actualiza cuando termine la operación. El valor de bytes restantes de la comprobación previa puede tardar hasta 60 segundos en actualizarse por la caché. El control final mide los bytes reales antes de guardarlos.

## Resultado esperado

El espacio libre anotado coincide con el menor margen disponible aplicable y nunca es negativo. Antes de cambiar ajustes, puedes determinar si la subida está limitada por el espacio de trabajo, el almacenamiento compartido del propietario o una regla por miembro o archivo.

## Guías relacionadas

- [Revisa la asignación de almacenamiento](/workspaces/storage-allocation)
- [Entiende el uso de almacenamiento](/uploading/storage-usage)
