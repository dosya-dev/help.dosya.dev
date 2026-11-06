---
{
  "articleId": "hc-first-upload-share",
  "locale": "es",
  "revision": 1,
  "title": "Completa tu primera subida y compártela",
  "summary": "Sube un archivo de muestra sin datos sensibles, confirma la copia en la nube, crea un enlace adecuado y prueba la experiencia del destinatario antes de enviarlo.",
  "category": "uploading",
  "articleSlug": "first-upload-and-share",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se revisó este recorrido completo con los procesos actuales de subida y uso compartido verificados localmente el 12/10/2026. Las capturas proceden de comprobaciones aisladas de subida completada y enlace generado. Comprobación puntual del código el 23/10/2026: apps/web/src/pages/uploads.tsx muestra upload.action.selectFiles y upload.action.selectFolder en la zona de subida. Solo se actualizaron las etiquetas citadas a Select files y Select folder; no se hizo ninguna subida en producción.",
  "related": [
    "hc-upload-files",
    "hc-create-link",
    "hc-password-link",
    "hc-unavailable-link"
  ],
  "keywords": [
    "primera subida",
    "compartir primer archivo",
    "subir y compartir",
    "probar enlace para compartir",
    "vista del destinatario",
    "primeros pasos"
  ],
  "sourceRevision": 2,
  "sourceHash": "79b3ae5cabce8b1c871df65217f3bb0a4f27d86f92c820fa9d78cb5d10da50e0"
}
---
El recorrido lleva un archivo de muestra sin datos sensibles desde tu dispositivo hasta un enlace probado para el destinatario. Confirma el espacio de trabajo, los permisos de subida y los ajustes para compartir antes de enviar material importante.

## Antes de empezar

- Usa un archivo de muestra pequeño sin datos confidenciales que puedas reconocer y abrir.
- Elige el espacio de trabajo previsto y comprueba el nombre sobre la barra lateral.
- Asegúrate de que tu rol permite subir y crear enlaces para compartir.
- Decide si el destinatario podrá descargar, si el enlace necesita contraseña y cuándo debe caducar.
- Usa una ventana privada para la prueba del destinatario, de modo que tu sesión no oculte problemas de acceso.

## Pasos: subir y confirmar la muestra

1. Abre **Subidas**.
2. Confirma la carpeta de destino en **Opciones de subida**. **Raíz** significa el nivel superior del espacio de trabajo.
3. Elige **Elegir archivos**, selecciona la muestra y mantén la pestaña abierta.
4. Espera a que la fila indique **Hecho**.
5. Elige **Ver archivo** o **Ir a la ubicación**.
6. En **Archivos**, confirma nombre, tamaño y destino. Abre la muestra si su formato admite vista previa.

<figure class="help-screenshot"><a href="/screenshots/upload-completed-2026-10-10.webp"><img src="/screenshots/upload-completed-2026-10-10.webp" alt="Cola de subida de dosya con un archivo de muestra completado y la acción View file para confirmar la copia en la nube." width="1160" height="460" loading="lazy" decoding="async" /></a><figcaption>Espera a **Done** y usa **View file** o **Go to location** para confirmar el resultado guardado antes de compartirlo. <a href="/screenshots/upload-completed-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos: crear y probar el enlace

1. En el archivo confirmado, elige **Compartir** y después **Mediante enlace**.
2. Revisa **Caduca en** y abre **Opciones avanzadas** si necesitas contraseña, solo lectura o límite de descargas.
3. Elige **Generar enlace**.
4. Copia la URL completa de **Enlace para compartir creado**.
5. Abre una ventana privada y pega la URL.
6. Confirma que la página del destinatario muestra el archivo previsto y exige la contraseña o la opción de acceso elegida.
7. Si la prueba funciona, envía el enlace. Comparte la contraseña por separado cuando sea posible.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Diálogo de enlace para compartir creado con la URL generada, control de copia y botón Done tras crear el enlace." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Copia la URL generada completa, pruébala en una ventana privada sin sesión y elige **Listo** después de guardar el enlace. <a href="/screenshots/share-created-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La muestra aparece en **Archivos** en el espacio de trabajo previsto. La URL probada abre la página correcta sin depender de tu sesión y se aplican la contraseña, la caducidad, el modo de solo lectura o el límite de descargas configurados.

## Límites y comprobaciones de seguridad

- **Hecho** confirma la subida; elegir un archivo o ver un progreso parcial no la confirma.
- Un enlace público se puede reenviar. Usa solo los ajustes adecuados para ese archivo.
- Tu descarga de prueba puede consumir parte del límite configurado.
- La contraseña de un enlace protege esa ruta del destinatario. No convierte el almacenamiento normal en cifrado de Vault.
- La disponibilidad depende de la caducidad, revocación, límites de descarga, archivo y políticas del espacio de trabajo.

## Solución de problemas

**La subida nunca llega a Hecho.** Lee el error y revisa la conexión, el almacenamiento, el acceso al destino y las políticas del espacio de trabajo. Reintenta solo el elemento fallido si se ofrece.

**Compartir no está disponible.** Confirma que la subida acabó, que el archivo está en el espacio activo y que tu rol permite crear enlaces. Una política del espacio de trabajo también puede desactivarlos.

**La prueba privada pide un acceso inesperado.** Vuelve a los ajustes del enlace y verifica si creaste un enlace público, una entrega a destinatarios identificados o un enlace con contraseña.

**El enlace abre otro archivo.** Revoca la URL en **Compartido**, vuelve al archivo previsto y genera otra. No envíes la URL equivocada.

**La prueba funciona, pero el destinatario no puede abrirlo.** Copia de nuevo la URL, comprueba que esté entera y revisa estado y caducidad en **Compartido**. Si tiene contraseña, confirma por un canal aparte que el destinatario tiene la contraseña exacta.

## Guías relacionadas

- [Sube archivos y carpetas](/uploading/files-and-folders)
- [Crea un enlace para compartir](/sharing/create-link)
- [Añade contraseña a un enlace](/sharing/password-link)
- [Soluciona un enlace no disponible](/sharing/unavailable-link)
