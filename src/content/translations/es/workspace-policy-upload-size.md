---
{
  "articleId": "hc-workspace-policy-upload-size",
  "locale": "es",
  "revision": 1,
  "title": "Fija una política de tamaño de subida del espacio de trabajo",
  "summary": "Fija el tamaño máximo de cada archivo subido, conoce cómo se aplica en GiB en los distintos métodos y prueba el límite sin arriesgar datos de producción.",
  "category": "workspaces",
  "articleSlug": "workspace-policy-upload-size",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en local el 14/10/2026 con apps/web/src/pages/settings.tsx, apps/api/src/pages/api/workspaces/[id]/settings.ts y upload-limits.ts, lib/upload/extension-policy.ts, init-gates.ts, measured-quota.ts y sus pruebas de límites. No se intentó ningún ajuste ni subida en producción.",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "política de tamaño de subida del espacio de trabajo",
    "aplicación de políticas del espacio de trabajo",
    "límite de tamaño de archivo al subir",
    "almacenamiento en la nube para equipos"
  ],
  "sourceRevision": 5,
  "sourceHash": "58c3fe2660de6a62b62a31aee59aee8e2e4c81a9afb61972e3eee622a120e6a1"
}
---
**Tamaño máximo de archivo al subir** limita cada archivo en todo el espacio de trabajo. Es distinto del almacenamiento de la cuenta, límite total del espacio, almacenamiento por miembro, subidas simultáneas y límites de la credencial de API.

El valor aparece en GB, pero se aplica en bytes binarios: cada GB introducido equivale a 1.073.741.824 bytes. Esta regla acepta un archivo que iguale el límite y rechaza uno que lo supere en un byte.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-upload-size-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-policy-upload-size-help-workflow-2026-10-14.webp" alt="Política de tamaño de subida: fija un máximo en GB enteros en el espacio de trabajo y prueba archivos por debajo y por encima." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Guarda **Tamaño máximo de archivo al subir** y comprueba el límite con archivos de prueba cuyos tamaños exactos en bytes conozcas. <a href="/screenshots/workspace-policy-upload-size-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Permisos y valores permitidos

Los roles integrados Propietario y Administrador pueden cambiar este campo. Un rol personalizado necesita **Acceder a Ajustes** y **Cambiar tamaño máximo de archivo**. Los miembros que no puedan editarlo sí pueden consultar el límite de subida aplicable antes de enviar archivos.

Usa un valor entero de al menos 1 GB para una política práctica. La API redondea los ajustes de almacenamiento a GB enteros, permite vaciar el campo para quitar el límite y rechaza valores superiores al almacenamiento asignado efectivo del propietario. Rechaza valores negativos o no numéricos. Introducir `0` crea un límite de cero bytes y bloquea todo archivo no vacío. Si no quieres fijar un tamaño máximo por archivo en el espacio de trabajo, vacía el campo.

El servidor comprueba el tamaño declarado antes de abrir una subida reanudable y los bytes reales al completarla. Declarar menos bytes de los que tiene el archivo no evita la política. El mismo control cubre sesiones de subida normales y entradas de datos con bytes medidos, como lotes, sincronización e importación. Un cliente o protocolo puede imponer un límite menor adicional.

## Pasos

1. Cambia al espacio de trabajo que deba recibir la regla y abre **Ajustes → Límites máximos**.
2. Busca **Tamaño máximo de archivo al subir**. Comprueba el sufijo **GB** y que no edites **Almacenamiento por miembro** ni **Límite total de almacenamiento del espacio de trabajo**.
3. Introduce el valor aprobado en GB enteros, sin superar la capacidad del plan mostrada para el propietario.
4. Pulsa el icono Guardar junto a la fila. El aviso de éxito dice **Límite actualizado.** y **Se ha guardado tu límite máximo.**
5. Actualiza **Ajustes → Límites máximos** y comprueba que se muestre el mismo número.
6. Sube un archivo de prueba bastante menor que el límite. Confirma que se complete y que sus bytes exactos sean correctos.
7. Prueba otro archivo mayor que `configured GB × 1,073,741,824`. El servidor debe rechazarlo con el mensaje de límite de tamaño del espacio de trabajo y no publicar un archivo completado.
8. Elimina el archivo aceptado y vacía la papelera si necesitas liberar sus bytes del cómputo de almacenamiento.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Referencia de Ajustes → Límites máximos con la fila Tamaño máximo de archivo al subir y su control Guardar propio." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>El máximo por archivo tiene su permiso y acción Guardar propios. Cambiarlo no aumenta la capacidad de la cuenta ni la total del espacio de trabajo. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué reciben los usuarios y clientes

- Las respuestas previas a la subida muestran `max_file_size_gb` a los miembros autenticados del espacio de trabajo para que los clientes avisen antes de enviar.
- Superar la regla del espacio devuelve **File exceeds the … GB size limit for this workspace**.
- Una credencial con un límite de bytes menor puede responder antes con su propio HTTP 413. Deben cumplirse ambos límites.
- El cuerpo multiparte debe coincidir con el tamaño declarado al iniciar. Si es mayor, puede devolver **Upload body is larger than the file_size declared at init**.
- El punto de conexión de lotes pequeños tiene un límite de transporte propio de 5 MiB por archivo y puede devolver **File too large for batch**, aunque el ajuste del espacio sea mayor.

Bajar el valor no cambia el tamaño ni elimina archivos o versiones completadas. El límite nuevo se aplica a operaciones posteriores que añadan bytes, incluida una versión nueva subida con un nombre de archivo existente.

## Resolución de problemas

**You don't have permission: change max file size.** Pide al propietario el permiso específico y acceso a Ajustes o que un administrador autorizado guarde la regla.

**max_file_size_gb must be a positive number or empty.** Quita el texto y los valores negativos. Usa GB enteros o deja el campo vacío para no guardar un máximo por archivo del espacio de trabajo.

**max file size gb cannot exceed your plan's … GB storage limit. Upgrade your plan for more.** Reduce el campo al máximo del plan indicado. No se puede permitir que un archivo supere todo el almacenamiento asignado efectivo.

**Se rechaza un archivo que parece menor que el límite.** Comprueba sus bytes reales, no el tamaño redondeado del sistema operativo. Revisa los límites de credencial, plan, espacio de trabajo total, miembro, extensión y ruta de lotes.

**No aparece el aviso al guardar.** La interfaz muestra **No se pudo guardar.** y mantiene el valor anterior del servidor. Recarga Ajustes antes de fiarte del número editado.

## Resultado esperado

El máximo guardado en GB enteros se conserva al actualizar. Un archivo controlado menor o igual al límite de bytes puede pasar esta política. Uno mayor se rechaza antes de ser un elemento completado del espacio de trabajo. Cambiar los ajustes no elimina archivos existentes.

## Guías relacionadas

- [Fija políticas del espacio de trabajo](/workspaces/policies)
- [Elige roles](/workspaces/roles)
