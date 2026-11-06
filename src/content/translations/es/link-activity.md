---
{
  "articleId": "hc-link-activity",
  "locale": "es",
  "revision": 1,
  "title": "Lee accesos y actividad de descarga de un enlace",
  "summary": "Usa estadísticas para revisar primeras aperturas, descargas, dispositivos, países y verificación de destinatarios sin atribuir identidades que los datos no demuestran.",
  "category": "sharing",
  "articleSlug": "link-activity",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificados estadísticas inglesas de Compartido, código web/API y pruebas concretas el 2026-10-12. Capturas con datos locales aislados, destinatarios y eventos ficticios. Se confirmaron intervalos de 7/30/90 días, primeras aperturas deduplicadas por hash de IP, descargas sin deduplicar, identificadores de ocho caracteres, país y agente de usuario, límite de alcance de 5.000 filas, página de registro de 25, fechas de verificación, ausencia de atribución por destinatario, permisos propios/todos y revocación. Sin tráfico en producción.",
  "related": [
    "hc-create-link",
    "hc-named-recipients",
    "hc-link-expiry",
    "hc-revoke-link"
  ],
  "keywords": [
    "estadísticas de enlace compartido",
    "vistas de enlace",
    "actividad de descargas",
    "registro de accesos",
    "primeras aperturas",
    "verificación de destinatarios",
    "dispositivo de visitante",
    "revocar enlace"
  ],
  "sourceRevision": 1,
  "sourceHash": "473d4d81e1b67c84d2f2b6bf55d5108fbd4759f72d4c35211d728b3b663d8fe2"
}
---
Abre **Compartido**, selecciona un enlace y revisa primeras aperturas, descargas y accesos recientes. Son pruebas de entrega, no registro completo de identidades: los visitantes públicos tienen un identificador basado en un hash irreversible de su dirección IP; tampoco los eventos privados se vinculan a un destinatario concreto.

## Antes de empezar

- Elige el espacio de trabajo de creación.
- Tu rol necesita **Ver enlaces compartidos propios** para enlaces tuyos o **Ver todos los enlaces compartidos** para los de compañeros. Siguen las restricciones de carpetas y ocultos.
- Haz una prueba controlada en un navegador nuevo para reconocer una acción conocida.
- No compares estos recuentos directamente con vistas del Centro de ayuda ni estadísticas web: miden distintos eventos en otros sistemas.

## Pasos: abre estadísticas de un enlace

1. Abre **Compartido**.
2. En **Míos**, busca por nombre, estado o caducidad.
3. Selecciona la fila o el nombre enlazado.
4. Comprueba cabecera y URL para confirmar el enlace exacto. Distintas URL del mismo archivo tienen historiales separados.
5. Revisa exposición, controles y ajustes de acceso antes de interpretar el gráfico.

<figure class="help-screenshot">
  <a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Estadísticas del PDF ficticio Launch review: dos de tres invitados verificados, gráfico de accesos y controles del enlace." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>La vista combina alcance, primeras aperturas y descargas con ajustes de seguridad actuales. La verificación de destinatarios se muestra aparte de eventos anónimos. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Límites de medición y lectura del gráfico

- **Exposición** indica primeros visitantes distintos en enlace público o cuántos correos invitados verificaron en uno restringido.
- **Accesos a lo largo del tiempo** separa **Primeras aperturas** y **Descargas** por día. Elige **7 d**, **30 d** o **90 d** para cambiar el intervalo.
- Al volver, el hash de IP deduplica al visitante: no suma otra primera apertura. Se guarda el hash, no la dirección sin procesar; no se recupera de él.
- Las descargas se cuentan aparte y no prueban personas únicas. Un visitante puede generar varios eventos.
- Dispositivo y navegador se deducen del agente de usuario de la solicitud. Pueden ser incompletos o engañosos si se oculta o cambia ese valor.
- El desglose de alcance lee hasta 5.000 filas y avisa si el límite recorta el resultado.

En enlaces restringidos, **Invitado** muestra cada correo y si verificó. La fecha prueba control de ese buzón en ese momento, no cada apertura posterior.

