---
{
  "articleId": "hc-cloud-import-cancel",
  "locale": "pt-br",
  "revision": 1,
  "title": "Cancelar uma importação da nuvem",
  "summary": "Pare uma importação ativa da nuvem, diferencie o cancelamento de uma conclusão simultânea e entenda quais arquivos copiados e tarefas ignoradas permanecem depois.",
  "category": "integrations",
  "articleSlug": "cloud-import-cancel",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/components/cloud-import/import-progress-card.tsx, apps/web/src/lib/cloud-import-toasts.ts, apps/api/src/pages/api/cloud/imports/[id]/cancel.ts, apps/api/src/lib/cloud-import/durable-object.ts. O comportamento de “Cancelar uma importação da nuvem” em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "cancelar importação da nuvem",
    "operações de importação da nuvem",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "d92287e71edcd7c8d38136d84d9f3cc61df3d9714f9cbe849f8640c3ddf3248c"
}
---
Só é possível cancelar uma importação enquanto o cartão mostra **Preparing import** ou **Importing**. Cancelar interrompe a descoberta ou transferência posterior, mas não desfaz arquivos e pastas que já chegaram ao destino.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-cancel-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" alt="Fluxo em quatro etapas para cancelar a importação da nuvem: localizar a importação pelo provedor e e-mail de origem, ler as contagens de Preparing import ou Importing antes de cancelar, escolher Cancel uma vez e aguardar a requisição terminar, abrir a raiz do espaço de trabalho e manter os arquivos concluídos antes do cancelamento." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Localize a importação ativa pelo provedor e e-mail da conta de origem” e termina com “Abra a raiz do espaço de trabalho e mantenha os arquivos concluídos antes do cancelamento”. <a class="workflow-map-full" href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Abra **Arquivos** ou a página do provedor correspondente e localize o cartão ativo pelo provedor e e-mail da conta de origem.
2. Leia primeiro o estado e as contagens. **Preparing import** indica que o total ainda é desconhecido. **Importando X de Y arquivos** indica que a descoberta terminou.
3. Escolha **Cancelar** uma vez no cartão ativo e aguarde a requisição terminar, sem tocar repetidamente.
4. Observe o aviso **Importação cancelada** com **De account@example.com**. Uma importação concluída durante a requisição pode mostrar seu resultado final real.
5. Após **Importação cancelada**, abra a raiz do espaço de trabalho de destino. Os arquivos já importados da nuvem são mantidos intencionalmente.
6. Compare o que foi mantido com a árvore do provedor antes de iniciar outra importação, para não selecionar de novo arquivos que já chegaram.

O servidor marca os itens ainda pendentes e em processamento como ignorados e interrompe envios em várias partes não concluídos. Mantém os registros de arquivos concluídos e o uso de armazenamento. Cancelar de novo uma tarefa concluída, com falha ou já cancelada retorna **Job is already …**. O estado final nunca é reescrito só para atender a um clique tardio.

## Resultado esperado

O cartão ativo some e um aviso de cancelamento identifica a conta do provedor. A transferência de novos itens é interrompida. Arquivos totalmente importados permanecem disponíveis no dosya. Se não quiser mantê-los, use a ação comum de exclusão.

## Guias relacionados

- [Conectar uma conta da nuvem](/integrations/connect-cloud-account)
- [Acompanhar uma importação](/integrations/import-progress)
