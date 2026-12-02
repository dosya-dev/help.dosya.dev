---
{
  "articleId": "hc-personas-not-reading",
  "locale": "es",
  "revision": 2,
  "title": "Soluciona Personas cuando no se leen las fotos",
  "summary": "Haz que Personas vuelva a leer cuando el recuento de fotos se atasca, un navegador no puede leer, Vault está bloqueado o faltan en los grupos personas y fotos que esperabas.",
  "category": "files",
  "articleSlug": "personas-not-reading",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Revisión local del código el 2026-11-27 frente a apps/web/src/pages/personas/index.tsx, apps/web/src/components/personas/progress-card.tsx, apps/web/src/lib/personas-device/engine-host.ts, apps/web/src/lib/personas-device/reader.ts, apps/web/src/lib/personas-device/ports.ts, apps/mobile/src/personas/ProgressCard.tsx, apps/mobile/src/personas/progress.ts, apps/mobile/src/personas/PersonasSettings.tsx, apps/mobile/src/personas/device/gate.ts, apps/desktop/src/renderer/lib/personas-device/engine-host.ts, packages/personas-engine/src/engine.ts, packages/personas-engine/src/group.ts y los catálogos en.json de la web y del móvil. No se reprodujo ningún dispositivo atascado, Vault bloqueado, carpeta excluida ni sincronización entre dispositivos.",
  "related": [
    "hc-personas",
    "hc-personas-read-on-phone",
    "hc-personas-read-on-computer",
    "hc-vault-overview"
  ],
  "keywords": [
    "Personas no funciona",
    "Personas atascado",
    "Este navegador no puede leer fotos",
    "Personas en pausa",
    "faltan fotos en Personas",
    "Personas en un dispositivo nuevo"
  ],
  "sourceRevision": 2,
  "sourceHash": "b808e4b3dd5dd6cab8adf5c2f5f589c0b1b439a067814f0f2257dde16fb39f2e"
}
---
Personas lee las fotos en tus propios dispositivos, así que, cuando parece que no pasa nada, la causa casi siempre está en el dispositivo que tienes delante. Empieza por la tarjeta de progreso de la parte superior de la página de Personas. Muestra el recuento de este dispositivo y, en un móvil, qué está esperando la lectura.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-not-reading-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/personas-not-reading-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" alt="Cuatro paneles: reanudar una tarjeta en pausa, traer al frente la pestaña del navegador, leer el motivo de espera del móvil y revisar Vault y las carpetas excluidas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Casi siempre se atasca por una tarjeta en pausa, una pestaña oculta o un móvil que espera un cargador o una wifi. <a class="workflow-map-full" href="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-not-reading-help-workflow-2026-11-27-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## La tarjeta dice que este navegador o dispositivo no puede leer fotos

El mensaje es **Este navegador no puede leer fotos. Tus otros dispositivos sí.** en un navegador, o **Este dispositivo no puede leer fotos. Tus otros dispositivos sí.** en las aplicaciones.

1. Si es un navegador, actualízalo a la última versión o prueba con otro. Los navegadores antiguos, y los que tienen algunas funciones desactivadas, no pueden ejecutar el lector de caras.
2. Lee en otro dispositivo. La aplicación de escritorio es la opción más rápida. Consulta [Lee fotos para Personas en un ordenador](/files/personas-read-on-computer).

Este dispositivo aún puede mostrar y nombrar a quienes encuentren tus otros dispositivos.

## Pasos: desatascar el recuento

Revisa esto por orden:

1. **En pausa.** Si la tarjeta muestra **Reanudar**, selecciónalo. Abre también **Ajustes de Personas** y comprueba que **Leer en este dispositivo** está activado.
2. **Pestaña del navegador oculta.** Un navegador solo lee mientras la pestaña de dosya está visible. Pon la pestaña en primer plano y déjala ahí, o pasa a la aplicación de escritorio, que sigue leyendo mientras está abierta.
3. **Móvil en espera.** En un móvil, la tarjeta indica el motivo debajo de la barra de progreso. Consulta la tabla de abajo.
4. **Todavía contando.** **Buscando tus fotos** significa que el dispositivo está recopilando las fotos del espacio de trabajo. Con bibliotecas grandes, el recuento tarda un poco en aparecer.

