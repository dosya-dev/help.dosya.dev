---
{
  "articleId": "hc-mobile-backup-limited-photo-access",
  "locale": "es",
  "revision": 1,
  "title": "Amplía el acceso limitado a las fotos para la copia de seguridad móvil",
  "summary": "Permite que dosya copie más fotos del iPhone al ampliar el acceso limitado. Vuelve a analizar la selección de copia de seguridad en la nube y verifica un elemento recién permitido.",
  "category": "files",
  "articleSlug": "mobile-backup-limited-photo-access",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado el 14/10/2026 con las fuentes locales actuales de detección de permisos, aviso de acceso limitado a fotos de la copia de seguridad, apertura de ajustes del dispositivo, recuento y análisis de fototeca. Texto y elementos visuales revisados con las instrucciones existentes de esta guía y el tema de la captura. Migración: apps/help/scripts/rewrite-task-copy.mjs. Sin cambios de comportamiento ni imágenes.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-background"
  ],
  "keywords": [
    "acceso limitado a fotos copia de seguridad",
    "permiso de copia de seguridad de fotos iPhone",
    "copia de seguridad de fotos en la nube",
    "permitir todas las fotos dosya",
    "faltan fotos copia de seguridad móvil"
  ],
  "sourceRevision": 3,
  "sourceHash": "fbe6b1e738398dcc33bd9f0c95c6bf723de71a4320ae03361c1eb4958720b925"
}
---
Con acceso limitado en iPhone, dosya solo puede analizar y copiar las fotos y vídeos que el sistema permite ver a la aplicación. La página de copia de seguridad muestra **Acceso limitado a las fotos** y **Solo se incluyen en la copia de seguridad las fotos seleccionadas.** Ampliar el permiso no implica subir nada por sí solo: permite que el siguiente análisis vea más contenido apto.

<figure class="help-screenshot"><a href="/screenshots/mobile-limited-photo-access-map-2026-10-14.webp"><img src="/screenshots/mobile-limited-photo-access-map-2026-10-14.webp" alt="Amplía el acceso limitado para la copia de seguridad móvil: abre el permiso de fotos. Permite toda la fototeca para que los filtros de dosya controlen qué se copia, o añade solo las fotos deseadas a la selección limitada. Abre Archivos en el espacio de trabajo activo y verifica la copia en la nube." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mapa de la interfaz: abre el aviso de permisos, cambia el ajuste del teléfono, vuelve a dosya y ejecuta otro análisis verificando el resultado. <a href="/screenshots/mobile-limited-photo-access-map-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Confirma el espacio de trabajo activo en la cabecera de **Copia de seguridad**.
- Elige una foto no confidencial que esté fuera de la selección permitida.
- Revisa **Qué se incluye en la copia de seguridad**. Los filtros de carpetas del dispositivo, tipo de contenido, fecha y tamaño de archivo siguen aplicándose al ampliar el permiso.
- Mantén el móvil conectado y usa un espacio de trabajo con almacenamiento en la nube suficiente para la foto de prueba.

## Pasos: amplía el acceso a las fotos

1. Abre dosya y selecciona **Copia de seguridad**.
2. Toca **Acceso limitado a las fotos** en los avisos. Se abren los ajustes de la aplicación en el sistema operativo.
3. Abre el permiso de fotos. Permite toda la fototeca si quieres que los filtros de copia de seguridad de dosya decidan qué se copia, o amplía la selección limitada solo con las fotos previstas.
4. Vuelve a dosya y abre **Copia de seguridad**. La página comprueba el permiso cada vez que vuelves a ella.
5. Revisa el total de cobertura. Puede aumentar al poder contar los nuevos elementos accesibles.
6. Toca el botón de copia de seguridad para analizar de nuevo.
7. Observa cómo la foto de prueba pasa a pendiente o subiendo. Espera a que aparezca en **Con copia de seguridad**.
8. Abre **Archivos** en el espacio de trabajo activo y verifica la copia en la nube.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Página de disponibilidad móvil de dosya: copia de seguridad automática de fotos a resolución completa." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>El permiso de fotos limita lo que la aplicación puede ver. Los filtros de dosya deciden qué parte de ese contenido visible entra en la copia de seguridad. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Con acceso completo, desaparece el aviso. Si mantienes el acceso limitado, se ven los elementos recién seleccionados. El total refleja la fototeca accesible y filtrada. La foto de prueba queda disponible en el espacio de trabajo previsto.

## Límites y detalles importantes

- Dar acceso completo no anula los ajustes **Carpetas del dispositivo**, **Fotos**, **Vídeos**, **Empezar desde** ni **Omitir archivos grandes**.
- Las copias ya subidas siguen en dosya aunque cambies el permiso del teléfono.
- Quitar el acceso impide nuevos análisis, pero no borra archivos ya guardados en el espacio de trabajo.
- Ampliar el acceso puede aumentar mucho los pendientes en el siguiente análisis.

## Solución de problemas

**El aviso sigue tras cambiar el ajuste.** Sal de la pestaña de copia de seguridad, vuelve a abrirla y confirma que el sistema haya guardado el permiso para dosya. Reinicia la aplicación si no volvió correctamente desde los ajustes del sistema.

**Sigue faltando una foto recién permitida.** Revisa los filtros de carpetas, tipo de contenido, fecha y tamaño. La foto debe estar autorizada por el permiso del teléfono y cumplir los filtros de copia de seguridad.

**El elemento aparece, pero no se sube.** Busca pausas por Wi-Fi, carga, almacenamiento, pertenencia o permiso de subida en el estado de copia de seguridad. Reintenta una vez.

## Guías relacionadas

- [Reintenta errores de copia de seguridad](/files/mobile-backup-retry-failed)
- [Resuelve problemas de copia en segundo plano](/troubleshooting/mobile-background-backup)
