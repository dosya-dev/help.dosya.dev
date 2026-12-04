---
{
  "articleId": "hc-lan-transfer",
  "locale": "es",
  "revision": 2,
  "title": "Enviar archivos entre dispositivos por la red local",
  "summary": "Empareja dos navegadores con un código de sala, transfiere archivos y resuelve problemas de conexión.",
  "category": "sharing",
  "articleSlug": "lan-transfer",
  "status": "published",
  "lastReviewed": "2026-12-04",
  "verification": "Traducción cotejada el 08/11/2026 con la guía inglesa de revisión 1, el catálogo español de la aplicación y las rutas de código citadas en la verificación inglesa. No se probó la función en una cuenta real ni en un dispositivo físico. Pendiente de revisión por una persona nativa.",
  "related": [
    "hc-share-file-bundle",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "transferencia LAN",
    "código de sala",
    "enviar archivos"
  ],
  "sourceRevision": 1,
  "sourceHash": "135237ed447f822ce30a56de261df3bab64a9d7d0bdf1567eaf42e0ab004ba03"
}
---
Abre [Transferencia de archivos por LAN](https://dosya.dev/lan-transfer/) en el navegador de cada dispositivo para enviar archivos locales por la misma red. No hace falta una cuenta de dosya. Empareja los navegadores con un código de sala. No hay una lista de dispositivos cercanos.

El contenido viaja directamente entre los dispositivos. Los servidores de dosya gestionan la sala y la conexión, así que ambos necesitan internet para conectarse. El archivo recibido se guarda mediante el navegador, no en tu espacio de trabajo de dosya.

## Envía y recibe un archivo

1. Conecta ambos dispositivos a la misma red y abre [Transferencia de archivos por LAN](https://dosya.dev/lan-transfer/) en ambos navegadores.
2. En el dispositivo emisor, selecciona **Send Files**.
3. Comparte el código de sala. Usa **Copy code** si te resulta útil.
4. En el receptor, selecciona **Receive Files**, introduce el código en **Enter Room Code** y selecciona **Connect**.
5. Espera a que ambos indiquen **Connected**.
6. En el emisor, selecciona **Drop files here or click to select** y elige los archivos. En un ordenador, también puedes arrastrarlos a esa zona.
7. Mantén abiertas ambas páginas durante la transferencia. Cuando aparezca **Done**, revisa la descarga o el aviso de guardado del navegador receptor y abre el archivo.
8. Selecciona **Disconnect** al terminar.

El emisor elige archivos de su dispositivo. Si el archivo solo existe en la nube, descárgalo antes de usar esta función.

## Si el otro dispositivo no se conecta

**No aparece ningún dispositivo cercano.** Se usa un código de sala, no detección automática. Crea una sala con **Send Files** y usa **Receive Files** en el segundo dispositivo.

**Room not found. Check the code and try again.** Copia otra vez el código completo. Una sala sin usar caduca tras unos diez minutos. Crea otra si hace falta. El código puede tener letras y números.

**Someone has already joined this room. Ask the sender for a new code.** Solo acepta un receptor. Crea otra sala para otra persona.

**La sala sigue esperando o falla la conexión.** Comprueba que ambos dispositivos estén en la misma red y que ninguno use datos móviles. Una red de invitados o administrada puede impedir la conexión directa. Prueba otra red que la permita o usa un enlace compartido. Esta página no ofrece una opción para añadir un servidor intermedio.

**Se detuvo la transferencia o falta la descarga.** Mantén abiertas ambas páginas, revisa las descargas del receptor y vuelve a intentarlo tras reconectar. Los archivos grandes necesitan suficiente memoria en el navegador. Si no termina, prueba con uno más pequeño o utiliza un enlace en la nube.

## Resultado esperado

El receptor ve **Done** y puede abrir el archivo guardado por el navegador. La transferencia LAN no sube nada al espacio de trabajo.

## Guías relacionadas

- [Compartir un conjunto de archivos](/sharing/share-file-bundle)
- [Sincronizar una carpeta del ordenador](/desktop/sync-folder)
