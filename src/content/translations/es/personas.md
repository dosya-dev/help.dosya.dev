---
{
  "articleId": "hc-personas",
  "locale": "es",
  "revision": 3,
  "title": "Encontrar y nombrar personas en fotos",
  "summary": "Activa Personas en tu dispositivo, pon nombre a las personas de tus fotos, corrige o quita grupos, y gestiona los datos faciales cifrados y los ajustes del espacio de trabajo.",
  "category": "files",
  "articleSlug": "personas",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Revisión local del código el 2026-11-08 frente a apps/web/src/pages/personas/index.tsx, apps/web/src/pages/personas/first-run.tsx, apps/web/src/pages/personas/persona.tsx, apps/web/src/pages/settings/personas.tsx, apps/web/src/components/personas/name-field.tsx, apps/web/src/components/personas/progress-card.tsx, apps/web/src/components/layout/global-search.tsx, apps/web/src/i18n/messages/en.json y src/pages/biometric-data-policy.astro. No se probaron la lectura de caras en un dispositivo, la sincronización entre dispositivos, la propagación de eliminaciones ni la precisión del reconocimiento. La política enlazada es la versión del repositorio con fecha 2026-11-01.",
  "related": [
    "hc-search-files",
    "hc-vault-overview",
    "hc-smart-search"
  ],
  "keywords": [
    "Personas de dosya",
    "personas en fotos",
    "reconocimiento facial",
    "nombrar personas",
    "datos biométricos",
    "en el dispositivo"
  ],
  "sourceRevision": 2,
  "sourceHash": "92f6dcc09e7d2fc39a5bff146320bd92eac1bf2e9d81f4bf12f2fd1df408a8c5"
}
---
Personas agrupa las fotos según las personas que aparecen en ellas, para que puedas ponerles nombre y encontrar sus fotos más adelante. Está disponible en todos los planes, incluido Free, y permanece desactivado hasta que lo activas para ti en un espacio de trabajo.

## Pasos: activar Personas

1. Selecciona el espacio de trabajo y abre **Personas** en la barra lateral de Archivos. En la aplicación móvil, está en el menú lateral de la pestaña **Archivos**.
2. Selecciona **Empezar a leer en este dispositivo**.
3. Si se te pide, configura tu contraseña de Vault o desbloquéalo con la que ya tienes. Guarda tu código de recuperación en un lugar seguro. [Más información sobre Vault](/files/vault-overview).
4. Mantén dosya abierto en una pestaña visible del navegador mientras lee. La tarjeta de progreso muestra **Read … photos on this device**. Los móviles también pueden leer en segundo plano (consulta [Personas en el móvil](/files/personas-read-on-phone)), y la aplicación de escritorio lee siempre que está abierta (consulta [Personas en un ordenador](/files/personas-read-on-computer)).

El resultado es solo tuyo. Activar Personas no lo activa para otros miembros del espacio de trabajo ni les muestra tus nombres y grupos.

Usa **Pausar** y **Reanudar** en la tarjeta de progreso para controlar la lectura en este dispositivo. Si la página dice **Este navegador no puede leer fotos. Tus otros dispositivos sí.** (o **This device can't read photos** en las aplicaciones), usa otro dispositivo compatible para leerlas o sigue [Soluciona Personas cuando no se leen las fotos](/files/personas-not-reading). Aun así, este navegador puede mostrar las personas que encuentren tus otros dispositivos.

Personas lee las imágenes fijas a las que tienes acceso. Excluye los vídeos, los archivos de Vault, las fotos ocultas o protegidas con contraseña, las carpetas bloqueadas, la papelera y las carpetas que decidas omitir.

## Poner nombre a una persona y encontrarla

1. Abre una persona en **Personas**.
2. Selecciona **Añadir nombre** junto a la persona sin nombre.
3. Escribe un nombre de 1 a 60 caracteres y selecciona **Guardar** o pulsa Intro. Usa un nombre que no hayas asignado ya a otra persona.
4. Usa el campo de búsqueda de la parte superior de la aplicación, o pulsa Comando+K en Mac o Ctrl+K en Windows. Escribe el principio del nombre y elige a la persona en **Personas**. [Más información sobre la búsqueda](/files/search-files).

Para cambiar el nombre de alguien, usa el lápiz junto a su nombre. Tus nombres y correcciones llegan, a través del índice cifrado de personas, a tus dispositivos con la sesión iniciada.

## Corregir un grupo

Si una foto aparece con la persona equivocada, abre su menú **Opciones de la foto** y elige **No es esta persona** o **No es {name}**. Así corriges el grupo sin borrar la foto.

Si dos grupos corresponden a la misma persona, abre uno y selecciona **Unir con…**. Elige la persona que coincide y revisa el nombre y la portada que indica el diálogo de unión.

Selecciona **Cambiar portada** para elegir la foto de la persona, o usa **Usar como portada** en el menú de una foto.

## Quitar una persona o eliminar tu índice

Para quitar una persona, abre su página, selecciona **Quitar persona** y confirma con **Quitar persona**. Sus datos faciales y su nombre se eliminan de tu índice. Sus fotos se conservan. El índice recuerda las caras quitadas, así que volver a leer esas fotos no hace reaparecer a la persona de inmediato.

Los controles del espacio de trabajo están en **Ajustes de Personas**:

- **Leer en este dispositivo** pausa o reanuda la lectura aquí.
- **Carpetas excluidas → Añadir carpeta** deja fuera de Personas las fotos de esa carpeta.
- Desactivar **Personas en este espacio de trabajo**, o seleccionar **Eliminar mis personas de este espacio de trabajo**, abre una confirmación. **Desactivar y eliminar** elimina tus personas, nombres y correcciones de este espacio de trabajo.

La eliminación llega a tus otros dispositivos cuando se sincronizan. Desactivar Personas no borra las fotos.

## Datos faciales y privacidad

Las caras se leen en tu dispositivo. El reconocimiento facial no se ejecuta en los servidores de dosya. Tu índice de personas se cifra antes de salir del dispositivo, y dosya no puede leer las caras, los grupos ni los nombres que guarda para la sincronización.

Tu contraseña de Vault o tu código de recuperación abren la clave de ese índice. Si pierdes ambos, dosya no puede recuperar los nombres ni los grupos. Tus dispositivos pueden volver a leer las fotos para crear un índice nuevo.

Lee la [Política de datos biométricos](https://dosya.dev/biometric-data-policy/) para conocer todos los detalles sobre los datos faciales, el acceso, la eliminación y las responsabilidades cuando las fotos muestran a otras personas. Según esa política, los datos cifrados eliminados pueden permanecer en copias de recuperación hasta 30 días.

## Resultado esperado

Cuando tu dispositivo haya leído las fotos aptas, Personas muestra grupos que puedes nombrar y corregir. Tus propios dispositivos pueden sincronizar el índice cifrado sin compartir esos nombres con otros miembros del espacio de trabajo.

## Guías relacionadas

- [Buscar archivos en el espacio de trabajo correcto](/files/search-files)
- [Entiende Vault de dosya](/files/vault-overview)
- [Encontrar archivos con Smart Search](/files/smart-search)
