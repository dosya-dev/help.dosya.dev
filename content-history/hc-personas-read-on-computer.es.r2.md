---
{
  "articleId": "hc-personas-read-on-computer",
  "locale": "es",
  "revision": 2,
  "title": "Lee fotos para Personas en un ordenador",
  "summary": "Compara la aplicación de escritorio y el navegador para la lectura de Personas, mantenla en marcha, pausa un dispositivo y descubre cómo comparten tus dispositivos las fotos ya leídas.",
  "category": "files",
  "articleSlug": "personas-read-on-computer",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Revisión local del código el 2026-11-27 frente a apps/web/src/pages/personas/index.tsx, apps/web/src/components/personas/progress-card.tsx, apps/web/src/lib/personas-device/engine-host.ts, apps/web/src/lib/personas-device/reader.ts, apps/web/src/lib/personas-device/reader-pool.ts, apps/desktop/src/renderer/pages/PersonasPage.tsx, apps/desktop/src/renderer/components/settings/PersonasSection.tsx, apps/desktop/src/renderer/components/layout/Sidebar.tsx, apps/desktop/src/renderer/lib/personas-device/engine-host.ts, packages/personas-engine/src/engine.ts, apps/web/src/i18n/messages/en.json y apps/mobile/src/i18n/messages/en.json. No se probaron la velocidad de lectura, el comportamiento con la ventana de escritorio minimizada o cerrada en la bandeja del sistema ni el intercambio de fotos leídas entre dispositivos reales.",
  "related": [
    "hc-personas",
    "hc-personas-read-on-phone",
    "hc-personas-not-reading",
    "hc-desktop-install"
  ],
  "keywords": [
    "Personas en la aplicación de escritorio",
    "Personas en el navegador",
    "velocidad de lectura de Personas",
    "pausar Personas",
    "Personas en varios dispositivos",
    "leer fotos en el ordenador"
  ],
  "sourceRevision": 2,
  "sourceHash": "623a150785fbc2ce24b9a24eb91faa63a32639997d811731fd059dd101a980d7"
}
---
Personas puede leer tus fotos en la aplicación de escritorio de dosya o en un navegador en app.dosya.dev. Las dos leen en el ordenador que tienes delante. Se diferencian en lo rápido que van y en cuándo se detienen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/personas-read-on-computer-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" alt="Cuatro paneles: abrir Personas en un ordenador, empezar a leer, mantener abierta la aplicación o la pestaña y revisar el progreso." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La aplicación de escritorio sigue leyendo mientras está abierta. Un navegador solo lee mientras la pestaña de dosya está visible. <a class="workflow-map-full" href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Elegir dónde leer

**Aplicación de escritorio.** Es la opción más rápida. En un ordenador con núcleos de procesador libres, la aplicación trabaja con varias fotos a la vez. Sigue leyendo mientras la aplicación está abierta, aunque su ventana no esté a la vista. La aplicación del móvil dice lo mismo en su primera pantalla: **La aplicación de escritorio lee más rápido.**

**Navegador.** La lectura solo funciona mientras la pestaña de dosya está visible. Si cambias a otra pestaña o minimizas la ventana, se detiene, y se reanuda cuando vuelves. En el navegador de un móvil o una tableta, lee las fotos de una en una para ahorrar memoria.

**Aplicación del móvil.** Tu móvil también puede leer, incluso en segundo plano. Consulta [Lee fotos para Personas en el móvil](/files/personas-read-on-phone).

No hace falta quedarse con uno solo. Las fotos que ya ha leído uno de tus dispositivos quedan registradas en tu índice cifrado de personas, y tus otros dispositivos se las saltan.

## Pasos: leer en la aplicación de escritorio

1. Instala la aplicación e inicia sesión. Consulta [Instala la aplicación de escritorio e inicia sesión](/desktop/install-and-sign-in).
2. Selecciona el espacio de trabajo y abre **Personas** en la barra lateral, debajo de Archivos. Si no aparece, actualiza la aplicación.
3. Selecciona **Empezar a leer en este dispositivo** y configura o desbloquea Vault si se te pide.
4. Deja la aplicación abierta. La tarjeta de progreso cuenta las fotos leídas en este dispositivo.

## Pasos: leer en un navegador

1. Abre app.dosya.dev en un navegador actualizado y selecciona el espacio de trabajo.
2. Abre **Personas** en la barra lateral de Archivos y selecciona **Empezar a leer en este dispositivo**.
3. Mantén la pestaña de dosya en primer plano mientras lee. La primera vez, el navegador descarga unos 35 MB de archivos que necesita para leer caras.

Si la tarjeta dice **Este navegador no puede leer fotos. Tus otros dispositivos sí.**, a este navegador le falta algo que el lector necesita. Actualízalo, prueba con otro navegador o lee en la aplicación de escritorio.

## Pausar un dispositivo

- Selecciona **Pausar** en la tarjeta de progreso y **Reanudar** cuando quieras que continúe.
- O abre **Ajustes de Personas** y desactiva o activa **Leer en este dispositivo**.

La pausa solo afecta a ese ordenador. Tu móvil y tus otros ordenadores siguen con sus propios ajustes.

## Resultado esperado

El recuento de la tarjeta de progreso sube mientras la aplicación de escritorio está abierta o la pestaña del navegador está visible. Las fotos más recientes van primero. Las personas aparecen en todos los dispositivos donde inicies sesión cuando su cara se ha encontrado en al menos 3 fotos.

## Guías relacionadas

- [Encontrar y nombrar personas en fotos](/files/personas)
- [Lee fotos para Personas en el móvil](/files/personas-read-on-phone)
- [Soluciona Personas cuando no se leen las fotos](/files/personas-not-reading)
- [Instala la aplicación de escritorio e inicia sesión](/desktop/install-and-sign-in)
