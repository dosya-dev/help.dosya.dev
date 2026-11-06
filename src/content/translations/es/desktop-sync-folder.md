---
{
  "articleId": "hc-desktop-sync-folder",
  "locale": "es",
  "revision": 1,
  "title": "Configura una carpeta de sincronización de escritorio",
  "summary": "Empareja una carpeta local con otra en la nube, revisa el modo y las exclusiones y confirma que un archivo de prueba llegó al destino previsto.",
  "category": "desktop",
  "articleSlug": "sync-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "El 10/10/2026 se verificaron el asistente actual de macOS, el emparejamiento y la transferencia Proteger y subir frente a D1/R2 reales aislados. Los bytes descargados coincidieron con el original local. Se adaptó el transporte de subida firmada a R2 local y se automatizó la selección nativa de carpetas. Los demás modos, las eliminaciones y las exclusiones se revisaron en el código, sin probarse de extremo a extremo en producción.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-modes",
    "hc-upload-files"
  ],
  "keywords": [
    "carpeta de sincronización",
    "escritorio",
    "copia de seguridad",
    "carpeta local",
    "archivos excluidos",
    "pausar",
    "sincronizar ahora"
  ],
  "sourceRevision": 1,
  "sourceHash": "cb09987dadbf094a8acdfa7c04f5b49cd9a7a5054de62a22589b94911da64b0b"
}
---
Abre **Sincronización → Añadir carpeta para sincronizar**, elige un destino en la nube y una carpeta local. Revisa **Modo** y **Avanzado** antes de pulsar **Sincronizar**. Empieza con una muestra pequeña y confirma la copia de destino antes de añadir tu carpeta principal de trabajo.

## Antes de empezar

- [Instala la aplicación e inicia sesión](/desktop/install-and-sign-in). Elige el espacio de trabajo en la barra lateral.
- Confirma que puedes subir al destino en la nube y tienes almacenamiento suficiente.
- Crea una carpeta local pequeña con un texto de prueba sin importancia. Guarda aparte los archivos importantes mientras compruebas el emparejamiento y el modo.
- Cierra aplicaciones que estén reescribiendo la muestra durante la primera transferencia.
- Revisa los [modos de sincronización](/desktop/sync-modes). El asistente usa por defecto **Proteger y subir**: sube cambios locales sin eliminar archivos en la nube.

## Pasos: elige las carpetas

1. **Abre Sincronización.** Elige **Sincronización** en la barra lateral y **Añadir carpeta para sincronizar** arriba a la derecha. Si está vacío, también ofrece esta acción en el área principal.
2. **Elige la carpeta en la nube.** En **Carpetas**, elige el destino bajo **Carpeta en la nube**. **Raíz (todo el espacio de trabajo)** empareja la carpeta local con la raíz del espacio de trabajo. Elige una carpeta concreta para limitar la prueba. Créala antes en Archivos si hace falta.
3. **Elige la carpeta local.** Pulsa **Examinar**, elige la carpeta del ordenador y confirma el selector del sistema. El campo junto a Examinar debe mostrar su ruta. **Copia rápida:** ofrece Escritorio, Documentos, Imágenes y Descargas: pueden contener muchos más archivos que una carpeta de prueba pequeña.
4. **Comprueba ambas.** Confirma la carpeta en la nube y la ruta local antes de pulsar **Continuar**. Si el sistema pide acceso, concédelo solo a la carpeta que quieras sincronizar.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-folders-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-folders-2026-10-10.webp" alt="Diálogo de sincronización Añadir carpeta con Desktop samples en Carpeta en la nube y una ruta local de ejemplo junto a Examinar." width="512" height="562" loading="lazy" decoding="async" />
  </a>
  <figcaption>Elige el <strong>destino en la nube de la lista superior</strong> y usa <strong>Examinar junto a Carpeta local</strong>. Continuar se activa al elegir una carpeta local. <a href="/screenshots/desktop-sync-folders-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: revisa el modo y las exclusiones

1. **Elige Modo.** Lee la dirección y el comportamiento de eliminación. Para esta prueba de subida, usa **Proteger y subir**. Elige otro solo si encaja con tu objetivo y pulsa **Continuar**.
2. **Revisa Archivos y carpetas excluidos.** **Avanzado** muestra los patrones que se omiten. Por defecto incluye elementos de desarrollo y temporales como node_modules, .git, .env, .DS_Store y *.tmp. Un archivo excluido no llega al destino por este emparejamiento.
3. **Ajusta solo lo necesario.** Introduce un nombre de carpeta o patrón con comodines y pulsa **Añadir** para excluirlo. El control junto al patrón quita esa exclusión; **Restablecer ajustes** restaura la lista por defecto. Quitar una exclusión puede incluir archivos que no querías transferir.
4. **Revisa el aviso de carpeta grande si aparece.** Una carpeta muy grande exige marcar **Sincronizar aun así** para continuar. Confirma que la has elegido a propósito y prevé tiempo, ancho de banda y espacio en disco para la operación.
5. **Inicia el emparejamiento de sincronización.** Pulsa **Sincronizar**. Vuelve a **Resumen** para seguir su estado.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Paso Modo con Proteger y subir seleccionado entre los cinco modos de sincronización de escritorio." width="512" height="676" loading="lazy" decoding="async" />
  </a>
  <figcaption>Se destaca el modo seleccionado. Lee su descripción antes de continuar. <strong>Proteger y subir</strong> es el valor actual por defecto. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-advanced-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-advanced-2026-10-10.webp" alt="Paso Avanzado del asistente de escritorio con patrones de archivos y carpetas excluidos, entrada de patrón y Sincronizar." width="512" height="630" loading="lazy" decoding="async" />
  </a>
  <figcaption>Revisa las <strong>etiquetas de exclusión</strong> antes de pulsar <strong>Sincronizar</strong> abajo a la derecha. Usa Añadir para otra exclusión o sus controles para quitarla. <a href="/screenshots/desktop-sync-advanced-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

