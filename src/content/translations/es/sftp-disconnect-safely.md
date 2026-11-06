---
{
  "articleId": "hc-sftp-disconnect-safely",
  "locale": "es",
  "revision": 1,
  "title": "Desconecta un cliente SFTP con seguridad",
  "summary": "Completa cada transferencia SFTP en cola, espera la respuesta final de cierre, desconecta la sesión y elimina o revoca la clave de API guardada con seguridad.",
  "category": "integrations",
  "articleSlug": "sftp-disconnect-safely",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/web/src/components/api-keys/api-keys-section.tsx y apps/help/src/content/articles/sftp-connect.md. No se desconectó ninguna sesión SFTP ni revocó credenciales de producción. Corrección puntual contrastada el 23/10/2026 con apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts y apps/api/src/lib/kv-cache.ts. Se distinguieron TTL de cachés SFTP y propagación aparte de cachés de autorización API. Se matizaron latencia configurable de listados y sustitución de versiones cuando corresponde. La fecha de revisión integral y capturas conservan su alcance original. No hubo acciones de producción.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "desconectar SFTP con seguridad",
    "fiabilidad de la conexión SFTP",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "e55d92ff90b1fae31d48b3f7164eeacc0d64fcddbbfd2903f061ec5cf13e0c45"
}
---
Una transferencia no termina con seguridad al llegar por primera vez al 100 %. dosya almacena temporalmente las subidas SFTP hasta que el cliente cierra el identificador del archivo. Solo una respuesta CLOSE correcta confirma la subida a la nube. Cerrar la conexión antes puede dejarte sin archivo remoto. Interrumpir una descarga puede dejar una copia local incompleta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" alt="Cuatro pasos: espera al cierre de las transferencias en cola, cierra los identificadores SFTP abiertos, quita la credencial guardada del dispositivo y revoca la clave dedicada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: espera al cierre de las transferencias en cola, cierra los identificadores SFTP abiertos, quita la credencial guardada del dispositivo y revoca la clave dedicada. <a class="workflow-map-full" href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Antes de desconectar, distingue si la cola tiene subidas, descargas o solo entradas completadas. Una subida puede fallar en CLOSE por cambio de acceso al espacio de trabajo, rechazo de almacenamiento o políticas, o error de API del servicio. La descarga solo está completa cuando el cliente local escribe el recuento de bytes previsto del archivo.

## Pasos

1. Deja de añadir trabajo a la cola SFTP. Espera a que cada transferencia necesaria deje el estado activo o de reintento. Conserva los mensajes de fallo que nombren `close`, `read`, `write`, estado 2, 3 o 4.
2. Para subidas, actualiza o vuelve a listar el destino y compara nombre y tamaño remotos con el origen local. Para descargas, compara el tamaño local o calcula una suma de comprobación frente a una copia fiable.
3. Cierra editores e identificadores de archivos remotos antes de acabar la sesión. En OpenSSH usa `bye`. En un cliente gráfico, usa la desconexión normal sin forzar el cierre del proceso.
4. Confirma que no quedan transferencias en cola ni sesiones activas de dosya. Si sigue reconectándose, desactiva la sincronización en segundo plano del sitio guardado o quítalo de la lista de inicio del cliente.
5. Quita la contraseña `dos_…` guardada en el almacén privado del cliente si este ordenador ya no debe conectarse. Borrarla no invalida copias de la misma clave de API guardadas en otros sitios.
6. Para retirar acceso, abre **Perfil → Claves API**, elige la clave dedicada y pulsa **Revocar**. El aviso es **Clave revocada**. SFTP guarda inicios de sesión correctos hasta 60 segundos. La autorización API tiene otras cachés. Cuando se propague la invalidación, reconecta y prueba una operación inocua para verificar el rechazo. Los 60 segundos no son un plazo total máximo de revocación.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Página general de SFTP con Get API Key, Connect on port 2222 y Transfer visibles, usados antes de cerrar la sesión del cliente." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Página general de SFTP con Get API Key, Connect on port 2222 y Transfer visibles, usados antes de cerrar la sesión del cliente. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Revocar la clave impide operaciones posteriores, pero no borra archivos transferidos. Cerrar la sesión tampoco cancela una modificación en la nube con respuesta CLOSE correcta. Verifica el destino antes de decidir si necesitas limpiar algo.

Si la cola se atasca, conserva el nombre de operación y mensaje limitado del servidor. dosya convierte API 403 en **Permission denied**, API 404 en **No such file** y otros fallos en estado 4. Se oculta texto con forma de clave y se limita el mensaje a 180 caracteres.

## Resultado esperado

No quedan identificadores de archivo activos ni transferencias en cola. Se han verificado los bytes finales de los archivos necesarios y la sesión está cerrada. Las credenciales quitadas del dispositivo ya no están allí. Una clave revocada se rechaza en una nueva conexión o en una operación autenticada tras propagarse la invalidación de caché.

## Guías relacionadas

- [Conecta un cliente SFTP](/integrations/sftp-connect)
- [Resuelve problemas de SFTP](/troubleshooting/sftp)
