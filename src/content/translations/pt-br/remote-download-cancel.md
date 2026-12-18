---
{
  "articleId": "hc-remote-download-cancel",
  "locale": "pt-br",
  "revision": 2,
  "title": "Cancelar um download por URL ativo",
  "summary": "Cancele um download por URL na fila ou em transferência, entenda a disputa com a conclusão e remova a linha encerrada sem excluir um arquivo cujo download já terminou.",
  "category": "integrations",
  "articleSlug": "remote-download-cancel",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisão local de “Cancelar um download por URL ativo” conforme a implementação lançada em 2026-10-14: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/pages/api/remote-downloads/[id].ts`, `apps/api/src/lib/remote-download/durable-object.ts`. A interface de produção continua nas rotas de `apps/web/src/router.tsx` e nos respectivos controladores da API. Nenhum comportamento ainda não lançado é descrito. Revisado em 2026-12-18 para os limites de download por URL baseados no plano, em apps/api/src/lib/remote-download/daily-cap.ts.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "cancelar download por URL",
    "operações de download por URL",
    "ajuda dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "a6f2ad1329ac6b395892df84e79f0103405fc73b8281c1cd244a2abbc643691b"
}
---
O controle X tem dois sentidos na tabela atual de **Download remoto**: uma linha ativa usa **Cancelar download**, enquanto uma linha concluída, com falha ou cancelada usa **Remover da lista**. Não há janela de confirmação.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-cancel-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas para cancelar um download por URL ativo: identifique a linha ativa pelo nome do arquivo e horário de início, confirme o espaço de trabalho atual. Escolha o X da linha enquanto a dica de ferramenta diz Cancel download, clique só uma vez. Em Cancelled, confira o destino e exija que nenhum arquivo parcial tenha sido registrado. Em Done, mantenha ou exclua o arquivo de destino. Remover da lista só remove o histórico." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Este mapa mostra como cancelar um download por URL ativo: de “Identifique a linha ativa pelo nome do arquivo e horário de início, confirme o espaço de trabalho atual.”, passa por “Escolha o X da linha enquanto a dica de ferramenta diz Cancel download, clique só uma vez.” e “Em Cancelled, confira o destino e exija que nenhum arquivo parcial tenha sido registrado.” e termina em “Em Done, mantenha ou exclua o arquivo de destino. Remover da lista só remove o histórico.”. <a class="workflow-map-full" href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Use a mesma conta no dosya que iniciou a tarefa. Outro membro recebe **Only the person who started this download can remove it**, mesmo que possa ver o espaço de trabalho.

Tarefas na fila, em transferência ou em finalização estão ativas. O cancelamento é uma tentativa, verificada em um ponto de confirmação definido. Se a requisição de cancelamento perder a disputa com a conclusão, a linha exibe **Concluído** e o arquivo registrado é preservado.

## Etapas

1. Abra **Integrações → Download remoto** no espaço de trabalho exibido ao enviar a tarefa. Confira o nome do arquivo e o horário de início.
2. Confirme que o indicador mostra **Queued**, **Downloading** ou **Finalizing** e que a dica de ferramenta do X diz **Cancelar download**.
3. Escolha o X uma vez. A página envia a requisição de cancelamento imediatamente, sem pedir outra confirmação.
4. Aguarde a próxima atualização, que ocorre a cada três segundos enquanto houver uma tarefa ativa na página. Leia o indicador resultante em vez de presumir que o cancelamento ocorreu primeiro.
5. Se o indicador mudar para **Cancelado**, confira se nenhum arquivo com o resultado dessa tarefa foi registrado na pasta selecionada. O armazenamento parcial do download por URL é limpo.
6. Se a linha exibir **Concluído**, mantenha ou exclua o arquivo concluído separadamente. Escolha o X da linha encerrada só quando quiser que **Remover da lista** oculte a tarefa.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Referência para cancelar um download por URL ativo: visão geral de Remote Downloads do dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para cancelar um download por URL ativo: visão geral de Remote Downloads do dosya. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Se ocorrer primeiro, o cancelamento interrompe a transferência, remove o armazenamento parcial e deixa a linha com **Cancelado**. Se a conclusão ocorrer primeiro, a linha exibe **Concluído** com o arquivo intacto. Remover qualquer uma dessas linhas só oculta o histórico. Não exclui um arquivo concluído nem devolve o início que a tarefa usou nas contagens da janela móvel de 24 horas.

Se o X informar **Não foi possível remover o download**, recarregue o espaço de trabalho e confira se entrou com a conta que iniciou a tarefa. Não clique repetidamente enquanto a disputa com a finalização se resolve.

## Guias relacionados

- [Baixar um arquivo por URL](/integrations/remote-download)
- [Entender os limites de armazenamento](/uploading/storage-usage)