El emparejamiento aparece en **Resumen** con carpeta en la nube, ruta local, **Modo**, **Estado** y **Última sincronización**. Espera a que cese la actividad de subida de la muestra y abre la misma carpeta en Archivos o la web. Confirma su nombre, descárgala y compárala con el original.

Revisa también **Problemas** y los avisos por archivo. Una fila puede indicar **Sincronizado** y a la vez un archivo sin sincronizar. El estado por sí solo no prueba que todos hayan llegado al destino.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-result-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-result-2026-10-10.webp" alt="Resumen de sincronización de escritorio con el emparejamiento Desktop samples en Proteger y subir, estado Sincronizado y Última sincronización reciente." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>El emparejamiento guardado muestra <strong>modo, estado y hora de última sincronización</strong>. Esta transferencia también se comprobó descargando el archivo de destino. Haz lo mismo con tu primer emparejamiento. <a href="/screenshots/desktop-sync-result-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pausa, reanuda o detén un emparejamiento

Pausa o reanuda un emparejamiento desde su fila de carpeta. **Pausar todo** detiene las transferencias de todos; reanúdalas cuando quieras. **Sincronizar** solicita un nuevo ciclo de sincronización para una fila.

Abre el menú de tres puntos de la fila para **Abrir carpeta** y **Quitar**. Quitar detiene el emparejamiento y borra su configuración de sincronización, sin eliminar archivos locales ni archivos existentes en la nube. Confirma que se han detenido las transferencias antes de cambiar la relación entre carpetas.

## Limitaciones

El modo elegido rige dirección, actualizaciones y eliminaciones. Proteger y subir conserva archivos en la nube al borrar los locales, pero los cambios locales pueden actualizar versiones en la nube. No es un archivo inmutable ni sustituye una copia de seguridad aparte.

Las transferencias se ejecutan mientras la aplicación y el ordenador puedan hacerlo. Suspensión, pérdida de red, discos externos inaccesibles, sincronización en pausa, límites de almacenamiento y cambios de permisos pueden retrasarlas. Se omiten elementos excluidos y carpetas virtuales del sistema no admitidas. Vault usa otro flujo.

## Resolución de problemas

**Continuar está desactivado.** Elige una carpeta local con Examinar y confirma el selector. Comprueba que aparece la ruta junto a Examinar.

**Falta un archivo en la nube.** Revisa espacio de trabajo, destino, modo, exclusiones y Problemas. Confirma que el archivo local está dentro de la carpeta elegida, no a su lado.

**Falta el nuevo emparejamiento o no arranca.** Actualiza Sincronización y revisa el espacio de trabajo y las pausas. Reinicia la aplicación si hace falta. En esta verificación local, el primer emparejamiento necesitó reiniciar antes de transferir. No lo añadas repetidamente mientras compruebas si se guardó.

**Las transferencias siguen detenidas.** Revisa conexión, almacenamiento y acceso al disco local. Usa Sincronizar tras corregir la causa. Envía a [soporte](https://dosya.dev/contact/) el modo, el error y el nombre del archivo de muestra; omite credenciales y contenido privado.

**Necesito otro modo o exclusiones.** Resumen no permite editar esos ajustes guardados. Pausa y quita el emparejamiento y créalo de nuevo con las opciones previstas. Revisa antes los archivos de ambos lados: recrearlo hace una nueva comparación.

## Preguntas frecuentes

### ¿Quitar elimina mis archivos?

Quita el emparejamiento. Conserva los archivos locales y en la nube.

### ¿Por qué falta un archivo excluido?

Las exclusiones omiten a propósito las rutas que coinciden. Revísalas en Avanzado al crear el emparejamiento.

### ¿Puedo usar todo un espacio de trabajo como destino?

Sí: elige Raíz (todo el espacio de trabajo). Una carpeta dedicada facilita verificar la primera prueba.

## Guías relacionadas

- [Instala la aplicación de escritorio e inicia sesión](/desktop/install-and-sign-in)
- [Elige un modo de sincronización de escritorio](/desktop/sync-modes)
- [Sube archivos y carpetas](/uploading/files-and-folders)
