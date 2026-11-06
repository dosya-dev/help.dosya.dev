---
{
  "articleId": "hc-free-plan",
  "locale": "es",
  "revision": 1,
  "title": "Conoce las cuotas del plan Free",
  "summary": "Conoce las cuotas de almacenamiento, transferencias, enlaces para compartir, espacios de trabajo, miembros y retención de Free, dónde ver el uso y qué ocurre al llegar al límite.",
  "category": "account",
  "articleSlug": "free-plan-allowances",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se revisaron las páginas de uso razonable de Free y precios de producción el 12/10/2026 y el indicador de almacenamiento actual de la app web local. La tabla publicada confirmó 5 GB de base permanente, almacenamiento por recomendaciones, cuotas de transferencia y simultaneidad por credencial, recuentos de claves de API y webhooks, cuotas de descargas y enlaces activos, espacios de trabajo propios, miembros, las 46 ubicaciones y retención de Free. No se copiaron precios de pago: la página actual de precios es la referencia vigente. Corrección puntual de límites de protocolos comprobada en código el 22/10/2026 en apps/api/src/lib/usage/plan-limits.ts, apps/api/src/lib/usage/plan-limits.unit.test.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/pages/s3/[...path].byte-metering.unit.test.ts, apps/api/src/pages/webdav/[...path].ts, apps/api/src/pages/webdav/[...path].byte-metering.unit.test.ts, apps/api/src/lib/plans.ts y src/pages/fair-use.astro. Se confirmaron exenciones de llamadas y simultaneidad del plan en WebDAV/S3/SFTP, se conservaron restricciones explícitas de clave/rol y salida diaria y se inspeccionó la captura histórica de la tabla pública. La tabla del 12/10/2026 solo es una instantánea fechada de la política. No se consultaron el catálogo de planes ni los protocolos en producción. No cambia lastReviewed de la guía completa. Corrección puntual de disponibilidad comprobada en código el 26/10/2026 frente a la comparación de precios, el derecho a identidad visual, la invitación familiar y el control del chat de soporte. Se corrigió la afirmación de todas las funciones en la apertura y preguntas, distinguiendo compartir un plan familiar de pago y unirse desde Free. El chat en vivo depende de la política de planes de pago publicada y del control de activación gradual, sin nuevas consultas de ajustes de producción. No cambian las instantáneas históricas ni la fecha de revisión completa.",
  "related": [
    "hc-create-account",
    "hc-create-link",
    "hc-create-workspace-region",
    "hc-api-key"
  ],
  "keywords": [
    "plan Free",
    "5 GB de almacenamiento",
    "uso razonable",
    "límite diario de transferencia",
    "límite de enlaces para compartir",
    "límite de espacios de trabajo",
    "límite de miembros",
    "cuota de API",
    "retención"
  ],
  "sourceRevision": 3,
  "sourceHash": "18a5e212a3b30e76304723441a4678ba55e6bea559bbd0652f3306ceabeb5cb5"
}
---
Free es permanente y empieza con 5 GB de almacenamiento. No exige tarjeta ni tiene caducidad o cuenta atrás. Cada recomendación puede añadir 5 GB, hasta cinco: un máximo de 25 GB adicionales según la política publicada actual.

