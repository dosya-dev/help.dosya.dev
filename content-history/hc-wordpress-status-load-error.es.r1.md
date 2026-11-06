---
{
  "articleId": "hc-wordpress-status-load-error",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve un estado de copia de seguridad de WordPress que no carga",
  "summary": "Distingue un fallo al listar sitios de WordPress de un fallo al listar copias de seguridad de un sitio, conserva las pruebas y reintenta sin desconectar los sitios que funcionan.",
  "category": "integrations",
  "articleSlug": "wordpress-status-load-error",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuente revisada localmente el 14/10/2026 frente a apps/web/src/pages/integrations/wordpress.tsx, apps/api/src/pages/api/wp/sites/index.ts, apps/api/src/pages/api/wp/sites/[id]/backups.ts, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php. No se probó en producción el comportamiento de «Resuelve un estado de copia de seguridad de WordPress que no carga». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "error al cargar estado de WordPress",
    "problemas de copias de seguridad de WordPress",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "982ad96605f6142742f5c2d0c2fe23b5f767fa41521176fd4a209e24d2265f19"
}
---
La página de integración de WordPress pide la lista de sitios y luego las copias de seguridad de cada sitio mostrado. Un fallo general y una fila con datos desconocidos sobre sus copias tienen causas distintas y requieren soluciones distintas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" alt="Cuatro paneles: guarda la alerta de toda la cuenta, aísla una fila de copia de seguridad con estado Desconocido, compara las pruebas de wp-admin y conserva la respuesta fallida sin datos sensibles." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: guarda la alerta de toda la cuenta, aísla una fila de copia de seguridad con estado Desconocido, compara las pruebas de wp-admin y conserva la respuesta fallida sin datos sensibles. <a class="workflow-map-full" href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Con la sesión iniciada, abre **Integraciones → WordPress** y copia la alerta exacta. **No se pudieron cargar tus sitios de WordPress. Vuelve a intentarlo.** indica un fallo al pedir la lista de sitios.
2. Si carga la tabla pero una fila muestra **Desconocido** o datos guardados vacíos, anota el ID y la URL del sitio. La página convierte un fallo en la petición de sus copias de seguridad en una fila desconocida y sigue mostrando los demás sitios.
3. Confirma que tienes conexión y recarga una vez. No desconectes un sitio solo para actualizar el estado: eso revoca su credencial.
4. Comprueba si caducó la sesión. La ruta de sitios devuelve **Sign in required** sin sesión, **Site not found** si falta el registro y **You can only view your own sites** si pertenece a otro propietario.
5. Compara el mismo sitio en wp-admin. Su pestaña **dosya** indica si la clave local está conectada, no se puede leer o está revocada. La lista **Backups** sigue siendo la referencia del archivo comprimido local.
6. Si solo falla una fila, conserva el estado y el cuerpo de la respuesta para soporte. Si fallan todas, conserva la alerta general, cuenta, hora y navegador antes de volver a iniciar sesión.

La página solo pide los detalles de copias de seguridad de los primeros 20 sitios mostrados. **Se muestran 20 de N sitios.** indica que hay más sitios activos cuyas copias no se han pedido en esa vista.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referencia de «Resuelve un estado de copia de seguridad de WordPress que no carga»: página general del complemento WordPress de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Resuelve un estado de copia de seguridad de WordPress que no carga»: página general del complemento WordPress de dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La página vuelve a mostrar los sitios activos de la cuenta y sus últimas copias de seguridad, o las pruebas identifican si falló la petición general de sitios o la de copias de un sitio. No se revoca ninguna conexión que funciona solo para actualizar el estado.

## Guías relacionadas

- [Conecta WordPress](/integrations/wordpress-connect)
- [Gestiona copias de seguridad](/integrations/wordpress-backups)
