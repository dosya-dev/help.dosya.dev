---
{
  "articleId": "hc-s3-fix-signature-time-error",
  "locale": "es",
  "revision": 1,
  "title": "Corrige un error de hora en la firma S3",
  "summary": "Distingue una firma S3 que no coincide de una URL prefirmada caducada, revisa el reloj del equipo que firma y reintenta con una solicitud nueva de solo lectura a dosya.",
  "category": "integrations",
  "articleSlug": "s3-fix-signature-time-error",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado el 14/10/2026 frente a implementación y pruebas locales. Evidencias: apps/api/src/lib/s3/auth.ts; apps/api/src/lib/s3/auth.presign-expiry.unit.test.ts; apps/api/src/lib/api-key-auth.ts; apps/api/src/pages/s3/[...path].ts; apps/api/src/lib/s3/xml.ts; apps/api/src/lib/s3/operations/list-objects.ts; apps/web/src/pages/integrations/s3.tsx; apps/web/src/components/api-keys/api-keys-section.tsx; apps/api/src/pages/api/me/api-keys/s3-credentials.ts. El código no implementa RequestTimeTooSkewed ni tolerancia al desfase en cabeceras normales o prefirmas futuras. Referencias oficiales: https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-troubleshooting.html; https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html; https://docs.aws.amazon.com/cli/latest/topic/s3-config.html; https://support.apple.com/guide/mac-help/set-the-date-and-time-mchlp2996/mac; https://learn.microsoft.com/windows-server/networking/windows-time-service/windows-time-service-tools-and-settings; https://www.freedesktop.org/software/systemd/man/latest/timedatectl.html. Comandos externos derivados de fuentes y comprobados con casos locales temporales donde se indica; sin credenciales de producción ni escrituras remotas. Las capturas mantienen su alcance de verificación original. Fuentes oficiales adicionales consultadas: https://github.com/systemd/systemd/blob/main/man/timedatectl.xml; https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-envvars.html. Corrección de revisión: la ilustración anterior se sustituyó por un diagrama del proceso derivado de fuentes que sigue la guía actual. Se inspeccionaron ambos temas de 1200x675 sin texto cortado y el comportamiento en página estrecha y a tamaño completo; muestran fases de comandos, no una interfaz inventada. Corrección puntual del 22/10/2026 frente a apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/kv-cache.ts y apps/help/src/content/articles/revoke-api-key.md: distingue pérdida de clave secreta de posible exposición, prioriza revocarla ante exposición y mantiene la salvedad de propagación de caché documentada. La fecha de revisión completa y las capturas mantienen su alcance original. No se cambió ninguna credencial ni se ejecutó ninguna solicitud remota.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "corregir error S3 RequestTimeTooSkewed",
    "error SignatureDoesNotMatch",
    "URL prefirmada caducada",
    "reloj y firma S3"
  ],
  "sourceRevision": 6,
  "sourceHash": "b79a5f8a8d71fac20fa3c7435580aecf2ef753a4f4595b94def06bfca46f575a"
}
---
Lee los valores exactos **Code** y **Message** de la respuesta S3 antes de cambiar el reloj o las credenciales. `RequestTimeTooSkewed`, `SignatureDoesNotMatch` y una URL prefirmada caducada son errores distintos. La pasarela actual de dosya devuelve los dos últimos casos descritos abajo: **no** implementa una respuesta `RequestTimeTooSkewed` ni una tolerancia documentada al desfase del reloj en solicitudes normales.

<figure class="help-screenshot"><a class="process-diagram-link" href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14-dark.webp"><picture class="process-diagram"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14.webp" alt="Diagrama: distingue una firma que no coincide de una URL prefirmada caducada, comprueba quién firma, crea una solicitud nueva y prueba un listado del contenedor de solo lectura." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Diagrama: distingue una firma que no coincide de una URL prefirmada caducada, comprueba quién firma, crea una solicitud nueva y prueba un listado del contenedor de solo lectura. <a class="process-diagram-full" href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar: identifica el error real

Guarda el estado, los valores Code/Message del XML sin datos sensibles, la versión del cliente y el servidor/ruta real del punto de conexión de una operación con error. El XML de autenticación de dosya incluye **RequestId** (ahora `0`), no un campo garantizado de hora del servidor o desfase máximo. Quita Authorization, los secretos S3 y toda la consulta de la URL prefirmada de lo que compartas.

