---
{
  "articleId": "hc-desktop-vault-spaces",
  "locale": "es",
  "revision": 1,
  "title": "Explora los espacios de Vault en escritorio",
  "summary": "Busca los espacios de Vault vinculados al espacio de trabajo activo, distingue los propios de los compartidos y abre árboles de carpetas cifrados con seguridad en escritorio.",
  "category": "desktop",
  "articleSlug": "desktop-vault-spaces",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente frente a apps/desktop/src/renderer/components/vault/VaultBrowser.tsx, VaultSpaces.tsx, apps/desktop/src/renderer/lib/vault/store.ts y apps/api/src/pages/api/e2ee/my-workspaces.ts. No se probó el comportamiento ni se realizó ninguna acción en producción.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "espacios de Vault en escritorio",
    "Vault en la aplicación de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube de escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "2a6645559ece7b0e766423781270d870b5b061258177f9f8ca0fe42ad7c6be53"
}
---
Los espacios de Vault son contenedores con cifrado de extremo a extremo en la aplicación de escritorio. La lista se limita a la cuenta de tu sesión: **Mis espacios** muestra los creados por ti para el espacio de trabajo de almacenamiento activo; **Compartido conmigo**, los espacios cifrados a los que otro usuario de dosya te dio acceso.

<figure class="help-screenshot"><a href="/screenshots/desktop-vault-spaces-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vault-spaces-help-workflow-2026-10-14.webp" alt="Flujo de Vault de escritorio con Mis espacios, Compartido conmigo, un espacio elegido y su ruta de navegación de carpetas cifradas." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Elige el espacio de Vault correcto antes de seguir su ruta de carpetas cifradas. <a href="/screenshots/desktop-vault-spaces-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Inicia sesión en dosya para escritorio y elige el espacio de trabajo de almacenamiento cuyos espacios propios necesites. Vault está disponible con sesión iniciada, sin necesidad de cambiar de plan.
- Desbloquea **Vault** con tu contraseña de Vault o clave de recuperación. El explorador de espacios se oculta mientras está bloqueado.
- Espera a la primera actualización. Un elemento recién compartido puede mostrar **Espacio común** mientras se descifra su nombre real en segundo plano.

## Pasos

1. Elige **Vault** en la barra lateral. La cabecera desbloqueada debe mostrar **Cifrado de extremo a extremo** y el botón **Bloquear**.
2. En **Mis espacios**, elige el espacio vinculado al espacio de trabajo de almacenamiento activo. Aquí también aparecen los antiguos sin asociación guardada.
3. Usa **Compartido conmigo** para uno al que te haya dado acceso otro miembro. Sigue visible al cambiar de espacio de trabajo activo porque la concesión de acceso pertenece a tu cuenta.
4. Abre una tarjeta con **Carpeta cifrada**. Usa la ruta superior para volver a la raíz del espacio o a una carpeta anterior.
5. Confirma que los nombres de archivos y carpetas corresponden al espacio previsto antes de subir, descargar o abrir **Miembros**.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Vista general de Vault de dosya: cifrado en el dispositivo y almacenamiento cifrado en el servicio." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vault cifra el contenido de los archivos en el dispositivo antes de que dosya los almacene. <a href="/screenshots/vault-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Cómo funciona la selección de espacios

Al abrir un espacio se verifica su historial firmado de pertenencia, se descifra su índice localmente y se carga la carpeta raíz. El servidor solo devuelve IDs de espacios a los que la cuenta pertenece ahora. El creado en este dispositivo conserva un registro fundador local de confianza; los descubiertos o compartidos se abren con confianza en el primer uso.

El menú de espacios se contrae automáticamente si el área visible mide 1.000 píxeles de ancho o menos. Con más ancho, usa **Contraer** o **Expandir**. La preferencia solo se guarda en este ordenador.

## Si falta un espacio o no se abre

- **No se comprobaron los espacios compartidos.** Confirma que la sesión de escritorio tiene conexión. Bloquea y desbloquea Vault para pedir otra vez la lista de pertenencia de la cuenta.
- **No se pudo abrir el espacio.** No lo recrees. Reintenta tras revisar conexión y pertenencia: crear otro espacio produce otro contenedor cifrado.
- Tras revocar el acceso, el antiguo miembro ya no recibe el espacio al descubrirlos. Pide a un miembro con el permiso necesario del espacio de trabajo que te conceda acceso otra vez.
- Al cambiar de cuenta, el cliente borra de memoria los nombres de espacios, el espacio activo, los miembros y la clave de recuperación de un solo uso de la cuenta anterior antes de cargar la siguiente.

## Resultado esperado

El espacio elegido se abre en su raíz cifrada, el nombre real sustituye al marcador temporal y solo se listan entradas descifradas para él. Explorar no sube, elimina ni renombra contenido, ni cambia la pertenencia.

## Guías relacionadas

- [Entiende Vault](/files/vault-overview)
- [Recupera Vault](/files/vault-recovery)
