---
{
  "articleId": "hc-link-expiry",
  "locale": "es",
  "revision": 1,
  "title": "Fija y comprueba la caducidad real de un enlace",
  "summary": "Elige una caducidad predefinida o personalizada, revisa los límites del espacio de trabajo y del plan y confirma cuándo dejará de funcionar el enlace creado.",
  "category": "sharing",
  "articleSlug": "link-expiry",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se verificaron diálogo Share inglés, página pública caducada, Compartido, estadísticas, código web/API y pruebas de caducidad el 2026-10-12. Capturas de datos ficticios locales aislados con API actual. Se confirmaron valores predefinidos, personalizado y Nunca, mínimo de un minuto, máximo de diez años, valores predeterminados y máximos del espacio de trabajo, tope Free de siete días, respuesta 410 y conservación del archivo original. No se dejó caducar ningún enlace en producción.",
  "related": [
    "hc-create-link",
    "hc-named-recipients",
    "hc-link-activity",
    "hc-revoke-link"
  ],
  "keywords": [
    "caducidad de enlace para compartir",
    "caducidad personalizada",
    "enlace caducado",
    "caducidad real",
    "límite de enlaces Free",
    "máximo de caducidad del espacio de trabajo",
    "no caducar nunca"
  ],
  "sourceRevision": 1,
  "sourceHash": "dafc7f986fb155c857e7bb725bc2a674d3172dc0f02ec7d25a88ff941f053712"
}
---
Elige **Caduca en** al crear el enlace y verifica el resultado en **Compartido**. El valor elegido es una solicitud: el máximo del espacio de trabajo o los siete días de Free pueden acortarlo. Confía en la fecha mostrada tras crear el enlace.

La caducidad impide nuevos accesos por esa URL. No borra el archivo original del espacio de trabajo ni quita copias ya descargadas.

## Antes de empezar

- Completa la subida del archivo y confirma que tienes permiso para crear enlaces.
- Decide cuándo los destinatarios deben dejar de poder acceder, con margen para su zona horaria y jornada.
- Prueba como destinatario en un navegador nuevo. Ver contenido ya descargado no prueba que otra solicitud funcione.
- Revisa la política del espacio de trabajo con su propietario si los enlaces caducan antes de lo previsto.

## Pasos: elige la caducidad

1. Abre **Archivos**, busca el elemento y pulsa **Compartir**.
2. Elige **Mediante enlace** para una URL normal o sigue en **Por correo** para destinatarios concretos. Ambos usan **Caduca en**.
3. Elige **1 hora**, **24 horas**, **7 días**, **30 días**, **90 días**, **Fecha personalizada…** o **Nunca**.
4. En **Fecha personalizada…**, introduce una fecha y hora locales al menos un minuto posteriores a la hora actual. La aplicación las convierte en el instante exacto guardado.
5. Revisa aparte los ajustes de contraseña, solo lectura o límites de descargas y genera o envía el enlace.

<figure class="help-screenshot">
  <a href="/screenshots/share-custom-expiry-2026-10-12.webp"><img src="/screenshots/share-custom-expiry-2026-10-12.webp" alt="Diálogo Share del PDF ficticio Launch review con By link y Custom date seleccionados en Expires in y campo de fecha y hora visible." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Elige Fecha personalizada… si no encaja un valor predefinido. Usa la fecha y hora locales del navegador; el acceso depende del instante guardado. <a href="/screenshots/share-custom-expiry-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Comprueba la caducidad real

1. Abre **Compartido** después de crear el enlace.
2. Busca el elemento y lee **Caducidad** y **Estado**. Un plazo próximo aparece como **A punto de caducar**.
3. Abre sus detalles. **Controles del enlace** muestra tiempo restante o **Nunca**.
4. Si la fecha es anterior a la pedida, conserva el resultado mostrado. No prometas la fecha más larga.
5. Copia y prueba la URL final solo tras revisarla.

La aplicación valida fechas personalizadas hasta diez años desde la creación. El espacio de trabajo puede fijar un máximo menor. En Free, cada enlace nuevo dura hasta siete días, aunque elijas **30 días**, **90 días** o **Nunca**. Prevalece el límite menor.

## Límites de caducidad y comportamiento al vencer

La API compara la caducidad guardada con la hora actual. Una vez pasada, indica que ha caducado y la página pública muestra **Link expired**. Quien no guardara el archivo ya no puede iniciar otra visualización o descarga con ese enlace.

<figure class="help-screenshot">
  <a href="/screenshots/share-link-expired-2026-10-12.webp"><img src="/screenshots/share-link-expired-2026-10-12.webp" alt="Página pública de dosya con Link expired e indicación de que el enlace ya no está disponible." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>La URL caducada deja de entregar el elemento. El archivo original del espacio de trabajo no cambia. <a href="/screenshots/share-link-expired-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

Es un instante exacto: personas en distintas zonas horarias pueden ver horas distintas del mismo momento. Considera la ubicación del destinatario al fijar el plazo.

## Resultado esperado

El enlace funciona hasta su caducidad guardada, sujeto al resto de ajustes de acceso. Después, el destinatario ve **Link expired** y el propietario lo ve caducado en **Compartido**. Archivo, versiones, comentarios y otros enlaces siguen en el espacio de trabajo.

## Solución de problemas

**La caducidad es anterior a la elegida.** Revisa el enlace creado en Compartido. El máximo del espacio de trabajo o los siete días de Free pueden reducir silenciosamente un plazo mayor, incluido **Nunca**.

**Se rechaza Fecha personalizada…** Elige una fecha local válida al menos un minuto posterior a la hora actual. La API actual rechaza fechas a más de 3.650 días de la creación.

**El destinatario dice que caducó antes.** Compara caducidad real, su zona horaria y la URL completa usada. Confirma que no abriera otro enlace anterior al mismo archivo.

**Indica revocado, no caducado.** Una persona con permiso lo cerró manualmente. Es otro estado final y puede ocurrir antes de la caducidad programada.

**El destinatario conserva una copia.** Caducar controla entregas futuras de dosya. No recupera bytes descargados ni capturas hechas con el enlace activo.

## Preguntas frecuentes

### ¿Por qué la caducidad es anterior a lo elegido?

El máximo del espacio de trabajo o los siete días de Free acortaron la duración pedida. Revisa el resultado real en **Compartido**.

### ¿Caducar borra el archivo original?

No. Solo deja de funcionar esa URL. El archivo del espacio de trabajo y otros enlaces siguen hasta cambiarlos o borrarlos aparte.

### ¿Qué significa Nunca?

Solicita que no se programe la caducidad. El máximo del espacio de trabajo o Free pueden imponer una fecha límite. El propietario puede revocar en cualquier momento.

## Guías relacionadas

- [Crea un enlace para compartir](/sharing/create-link)
- [Comparte con destinatarios concretos](/sharing/named-recipients)
- [Lee accesos y descargas del enlace](/sharing/link-activity)
- [Revoca un enlace para compartir](/sharing/revoke-link)