| Respuesta | Significado en la implementación actual de dosya |
| --- | --- |
| 403 `SignatureDoesNotMatch` / `The request signature does not match` | La firma SigV4 recalculada difiere. Revisa el par de claves o los datos firmados que hayan cambiado. Este mensaje por sí solo no prueba que el reloj esté mal. |
| 403 `AccessDenied` / `Request has expired` | La solicitud prefirmada supera su marca de tiempo firmada más la duración declarada. |
| 400 `InvalidRequest` / `X-Amz-Expires is required for presigned requests` | La solicitud autenticada por consulta omitió la duración de validez obligatoria. |
| 400 `InvalidRequest` / `X-Amz-Expires must be an integer between 1 and 604800 seconds` | La duración declarada no es válida. Regenera la solicitud en vez de editarla. |
| 400 `InvalidRequest` / `Invalid X-Amz-Date` | La fecha prefirmada no tiene el formato `YYYYMMDDTHHMMSSZ` que lee el analizador. |
| 403 `AccessDenied` / `Missing X-Amz-Date` | La solicitud firmada por cabecera no tiene marca de tiempo. |
| 403 `InvalidAccessKeyId` | Su ID de acceso no es válido, está revocado o caducado, o no está disponible por otro motivo. Sincronizar la hora no restablece la clave. |

La duración verificada de una prefirma es **1–604.800 segundos (siete días)**. El servidor acepta el instante exacto de caducidad y rechaza cualquier instante posterior. El código actual de cabeceras no comprueba un margen general de «±5/15 minutos» y las prefirmas no tienen margen de desfase futuro. No confíes en que una firma de cabecera antigua siga sirviendo ni supongas una tolerancia AWS: genera una solicitud nueva en cada reintento.

Si el cliente indica **RequestTimeTooSkewed**, comprueba si la solicitud fue realmente a `api.dosya.dev/s3`, en vez de AWS, otro servicio o un proxy. La explicación del cliente puede resumir otra respuesta subyacente. La [guía de resolución de problemas](https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-troubleshooting.html) de AWS explica errores de firma AWS por el reloj; no establece una política de hora de dosya.

## Pasos: revisa la hora en el equipo que firma

1. Pausa la tarea automática con errores para que deje de reenviar los mismos datos firmados. Anota si firma tu ordenador, un contenedor, un ejecutor de compilaciones o un servidor de aplicaciones: corregir el reloj del navegador no repara una firma creada en otro equipo.
2. Inspecciona la hora UTC de ese sistema. Los comandos siguientes solo muestran hora y estado; no cambian el equipo:

```sh
# macOS or Linux
 date -u '+%Y-%m-%dT%H:%M:%SZ'
# Linux systems that use systemd (not every container has it)
 timedatectl status
```

```powershell
# Windows PowerShell
(Get-Date).ToUniversalTime().ToString('yyyy-MM-ddTHH:mm:ssZ')
w32tm /query /status
```

3. Compara con una referencia horaria de confianza de tu organización. UTC representa el mismo instante en todas las zonas; cambiar solo la zona visible no sincroniza el reloj. La cabecera HTTP Date de un servidor puede revelar grandes diferencias, pero no es un servicio de referencia horaria y los proxies o cachés pueden hacerla engañosa.
4. Si la hora es incorrecta, usa el ajuste automático admitido por el sistema o el servicio horario del administrador. En macOS, Date & Time ofrece fecha/hora automáticas; en Windows, Date & time ofrece controles de sincronización; en Linux con systemd, revisa el estado NTP. En dispositivos gestionados, máquinas virtuales y contenedores, puede hacer falta que el administrador del anfitrión corrija la sincronización. Vuelve a confirmar la salida UTC tras cambiarla.

Estos comandos pueden necesitar un servicio o permiso de tu plataforma. Que `timedatectl` o `w32tm` dé error no prueba que las credenciales de dosya sean inválidas. Mantén sincronizado al firmante sin desactivar la verificación HTTPS ni ampliar los permisos de la clave.

## Pasos: prueba una solicitud nueva de solo lectura