| Mensaje en el móvil | Qué hacer |
| --- | --- |
| **Esperando Wi-Fi** | Conéctate a una wifi o activa **Usar datos móviles** en **Ajustes de Personas**. |
| **Esperando un cargador** | Enchufa el móvil o elige **Siempre** en **Cuándo lee Personas**. También se aplica con **Solo con dosya abierto**. |
| **En espera: batería por debajo del 20 %** | Carga el móvil. **Siempre** no lee con batería por debajo del 20 %. |
| **En espera: modo de bajo consumo** | Desactiva el modo de bajo consumo, o enchufa el móvil y cambia a **Mientras se carga**. |
| **Esperando a que el teléfono se enfríe** | Deja que el móvil se enfríe. La lectura vuelve a empezar sola. |

Si el móvil lee con la aplicación abierta, pero nunca en segundo plano, sigue los apartados de iPhone y Android de [Lee fotos para Personas en el móvil](/files/personas-read-on-phone).

## Personas pide tu contraseña de Vault

Personas protege a tus personas con tu clave de Vault. Si ves **Desbloquea con tu contraseña de Vault para ver tus personas en este dispositivo.** (u **on this browser.**), desbloquea Vault con tu contraseña o tu código de recuperación. Hasta que lo hagas, no se lee ni se muestra nada en ese dispositivo. [Entiende Vault de dosya](/files/vault-overview) explica la contraseña y el código de recuperación.

Si ves **Personas usa tu contraseña de Vault para proteger a tus personas. Configura Vault para continuar.**, tu cuenta todavía no tiene Vault. Configúralo desde esa pantalla.

## Un dispositivo nuevo todavía no muestra a nadie

1. Abre **Personas** en el dispositivo nuevo y desbloquea Vault cuando se te pida.
2. Espera un momento. Tus nombres, grupos y correcciones llegan desde tu índice cifrado de personas, así que las personas encontradas en tus otros dispositivos aparecen sin volver a leerse.
3. Si acabas de activar Personas y ningún dispositivo ha leído nada aún, empieza a leer en este dispositivo o en otro.

## Faltan personas o fotos que esperabas

- **Menos de 3 fotos.** Una persona solo aparece cuando su cara se ha encontrado en al menos 3 fotos. Hasta entonces, la página puede mostrar **Aún no hay personas**.
- **Aún sin leer.** Las fotos más recientes se leen primero, así que las antiguas llegan después. Revisa la tarjeta de progreso.
- **Excluidas a propósito.** Los vídeos, los archivos de Vault, las fotos y carpetas ocultas o bloqueadas y la papelera nunca se leen.
- **Carpeta excluida.** Abre **Ajustes de Personas** y mira en **Carpetas excluidas**. Quita una carpeta de la lista para que se lean sus fotos.
- **Movidas u ocultadas después.** Una foto que pasa a la papelera, a una carpeta excluida o a una carpeta oculta o bloqueada desaparece de todas las personas en las que aparecía.
- **Grupo equivocado.** Usa **No es esta persona** o **Unir**, como se explica en [Encontrar y nombrar personas en fotos](/files/personas).

## Resultado esperado

La tarjeta de progreso vuelve a contar en al menos un dispositivo, o te dice exactamente qué está esperando. Las personas que esperas aparecen cuando se han leído suficientes fotos suyas.

## Guías relacionadas

- [Encontrar y nombrar personas en fotos](/files/personas)
- [Lee fotos para Personas en el móvil](/files/personas-read-on-phone)
- [Lee fotos para Personas en un ordenador](/files/personas-read-on-computer)
- [Entiende Vault de dosya](/files/vault-overview)
