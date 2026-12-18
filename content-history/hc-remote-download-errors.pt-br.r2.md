---
{
  "articleId": "hc-remote-download-errors",
  "locale": "pt-br",
  "revision": 2,
  "title": "Resolver falhas em um download por URL",
  "summary": "Use o aviso temporário exato ao iniciar ou o motivo da linha com falha para distinguir erros de URL, tamanho, cota, bloqueio, origem, HTTP e rede antes de criar outra tarefa.",
  "category": "integrations",
  "articleSlug": "remote-download-errors",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisão local de “Resolver falhas em um download por URL” conforme a implementação lançada em 2026-10-14: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/pages/api/remote-downloads/index.ts`, `apps/api/src/lib/remote-download/types.ts`, `apps/api/src/lib/remote-download/durable-object.ts`. A interface de produção continua nas rotas de `apps/web/src/router.tsx` e nos respectivos controladores da API. Nenhum comportamento ainda não lançado é descrito. Revisado em 2026-12-18 para os limites de download por URL baseados no plano, em apps/api/src/lib/remote-download/daily-cap.ts.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "erros no download por URL",
    "operações de download por URL",
    "ajuda dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "ce576076e0adbd17aa26e23f6617e03a7135591906f6053a0521198b56482025"
}
---
Falhas de download por URL ocorrem antes do envio ou após a criação de uma tarefa. Recusas ao iniciar ficam no aviso temporário **Não foi possível iniciar o download**. Falhas na transferência ficam registradas numa linha com **Erro** e um motivo específico.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-errors-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-errors-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas para resolver falhas no download por URL: distinga o aviso temporário de início da falha de tarefa, a criação recusada não tem linha de tarefa. Confira tamanho e validadores da origem retomável, exija intervalos e ETag forte. Corrija a causa recuperável na origem ou rede e crie outra tarefa após corrigir. Confira Done e os bytes no destino. Oculte o histórico só após conferir o arquivo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Este mapa mostra como resolver falhas no download por URL: de “Distinga o aviso temporário de início da falha de tarefa, a criação recusada não tem linha de tarefa.”, passa por “Confira tamanho e validadores da origem retomável, exija intervalos e ETag forte.” e “Corrija a causa recuperável na origem ou rede e crie outra tarefa após corrigir.” e termina em “Confira Done e os bytes no destino. Oculte o histórico só após conferir o arquivo.”. <a class="workflow-map-full" href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-errors-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

| Mensagem atual | Significado |
| --- | --- |
| **Endereço não permitido** | A URL ou um redirecionamento viola as regras de endereços HTTPS públicos. |
| **Não é um link direto de arquivo** | A verificação inicial recebeu HTML ou XHTML. |
| **Tamanho do arquivo desconhecido** | `Content-Range` ou `Content-Length` não informaram um total positivo seguro. |
| **Arquivo muito grande** | A origem excede 1 TB no modo retomável por intervalos ou 10 GiB no modo de fluxo. |
| **Armazenamento insuficiente** | Não foi possível reservar a cota do destino no envio ou na conclusão. |
| **O arquivo mudou no servidor de origem** | O validador ou a contagem de bytes mudou após a verificação inicial. |
| **Não foi possível conectar à origem** | As tentativas de rede se esgotaram. |
| **O destino é um backup bloqueado** | O registro final tinha como destino uma árvore de backup WordPress bloqueada. |
| **A origem retornou HTTP N** | A origem retornou esse código definitivo. |

## Antes de começar

Mantenha a linha com falha visível e anote o nome do arquivo, horário de início, progresso em bytes e motivo exato. A tabela lista no máximo as 50 tarefas mais recentes ainda não ocultadas.

## Etapas

1. Identifique se o erro apareceu no aviso temporário de início ou numa linha de tarefa criada. Isso determina se há transferência e registro na cota diária.
2. Para erros de URL, valide o acesso HTTPS direto, DNS público, redirecionamentos, tipo de conteúdo da resposta e tamanho positivo confiável.
3. Para **Arquivo muito grande**, use uma origem compatível com intervalos e ETag forte para arquivos de até 1 TB. Caso contrário, o teto do fluxo em uma passagem é 10 GiB.
4. Para falhas de cota ou bloqueio, libere capacidade ou selecione uma pasta desbloqueada antes de tentar de novo. A mesma tarefa com falha não tem ação **Retry**.
5. Para falhas de rede ou HTTP, corrija primeiro a origem. Respostas `429` e `5xx` que permitem nova tentativa usam esperas de 5, 10, 20, 40 e 80 segundos. A sexta falha se torna definitiva.
6. Inicie uma única tarefa substituta, acompanhe as atualizações a cada três segundos e confira **Concluído** e o arquivo no destino antes de ocultar a linha antiga.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Referência para resolver falhas em um download por URL: visão geral de Remote Downloads do dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para resolver falhas em um download por URL: visão geral de Remote Downloads do dosya. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A requisição corrigida cria outra tarefa na fila ou mostra o limite que ainda impede o envio, com a mensagem exata. Linhas com falha não são retomadas. A recuperação exige um novo envio.

Os limites dependem do plano do proprietário do espaço de trabalho. No plano Free, ou num plano pago com pagamento em atraso, um espaço de trabalho pode rodar três downloads ao mesmo tempo e criar 20 tarefas numa janela móvel de 24 horas. Planos pagos e testes grátis podem rodar 30 ao mesmo tempo por espaço de trabalho e não têm contagem diária por espaço de trabalho. Em qualquer plano, uma conta pode criar até 1.000 tarefas numa janela móvel de 24 horas, somando todos os espaços de trabalho de que é proprietária, e podemos combinar outro valor com você se precisar de mais. A faixa abaixo do campo do link mostra qual contagem se aplica e quanto dela já foi usado. Ocultar uma linha encerrada a retira da lista, mas não dessas contagens.

## Guias relacionados

- [Baixar um arquivo por URL](/integrations/remote-download)
- [Entender os limites de armazenamento](/uploading/storage-usage)
