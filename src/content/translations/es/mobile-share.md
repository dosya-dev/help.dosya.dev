---
{
  "articleId": "hc-mobile-share",
  "locale": "es",
  "revision": 1,
  "title": "Comparte un archivo de dosya desde el móvil",
  "summary": "Crea un enlace protegido en iPhone o Android, confirma sus ajustes vigentes y pasa la URL a otra app con el menú de compartir del sistema.",
  "category": "sharing",
  "articleSlug": "mobile-share",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código verificado localmente el 2026-10-14 con apps/mobile/src/share/CreateShareSheet.tsx, apps/mobile/src/share/expiry.ts, apps/mobile/src/share/api.ts y apps/api/src/lib/share/create.ts. No se creó ni envió enlace real en producción.",
  "related": [
    "hc-create-link",
    "hc-password-link",
    "hc-unavailable-link"
  ],
  "keywords": [
    "compartir desde móvil",
    "enlace para compartir móvil",
    "enviar archivo desde móvil",
    "compartir archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "1200fc541dd8f6361752ca40bd249fb6ea9a04a5560d9ccf671aa2e67d611c02"
}
---
La app de dosya para iPhone y Android crea primero la URL con controles de acceso. Su botón final **Compartir** la pasa al menú de compartir del sistema. Mensajes, Mail u otra app elegida recibe un enlace, no otra copia del archivo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-share-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-share-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-share-workflow-map-2026-10-14.webp" alt="Compartir en móvil: control Compartir del archivo, política del enlace y menú de compartir de iPhone o Android." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Crea la URL con controles en dosya antes de elegir conversación o app para entregarla. <a class="workflow-map-full" href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-share-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Requisitos y opciones

Tu rol necesita **Crear enlaces para compartir** y acceso a la parte del espacio de trabajo del archivo. Un administrador puede desactivar enlaces, exigir contraseña de ocho caracteres o más o fijar duración máxima. Un creador Free puede tener cinco activos; si pide más de siete días, se reduce a siete.

La pestaña móvil **Obtener enlace** ofrece **1 hora**, **24 horas**, **7 días**, **30 días**, **90 días**, **Elegir fecha** y **Nunca**. Preselecciona la duración predeterminada del espacio de trabajo o siete días si no hay. El máximo del espacio o Free puede adelantar la caducidad guardada respecto a la pedida.

Opcionalmente: **Proteger con contraseña**, **Solo lectura, sin descargas**, **Quitar metadatos de la foto** y **Límite de descargas**. El límite debe ser un entero de al menos 1. Solo lectura oculta descarga y sirve imágenes reducidas, pero lo visible aún se captura.

## Pasos

1. Abre el archivo o la carpeta previstos en la app y toca **Compartir**.
2. Deja **Obtener enlace**. Usa **Enviar por correo** solo para que dosya envíe los correos.
3. En **Caduca**, elige un valor predefinido, **Elegir fecha** o **Nunca**. Revisa el valor predeterminado del espacio de trabajo antes de cambiar.
4. Activa la protección adecuada. Con **Proteger con contraseña**, pon al menos ocho caracteres; en **Límite de descargas**, entero de 1 o más.
5. Toca **Crear enlace**. Espera **Enlace activo**, que resume caducidad, contraseña, solo lectura y metadatos.
6. Usa **Copiar** para pegar tú la dirección, escanea QR para entrega presencial o toca **Compartir** para compartir desde iOS/Android.
7. Elige la app y el destinatario allí. Cancelar el menú deja vivo el enlace aunque no envíes mensaje.
8. Toca **Listo** cuando la app de destino acepte la URL.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Pantalla móvil de dosya con descargas separadas de las aplicaciones para iPhone y Android." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>El mismo flujo interno está en los clientes publicados de iPhone y Android. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Si se rechaza la creación

- **Introduce una contraseña o desactiva la protección con contraseña.** aparece al activar protección con valor vacío; uno corto devuelve **Password must be at least 8 characters**.
- **El límite de descargas debe ser un número entero de al menos 1.** rechaza cero, decimales y texto no numérico.
- **Falta la fecha de caducidad del enlace. Elige una fecha o una opción preestablecida.** significa que elegiste calendario sin guardar fecha.
- **Share links are disabled for this workspace** exige que el administrador cambie la política.
- **The free plan allows 5 active share links at a time. Revoke one, let one expire, or upgrade for unlimited links.** indica que se detuvo antes de abrir el menú del sistema.

## Resultado esperado

dosya muestra **Enlace activo**; la app de destino recibe la misma URL del QR. El destinatario solo accede según los ajustes de caducidad, contraseña, descarga y metadatos guardados.

## Guías relacionadas

- [Crea un enlace para compartir](/sharing/create-link)
- [Añade una contraseña](/sharing/password-link)
- [Resuelve un enlace no disponible](/sharing/unavailable-link)
