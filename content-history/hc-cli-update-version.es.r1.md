---
{
  "articleId": "hc-cli-update-version",
  "locale": "es",
  "revision": 1,
  "title": "Actualiza la CLI de dosya",
  "summary": "Comprueba la versión instalada, verifica la suma de comprobación de una versión de confianza y sustituye solo un binario compilado compatible por una compilación aprobada.",
  "category": "developers",
  "articleSlug": "cli-update-version",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente el 15/10/2026 con apps/cli/src/commands/upgrade.ts, apps/cli/src/commands/upgrade-policy.ts, apps/cli/src/runtime.ts y apps/cli/package.json. No se sustituyeron binarios en producción. Corrección verificada en el código local el 22/10/2026 con apps/cli/src/commands/upgrade.ts: la validación de la suma de comprobación precede a cualquier escritura en disco. Una discrepancia rechaza la descarga y conserva el binario instalado. No se sustituyeron binarios en producción.",
  "related": [
    "hc-cli-install",
    "hc-cli-transfer"
  ],
  "keywords": [
    "actualizar versión de CLI",
    "flujos avanzados de la CLI de dosya",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "7b0b9058edb09bf2778a012df4fa96b04eee9a459bd20492bdb56783025ece70"
}
---
`dosya upgrade` sirve para un binario compilado instalado, no para una copia del código. Las versiones admiten Linux x64, macOS arm64 o x64 y Windows x64.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-update-version-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-update-version-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" alt="Cuatro paneles: registra la versión y la ruta, actualiza deliberadamente, verifica el SHA-256 de la versión y repite pruebas desde un proceso nuevo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El diagrama muestra cómo registrar versión y ruta, actualizar deliberadamente, verificar SHA-256 y probar desde un proceso nuevo. <a class="workflow-map-full" href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-update-version-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Ejecuta `dosya --version` y registra la ruta del binario antes de cambiarlo.
- Usa el origen oficial de confianza de la API. Un servidor de versiones propio requiere permitir expresamente servidores personalizados y debe aprobarlo tu organización.
- La solicitud del manifiesto tiene un tiempo de espera de 30 segundos. La descarga del binario admite 300 segundos.

## Pasos

1. Ejecuta `dosya --version` y confirma el ejecutable activo con la búsqueda de rutas del sistema operativo. Detente si la tarea usa una copia de desarrollo.
2. Ejecuta `dosya upgrade` durante un mantenimiento interactivo. Usa `--force` solo para reinstalar la misma versión o retroceder deliberadamente a una versión aprobada.
3. Deja que el actualizador elija el archivo de la plataforma. Rechaza arquitecturas incompatibles en vez de usar un binario de nombre parecido.
4. Exige que SHA-256 coincida con el manifiesto. Si difiere la suma de comprobación, rechaza la descarga y conserva el binario instalado.
5. Deja que el actualizador prepare un ejecutable temporal con modo 0755 y sustituya el destino mediante un cambio de nombre o, como alternativa, una copia.
6. Ejecuta `dosya --version` en un shell nuevo. Haz después una comprobación de solo lectura con `whoami --json` antes de reactivar tareas programadas.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Vista general de la CLI de dosya con instalación y comandos para actualizarla." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La vista general de la CLI ofrece instalación y referencias de comandos para «Actualiza la CLI de dosya». <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El binario compilado compatible solo se sustituye tras verificar el manifiesto y el SHA-256. Una ejecución nueva muestra la versión aprobada y permite autenticarse para una comprobación de solo lectura.

## Solución de problemas

**Upgrade indica un entorno no compatible.** Instala un binario compilado publicado para el sistema operativo y la arquitectura admitidos.

**La suma de comprobación difiere.** Reintenta desde el origen de confianza. No omitas la verificación.

**Sigue ejecutándose la versión antigua.** Revisa el orden de búsqueda de comandos y los procesos de larga duración. Sustituir correctamente el archivo no cambia un proceso ya iniciado.

## Guías relacionadas

- [Instala la CLI](/developers/cli-install)
- [Transfiere con la CLI](/developers/cli-transfer)
