---
{
  "articleId": "hc-remote-download-monitor",
  "locale": "pt-br",
  "revision": 2,
  "title": "Acompanhar o progresso de um download por URL",
  "summary": "Entenda estados, progresso em bytes, erros e consultas periódicas do download por URL. Cancele tarefas ativas ou remova uma linha encerrada sem excluir o arquivo.",
  "category": "integrations",
  "articleSlug": "remote-download-monitor",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Código revisado localmente em 2026-10-14: apps/web/src/pages/integrations/remote-download.tsx, apps/web/src/stores/remote-downloads.ts, apps/web/src/components/layout/remote-download-indicator.tsx, apps/api/src/pages/api/remote-downloads/[id].ts e apps/api/src/lib/remote-download/durable-object.ts. Nenhuma tarefa em produção foi iniciada ou cancelada. Revisado em 2026-12-18 para os limites de download por URL baseados no plano, em apps/api/src/lib/remote-download/daily-cap.ts.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "progresso do download por URL",
    "estado do download no servidor",
    "cancelar transferência de arquivo por URL",
    "erros de transferência no armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "892f603d8948029a9ceee8187e06c9abbd1dd395c2a481eb1a2238e7fc425a36"
}
---
A tabela de downloads por URL mostra tarefas no servidor para o espaço de trabalho ativo. Linhas ativas passam por `queued`, `downloading` e `finalizing`. Linhas encerradas mostram **Concluído**, **Erro** ou **Cancelado**. O arquivo de uma transferência bem-sucedida só é criado após a finalização.

<figure class="help-screenshot"><a href="/screenshots/remote-download-monitor-help-workflow-2026-10-14.webp"><img src="/screenshots/remote-download-monitor-help-workflow-2026-10-14.webp" alt="Sequência de acompanhamento de um arquivo remoto: de queued, passando por downloading e finalizing, até Done, Failed ou Cancelled." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confira juntos o estado e os bytes transferidos. Mesmo em cem por cento, a tarefa pode estar finalizando antes de registrar o arquivo. <a href="/screenshots/remote-download-monitor-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Entenda cada estado

- `queued` indica que a linha da tarefa existe e aguarda execução no servidor.
- `downloading` mostra `bytes done / bytes total` e uma porcentagem arredondada para baixo. O progresso pode pausar enquanto o dosya tenta de novo após um erro temporário de rede ou origem.
- `finalizing` indica que todos os bytes da origem podem já estar presentes enquanto terminam as verificações de cota e bloqueios do destino, o registro e a criação da linha final do arquivo. Não trate 100% como **Concluído**.
- **Concluído** mostra o tamanho final e armazena um ID de arquivo. Só esse estado comprova o registro em **Arquivos** do dosya.
- **Erro** mantém um rótulo de erro e não registra um objeto incompleto como arquivo.
- **Cancelado** indica que o restante da transferência parou e nenhum arquivo incompleto foi registrado ou exposto em **Arquivos** do dosya. A remoção de objetos temporários é uma tentativa, sem garantia. A linha não comprova o sucesso de todas as chamadas de limpeza do armazenamento.

A página aberta de downloads por URL consulta os dados a cada **3 segundos** enquanto houver uma linha ativa. O indicador da barra lateral é atualizado separadamente a cada **5 segundos**, soma os bytes das tarefas com tamanho informado, lista até quatro nomes e acrescenta `+N more` para outras transferências ativas. Nenhum intervalo estima a velocidade da origem nem o tempo de conclusão.

## Etapas

1. Abra **Integrações → Remote Downloads** no espaço de trabalho em que a tarefa foi enviada.
2. Confira o nome de origem normalizado na coluna **Arquivo**. Passar o cursor sobre o nome cortado exibe a URL enviada.
3. Acompanhe **Status**, **Progresso** e **Iniciado**. Compare os bytes transferidos com o total, sem depender só do anel de progresso.
4. Quando o estado mostrar **Concluído**, abra a pasta selecionada em **Arquivos** e confira o nome final e o tamanho em bytes. Um conflito pode ter acrescentado um sufixo como ` (2)` antes da extensão.
5. Se a linha mostrar **Erro**, anote o motivo exibido antes de tentar de novo com a origem ou o destino corrigido.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Tabela Remote Downloads com File, Status, Progress, Started e controles de cancelar/remover para cada tarefa no servidor." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A tabela atualiza as transferências ativas. Após um estado final, o X da linha passa de cancelar para remover da lista. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Cancelar ou remover uma linha

Numa tarefa ativa, o X tem o título **Cancelar download**. Só quem iniciou a tarefa pode usá-lo. Outro membro recebe **Only the person who started this download can remove it**. O cancelamento pode entrar em disputa com a conclusão. Se o registro final ocorrer primeiro, a resposta mantém a tarefa concluída e o arquivo permanece.

Em **Concluído**, **Erro** ou **Cancelado**, o mesmo X tem o título **Remover da lista**. Ele só oculta a linha. Não exclui um arquivo concluído, não apaga o registro retido da tarefa nem devolve o início que a tarefa ocupou na contagem de downloads por URL das últimas 24 horas. Exclua um arquivo concluído indesejado separadamente em **Arquivos**, com os controles comuns.

A lista retorna as **50** tarefas mais recentes ainda não ocultadas desse espaço de trabalho. Remover uma linha dessa visualização é irreversível na interface atual, pois não há controle para restaurar linhas de transferência ocultadas.

## Rótulos de erro e recuperação

- **Endereço não permitido** ou **Não é um link direto de arquivo** exige outra origem HTTPS pública.
- **Tamanho do arquivo desconhecido** indica que a origem não informou um tamanho positivo utilizável.
- **Arquivo muito grande** reflete o teto do modo de transferência escolhido.
- **Armazenamento insuficiente** pode ocorrer no início ou novamente na finalização, pois a capacidade é conferida de novo.
- **O arquivo mudou no servidor de origem** indica que o validador ou tamanho da verificação inicial já não corresponde. Obtenha uma URL estável e crie outra tarefa.
- **Não foi possível conectar à origem** aparece após esgotar as tentativas de rede. **A origem retornou HTTP N** preserva o código HTTP definitivo da origem.
- **O destino é um backup bloqueado** exige outro destino fora da Lixeira. Tentar de novo não contorna esse bloqueio.

Uma linha com falha ou cancelada não tem arquivo parcial registrado ou visível para retomar. O dosya tenta abortar o envio em várias partes e remover um objeto concluído sem referência, mas essas chamadas de limpeza ignoram deliberadamente erros de remoção. Inicie outra tarefa após corrigir a causa indicada. Uma linha concluída independe da origem dali em diante. Removê-la da lista não afeta o armazenamento na nuvem.

## Resultado esperado

A tarefa chega a **Concluído** e gera um arquivo completo na pasta registrada, ou termina com falha específica ou cancelamento, sem arquivo incompleto. Remover uma linha só afeta a exibição do histórico. Excluir o arquivo continua sendo uma ação separada.

## Guias relacionados

- [Baixar um arquivo por URL](/integrations/remote-download)
- [Entender os limites de armazenamento](/uploading/storage-usage)