Usa un perfil de AWS CLI v2 bien configurado, aquí `dosya-help-check`. Debe tener el par ID de acceso/clave secreta **S3**, con `us-east-1` y `s3.addressing_style` fijado en `path`. Obtén el par en **Perfil → Claves API**, despliega una clave con S3 y elige **Credenciales S3 → Activar**; la clave secreta solo está disponible en ese diálogo de generación. Usa una clave **Solo lectura** para diagnosticar, limitada a tu espacio de trabajo y con la pasarela S3 permitida. Tu rol también debe permitir S3 y el listado de archivos.

Configura el perfil de forma interactiva con `aws configure --profile dosya-help-check` en vez de pasar la clave secreta como argumento del intérprete. Nunca sobrescribas otro perfil no relacionado. Fija el direccionamiento por ruta con `aws configure set s3.addressing_style path --profile dosya-help-check`. Sustituye `ws_example` por **Bucket** de **Integraciones → S3**:

```sh
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api list-objects-v2 --bucket ws_example --max-keys 1 --no-paginate
```

Este comando firma una solicitud nueva; reintentar una URL prefirmada guardada no lo hace. Espera una página de listado, quizá sin Contents si la ubicación está vacía, y un código de salida cero de la CLI. Listar en solo lectura no sobrescribe ni elimina archivos. Si la solicitud se rechaza por protocolo, rol, IP, horas activas o uso, se ha resuelto el síntoma de hora/firma, pero aún debes corregir el acceso. La clave no puede superar tu rol. No hace falta mejorar el plan solo para corregir la firma, aunque siguen vigentes los límites de claves y las cuotas habituales.

## Enlaces prefirmados, proxies y firmas que no coinciden

**URL caducada.** Pide a la aplicación de confianza que la generó que cree otra cuando su firmante tenga la hora correcta. No amplíes `X-Amz-Expires`, reescribas `X-Amz-Date` ni quites parámetros a mano: participan en la firma. Una URL prefirmada contiene credenciales: compártela solo con el destinatario previsto y nunca en diagnósticos públicos. Regenerarla da una URL nueva, no un enlace público permanente de dosya. Revocar la credencial de la que depende también elimina el acceso.

**La hora es correcta pero persiste SignatureDoesNotMatch.** Empareja el ID `DOSYA…` con la clave secreta generada para esa misma clave. Confirma que el punto de conexión incluye `/s3`, está activo el direccionamiento por ruta y llegan intactos el método, la ruta del objeto, la consulta codificada, la cabecera Host y la cabecera de hash del contenido firmados. Un proxy que reescriba un componente firmado puede invalidar la firma. Revisa qué perfil elige la tarea que falla: sin `--profile` explícito, puede usar credenciales del entorno. Inspecciona en privado los orígenes previstos con `aws configure list --profile dosya-help-check`.

**Solicitud en caché o repetida.** Evita que la tarea reutilice cabeceras Authorization o URLs prefirmadas guardadas y deja que su SDK firme cada solicitud al enviarla. Reenviar los mismos bytes conserva la caducidad antigua. Si pruebas acceso directo sin proxy, compara las rutas con una firma nueva en cada una, sin llevar la misma firma entre servidores distintos.

**Clave secreta perdida o expuesta.** **Activa · mostrar** de S3 no permite recuperarla. Si se ha perdido sin sospecha de exposición, crea credenciales de sustitución, actualiza el firmante, valídalas y después revoca la clave antigua. Si sospechas exposición, revoca primero la clave de API expuesta y acepta la interrupción temporal: no la mantengas activa mientras pruebas otra. Revocar es irreversible y afecta a todos los clientes que usan esa clave o par, pero deja intactos los archivos en la nube. La invalidación de caché empieza al revocar, aunque otros entornos aislados o cachés perimetrales pueden retener la autorización temporalmente. Verifica que la credencial antigua se rechace con una solicitud inocua de solo lectura. No renueves claves de otros clientes solo porque una solicitud esté mal formada.

## Resultado esperado

Una solicitud nueva de solo lectura funciona en el contenedor de dosya previsto o devuelve un rechazo de acceso exacto que puedes diagnosticar aparte. No hizo falta modificar datos para comprobar la firma. Anota en privado el firmante, punto de conexión y marca de tiempo corregidos para que la tarea programada use la misma configuración la próxima vez.

## Guías relacionadas

- [Perfil de AWS CLI y prueba de transferencia](/integrations/s3-aws-cli-connect)
- [Campos de conexión S3 y límites de permisos](/integrations/s3-connect)
- [Resuelve otros errores de acceso S3](/troubleshooting/s3)
