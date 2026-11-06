---
{
  "articleId": "hc-mobile-vault-open-file",
  "locale": "es",
  "revision": 1,
  "title": "Abre un archivo de Vault en el móvil",
  "summary": "Abre y descifra archivos de Vault en el móvil, conoce los formatos con vista previa y resuelve con seguridad errores del espacio, de red o de integridad.",
  "category": "files",
  "articleSlug": "mobile-vault-open-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente con apps/mobile/app/(tabs)/vault/file.tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/cache.ts, apps/mobile/src/vault/client.ts, packages/e2ee-client/src/file.ts, packages/e2ee-core/src/file.ts, apps/mobile/src/files/saveToDevice.ts y apps/mobile/src/files/download.ts. No se probó el funcionamiento en producción durante esta actualización de la documentación.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "abrir archivo de Vault móvil",
    "Vault en la aplicación móvil",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "5579c7324fa74d485780108cad09ac7e709d52c2f15ae588ff964525ff8cebec"
}
---
Abrir un archivo de Vault lo descifra localmente. El móvil obtiene URL de corta duración para los fragmentos cifrados, verifica cada uno con su identificador SHA-256, lo autentica con XChaCha20-Poly1305 y escribe texto sin cifrar en la caché privada de Vault de la aplicación.

<figure class="help-screenshot"><a href="/screenshots/mobile-vault-open-file-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-vault-open-file-help-workflow-2026-10-14.webp" alt="Vault móvil: de la fila de un archivo en una carpeta cifrada a la descarga de fragmentos, el descifrado local y la vista previa." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El visor no entrega URL de texto cifrado al sistema operativo. dosya descifra el archivo antes de mostrarlo. <a href="/screenshots/mobile-vault-open-file-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Desbloquea **Vault**, abre el espacio correcto y ve a la carpeta del archivo.
- La cuenta debe seguir siendo miembro del espacio y tener una concesión de acceso válida con su clave. Los roles normales del espacio de trabajo no controlan por separado las lecturas de Vault.
- Deja almacenamiento libre para una copia descifrada. Las descargas de Vault no tienen una cuota independiente de 1 GiB en la caché. Los límites prácticos son el almacenamiento disponible y el tamaño real del archivo.
- Las imágenes y vídeos se previsualizan en la pantalla. Otros tipos muestran el nombre y el tamaño conocido, con las acciones **Guardar** y **Compartir** tras descifrarse.

## Pasos

1. Pulsa la fila del archivo en la carpeta del espacio. La pantalla comprueba primero que el espacio solicitado esté abierto.
2. Mantén la pantalla activa mientras la barra informa de los bytes descargados. Los datos cifrados se obtienen en fragmentos definidos por el contenido, con un máximo de 4 MiB sin cifrar por fragmento.
3. Espera a la **Vista previa**. Imágenes y vídeos se abren en sus visores. Si el tipo no es compatible, aparece una tarjeta de documento.
4. Usa **Guardar en el dispositivo** solo para crear una copia duradera sin cifrar fuera de Vault. Envía imágenes y vídeos a Fotos o Galería. Los demás archivos de Android de hasta 64 MiB van al selector de carpetas. Solo los documentos de iOS y los documentos mayores de Android abren el panel del sistema para compartir. La acción contigua **Compartir** siempre entrega el archivo descifrado de la caché a otra aplicación mediante ese panel.
5. Al acabar, vuelve con el control superior izquierdo. Usa **Bloquear** en la vista general de Vault para borrar de inmediato la caché descifrada de la sesión.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Vista general de Vault con Bloquear para cerrar la sesión tras ver un archivo cifrado." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Bloquear cancela las descargas activas de Vault y borra la caché sin cifrar creada para ver archivos. <a href="/screenshots/vault-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El archivo se abre desde una ruta de caché descifrada localmente. El objeto en la nube sigue cifrado. Verlo no lo exporta, comparte, renombra, edita ni elimina. Al abrirlo otra vez en la misma sesión desbloqueada, puede reutilizarse la caché.

## Solución de problemas

**Aparece «No se pudo abrir el espacio.»** No se pudo abrir el espacio solicitado antes de pedir los datos. Ábrelo de nuevo desde **Vault** y confirma que no se haya revocado tu pertenencia.

**Aparece «No se pudo descargar nombredearchivo.»** Falló la transferencia cifrada, el descifrado del manifiesto, la verificación de fragmentos, la escritura o el almacenamiento disponible. Los errores de red y 5xx se reintentan tras 500 ms, 1,5 segundos y 4 segundos. Los 4xx no se reintentan. Corrige la conexión o el almacenamiento, vuelve a la carpeta y abre el archivo.

**Aparece «No se pudo abrir este archivo.»** No se obtuvo una ruta local válida. Vuelve atrás en vez de seguir esperando con el indicador de carga, desbloquea si hace falta y reintenta desde la lista de la carpeta.

**Vault se bloqueó con el archivo abierto.** Tras cinco minutos en segundo plano, un bloqueo explícito, cierre de sesión o cambio de cuenta, la aplicación vuelve a **Vault**, cancela las descargas en curso y borra la caché sin cifrar. Desbloquear y reabrir vuelve a descargar los fragmentos cifrados.

**El archivo solo muestra nombre y tamaño.** Es la alternativa para formatos sin visor de imagen o vídeo. Elige **Guardar** para exportarlo al destino indicado para tu plataforma o **Compartir** para entregarlo a una aplicación compatible. Ambas acciones sacan datos sin cifrar de Vault.

## Guías relacionadas

- [Configura Vault](/files/vault-setup)
- [Gestiona miembros de Vault](/files/vault-member-access)
