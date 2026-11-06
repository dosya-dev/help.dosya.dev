---
{
  "articleId": "hc-n8n-test-dosya-credential",
  "locale": "es",
  "revision": 1,
  "title": "Prueba una credencial de dosya en n8n",
  "summary": "Crea y prueba en n8n una credencial de API de dosya con acceso completo y sin carpeta de referencia. Revisa su ámbito, su propietario y el acceso al espacio de trabajo.",
  "category": "integrations",
  "articleSlug": "n8n-test-dosya-credential",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/n8n/credentials/DosyaApi.credentials.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/package.test.mts, apps/n8n/test/transport.test.mts y apps/web/src/components/api-keys/create-key-dialog.tsx. No se probó «Prueba una credencial de dosya en n8n» en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "n8n probar credencial dosya",
    "detalles de operaciones de procesos n8n",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "9644675e69bb8f452ebd21b4924e1754f8e9d01be59e287f12d5b2580d4626ef"
}
---
La credencial de n8n guarda un campo secreto **API Key** y lo envía como token Bearer a `https://api.dosya.dev`. Su prueba llama a `GET /api/me`; aunque la respuesta HTTP sea correcta, puede incumplir la regla si la clave es de solo lectura.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" alt="Cuatro fases: crea una clave de API para n8n, copia el secreto mostrado una vez, prueba las credenciales dosya.dev API y revisa la lista Workspace." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro fases: crea una clave de API para n8n, copia el secreto mostrado una vez, prueba las credenciales dosya.dev API y revisa la lista Workspace. <a class="workflow-map-full" href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En dosya, abre **Perfil → Claves API** y elige **Crear clave API**. Identifica esta instancia de n8n en el nombre de la clave.
2. Elige **Acceso completo**, habilita REST/API y deja vacía la carpeta de referencia. Fija un espacio de trabajo si el proceso no debe acceder a los demás a los que pertenece el propietario de la clave.
3. Genera la clave y copia el secreto completo mostrado una vez. No introduzcas tu contraseña de dosya en n8n.
4. En Credentials de n8n, crea **dosya.dev API**, pega el secreto en **API Key** y ejecuta **Test connection**.
5. **This key is read-only. Uploads, folders and share links need a key with Full access scope.** es un fallo de credencial para este paquete aunque `/api/me` se pudiera leer.
6. Añade un nodo dosya, elige la credencial y abre la lista Workspace. Confirma que aparece el espacio de trabajo esperado antes de guardar el proceso de producción.

Una clave de solo subidas no supera la prueba autenticada `/api/me`. Una clave con carpeta de referencia no sirve para este nodo REST: devuelve un 403 que exige crear otra sin esa restricción. Su revocación o caducidad invalida solicitudes posteriores aunque n8n conserve la credencial.


<figure class="help-screenshot"><a href="/screenshots/n8n-integration-overview-2026-10-13.webp"><img src="/screenshots/n8n-integration-overview-2026-10-13.webp" alt="Referencia de «Prueba una credencial de dosya en n8n»: página de integración n8n de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Prueba una credencial de dosya en n8n»: página de integración n8n de dosya. <a href="/screenshots/n8n-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

n8n acepta la credencial y el nodo dosya carga el espacio de trabajo deseado. Las escrituras siguen limitadas al espacio fijado en la clave y a los permisos del miembro. El secreto permanece oculto en la interfaz de credenciales.

**dosya.dev did not accept the API key** indica un valor mal escrito, caducado o revocado. Un mensaje de ámbito exige generar una clave de acceso completo. Cambiar solo el nombre de la credencial n8n no cambia sus permisos.

## Guías relacionadas

- [Conecta dosya a n8n](/integrations/n8n-connect)
- [Crea un proceso de n8n](/integrations/n8n-workflow)
