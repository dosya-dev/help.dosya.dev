---
{
  "articleId": "hc-workspace-dashboard",
  "locale": "es",
  "revision": 1,
  "title": "Lee el panel de espacios de trabajo",
  "summary": "Consulta el almacenamiento total, su procedencia, el uso de tus espacios de trabajo y los espacios compartidos desde el panel de la cuenta.",
  "category": "workspaces",
  "articleSlug": "workspace-dashboard",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisados apps/web/src/pages/workspace-dashboard.tsx, components/layout/dashboard-sidebar.tsx, lib/workspace-dashboard.ts, apps/api/src/pages/api/workspace-dashboard.ts y lib/workspace-dashboard.ts con sus pruebas unitarias y de instantáneas. No se desplegó nada ni se accedió a datos de producción.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "panel de espacios de trabajo",
    "panel y miembros del espacio de trabajo",
    "uso de almacenamiento en la nube por espacio de trabajo",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "75388bc2d7690c702c96aa5021e65cbf027408e3e69f9f0e68050acc2f33b338"
}
---
El **Panel de espacios de trabajo** de la cuenta responde a dos preguntas: cuánto almacenamiento tienes entre todos tus espacios de trabajo y qué espacios han compartido contigo otros propietarios. No muestra actividad reciente ni el número de miembros.

Para acceder a esta página basta con iniciar sesión. Al abrir una fila se siguen aplicando los permisos de ese espacio de trabajo. Un espacio compartido puede mostrar **Propietario**, **Administrador**, **Miembro**, **Lector** o **Rol personalizado**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-dashboard-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-dashboard-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" alt="Panel de espacios de trabajo de la cuenta con almacenamiento total, procedencia, espacios propios y espacios compartidos por otros propietarios." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Consulta **Tu almacenamiento** junto con el desglose de su procedencia. Distingue el uso de tus espacios de los espacios de trabajo incluidos en **Compartidos contigo**. <a class="workflow-map-full" href="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-dashboard-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Secciones del panel

| Sección | Qué muestra |
| --- | --- |
| **Tu almacenamiento** | Bytes usados por todos tus espacios de trabajo, bytes libres y límite efectivo de la cuenta. El espacio libre nunca aparece por debajo de cero. |
| Barra de uso apilada | La parte del espacio usado que ocupa cada espacio propio. El porcentaje de su fila es su uso dividido por la capacidad total, redondeado a un porcentaje entero. |
| **Tus espacios de trabajo** | Nombre, icono, bytes usados y porcentaje del límite de la cuenta. Al elegir una fila, se activa ese espacio de trabajo y se abre su panel principal. |
| **De dónde viene tu espacio** | Filas del plan base, extras que cumplan los requisitos, paquete personalizado, licencias activas y recomendaciones. Sus bytes suman el total de **Tu almacenamiento**. |
| **Compartidos contigo** | Espacios de otros propietarios, con su nombre y tu rol. Los bytes de sus archivos se cargan a su propietario y se excluyen de tu total. |

La respuesta es privada y puede guardarse en caché hasta 60 segundos. Tras una subida, eliminación, conciliación del plan o cambio de licencia, quizá debas esperar ese plazo y actualizar para ver el cambio en el panel.

## Pasos

1. Abre el selector de espacios de trabajo de la barra lateral y elige **Panel de espacios de trabajo**.
2. En **Tu almacenamiento**, anota los valores con formato de `used`, `free of`, el total y el porcentaje bajo la barra.
3. Suma las filas de **De dónde viene tu espacio**. Deben sumar el total mostrado. Se omiten las procedencias opcionales con cero bytes.
4. Revisa **Tus espacios de trabajo**. Pasa el cursor por los segmentos de color o léelos para ver cómo contribuyen los bytes de cada espacio propio a la parte ocupada de la barra.
5. Consulta **Compartidos contigo** por separado. Su subtítulo dice **Usan el almacenamiento del propietario, no el tuyo.** El nombre del propietario y tu rol explican por qué ese espacio visible no aporta bytes a tu capacidad.
6. Comprueba el nombre y el icono antes de elegir una fila propia o compartida. Al pulsarla cambias el espacio activo y abres su panel.
7. Usa **Conseguir más almacenamiento** si te frena el límite total del propietario. Abre Facturación. Si un límite explícito del espacio de trabajo bloquea la escritura, usa sus **Ajustes → Límites máximos**.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Vista de Equipo del espacio de trabajo activo para comprobar el espacio seleccionado y los roles tras consultar el panel de la cuenta." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>El panel muestra la pertenencia y el propietario. Para consultar los detalles de cada miembro, abre Equipo en el espacio de trabajo seleccionado. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resuelve las diferencias entre cifras

**Un espacio compartido no aparece en el uso.** Es lo previsto: consume la capacidad de su propietario. Mira en **Compartidos contigo**, donde aparecen el propietario y tu rol.

**El porcentaje de una fila propia parece menor que su parte de los bytes usados.** El porcentaje de la fila usa toda la capacidad como denominador. Cada segmento de color ocupa una parte del tramo ya usado de la barra.

**Desaparece una fila de procedencia al vencer el plan.** Una cuenta gratuita o con el plan vencido excluye del desglose los extras y paquetes personalizados de pago. Los bytes de licencias canjeadas activas y de recomendaciones válidas se calculan aparte.

**Las cifras no cambian de inmediato.** Espera a que pasen los 60 segundos de caché privada y recarga una vez. Si la cifra sigue desactualizada, abre el propio espacio de trabajo y compara su vista de almacenamiento antes de reintentar una transferencia.

**No se pudo cargar el panel de espacios de trabajo.** Comprueba que la sesión siga vigente y vuelve a cargar la página. Evita tomar decisiones de capacidad con una vista parcial o vacía.

## Resultado esperado

La suma de las filas de procedencia coincide con el límite total y los bytes de tus espacios propios coinciden con el uso. La pertenencia a espacios compartidos queda fuera del cálculo. Al abrir una fila se activa el espacio de trabajo cuyo nombre y propietario has comprobado.

## Guías relacionadas

- [Roles del espacio de trabajo](/workspaces/roles)
- [Invita a miembros del equipo](/workspaces/invite-team)
