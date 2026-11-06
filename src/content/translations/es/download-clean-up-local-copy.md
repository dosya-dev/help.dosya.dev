---
{
  "articleId": "hc-download-clean-up-local-copy",
  "locale": "es",
  "revision": 1,
  "title": "Quita un archivo descargado de un ordenador compartido",
  "summary": "Borra archivos descargados, copias extraídas y rastros del navegador de un ordenador compartido, conservando el original en la nube de dosya.",
  "category": "uploading",
  "articleSlug": "download-clean-up-local-copy",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/web/src/pages/files.tsx, apps/web/src/lib/archive-download.ts, apps/web/src/pages/files.download.test.tsx, apps/web/src/components/layout/profile-menu.tsx y apps/web/src/lib/logout.ts para descargas y cierre de sesión de dosya. Borrar archivos locales y vaciar Trash o Recycle Bin son acciones del sistema operativo y se identifican como tales. Se verificó que la descarga crea datos locales separados y que borrarlos no llama a una ruta de eliminación en la nube. Se inspeccionó la captura existente; no se cambió ningún recurso visual.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive",
    "hc-sessions"
  ],
  "keywords": [
    "quitar archivo descargado de ordenador compartido",
    "borrar copia local tras descargar de la nube",
    "limpiar ordenador compartido",
    "borrar archivos descargados",
    "privacidad de descargas de dosya"
  ],
  "sourceRevision": 3,
  "sourceHash": "e95acfa449f1ee588646d9751e7be1a2ae5eeee6d027c240908df6a5b8d8311b"
}
---
Descargar crea una copia aparte en el ordenador. Quitarla no elimina el original de dosya. En un ordenador compartido o público, revisa el archivo descargado, el contenido extraído de archivos comprimidos y la sesión del navegador antes de irte.

## Antes de empezar

- Para archivos confidenciales, usa preferiblemente un dispositivo personal de confianza. Un ordenador público puede estar administrado o vigilado de formas que no puedes comprobar.
- Anota el destino de descarga. La mayoría de los navegadores usa **Downloads**, pero el navegador puede pedir otra carpeta o recordar otra ubicación.
- Descarga solo lo necesario. Elegir varios archivos de dosya puede crear un archivo comprimido ZIP y dejar tanto el ZIP como copias extraídas.
- Si el ordenador es de otra persona u organización, sigue su política de conservación y borrado seguro.

## Pasos: descarga e identifica la copia local

1. En dosya, abre **Archivos** en el espacio de trabajo correcto.
2. Usa el menú de tres puntos o haz clic derecho y elige **Descargar**.
3. Espera a que el navegador confirme la descarga completa. Ver un nombre en la lista no demuestra que el archivo esté completo antes de acabar la transferencia.
4. Abre su carpeta desde la lista de descargas. Confirma nombre, extensión, tamaño y fecha de modificación para identificar qué elemento local debes quitar.
5. Si es un ZIP, anota su nombre y la carpeta donde lo extraes.

<figure class="help-screenshot">
  <a href="/screenshots/download-single-action-2026-10-12.webp"><img src="/screenshots/download-single-action-2026-10-12.webp" alt="Página Archivos con el menú de un PDF de muestra abierto y Download visible bajo View." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Descargar</strong> en dosya crea una copia local. Borrarla después no elimina el archivo de la nube. <a href="/screenshots/download-single-action-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Quita los datos descargados

1. Cierra el archivo en el navegador, visor, editor o reproductor. Una aplicación abierta puede mantenerlo bloqueado.
2. Bórralo de su carpeta real. Si extrajiste un archivo comprimido, borra el ZIP y la carpeta extraída salvo que tengas autorización para conservar alguno.
3. Revisa cada **destino de descarga** usado: Escritorio, Documentos, unidad USB o carpeta temporal.
4. Vacía **Trash** en macOS o **Recycle Bin** en Windows si la política lo permite. Mover allí un elemento es reversible y no elimina la copia local de inmediato.
5. Quita la entrada de la lista de descargas si no quieres mostrar el nombre al siguiente usuario. Solo borra un registro del navegador, no la copia en disco.
6. Abre el menú de cuenta y elige **Cerrar sesión**. Cierra todas las pestañas de dosya para impedir volver a una página autenticada desde el historial.
7. Si usaste un perfil normal en un dispositivo que no controlas, borra las cookies y datos de dosya desde los ajustes de privacidad del navegador. Eso cierra la sesión del perfil, pero no borra archivos descargados.

## Resultado esperado

Abre de nuevo la carpeta y busca el nombre exacto en el ordenador. Confirma que no estén el archivo descargado, su archivo comprimido ZIP ni la carpeta extraída. Revisa también Trash o Recycle Bin. Desde un dispositivo de confianza, confirma que el original de dosya sigue en el espacio de trabajo previsto.

Según el navegador, una ventana privada puede descartar su sesión al cerrar todas las ventanas privadas. No borra automáticamente los archivos guardados en Downloads, otra carpeta o una unidad conectada.

## Límites y detalles importantes

- Borrar el historial de descargas no equivale a borrar el archivo.
- Cerrar sesión en dosya acaba el acceso desde ese navegador, pero no quita archivos guardados en el ordenador.
- Vaciar Trash o Recycle Bin no se puede deshacer con la restauración normal. Las copias de seguridad, instantáneas o sistemas de vigilancia del dispositivo pueden conservar copias fuera de tu control.
- Si descargaste en una carpeta local sincronizada, otro servicio de almacenamiento puede haberlo copiado ya. Quítalo también mediante su proceso autorizado.
- No uses **Eliminar** de dosya para esta tarea. Cambia el elemento de la nube y puede afectar a colaboradores.

## Solución de problemas

**El archivo no se puede borrar.** Cierra las aplicaciones o pestañas que lo usen, espera a que acaben la extracción o el antivirus y reintenta. Si otro proceso lo mantiene abierto, pide ayuda al administrador en vez de instalar programas de limpieza.

**No encuentras el archivo descargado.** Abre las descargas del navegador y usa **Show in folder** o su equivalente. Revisa también la ubicación configurada y busca el nombre exacto.

**Quitaste la entrada del navegador, pero el archivo se abre.** El historial y el archivo en disco son distintos. Búscalo en Finder o el explorador de archivos, bórralo allí y vacía Trash o Recycle Bin si procede.

**El nombre sigue en los elementos recientes.** Cierra la aplicación que lo abrió y borra su entrada reciente si la política lo permite. Una entrada de archivos recientes no equivale a la copia descargada.

**El archivo se guardó en una carpeta sincronizada.** Sigue el proceso de borrado y conservación del servicio en la cuenta que recibió la copia. Borrar solo el marcador local del ordenador compartido puede dejar intacta la copia remota.

**Borraste por accidente el original de dosya.** Deja de cambiar las copias locales y usa cuanto antes la recuperación de la papelera de dosya.

## Guías relacionadas

- [Descarga uno o varios archivos](/uploading/download-files)
- [Verifica un archivo comprimido descargado](/uploading/verify-downloaded-archive)
- [Revisa y revoca sesiones de cuenta](/account/sessions)
