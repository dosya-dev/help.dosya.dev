---
{
  "articleId": "hc-workspace-activity",
  "locale": "es",
  "revision": 1,
  "title": "Lee la actividad y los detalles de auditoría del espacio de trabajo",
  "summary": "Filtra el registro de actividad del espacio de trabajo, despliega un evento para ver sus datos forenses y conoce qué registros y nombres permite ver tu rol.",
  "category": "workspaces",
  "articleSlug": "activity",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se revisaron la página Actividad actual, los filtros, las páginas, los detalles desplegados y los controles de visibilidad con la aplicación web, la API y las pruebas locales actuales el 12/10/2026. Los eventos de las capturas usan datos representativos aislados.",
  "related": [
    "hc-link-activity",
    "hc-workspace-folder-access",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "registro de actividad",
    "registro de auditoría",
    "historial del espacio de trabajo",
    "filtros",
    "IP de origen",
    "identificador de solicitud"
  ],
  "sourceRevision": 1,
  "sourceHash": "5cbf58bad2efdb4d9a5d54eb847740113e9aeb77527a6708d5581f794ed80ca5"
}
---
El registro de actividad del espacio de trabajo permite a un miembro autorizado saber quién actuó, a qué recurso afectó, cuándo ocurrió y, si consta, de dónde vino la solicitud. Úsalo para investigar cambios inesperados, confirmar tareas administrativas o concretar un informe a soporte.

El panel compacto **Actividad reciente** de **Equipo** muestra unos pocos eventos. Abre **Actividad** para filtrar, pasar de página y desplegar los detalles.

## Antes de empezar

- Elige el espacio de trabajo que quieres investigar.
- Tu rol necesita **Ver registro de actividad** y acceso a **Actividad**.
- Un miembro limitado a una carpeta no puede abrir el registro de actividad de todo el espacio de trabajo.
- Anota la hora aproximada, el miembro, el recurso o la acción que buscas.
- Los registros prueban solicitudes registradas. No sustituyen la comprobación del estado actual del archivo, miembro o enlace.

## Pasos: busca un evento

1. Abre **Actividad** desde la navegación del espacio de trabajo o el enlace **Todos** de una tarjeta de actividad del panel.
2. Comprueba el total bajo **Registro de actividad**.
3. Abre **Categoría** y elige una o varias áreas, como archivos, uso compartido, equipo o autenticación.
4. Abre **Miembro** para limitar los resultados a quienes realizaron las acciones.
5. Abre **Acción** y elige tipos de evento exactos. La categoría limita las acciones disponibles.
6. Revisa las filas: indican quién actuó, la acción, el recurso y el tiempo relativo cuando consten.
7. Usa los controles inferiores para pasar a eventos más antiguos.
8. Selecciona **Borrar filtros** para volver a la vista completa.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-activity-log-2026-10-12.webp">
    <img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Registro de actividad de dosya con filtros de categoría, miembro y acción, eventos del espacio de trabajo y controles de página." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Combina los filtros **Categoría**, **Miembro** y **Acción** y pasa de página para revisar registros antiguos. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: examina los detalles del evento

1. Selecciona una fila de actividad para desplegarla.
2. Lee **Cuándo** para ver la fecha exacta y la antigüedad relativa.
3. Revisa **Dónde** si hay IP de origen y ubicación aproximada.
4. Revisa **Dispositivo** para ver el navegador y sistema operativo interpretados.
5. Comprueba **Origen** para distinguir actividad web, de integraciones o de protocolos compatibles.
6. Comprueba **Resultado** para saber si hubo éxito, fallo o denegación.
7. Revisa los identificadores **Recurso**, **Request** y **Sesión** si aparecen. Ayudan a soporte a localizar registros relacionados por una vía privada.
8. Selecciona de nuevo la fila para cerrarla.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-activity-details-2026-10-12.webp">
    <img src="/screenshots/workspace-activity-details-2026-10-12.webp" alt="Evento desplegado del espacio de trabajo de dosya con fecha, IP y ubicación de origen, dispositivo, origen, resultado, recurso y sesión." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Despliega la fila para ver el contexto registrado. Si aparecen identificadores de solicitud o sesión, inclúyelos en el caso de soporte privado. <a href="/screenshots/workspace-activity-details-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

El registro muestra la actividad que permite consultar tu rol, con los eventos recientes primero. Los filtros actualizan el recuento y las páginas muestran filas anteriores. Desplegar una fila revela el contexto guardado de ese evento.

Un distintivo de denegación o fallo indica que la solicitud no terminó correctamente. Compara el evento con el estado actual del recurso antes de decidir qué cambió.

## Límites y privacidad

- No todos los eventos tienen todos los datos. Pueden faltar la IP de origen, ubicación, dispositivo o identificadores de solicitud o sesión.
- La ubicación aproximada es un dato derivado y puede reflejar una VPN, proxy, pasarela corporativa u operador móvil.
- Se ocultan nombres de recursos si no puedes abrir el archivo o carpeta.
- Los miembros sin permiso de actividad completo pueden ver resúmenes limitados en otras páginas.
- Un miembro limitado a una carpeta no puede usar la página de actividad completa del espacio de trabajo.
- El registro recoge acciones compatibles, pero no es una traza de red en directo ni un historial del contenido.
- Los tiempos relativos cambian al pasar el tiempo. En una investigación, usa la fecha exacta desplegada.

## Solución de problemas

**Actividad no está disponible.** Tu rol no tiene **Ver registro de actividad**, las reglas de acceso bloquean la página o el miembro está limitado a una carpeta. Pide al propietario que revise el rol y el alcance.

**Ningún evento coincide con los filtros.** Borra los filtros, pasa a páginas anteriores para ampliar el periodo y comprueba que la acción pertenezca a la categoría elegida.

**Falta el nombre de un recurso.** Puede haberse eliminado o tu acceso no permite mostrarlo. Usa el tipo de evento, la fecha y el identificador sin intentar eludir ese límite.

**La ubicación parece incorrecta.** La ubicación de origen es aproximada y suele señalar la salida de la red. Compara la IP, el dispositivo y la sesión con los patrones de acceso conocidos.

**Hay que investigar un evento.** Conserva la fecha, quién actuó, la acción, el resultado, el recurso y los identificadores de solicitud y sesión. Envíalos por [soporte privado](https://app.dosya.dev/support). No publiques IP ni datos de sesión sensibles.

## Preguntas frecuentes

### ¿Puedo filtrar por varios miembros o categorías?

Sí. Los menús permiten selecciones múltiples. La combinación activa determina los resultados.

### ¿Un inicio de sesión fallido significa que se accedió a la cuenta?

No. Un fallo o una denegación significan que el intento registrado no tuvo éxito. Revisa eventos cercanos y sesiones activas si no reconoces el intento.

### ¿Puede la actividad restaurar un archivo o miembro eliminado?

No. Registra el contexto. Usa el procedimiento de recuperación o administración correspondiente al recurso actual.

## Guías relacionadas

- [Comprueba quién abrió o descargó un enlace para compartir](/sharing/link-activity)
- [Limita a un miembro del espacio de trabajo a una carpeta](/workspaces/folder-access)
- [Quita a un miembro, sal de un espacio de trabajo o elimínalo](/workspaces/member-removal)