Free incluye apps, API, WebDAV, S3, SFTP, enlaces para compartir y Vault, con cuotas de transferencia, objetos, equipo y retención de historial. La identidad visual del espacio de trabajo y compartir almacenamiento con familiares exigen un plan de pago. Desde Free puedes unirte al plan familiar de otra persona. La [página de precios](https://dosya.dev/pricing/) actual ofrece chat en vivo en planes de pago y solicitudes de soporte en todos. Revisa la [página de uso razonable](https://dosya.dev/fair-use/) actual antes de diseñar un proceso automatizado o de gran volumen: las cuotas pueden cambiar tras la revisión de esta guía.

## Antes de empezar

- Confirma que el espacio de trabajo activo de la web es aquel cuyo almacenamiento quieres revisar.
- Distingue **almacenamiento usado** de **datos transferidos**. Un archivo de 2 GB guardado una vez ocupa unos 2 GB. Descargarlo o transferirlo después puede consumir la cuota diaria sin crear otra copia almacenada.
- Distingue usar la app directamente de una credencial. Los contadores de bytes por credencial y los de enlaces públicos por cuenta son distintos. El código actual de WebDAV, S3 y SFTP exime las llamadas y la simultaneidad de los límites del plan, pero aplica los límites explícitos de clave o rol.
- Consulta la capacidad y los precios de pago actuales en la [página de precios](https://dosya.dev/pricing/).

## Pasos para identificar la cuota aplicable

1. Abre la app web y lee el nombre del espacio de trabajo activo sobre la barra lateral.
2. Revisa al pie su almacenamiento usado y disponible.
3. Identifica qué se detuvo: transferencia de API o protocolo, descarga de un enlace para compartir, creación de clave o enlace, invitación al espacio o acceso al historial antiguo.
4. Busca su fila en la tabla y comprueba si la cuota se reinicia, se libera al caducar o eliminar un elemento o exige otro plan.
5. Lee el mensaje de dosya antes de reintentar. La cuota diaria se reanuda al reiniciarse su ventana. Un máximo de objetos suele exigir eliminar uno o esperar a que caduque.

<figure class="help-screenshot">
  <a href="/screenshots/web-app-navigation-2026-10-12.webp"><img src="/screenshots/web-app-navigation-2026-10-12.webp" alt="Panel web de dosya con el espacio de trabajo activo y su indicador de almacenamiento al pie de la barra lateral." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Revisa el nombre del espacio de trabajo sobre la barra lateral y su indicador abajo a la izquierda. El almacenamiento corresponde al espacio activo. <a href="/screenshots/web-app-navigation-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Cuotas de Free publicadas: revisión fechada

Estos valores de política pública se revisaron el 12/10/2026. Son una instantánea fechada, sin garantizar que todo límite antiguo siga aplicándose igual. Lee la distinción de implementación antes de diagnosticar un rechazo de protocolo:

| Área | Cuota Free | Qué la libera o reinicia |
| --- | --- | --- |
| Almacenamiento base | 5 GB permanentes | Borra datos innecesarios, vacía la papelera cuando proceda, añade recomendaciones o cambia de plan. |
| Almacenamiento por recomendaciones | 5 GB por recomendación, hasta 5 | Rige el programa de recomendaciones. Consulta el estado en su pantalla de la cuenta. |
| API, WebDAV y S3 por credencial: instantánea publicada | 60 peticiones/minuto, 5 GB/día, 2 transferencias simultáneas en la tabla revisada | Las exenciones de llamadas/simultaneidad de abajo sustituyen ese resumen antiguo. Los bytes dependen del catálogo activo. |
| Claves de API | 3 | Borra una que no uses antes de crear otra. |
| Puntos de conexión de webhooks | 3 en total | Borra uno que no uses antes de crear otro. |
| Descargas de enlaces para compartir | 10 GB/día por cuenta | Se reinicia la ventana diaria. Agotada la cuota, los visitantes ven una página de saturación temporal. |
| Enlaces para compartir activos | 5 a la vez, hasta 7 días cada uno | Revoca uno sin uso o espera su caducidad. |
| Espacios de trabajo propios | 3 | Los existentes se mantienen. Un espacio de otra persona no cuenta salvo que seas su propietario. |
| Miembros por espacio de trabajo | 5, incluido tú | Quita un miembro innecesario o cambia de plan. La pertenencia al espacio de otro no cuenta entre los tres propios. |
| Ubicaciones de almacenamiento | Las 46 publicadas | La ubicación se elige al crear el espacio de trabajo. El plan no reduce el catálogo. |
| Historial de versiones | 7 días y las 10 más nuevas por defecto | La limpieza programada quita las antiguas y conserva la actual. La política del espacio puede afectar al máximo de versiones. |
| Papelera | 7 días | Los archivos se eliminan definitivamente tras la retención. |
| Historial de actividad | 7 días | La actividad antigua sale de la retención visible. |

<figure class="help-screenshot">
  <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Tabla de uso razonable de dosya: cuotas de Free y planes de pago para transferencias, enlaces, equipos y retención." width="704" height="657" loading="lazy" decoding="async" /></a>
  <figcaption>Esta captura inspeccionada del 12/10/2026 conserva la tabla publicada. La fila de 60 peticiones y dos transferencias es histórica, sin probar que WebDAV o S3 actuales reciban esos límites del plan. Lee la nota de implementación. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Aplicación actual de límites de protocolos

El código comprobado el 22/10/2026 distingue WebDAV, S3 y SFTP de REST: el plan no limita sus peticiones ni transferencias simultáneas. Sí se aplica un límite explícito de peticiones o simultaneidad por clave o rol. También sigue vigente el límite diario de salida del plan. El control contra abusos de la pasarela es independiente. El límite de bytes se carga del catálogo activo. Un valor estático de respaldo no prueba la cuota configurada en producción.

Interpreta cada rechazo actual de S3 o WebDAV por su mensaje. Las 60 peticiones por minuto y dos transferencias simultáneas de la tabla antigua no bastan para diagnosticarlo. Usa el mensaje específico de clave/rol o control contra abusos y Retry-After si aparece.

## Qué ocurre al alcanzar una cuota

Las cuotas de transferencia pausan el trabajo adicional, sin ralentizar cada transferencia. Se rechazan nuevas peticiones hasta reiniciarse la ventana y un enlace para compartir puede mostrar saturación temporal. Una transferencia en curso puede completarse. Alcanzar la cuota no borra archivos ni revoca la credencial.

Los máximos de objetos funcionan de otra forma. Con tres claves de API, las existentes siguen funcionando, pero no puedes crear otra hasta borrar una o cambiar de plan. Con cinco enlaces Free activos, los existentes siguen activos. Revoca uno o espera su caducidad antes de crear otro.

La retención es limpieza programada, no un contador de uso. Puede eliminar automáticamente versiones Free fuera de plazo. La papelera se vacía definitivamente según su calendario y la actividad antigua sale del historial visible. Limpiar versiones no elimina la actual de un archivo activo.

## Sin cargo de salida no significa transferencia Free ilimitada

dosya no añade a la factura cargos de salida por gigabyte. Free conserva cuotas diarias de uso razonable documentadas para credenciales de API/protocolo y descargas de enlaces públicos. Al agotarse, el trabajo espera al reinicio de la ventana. No genera un cargo inesperado de transferencia.

Los planes de pago indican actualmente que API, WebDAV y S3 no tienen medición de uso por defecto y las descargas de enlaces no se miden. Pueden aplicarse límites generales de solicitudes contra abusos y por seguridad en todos los planes. Consulta la referencia para desarrolladores y habla con soporte antes de usar una cuenta personal de almacenamiento como sistema de distribución pública.

## Resultado esperado

Identificas si el comportamiento se debe a la capacidad, una cuota de transferencia por tiempo, el recuento de objetos o la retención. Sabes dónde ver el almacenamiento del espacio de trabajo actual y si debes esperar, quitar algo sin uso, restaurar dentro de plazo o revisar los planes de pago actuales.

## Límites y fecha de revisión

Esta guía conserva la política pública revisada el 12/10/2026 y añade una comprobación puntual de implementación del 22/10/2026. [Uso razonable](https://dosya.dev/fair-use/) y [precios](https://dosya.dev/pricing/) describen la política. El código distingue límites del plan y de acceso explícitos. El límite exacto de bytes activo, el reinicio y el contador pertinente proceden del catálogo cargado y la respuesta del producto. Esta revisión de código no consultó el catálogo de producción. Crear otra credencial no cambia necesariamente una cuota de enlaces por cuenta.

## Solución de problemas

**Una subida indica que falta almacenamiento.** Revisa el espacio de trabajo activo y su indicador lateral. Quita datos innecesarios, revisa la papelera y las versiones o amplía la capacidad. Cambiar de espacio cambia la capacidad mostrada.

**Un cliente API, WebDAV o S3 recibe un límite de solicitudes.** Detén los reintentos rápidos automáticos y lee el rechazo. WebDAV, S3 y SFTP no reciben límites de peticiones o simultaneidad del plan. Los rechazos sí pueden deberse a límites explícitos de clave/rol, salida diaria y controles contra abusos. REST también puede recibir los límites del plan cargados para esa interfaz. Sigue Retry-After si aparece, reduce el paralelismo ante un rechazo explícito de simultaneidad y espera la ventana de bytes adecuada. No supongas que todo 429 es el límite Free de 60 peticiones.

**Un enlace público muestra saturación temporal.** La cuenta puede haber servido sus 10 GB diarios de Free de enlaces para compartir. El enlace y el archivo de origen siguen intactos. Los visitantes pueden volver al reiniciarse la ventana diaria.

**dosya no crea otro enlace para compartir.** Free permite cinco activos a la vez. Revoca uno sin uso o espera su caducidad. Pueden durar hasta siete días.

**dosya no crea otro espacio de trabajo ni invita a otro miembro.** Free permite ahora tres espacios propios y cinco miembros por espacio, propietario incluido. Alcanzar el máximo no quita espacios ni miembros existentes.

**Falta una versión, un archivo borrado o actividad antigua.** Revisa la retención de Free de siete días que corresponda. Restaura antes de vencer el plazo. Cambiar de plan tras la limpieza no recupera el historial caducado.

## Preguntas frecuentes

### ¿Caduca el plan Free?

No. Free es permanente según lo publicado, empieza con 5 GB y no exige tarjeta.

### ¿Hay funciones desactivadas en Free?

Algunas exigen un plan de pago, como la identidad visual del espacio de trabajo y compartir almacenamiento con familiares. Desde Free puedes unirte al plan familiar de otro. La página actual de precios ofrece chat en vivo en planes de pago y solicitudes de soporte también en Free. Free tiene cuotas menores y retención más corta. Consulta la [comparación actual de planes](https://dosya.dev/pricing/) antes de elegir.

### ¿Me cobrará dosya si transfiero demasiados datos?

No se añade un cargo de salida por gigabyte. La cuota Free correspondiente pausa nuevas peticiones o descargas hasta reiniciarse.

### ¿Unirme al espacio de trabajo de otro consume uno de mis tres propios?

No. El máximo publicado se aplica a los espacios de trabajo propios.

## Guías relacionadas

- [Crea una cuenta y verifica tu correo](/account/create-and-verify-account)
- [Crea un enlace para compartir](/sharing/create-link)
- [Crea un espacio de trabajo y elige su ubicación de almacenamiento](/workspaces/create-and-choose-region)
- [Crea y protege una clave de API](/developers/api-key)
