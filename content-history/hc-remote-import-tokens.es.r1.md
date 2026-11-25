---
{
  "articleId": "hc-remote-import-tokens",
  "locale": "es",
  "revision": 1,
  "title": "Autorizar un servicio para la importación",
  "summary": "Obtén una vez un token con rclone para los servicios que lo requieren y úsalo para iniciar la copia en los servidores.",
  "category": "integrations",
  "articleSlug": "remote-import-tokens",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Traducción cotejada el 08/11/2026 con la guía inglesa de revisión 1, el catálogo español de la aplicación y las rutas de código citadas en la verificación inglesa. No se probó una cuenta externa ni se ejecutó una importación real. Pendiente de revisión por una persona nativa.",
  "related": [
    "hc-remote-import-start",
    "hc-remote-import-services",
    "hc-rclone-copy"
  ],
  "keywords": [
    "autorizar rclone",
    "token de importación",
    "Box",
    "pCloud"
  ],
  "sourceRevision": 1,
  "sourceHash": "da3e520a4989d4b53831999914af4eb3436b5ba2156dc764a79efa5a90f71847"
}
---
Algunos servicios requieren ejecutar **rclone authorize** una vez en tu ordenador para iniciar sesión y obtener un token. Después, la copia se ejecuta en los servidores de dosya. No necesitas dejar rclone abierto durante la importación.

Este paso es distinto de [ejecutar transferencias con rclone](/integrations/rclone), donde el ordenador realiza la copia.

## Servicios que necesitan un token

El formulario muestra el comando exacto del servicio elegido.

| Servicio | Comando |
| --- | --- |
| pCloud | `rclone authorize "pcloud"` |
| Box | `rclone authorize "box"` |
| Citrix ShareFile | `rclone authorize "sharefile"` |
| Yandex Disk | `rclone authorize "yandex"` |
| Zoho WorkDrive | `rclone authorize "zoho"` |
| put.io | `rclone authorize "putio"` |
| premiumize.me | `rclone authorize "premiumizeme"` |
| HiDrive | `rclone authorize "hidrive"` |
| Huawei Drive | `rclone authorize "huaweidrive"` |

## Pasos: obtén y utiliza el token

1. Abre **Importar desde otra nube** y selecciona el servicio marcado con **Token**.
2. Si todavía no lo tienes, instala rclone en tu ordenador mediante el enlace de la [guía de configuración](/integrations/rclone).
3. Selecciona **Copiar** junto al comando de autorización y ejecútalo en la terminal del ordenador.
4. Completa el inicio de sesión y los permisos del servicio. Comprueba que has elegido la cuenta cuyos archivos quieres importar.
5. Copia el token JSON completo que muestra rclone y pégalo en el campo **Token**. No pegues las instrucciones de la terminal ni solo el valor del token de acceso.
6. Rellena los demás campos obligatorios y selecciona **Probar conexión**. Comprueba que los archivos pertenecen a la cuenta esperada.
7. Continúa con [Iniciar una importación](/integrations/remote-import-start).

Mantén el token en secreto. No lo incluyas en capturas ni mensajes de soporte. Si el servicio lo rechaza, vuelve a autorizarlo y sustituye el valor antes de probar la conexión. El token no sustituye otros campos solicitados, como el nombre de host o la región.

## Resultado esperado

La prueba de conexión muestra archivos de la cuenta autorizada. Después puedes elegir el destino e iniciar la copia en los servidores sin mantener rclone abierto en tu ordenador.

## Guías relacionadas

- [Iniciar una importación](/integrations/remote-import-start)
- [Elegir un servicio compatible](/integrations/remote-import-services)
- [Ejecutar rclone en tu ordenador](/integrations/rclone)
