---
{
  "articleId": "hc-mobile-grant-photo-access",
  "locale": "es",
  "revision": 1,
  "title": "Permite el acceso a fotos para copias de seguridad móviles",
  "summary": "Concede acceso completo o a fotos elegidas para copias de seguridad, conoce qué permite cada opción y actualiza dosya tras cambiar los ajustes del sistema.",
  "category": "account",
  "articleSlug": "mobile-grant-photo-access",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local el 14/10/2026 de apps/mobile/src/onboarding/steps/PhotoAccessStep.tsx, apps/mobile/src/onboarding/permissions.ts, apps/mobile/src/backup/scanner.ts, apps/mobile/app/(tabs)/backup.tsx y pruebas de permisos y análisis. No se abrió ninguna fototeca ni copia de seguridad de producción.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "permitir acceso a fotos en el móvil",
    "Configuración y permisos móviles",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "ae7f17991cc3ee188a5012408387f7518f30c1bd0a03bb3094e5849c484e13fd"
}
---
El permiso decide qué fotos y vídeos locales descubre dosya para la copia de seguridad. Concederlo no sube nada: la ejecución de una copia y sus ajustes de destino siguen decidiendo qué sale del dispositivo.

<figure class="help-screenshot"><a href="/screenshots/mobile-grant-photo-access-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-grant-photo-access-help-workflow-2026-10-14.webp" alt="Permiso de fototeca: acceso completo, selección limitada, denegación y pantalla Copia de seguridad actualizada." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El permiso delimita qué fotos y vídeos locales analiza dosya. Por sí solo no inicia una subida. <a href="/screenshots/mobile-grant-photo-access-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En la configuración inicial, lee **Activar copia de seguridad de fotos** y elige **Continuar**. Abre el diálogo real de permisos de iOS o Android. dosya no solicita acceso solo por mostrar la explicación.
2. Elige acceso completo para considerar todas las fotos y vídeos que cumplan los criterios. Elige acceso seleccionado/limitado para mostrar a dosya solo lo que escojas.
3. Completa la configuración o abre luego la pestaña **Copia de seguridad**. Si deniegas acceso, aparece **Permitir acceso a las fotos** con la explicación de que se necesita para originales a resolución completa.
4. Si aparece **Acceso limitado a las fotos**, púlsalo para abrir los ajustes del dispositivo. Amplía o sustituye allí la selección permitida.
5. Vuelve a **Copia de seguridad**. Cada vez que recibe el foco, revisa si el acceso está concedido o limitado y recalcula el recuento según los filtros actuales de fotos/vídeos, carpetas y fechas.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Disponibilidad de dosya para iOS y Android como referencia para los permisos de copia de seguridad de fotos." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Ambas plataformas móviles compatibles permiten acceso completo o a contenido seleccionado. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Las versiones recientes de iOS llaman **Limited** al acceso parcial. Android 14 ofrece **Select photos**. El módulo normaliza ambos como acceso limitado. Analiza lotes de **100 elementos**, del más nuevo al más antiguo. Lee ID y metadatos antes de obtener bytes. Si no puede acceder a un elemento de iCloud o limitado, lo omite como ilegible para reintentarlo en otra ejecución.

Cambiar el acceso no borra nada del almacenamiento en la nube. Quitar el permiso detiene futuros análisis y puede impedir mostrar los totales de cobertura. Los originales ya subidos siguen en el espacio de trabajo de destino salvo que los borres allí.

## Resultado esperado

Ya no aparece **Permitir acceso a las fotos** en Copia de seguridad. El acceso completo cuenta toda la fototeca permitida. El limitado funciona, pero indica **Solo se incluyen en la copia de seguridad las fotos seleccionadas. Toca para permitir el acceso completo en Ajustes.**

## Solución de problemas

**No vuelve el diálogo del sistema.** iOS y Android pueden mostrarlo una sola vez. Abre los ajustes de dosya.dev del dispositivo y cambia el permiso de Fotos/Fotos y vídeos.

**Falla parte del contenido permitido.** Puede que no se descargue un original de iCloud, no se pueda leer una URI local o un archivo aparezca con cero bytes. Android espera **1,5 segundos** y revisa una vez más el elemento vacío. Los no resueltos quedan para otra ejecución.

**No hay nada elegido tras conceder el permiso.** Revisa **Qué incluir en la copia de seguridad**. Un filtro de carpetas en modo inclusión sin carpetas es una selección vacía válida. Añade al menos una para encontrar contenido al ejecutar la copia.

## Guías relacionadas

- [Instala una versión con copia de seguridad de fotos](/account/mobile-install)
- [Compara todos los permisos móviles](/account/mobile-permissions)
