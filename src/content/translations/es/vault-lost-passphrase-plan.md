---
{
  "articleId": "hc-vault-lost-passphrase-plan",
  "locale": "es",
  "revision": 1,
  "title": "Prepárate por si pierdes la contraseña de Vault",
  "summary": "Recupera Vault con la clave de recuperación que se muestra una vez, reconoce los errores exactos y elimina la identidad solo si aceptas perder definitivamente el acceso de lectura a los datos.",
  "category": "files",
  "articleSlug": "vault-lost-passphrase-plan",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/stores/e2ee.ts, apps/web/src/components/e2ee/unlock-gate.tsx, apps/web/src/components/e2ee/encrypted-browser.tsx, apps/api/src/pages/api/e2ee/user-keys.ts y packages/e2ee-client/src/file.ts el 2026-10-14. No se consultó el funcionamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "pérdida de contraseña de Vault",
    "recuperación y diagnóstico de Vault",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebba2e723bff2bcd64ba38c30c161af1b08b485ec3c75b28e53cce4b7abafc3f"
}
---
dosya no puede revelar ni restablecer la contraseña de Vault. La alternativa es la clave de recuperación que se muestra una vez al configurar. Se ignoran espacios y guiones al pegarla.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" alt="Mapa de cuatro pasos adaptado al tema: activar la recuperación, desbloquear, comprobar un espacio y dejar la eliminación y la creación de otra identidad como último recurso." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El plan distingue el acceso recuperable de la eliminación irreversible de la identidad. <a class="workflow-map-full" href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En la tarjeta **Desbloquear Vault**, pulsa **Usar clave de recuperación**. No crees otra identidad mientras necesites los archivos cifrados existentes.
2. Pega la clave de recuperación en **Clave de recuperación**. Puede tener espacios o guiones. La normalización los quita sin cambiar mayúsculas ni minúsculas.
3. Pulsa **Desbloquear** y espera a que aparezca Vault. Una clave incorrecta muestra `Esa clave de recuperación no ha desbloqueado tu Vault.` Si la versión no admite recuperación, indica que ese desbloqueo no está disponible en esta versión.
4. Abre cada espacio importante y descarga un archivo conocido. Desbloquear con éxito ofrece menos garantías que descifrar contenido real.
5. Guarda sin conexión los datos de acceso recuperados. La clave del diálogo de configuración se muestra una sola vez y el estado web nunca la guarda de forma persistente.
6. Si no puedes recuperar el acceso, usa **Eliminar Vault y empezar de nuevo** solo para eliminar definitivamente tu identidad, concesiones de acceso y pertenencias a espacios.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Pantalla de recuperación de Vault con campo de clave, Desbloquear, Usar contraseña y Eliminar Vault y empezar de nuevo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>El modo de clave de recuperación es la vía disponible cuando no tienes la contraseña de Vault. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Quién pierde el acceso.** Solo se eliminan la identidad y el acceso de quien lo solicita. Los demás miembros conservan sus identidades y acceso a los datos compartidos. Si no queda ningún miembro en un espacio, nadie puede abrirlo.

**Confirmación de último recurso.** Eliminar la identidad exige la contraseña de la cuenta de dosya y la casilla `Entiendo que mis archivos cifrados no se podrán recuperar después.` Si usas verificación en dos pasos con una aplicación de autenticación, también necesitas un código actual. La verificación por correo no permite completar esta operación. Cambia a una aplicación de autenticación en los ajustes de seguridad antes de reintentarlo. No se puede deshacer y soporte no puede reconstruir las claves eliminadas de la identidad.

## Resultado esperado

Una clave de recuperación válida restaura el acceso al descifrado y permite descargar archivos conocidos. Si no queda ninguna credencial, tomas una decisión irreversible expresa sin confundir configurar otro Vault con recuperar el anterior.

## Guías relacionadas

- [Sigue la guía completa de recuperación de Vault](/files/vault-recovery)
- [Interpreta los errores al desbloquear Vault](/troubleshooting/vault-unlock)
