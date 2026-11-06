---
{
  "articleId": "hc-desktop-vault-save-local",
  "locale": "es",
  "revision": 1,
  "title": "Guarda un archivo de Vault en el ordenador desde escritorio",
  "summary": "Desbloquea Vault, descarga y descifra un archivo en un destino local de confianza y protege la copia sin cifrar que queda en el disco, fuera de Vault.",
  "category": "desktop",
  "articleSlug": "desktop-vault-save-local",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 15/10/2026: apps/desktop/src/renderer/components/vault/VaultBrowser.tsx, apps/desktop/src/renderer/components/vault/UnlockGate.tsx, apps/desktop/src/renderer/lib/vault/store.ts y apps/desktop/src/main/vault-save.ts. No se descifraron archivos de Vault de producción.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "guardar Vault en local desde escritorio",
    "Vault en la aplicación de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube desde escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "28b317edd887186da6163720b2137d7299bcac872caaeba27909ecbd2386ce5f"
}
---
Guardar desde Vault descifra el objeto elegido en el dispositivo y escribe una copia local sin cifrar. Vault ya no protege ese resultado: elige con cuidado el destino y durante cuánto tiempo guardarlo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" alt="Cuatro pasos: desbloquea Vault, pulsa Descargar, confirma Guardar archivo descifrado y verifica y protege el resultado sin cifrar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Descarga y descifra un elemento de Vault y mantén bajo tu control la copia local sin cifrar resultante. <a class="workflow-map-full" href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Abre **Vault** y usa **Desbloquear Vault** con la contraseña de Vault o **Desbloquear con clave de recuperación**. Comprueba el nombre y el tamaño del elemento. Se admiten hasta cuatro destinos simultáneos o pendientes; otro intento puede devolver **Hay demasiadas descargas en curso.**.

## Pasos

1. Desbloquea Vault y elige el elemento cifrado conocido en el espacio activo de Vault.
2. Pulsa **Descargar** en el elemento: se abre el diálogo del sistema **Guardar archivo descifrado**.
3. Elige un destino de confianza, revisa el nombre de salida normalizado y confirma. Cancelar aquí evita que empiece el descifrado.
4. Espera mientras se descifra el contenido en fragmentos sin cifrar de 4 MiB y se transmite al destino de escritorio.
5. Confirma el aviso **Guardado** con el comprobante **Guardado en {path}**. Abre el archivo y compara su contenido con el esperado.
6. Mueve, cifra o borra la copia sin cifrar según tu política local cuando ya no la necesites.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Referencia de «Guarda un archivo de Vault en el ordenador desde escritorio»: vista general de Vault." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Guarda un archivo de Vault en el ordenador desde escritorio»: vista general de Vault. <a href="/screenshots/vault-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El archivo nuevo recibe permisos `0600`, solo para su propietario, si la plataforma lo permite. Sobrescribir uno existente conserva sus permisos previos. Un error de escritura o descifrado muestra **No se pudo descargar**, cancela el destino de escritura y elimina la salida parcial sin cifrar.

Guardar no borra ni modifica el elemento cifrado de Vault. Este proceso no tiene límite de tamaño total por archivo, aunque cada fragmento IPC se limita a 64 MiB.

## Resultado esperado

El elemento sigue cifrado en Vault y existe una copia local legible sin cifrar en la ruta aprobada. El comprobante Guardado identifica exactamente dónde se escribió.

Trata el resultado local como cualquier otro dato sensible. Las claves de recuperación y el cifrado de Vault ya no lo protegen tras descifrarlo.

## Guías relacionadas

- [Conoce Vault](/files/vault-overview)
- [Recupera Vault](/files/vault-recovery)
