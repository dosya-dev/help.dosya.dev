---
{
  "articleId": "hc-mobile-backup-background-refresh",
  "locale": "es",
  "revision": 1,
  "title": "Recupera la copia de seguridad móvil en segundo plano",
  "summary": "Recupera la copia de seguridad automática si dosya deja de avanzar en segundo plano: revisa ajustes, reglas de red, alimentación y subidas con pantalla bloqueada de iPhone.",
  "category": "files",
  "articleSlug": "mobile-backup-background-refresh",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado el 14/10/2026 con el código local actual de política automática, registro de tareas en segundo plano, transferencia con pantalla bloqueada de iOS, estados de Copia de seguridad y avisos.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-background"
  ],
  "keywords": [
    "recuperar copia de seguridad móvil en segundo plano",
    "copia de seguridad automática en la nube",
    "subir fotos en segundo plano",
    "copia de seguridad iPhone bloqueado",
    "copia de seguridad Android en segundo plano"
  ],
  "sourceRevision": 2,
  "sourceHash": "d7a8aebd4f48d5eb71e9fa4a187e359686b0bed3ec6f1a92f81e7c1c7f1b6ff0"
}
---
La copia de seguridad automática funciona con sesión iniciada en dosya, la opción **Copia de seguridad automática** activada y las reglas de red y energía cumplidas. El sistema decide cuándo permite ejecutar tareas en segundo plano: el progreso puede llegar por tandas, sin empezar justo después de cada foto.

<figure class="help-screenshot"><a href="/screenshots/mobile-background-backup-map-2026-10-14.webp"><img src="/screenshots/mobile-background-backup-map-2026-10-14.webp" alt="Mapa de copia de seguridad automática, red, energía y ajustes de pantalla bloqueada de iPhone." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mapa de la interfaz: la copia de seguridad automática depende de las reglas de red y energía; iPhone añade Subir con la pantalla bloqueada. <a href="/screenshots/mobile-background-backup-map-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

1. Abre dosya y elige **Copia de seguridad**.
2. Lee el estado junto al círculo de progreso y los elementos bajo **elementos requieren atención**.
3. Si ves **Esperando a que haya Wi-Fi**, conecta Wi-Fi o abre **Ajustes → Copia de seguridad** y desactiva **Solo con Wi-Fi**.
4. Si espera un cargador, conecta alimentación o desactiva **Solo mientras se carga**.
5. Si aparece **Copia automática en pausa**, toca esa fila o el botón de copia de seguridad. El inicio manual quita la pausa guardada y reintenta la cola.
6. Confirma que **Qué se incluye en la copia de seguridad** incluya al menos una carpeta del dispositivo y los tipos de foto o vídeo deseados.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Página móvil de dosya sobre copia de seguridad automática de fotos y disponibilidad." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La copia de seguridad móvil continúa tras la configuración; su página es la referencia para pausas y progreso. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos: recupera la copia de seguridad en segundo plano

Abre **Ajustes → Copia de seguridad** y confirma:

- La opción **Copia de seguridad automática** está activada.
- **Solo con Wi-Fi** se ajusta a la red que usas.
- **Solo mientras se carga** se ajusta a la alimentación del móvil.
- En iPhone, **Subir con la pantalla bloqueada** está activo si quieres que el servicio nativo lleve las subidas preparadas mientras el móvil está bloqueado.

En iPhone, mantén dosya en el selector de aplicaciones y conecta el cargador para una primera copia de seguridad grande. Si hay tareas nativas activas, Copia de seguridad muestra **Subiendo en segundo plano**. Forzar el cierre puede impedir que el sistema vuelva a ejecutar la aplicación en segundo plano con normalidad.

En ambas plataformas, revisa los ajustes del sistema si se ha restringido la actividad en segundo plano de dosya. Permite esa actividad y el acceso a datos y quita restricciones de batería que suspendan dosya. Los nombres varían según fabricante y versión del sistema.

## Haz una prueba controlada

1. Añade una foto nueva sin datos confidenciales a una carpeta incluida.
2. Abre dosya, vuelve a **Copia de seguridad** y toca una vez el botón de copia de seguridad.
3. Espera a que entre en análisis o subida y sal de dosya sin forzar el cierre.
4. Vuelve a abrir la aplicación y revisa el recuento incluido y la actividad reciente.

La prueba sale bien si el elemento aparece subido y sigue disponible en el espacio de trabajo activo de dosya. Si solo funciona con la aplicación visible, revisa los permisos de segundo plano y **Subir con la pantalla bloqueada** de iPhone.

## Solución de problemas

La batería baja puede impedir un inicio automático. Perder red, alcanzar el límite de almacenamiento, perder la pertenencia al espacio de trabajo o el permiso de subida también puede pausar el motor. dosya muestra pausas por errores que impiden continuar en Copia de seguridad y puede enviar **Copia de seguridad en pausa**. Abre el aviso, corrige la causa y reintenta manualmente una vez.

## Resultado esperado

El archivo de prueba se sube al quedar dosya en segundo plano y Copia de seguridad ya no muestra pausas por política ni errores que impiden seguir.

## Límites y detalles importantes

El sistema controla los tiempos exactos de segundo plano. dosya puede preparar y registrar trabajo, sin prometer una ejecución inmediata después de cada foto.

## Guías relacionadas

- [Reintenta elementos fallidos](/files/mobile-backup-retry-failed)
- [Resuelve problemas de copia de seguridad en segundo plano](/troubleshooting/mobile-background-backup)
