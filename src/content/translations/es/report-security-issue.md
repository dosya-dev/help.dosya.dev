---
{
  "articleId": "hc-report-security-issue",
  "locale": "es",
  "revision": 1,
  "title": "Comunica una vulnerabilidad de forma segura",
  "summary": "Comunica una vulnerabilidad reproducible por el formulario del programa de recompensas por vulnerabilidades de dosya. Protege datos ajenos y separa investigación, avisos de abuso y soporte.",
  "category": "troubleshooting",
  "articleSlug": "report-security-issue",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisados localmente el 15/10/2026 src/pages/bug-bounty.astro, public/.well-known/security.txt, src/pages/report-abuse.astro y los campos y gestión del formulario actual. No se probaron vulnerabilidades ni se enviaron informes externos.",
  "related": [
    "hc-contact-support-safely",
    "hc-support-privacy",
    "hc-suspicious-activity",
    "hc-encryption-at-rest"
  ],
  "keywords": [
    "comunicar vulnerabilidades de seguridad",
    "programa de recompensas por vulnerabilidades de dosya",
    "divulgación responsable",
    "problema de seguridad",
    "informe de vulnerabilidad",
    "archivo security.txt"
  ],
  "sourceRevision": 1,
  "sourceHash": "7cc8c9c22feabb1068cc0ca68e6b415053ce630be77bb7c92c962fa9cec0ac17"
}
---
Usa el **formulario del programa de recompensas por vulnerabilidades** en [dosya.dev/bug-bounty](https://dosya.dev/bug-bounty/) para fallos de seguridad del producto. Es el canal de envío y recoge los datos para la evaluación inicial. **security@dosya.dev** admite dudas del programa, no informes de vulnerabilidades.

Prueba solo con **tu propia cuenta**, espacios de trabajo, archivos y datos. Detente al reunir las pruebas mínimas del problema. No accedas, cambies, descargues ni elimines contenido ajeno, ni hagas análisis destructivos o masivos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-light-href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/report-security-issue-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/report-security-issue-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" alt="Informe seguro de vulnerabilidades: reproducción limitada, envío por formulario y objetivo de evaluación inicial en catorce días." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Reúne la prueba segura mínima, elige el recurso afectado y la gravedad y envía pasos reproducibles por el formulario específico. <a class="workflow-map-full" href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-light-href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/report-security-issue-workflow-map-2026-10-15-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos: envía un informe útil

1. Reproduce el comportamiento con un elemento de prueba dedicado en tu cuenta y detente en cuanto esté claro el impacto de seguridad.
2. Anota URL o componente afectado, rol de cuenta, plataforma, versión, hora, requisitos previos y secuencia exacta para reproducirlo.
3. Elimina de la consola, las trazas de solicitudes y las capturas los secretos, las cookies de sesión, las claves de API, los datos personales y el contenido de archivos ajeno al problema.
4. Abre [el formulario del programa de recompensas por vulnerabilidades](https://dosya.dev/bug-bounty/), rellena **Your name** y **Email** y elige **Severity** y **Affected asset**.
5. Pega los pasos, el impacto y las pruebas seguras. **No adjuntes archivos**; enlaza un vídeo o informe bajo tu control si hace falta una prueba visual.
6. Envía una sola vez, conserva tu copia y espera el plazo publicado de **14 días** para el acuse y la decisión de evaluación inicial, salvo que sea crítica y explotable de inmediato.

## Qué incluir

Un buen informe identifica el área vulnerable y qué puede conseguir un atacante. Incluye el comportamiento seguro esperado y el resultado real. Si hay una solicitud, aporta la solicitud y la respuesta con datos ocultos, método y estado HTTP e indica qué identificadores son de la cuenta de prueba.

Elige el recurso más próximo del formulario: **Web app (app.dosya.dev)**, **API (api.dosya.dev)**, **Desktop app**, **Mobile app**, **CLI**, **WebDAV gateway**, **S3-compatible gateway**, **SFTP**, **Admin portal** o **SDK / public repositories**. Elige **Critical**, **High**, **Medium** o **Low** por el impacto demostrado, no por una cadena hipotética.

El objetivo es acusar recibo y comunicar la decisión de evaluación inicial en 14 días: aceptado con gravedad, duplicado o fuera de alcance con motivo. Para hallazgos aceptados, se aborda la recompensa y la corrección. La política de divulgación fija **90 días** por defecto; acuerda la fecha de publicación con el equipo de seguridad.

## Cuándo usar otro canal

- Denuncia contenido compartido ilegal o dañino en [dosya.dev/report-abuse](https://dosya.dev/report-abuse/), no en `/bug-bounty`.
- Lleva a soporte los problemas de acceso, facturación, subida o recuperación de archivos sin vulnerabilidad de seguridad.
- Si hay actividad sospechosa en tu cuenta, protégela y conserva pruebas de sesiones mientras soporte investiga.
- Usa security@dosya.dev para dudas de alcance o del programa antes de probar un objetivo incierto.

## Resultado esperado

El equipo recibe un único informe reproducible con datos ocultos por el formulario correcto, con pruebas limitadas suficientes para hacer una evaluación inicial del impacto sin exponer a otras personas ni desestabilizar el servicio.

## Límites de la investigación

Evita ingeniería social, denegación de servicio, prueba masiva de credenciales filtradas, tráfico automático que afecte a la disponibilidad y cualquier intento de conservar datos tras la prueba. Elimina los datos de prueba tras validar. Si aparece información ajena por error, detente, no la copies y explica ese límite en el informe.

## Guías relacionadas

- [Prepara una solicitud de soporte sin exponer datos privados](/troubleshooting/contact-support-safely)
- [Comparte datos de diagnóstico con soporte de forma segura](/troubleshooting/support-privacy)
- [Responde ante actividad sospechosa en la cuenta](/account/suspicious-activity)
- [Conoce el cifrado en reposo y en tránsito](/account/encryption-at-rest)


