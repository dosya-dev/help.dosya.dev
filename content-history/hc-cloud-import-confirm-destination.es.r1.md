---
{
  "articleId": "hc-cloud-import-confirm-destination",
  "locale": "es",
  "revision": 1,
  "title": "Elige el destino de importación desde la nube con atención",
  "summary": "Confirma el espacio de trabajo activo y el destino en su raíz antes de importar. Después, verifica cada raíz seleccionada en Archivos de dosya con seguridad.",
  "category": "integrations",
  "articleSlug": "cloud-import-confirm-destination",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuente revisada localmente el 14/10/2026 frente a apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx, apps/web/src/pages/integrations/dropbox.tsx, apps/web/src/components/cloud-import/provider-picker-dialog.tsx y apps/api/src/pages/api/cloud/imports/index.ts. No se modificaron destinos en producción.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "destino de importación desde la nube",
    "importar a raíz del espacio de trabajo",
    "carpeta de migración de almacenamiento en la nube",
    "espacio de trabajo activo en dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "7f3093c51253549a8ded6260ef4db74443e0882e3685c1156d540cb0553956d9"
}
---
Las páginas publicadas de Google Drive, OneDrive y Dropbox importan en la **raíz del espacio de trabajo activo de dosya**. Su selector aún no ofrece un control para elegir carpeta de destino de dosya. La ruta de navegación recorre la cuenta del proveedor. No elige una carpeta de dosya.

<figure class="help-screenshot"><a href="/screenshots/cloud-import-confirm-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/cloud-import-confirm-destination-help-workflow-2026-10-14.webp" alt="Comprueba el destino: espacio de trabajo activo en dosya, selecciones del proveedor y pie del selector que confirma importar en la raíz del espacio de trabajo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Elige el destino cambiando el espacio de trabajo activo antes de abrir el selector del proveedor. Después, lee el destino raíz en el pie. <a href="/screenshots/cloud-import-confirm-destination-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Debes ser miembro del espacio de trabajo de destino y tu rol debe permitir subir archivos. La petición inicial devuelve **Not a member of this workspace** si falta la pertenencia y **No upload permission** si el rol no permite añadir archivos.

Revisa, limpia o renombra las carpetas activas del destino que se fusionarían sin querer con las raíces elegidas. El importador reutiliza una carpeta del mismo nombre bajo el mismo padre. No crea una instantánea de migración aislada para cada trabajo.

## Pasos

1. Usa el selector de espacios de trabajo de dosya para elegir el destino antes de abrir la integración.
2. Abre **Integraciones**, elige Google Drive, OneDrive o Dropbox y pulsa **Importar** para la cuenta conectada prevista.
3. Explora la jerarquía del proveedor. Si hay varias cuentas, comprueba el correo en el selector antes de marcar nada.
4. Selecciona los archivos y raíces de carpetas necesarios. Marcar una carpeta incluye toda su rama aunque no la despliegues en el diálogo.
5. Antes de enviar, lee el pie. Debe decir **N seleccionados. Importando en raíz del espacio**. `N` cuenta las raíces marcadas, no los archivos finales.
6. Pulsa **Importar**. Cambia a **Iniciando...** durante el envío y dosya muestra **Importación iniciada** con **Desde account@example.com** si conoce la cuenta.
7. Tras **Importación completada**, vuelve a **Archivos** y revisa la raíz del espacio de trabajo. Los archivos seleccionados directamente van allí. Cada carpeta marcada corresponde a una raíz con nombre, aunque puede reutilizarse una carpeta activa de ese nombre.

<figure class="help-screenshot"><a href="/screenshots/import-google-picker-selected-2026-10-11.webp"><img src="/screenshots/import-google-picker-selected-2026-10-11.webp" alt="Selector de Google Drive con elementos de origen marcados y el pie que indica la raíz del espacio de trabajo de dosya como destino." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La ruta del proveedor indica la ubicación de origen. El pie del selector indica el destino actual en dosya. <a href="/screenshots/import-google-picker-selected-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Si necesitas una subcarpeta de destino

No deduzcas una ruta de dosya de la ruta del proveedor. La página envía `workspace root` como destino y este flujo no tiene un selector de subcarpetas publicado. Importa una selección controlada al espacio de trabajo correcto, verifica que se complete y mueve después los archivos y carpetas raíz recibidos en **Archivos** con tus permisos habituales.

Al iniciar se guardan el espacio de trabajo y el destino. Cambiar después el espacio de trabajo visible no redirige la importación en curso. Vuelve al elegido inicialmente para seguirla y verificarla.

## Resolución de problemas

- **No se pudo iniciar la importación** seguido de **No upload permission** exige cambiar el rol. Reconectar al proveedor no cambia los permisos de dosya.
- **Destination folder not found** se aplica a peticiones que envían un ID de carpeta por la API. Las páginas actuales del proveedor no envían ninguno y usan la raíz.
- **Vuelve a conectar esta cuenta para poder importar.** indica una autorización caducada del proveedor. Pulsa **Volver a conectar**, completa el proceso y vuelve a abrir el selector.
- El aviso de límite indica **Se reintentará automáticamente en N s.** Espera al recuento, sin crear trabajos duplicados.

Mover el contenido importado es otro cambio en la nube. Confirma el árbol movido antes de borrar duplicados de origen o destino. La importación solo lee al proveedor y no elimina sus datos.

## Resultado esperado

La cuenta elegida importa en la raíz del espacio de trabajo activo al enviar. Archivos de dosya muestra selecciones directas en la raíz y cada carpeta del proveedor bajo su raíz local con nombre. Puede reutilizar una raíz existente del mismo nombre si así se prevé.

## Guías relacionadas

- [Conecta una cuenta en la nube](/integrations/connect-cloud-account)
- [Explora archivos del proveedor](/integrations/cloud-import-browse-provider)
