---
{
  "articleId": "hc-ai-app-permissions",
  "locale": "es",
  "revision": 1,
  "title": "Revisa los permisos de una aplicación de IA",
  "summary": "Interpreta las etiquetas de autorización de IA, limita el acceso a un espacio de trabajo cuyos archivos pueda leer, quita el acceso opcional a la cuenta y rechaza destinos sospechosos.",
  "category": "integrations",
  "articleSlug": "ai-app-permissions",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuentes revisadas localmente el 14/10/2026 frente a apps/web/src/pages/connect/ai.tsx; apps/web/src/lib/ai-brands.ts; apps/api/src/lib/oauth/consent.ts; apps/api/src/lib/oauth/consent.unit.test.ts; apps/api/src/lib/oauth/server.ts; apps/api/src/lib/oauth/server.unit.test.ts; apps/api/src/pages/api/oauth/consent.ts; apps/api/src/pages/api/oauth/consent.unit.test.ts; apps/api/src/mcp-principal.ts; apps/api/src/mcp-gateway.ts; apps/api/src/lib/plans.ts; y apps/web/src/pages/profile/ai-apps.tsx. Se examinaron código local y contratos de pruebas unitarias; no se envió ninguna decisión OAuth en producción.",
  "related": [
    "hc-ai-app-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "ámbitos de aplicaciones de IA",
    "ámbito de lectura de archivos",
    "acceso a la cuenta",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "1043645b4967ed0a1911980cb138a663ce06d188792e51aff74dc5821dbe17ef"
}
---
La pantalla de autorización fija el límite efectivo de la conexión de IA. dosya solo reconoce `files.read` y `account.read`, vincula la autorización a un espacio de trabajo y descarta los ámbitos desconocidos solicitados.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/ai-app-permissions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/ai-app-permissions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" alt="Mapa de permisos: distintivo de redirección, selector de espacio de trabajo, ámbito obligatorio de lectura de archivos y ámbito opcional de cuenta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Evalúa primero el destino. Después elige el espacio de trabajo y conserva solo el acceso opcional que el cliente necesite. <a class="workflow-map-full" href="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/ai-app-permissions-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué significa cada control

| Control de autorización | Acceso concedido |
| --- | --- |
| **Espacio de trabajo que puede leer** | Limita la identidad del conector a ese único ID de espacio de trabajo. Los demás espacios de trabajo y Vault quedan fuera de la autorización. |
| **Buscar y leer archivos en _espacio de trabajo_** | Ámbito obligatorio `files.read`. Permite buscar y leer: dosya no ofrece una conexión sin él. |
| **Ver tu plan y almacenamiento** | `account.read` opcional. Permite leer el plan y almacenamiento; desmárcalo si la tarea solo necesita archivos. |
| **Permitir _nombre_** | Autoriza el destino mostrado y el conjunto de ámbitos elegido. |
| **Denegar** | Finaliza la solicitud como denegada y no crea ninguna autorización utilizable. |

La página también indica dos exclusiones permanentes: el conector no puede modificar, compartir ni eliminar contenido, ni abrir espacios de trabajo no elegidos o datos de Vault. Un rol del espacio de trabajo puede mostrar ya menos archivos. OAuth nunca amplía el acceso que te da la pertenencia al espacio.

## Pasos

1. Compara la identidad de la aplicación con la acción que acabas de iniciar. Un distintivo que empieza por **Verificado:** se basa en el servidor exacto de redirección, no en el nombre declarado por la aplicación. dosya reconoce `claude.ai`, `claude.com`, `chatgpt.com` y `chat.openai.com` para verificar marcas.
2. Lee **Sin verificar · envía a _servidor_** como información del destino. Autoriza solo si pertenece al cliente que configuraste deliberadamente. Si la redirección es a localhost, continúa solo si la aplicación local prevista está esperando el acceso.
3. Inspecciona **Espacio de trabajo que puede leer**. El menú muestra tus espacios de trabajo aptos sin E2EE. Elegir uno no te añade como miembro ni cambia tu rol.
4. Deja marcado **Buscar y leer archivos en _espacio de trabajo_**. El servidor de recursos lo exige y siempre lo añade aunque el cliente no lo solicite.
5. Decide si el cliente necesita datos de cuenta. Desmarca **Ver tu plan y almacenamiento** si no. dosya solo concede ámbitos opcionales que el cliente haya solicitado, la página haya ofrecido y tú hayas dejado marcados.
6. Lee **El acceso se concede a _servidor_** y el correo de la sesión al pie. Si alguno no es el previsto, elige **Denegar**, cierra la solicitud del cliente e investiga antes de reintentar.
7. Tras autorizar, abre **Perfil → Aplicaciones de IA conectadas** y compara el espacio de trabajo y las etiquetas de la fila con tu decisión. Las etiquetas son **Leer archivos** y **Plan y almacenamiento**.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Restricciones de protocolo, espacio de trabajo y caducidad de clave de API que no se aplican a una autorización OAuth de IA." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Estas restricciones de claves de API son de credenciales reutilizables para desarrolladores. La autorización de IA es de solo lectura, se limita al espacio de trabajo elegido y se gestiona en Aplicaciones de IA conectadas. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La conexión guardada indica un único espacio de trabajo y siempre muestra **Leer archivos**. **Plan y almacenamiento** solo aparece si autorizaste `account.read`. Se puede leer en el espacio de trabajo elegido; escribir, compartir, eliminar, inspeccionar otro espacio o acceder a uno E2EE queda fuera del modelo de permisos del conector.

Puedes deshacer la autorización desconectándola. Esto impide usar los tokens después, pero no recupera archivos ni datos de cuenta ya recibidos por el cliente. Los límites del plan gratuito se cuentan por autorización: **100 lecturas de texto** y **25 conversiones de imágenes**, con reinicio a medianoche UTC. Los valores actuales por defecto de los planes de pago no limitan ninguno de los dos contadores.

## Rechaza o recupera el acceso con seguridad

- Elige **Denegar** si el servidor de redirección, identidad del cliente, correo de sesión o espacio de trabajo no es el previsto.
- **No tienes ningún espacio de trabajo que esta aplicación pueda leer. Los espacios con cifrado de extremo a extremo no se pueden conectar.** indica que no hay ninguna selección apta en la cuenta. Sacar datos de un espacio E2EE solo para usar un conector cambia su límite de seguridad.
- Si **Permitir** no está disponible, elige un espacio de trabajo. El botón sigue desactivado mientras ese valor esté vacío.
- Una solicitud caducada devuelve `410` y la página indica que vuelvas a empezar. El identificador de autorización de diez minutos no puede ampliarse ni reutilizarse.
- Los ámbitos desconocidos no se muestran ni conceden. Si un cliente afirma tener un permiso ausente en la pantalla, desconecta la fila y trátalo como un problema del cliente externo.

## Guías relacionadas

- [Conecta una aplicación de IA](/integrations/ai-app-connect)
- [Elige el permiso de una clave de API](/developers/api-key-scopes)
