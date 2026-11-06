---
{
  "articleId": "hc-cloud-import-retry-failed-items",
  "locale": "pt-br",
  "revision": 1,
  "title": "Tentar de novo só os itens com falha na importação da nuvem",
  "summary": "Recupere arquivos com falha na importação da nuvem importando de novo só os ausentes. O app web disponível não tem botão para tentar de novo por item nem lista de problemas.",
  "category": "integrations",
  "articleSlug": "cloud-import-retry-failed-items",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/api/src/lib/cloud-import/transfer.ts, apps/api/src/pages/api/cloud/imports/[id]/index.ts, apps/web/src/lib/cloud-import-toasts.ts, apps/web/src/components/cloud-import/provider-picker-dialog.tsx. O comportamento de “Tentar de novo só os itens com falha na importação da nuvem” em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "tentar de novo itens com falha na importação da nuvem",
    "verificação do resultado da importação da nuvem",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "20f248d0162706ac947e037ef6e1579867fbb743651d482d564855be0b755a5a"
}
---
Não há uma ação **Retry failed items** disponível. Em erros comuns de itens, o servidor faz até três tentativas internas. As tentativas cessam imediatamente em recusas determinísticas por política. O aviso de conclusão informa as contagens finais.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas para repetir só os itens com falha na importação da nuvem: anotar as contagens anteriores de falhas e ignorados antes de o aviso sumir, corrigir primeiro armazenamento, política, conflito de nomes ou acesso ao provedor, selecionar só origens com falha ou ausentes, nunca a pasta original, conferir arquivos recuperados e que os originais concluídos não foram selecionados de novo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Anote as contagens anteriores de falhas e ignorados antes de o aviso sumir” e termina com “Confira os arquivos recuperados e confirme que os originais concluídos não foram selecionados de novo”. <a class="workflow-map-full" href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Anote as contagens de falhas e ignorados no aviso **Importação concluída** antes de ele sumir. Já uma falha da tarefa mostra **Não foi possível importar** e o texto do erro.
2. Corrija primeiro a causa provável: libere armazenamento, permita a extensão final, aumente o limite de tamanho de arquivo do espaço de trabalho, resolva um conflito de nomes ou reconecte o acesso ao provedor.
3. Compare a seleção no provedor com a raiz do espaço de trabalho no dosya e liste só arquivos ausentes ou que você sabe que falharam.
4. Abra a mesma conta do provedor e selecione diretamente cada origem com falha ou ausente, em vez de selecionar a pasta original de novo.
5. Inicie essa nova importação e acompanhe o cartão dela. É uma tarefa separada, não a continuação do registro anterior.
6. Após o aviso dessa importação, abra cada arquivo recuperado e confirme que os originais concluídos não foram selecionados de novo, o que causaria conflitos de nomes.

A API pode retornar até 50 registros de problemas de itens com falha ou ignorados por tarefa, mas o cliente web atual não exibe os dados desse endpoint. Respostas 429 do provedor e migrações de espaços de trabalho usam um intervalo entre tentativas no nível da tarefa, sem consumir uma tentativa do item. Outras falhas temporárias consomem uma tentativa e se tornam definitivas na terceira falha.

## Resultado esperado

Uma nova tarefa com seleção restrita importa os arquivos antes ausentes após a correção da causa. Os itens já concluídos continuam com uma só cópia, pois ficaram fora da seleção da nova tentativa.

## Guias relacionados

- [Acompanhar o progresso da importação](/integrations/import-progress)
- [Verificar a estrutura das pastas](/integrations/cloud-import-verify-folders)