## Lee el registro de accesos

1. Baja a **Registro de accesos**.
2. Filtra los eventos cargados con **Todos**, **Aperturas** o **Descargas**.
3. Lee juntos **Cuándo**, **Evento**, **Visitante**, **País** y **Dispositivo**.
4. El valor de ocho caracteres es un identificador opaco de agrupación: hash corto, no ID de cuenta ni IP recuperable.
5. Un guion en País significa que el nodo no ubicó el evento o que es anterior a recopilar país.
6. La respuesta carga hasta las 25 filas más recientes e indica el total de eventos.

<figure class="help-screenshot">
  <a href="/screenshots/share-access-log-2026-10-12.webp"><img src="/screenshots/share-access-log-2026-10-12.webp" alt="Registro de accesos ficticios abiertos y descargados con identificadores hash de visitante, país y dispositivo." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Confirma que hubo aperturas y descargas y su contexto general de cliente. Las filas no identifican a una persona concreta. <a href="/screenshots/share-access-log-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Haz una prueba controlada

1. Anota totales de primeras aperturas y descargas.
2. Abre la URL exacta en un navegador privado nuevo o una red aparte que controles.
3. Supera correo o contraseña si se piden.
4. Abre el archivo y descárgalo una vez si se permite.
5. Vuelve a estadísticas y actualiza. La primera apertura puede tardar cerca de un minuto; la descarga debe ser un evento separado.
6. Compara identificador de visitante, hora, país y dispositivo con la prueba, teniendo en cuenta proxy, VPN y agente de usuario.

Reabrir con el mismo hash de dirección IP no vuelve a sumar una primera apertura. Por eso tres actualizaciones manuales pueden dar una primera apertura.

## Revoca ante actividad inesperada

Si el enlace aparece donde no preveías o preocupa la actividad, pulsa **Revocar** en la cabecera, lee la confirmación y revócalo. La URL deja de funcionar. El registro permite revisar actividad previa, pero revocar no quita copias descargadas.

## Resultado esperado

Las estadísticas muestran estado, seguridad, primeras aperturas, descargas, contexto general de cliente y, si es restringido, verificación de destinatarios. Explica también las lagunas para no confundir datos con prueba de la acción de una persona concreta.

## Solución de problemas

**Una apertura conocida no suma.** Puede que ese hash ya haya abierto el enlace, que la escritura siga pendiente o que una migración temporal del espacio de trabajo omita las estadísticas para no bloquear al destinatario.

**Hay más descargas que visitantes.** No se deduplican como personas únicas. Un visitante puede descargar varias veces.

**Falta país o sorprende.** Viene del nodo de red al ocurrir el evento. VPN, pasarelas de empresa o falta de datos pueden cambiarlo u omitirlo.

**Un privado tiene verificados y filas anónimas.** Es normal: la lista registra quién completó el código. Los accesos no tienen columna de destinatario ni se atribuyen a un correo invitado.

**Difiere del Centro de ayuda.** Estadísticas de enlaces registran acceso a una URL de entrega. Las vistas del Centro de ayuda miden visitas a documentación en otro sistema, con definiciones y deduplicación independientes.

## Preguntas frecuentes

### ¿Las vistas y descargas identifican a alguien?

No. Un visitante público tiene un identificador basado en el hash de su dirección IP; los eventos restringidos no se vinculan a un destinatario concreto. La verificación se muestra aparte.

### ¿Por qué actualizar no suma otra vista?

Se miden las primeras aperturas por hash de dirección IP. Las visitas repetidas de la misma dirección se deduplican.

### ¿Conservo el historial al revocar?

Sí. Los miembros autorizados del espacio de trabajo aún acceden al registro; la URL pública devuelve respuesta de revocación.

## Guías relacionadas

- [Crea un enlace para compartir](/sharing/create-link)
- [Comparte con correos concretos](/sharing/named-recipients)
- [Fija y verifica la caducidad real](/sharing/link-expiry)
- [Revoca un enlace](/sharing/revoke-link)
