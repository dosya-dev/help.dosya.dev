---
{
  "articleId": "hc-n8n-create-share-link",
  "locale": "es",
  "revision": 1,
  "title": "Crea un flujo de n8n que genere un enlace para compartir de dosya",
  "summary": "Crea un flujo de n8n a partir de un ID de dosya de un paso anterior, prueba una entrada controlada y evita enlaces duplicados tras un resultado de red ambiguo.",
  "category": "integrations",
  "articleSlug": "n8n-create-share-link",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuente revisada localmente el 14/10/2026 frente a apps/n8n/examples/02-store-and-share-pdf.json, apps/n8n/nodes/Dosya/actions.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/actions.test.mts y apps/api/src/lib/share/create.ts. No se probó en producción el comportamiento de «Crea un flujo de n8n que genere un enlace para compartir de dosya». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-n8n-create-share-link-node",
    "hc-n8n-connect"
  ],
  "keywords": [
    "crear enlace para compartir con n8n",
    "flujo de n8n de enlaces para compartir",
    "integración de dosya con n8n",
    "compartir archivos de nube con n8n"
  ],
  "sourceRevision": 5,
  "sourceHash": "d1c6c329f9f8f6a7873ad0fca204977cc98acf0675272dbc9acf83887f58b32d"
}
---
Un flujo de n8n completo recibe o crea un elemento de dosya, pasa su ID estable a **Share Link → Create** y usa la URL recibida. El paso de compartir crea acceso. Por sí solo no sube bytes ni avisa a un destinatario.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-create-share-link-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" alt="Cuatro pasos: asigna un ID de dosya de un paso anterior, configura las opciones del enlace, ejecuta una prueba manual y verifica el resultado sin sesión iniciada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: asigna un ID de dosya de un paso anterior, configura las opciones del enlace, ejecuta una prueba manual y verifica el resultado sin sesión iniciada. <a class="workflow-map-full" href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Empieza con un elemento no confidencial. Para un archivo subido, usa `id` del nodo dosya anterior. Para una carpeta, conserva la salida `fld_…`.
2. Añade **Create Share Link**, elige **Share Link → Create** y asigna el destino por ID en vez de elegir una muestra antigua del editor.
3. Configura **Access Code**, **Expires In Days** y **View Only** para el destinatario real. Usa un código de 8 caracteres o más. `0` días indica el valor por defecto del espacio de trabajo.
4. Conecta el envío posterior solo al valor `url` recibido. Conserva `id` para gestionar el enlace y `expires_at` si los destinatarios necesitan un plazo.
5. Ejecuta una prueba manual. Una prueba correcta crea un enlace activo real: no la repitas sin necesidad ni des por hecho que desactivar el flujo lo elimina.
6. Verifica el enlace sin iniciar sesión y activa el flujo. Supervisa su primera ejecución real y confirma que una entrada produce el enlace previsto antes de aumentar el volumen.

El ejemplo incluido **Store and share a PDF** devuelve `file_id`, `name`, `share_url` y `expires_at` desde un nodo Upload seguido de Create Share Link. Añade aparte un correo o respuesta de webhook si alguien debe recibir la URL.


## Resultado esperado

Cada entrada aceptada corresponde al recurso de dosya previsto y genera una URL pública verificada con el acceso efectivo configurado. El paso de envío recibe esa URL solo tras crear el enlace correctamente.

El nodo reintenta un 429 con un máximo de tres intentos en total si la espera es de 30 segundos o menos. No repite la creación tras agotarse el tiempo de espera, ni tras 502, 503 o 504: la primera petición podría haber creado un enlace. Comprueba dosya antes de reintentar a mano.

## Guías relacionadas

- [Configura el nodo de enlaces para compartir de n8n](/integrations/n8n-create-share-link-node)
- [Conecta n8n](/integrations/n8n-connect)
