---
{
  "articleId": "hc-share-match-recipient-activity",
  "locale": "es",
  "revision": 1,
  "title": "Relaciona destinatarios y actividad de un enlace",
  "summary": "Interpreta verificación y accesos anónimos sin atribuir aperturas ni descargas individuales a una persona concreta sin pruebas.",
  "category": "sharing",
  "articleSlug": "share-match-recipient-activity",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código verificado localmente el 2026-10-14 con apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts y apps/api/src/lib/repo/repo-d1/shares.unit.test.ts. No se generó actividad de destinatarios en producción.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "actividad de destinatarios de enlace",
    "registro de accesos de archivo",
    "estadísticas de verificación de destinatarios",
    "privacidad al compartir"
  ],
  "sourceRevision": 5,
  "sourceHash": "8a88cdddc0413e10b2db6fc0c55d5f956dde8042e329a6259610ce4b01b267db"
}
---
dosya muestra qué correos invitados verificaron y, por separado, eventos anónimos. No prueba que una fila **Abierto** o **Descargado** pertenezca a un destinatario concreto. Usa ambos paneles sin unir hechos que el producto no guarda.

<figure class="help-screenshot"><a href="/screenshots/share-match-recipient-activity-help-workflow-2026-10-14.webp"><img src="/screenshots/share-match-recipient-activity-help-workflow-2026-10-14.webp" alt="Flujo de lectura: separar destinatarios verificados de eventos anónimos de apertura y descarga." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confirma quién probó el buzón en Invitado. Interpreta Registro de accesos como actividad anónima, no prueba de persona concreta. <a href="/screenshots/share-match-recipient-activity-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué significan los datos

En enlaces restringidos, **Invitado** lista correos **Verificado** o **Sin abrir**. La fecha se escribe al acertar el código de ese correo: prueba control del buzón y llegada al control de acceso, no cada apertura posterior.

**Registro de accesos** guarda hora, **Abierto** o **Descargado**, prefijo de ocho caracteres del hash de una dirección de red, país del nodo si existe y dispositivo deducido. No tiene columna de correo. La cookie de acceso de 30 minutos tampoco nombra la dirección verificada en el evento: incluso restringidos no se atribuyen fila a fila.

Un enlace público no tiene lista de invitados. Cualquiera con la URL puede usarlo y el titular de estadísticas dice correctamente que el propietario no sabe quiénes son.

## Pasos

1. Abre **Compartido**, elige el enlace y sus estadísticas.
2. Confirma si **Acceso** dice **Personas invitadas: N** o **Cualquiera con el enlace**. Solo el primero tiene verificación por nombre.
3. En un enlace restringido, revisa **Invitado**. Anota solo si cada correo está **Verificado** o **Sin abrir**.
4. Revisa cuántos invitados verificaron. No es el total de visitas.
5. Usa **7 d**, **30 d** o **90 d** para primeras aperturas y descargas del intervalo.
6. En **Registro de accesos**, filtra con **Todos**, **Aperturas** o **Descargas**. Interpreta visitante opaco, país y dispositivo como contexto de evento.
7. Si alguien pregunta si descargó bien, usa su confirmación o enlace controlado aparte. No le atribuyas una fila solo por hora, ubicación o dispositivo.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Estadísticas de dosya con panel Invitado junto a Registro de accesos anónimos de apertura y descarga." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>El panel indica quién verificó; la tabla de eventos, qué pasó, cuándo y desde qué identificador opaco. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Límites de recuento y privacidad

Se deduplica la apertura por hash de dirección: el gráfico da primeras aperturas, no repeticiones. Las descargas no se deduplican. El alcance lee hasta 5.000 visitantes y, si recorta, muestra **Recuento de los primeros 5.000 visitantes.**. La API da 25 accesos por página; la pantalla indica cuántos de los cargados muestra del total.

País puede ser `-` si el nodo no ubicó el evento o es anterior a registrar país. Navegador y dispositivo se deducen del agente de usuario guardado. No son fiables para convertir un visitante anónimo en una identidad.

Ver exige **Ver enlaces compartidos propios** para el registro del creador o **Ver todos los enlaces compartidos** para otro miembro, además del ámbito de espacio de trabajo y destino. Un destino oculto aparece como ausente, igual que un enlace desconocido.

## Resultado esperado

La revisión distingue invitados verificados de accesos anónimos. Puede informar quién completó la verificación y cómo se usó el enlace, sin atribuir apertura o descarga concreta a una persona.

## Guías relacionadas

- [Lee estadísticas de enlaces](/sharing/analytics)
- [Lee actividad de enlace](/sharing/link-activity)
