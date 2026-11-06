---
{
  "articleId": "hc-free-plan",
  "locale": "pt-br",
  "revision": 1,
  "title": "Entender as cotas do plano Free",
  "summary": "Entenda as cotas do Free para armazenamento, transferência por protocolo, links, espaços de trabalho, membros e retenção. Saiba onde conferir o uso e o que acontece ao atingir um limite.",
  "category": "account",
  "articleSlug": "free-plan-allowances",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Páginas em produção de uso justo no Free e de preços revisadas em 2026-10-12, com conferência do indicador de armazenamento local do app web. A tabela publicada confirmou base permanente de 5 GB, armazenamento por indicação, cotas de transferência e simultaneidade por credencial, quantidades de chaves de API e webhooks, cotas de downloads e links ativos, espaços de trabalho próprios e membros, todos os 46 locais e prazos de retenção do Free. Preços pagos não foram copiados: a página atual de preços é a referência. Correção pontual dos limites de protocolo conferida no código em 2026-10-22 em apps/api/src/lib/usage/plan-limits.ts, apps/api/src/lib/usage/plan-limits.unit.test.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/pages/s3/[...path].byte-metering.unit.test.ts, apps/api/src/pages/webdav/[...path].ts, apps/api/src/pages/webdav/[...path].byte-metering.unit.test.ts, apps/api/src/lib/plans.ts e src/pages/fair-use.astro. Confirmadas isenções dos limites de chamadas e simultaneidade do plano para WebDAV/S3/SFTP, preservadas restrições explícitas de chave/função e saída diária de dados e inspecionada visualmente a captura histórica da tabela pública. A tabela publicada de 2026-10-12 permanece só como registro datado da política. Não foram consultados catálogo de produção nem comportamento real dos protocolos. A data lastReviewed do artigo completo não mudou. Correção pontual da disponibilidade de recursos conferida no código em 2026-10-26 com a comparação de preços, direito à identidade visual, convite familiar e controle do chat de suporte. Corrigida a afirmação de todos os recursos na abertura e nas perguntas frequentes, distinguindo compartilhar um plano Família pago de entrar em um pelo Free. A disponibilidade do chat ao vivo segue a política publicada para planos pagos e o controle de liberação, sem nova consulta à configuração de produção. Os registros históricos da política e a data de revisão do artigo completo não mudaram.",
  "related": [
    "hc-create-account",
    "hc-create-link",
    "hc-create-workspace-region",
    "hc-api-key"
  ],
  "keywords": [
    "plano Free",
    "armazenamento de 5 GB",
    "uso justo",
    "limite diário de transferência",
    "limite de links de compartilhamento",
    "limite de espaços de trabalho",
    "limite de membros",
    "cota da API",
    "retenção"
  ],
  "sourceRevision": 3,
  "sourceHash": "18a5e212a3b30e76304723441a4678ba55e6bea559bbd0652f3306ceabeb5cb5"
}
---
O Free é permanente e começa com 5 GB de armazenamento. Não exige cartão, não tem prazo de validade nem tem contagem regressiva. Cada indicação pode adicionar 5 GB, até cinco indicações, totalizando até 25 GB extras conforme a política publicada atual.

O Free inclui apps, API, WebDAV, S3, SFTP, links de compartilhamento e Vault, com cotas de transferência, quantidade de objetos, tamanho de equipe e retenção do histórico. O uso de identidade visual no espaço de trabalho e o compartilhamento de seu armazenamento com familiares exigem plano pago. Você pode entrar no plano Família de outra pessoa usando o Free. A [página atual de preços](https://dosya.dev/pricing/) lista chat ao vivo para planos pagos e chamados de suporte para todos. Confira a [página atual de uso justo](https://dosya.dev/fair-use/) antes de planejar um fluxo de trabalho automatizado ou de alto volume: as cotas podem mudar após a revisão deste guia.

## Antes de começar

- Confirme que o espaço de trabalho ativo no app web é aquele cujo armazenamento você quer conferir.
- Diferencie **Armazenamento usado** de **dados transferidos**. Armazenar uma vez um arquivo de 2 GB usa cerca de 2 GB de armazenamento. Baixá-lo ou transferi-lo depois pode consumir a cota diária de transferência sem criar outra cópia armazenada.
- Diferencie o uso direto do app do uso de uma credencial. Cotas de bytes por credencial e cotas de links públicos por conta têm contadores distintos. O código atual de WebDAV, S3 e SFTP isenta chamadas e simultaneidade de protocolo dos limites do plano. Limites explícitos de chave ou função continuam válidos.
- Consulte a [página atual de preços](https://dosya.dev/pricing/) para capacidade e preço dos planos pagos.

## Passos: identificar a cota aplicável

1. Abra o app web e leia o nome do espaço de trabalho ativo no topo da barra lateral.
2. Confira no rodapé da barra o indicador de armazenamento usado e disponível desse espaço.
3. Identifique a ação interrompida: transferência por API ou protocolo, download por link, criação de chave ou link, convite ao espaço de trabalho ou acesso a histórico antigo.
4. Compare com a tabela abaixo. Veja se a cota se renova, se o uso dela diminui quando um item expira ou é removido, ou se é preciso outro plano.
5. Leia a mensagem do dosya antes de tentar de novo. Uma cota diária volta a permitir o uso quando o período se renova. Um limite de objetos costuma exigir remover um objeto antigo ou esperar que expire.

<figure class="help-screenshot">
  <a href="/screenshots/web-app-navigation-2026-10-12.webp"><img src="/screenshots/web-app-navigation-2026-10-12.webp" alt="Painel web do dosya com espaço de trabalho ativo e indicador de armazenamento no rodapé da barra lateral." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Confira o nome do espaço de trabalho acima da barra lateral e o indicador de armazenamento perto do canto inferior esquerdo. O armazenamento se refere ao espaço de trabalho ativo. <a href="/screenshots/web-app-navigation-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Cotas publicadas do Free: registro revisado

Os valores da política publicada abaixo foram revisados em 2026-10-12. São um registro datado, não uma garantia de que todos os limites antigos de transferência continuam iguais. Leia a distinção de implementação abaixo antes de diagnosticar uma recusa de protocolo:

| Área | Cota do Free | O que libera ou renova a cota |
| --- | --- | --- |
| Armazenamento base | 5 GB permanentes | Exclua dados desnecessários, esvazie a lixeira quando adequado, adicione armazenamento por indicação ou mude de plano. |
| Armazenamento por indicação | 5 GB por indicação, até 5 indicações | A capacidade extra segue o programa de indicações. Confira o status na tela de indicações da conta. |
| API, WebDAV e S3 por credencial: registro publicado | 60 requisições por minuto, transferência de 5 GB por dia, 2 transferências simultâneas na tabela pública revisada | As isenções de chamadas e simultaneidade abaixo substituem esse resumo operacional antigo. Limites de bytes usam o catálogo ativo de planos. |
| Chaves de API | 3 | Exclua uma chave sem uso para criar outra. |
| Endpoints de webhook | 3 no total | Exclua um endpoint sem uso para criar outro. |
| Downloads por links de compartilhamento | 10 GB por dia por conta | O período diário se renova. Após o uso da cota, visitantes veem uma página temporária avisando que o serviço está ocupado. |
| Links de compartilhamento ativos | 5 por vez, cada um por até 7 dias | Revogue um link sem uso ou espere que expire. |
| Espaços de trabalho de sua propriedade | 3 | Os existentes permanecem. O espaço de outra pessoa não conta, a menos que você seja seu proprietário. |
| Membros por espaço de trabalho | 5, incluindo você | Remova um membro desnecessário ou mude de plano. Participar do espaço de outra pessoa não conta para o limite de três espaços próprios. |
| Locais de armazenamento | Todos os 46 locais publicados | Escolha ao criar o espaço. O plano não reduz o catálogo. |
| Histórico de versões | 7 dias e as 10 versões mais recentes por padrão | A limpeza agendada remove versões antigas. A versão atual permanece. A política do espaço pode afetar o limite de versões. |
| Lixeira | 7 dias | Arquivos excluídos são removidos permanentemente após o prazo de retenção. |
| Histórico de atividades | 7 dias | Atividades antigas saem do período de retenção visível. |

<figure class="help-screenshot">
  <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Tabela de uso justo do dosya com cotas do Free e planos pagos para transferências, links, equipes e retenção." width="704" height="657" loading="lazy" decoding="async" /></a>
  <figcaption>Esta captura de 2026-10-12 inspecionada preserva a tabela publicada. A linha de 60 requisições e duas transferências é um registro histórico da política. Não comprova que requisições WebDAV ou S3 atuais recebam esses limites de plano. Leia a nota de implementação abaixo. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Aplicação atual dos limites de protocolo

O código conferido em 2026-10-22 trata WebDAV, S3 e SFTP de forma diferente do REST comum: o limite de plano não restringe contagens de requisições nem transferências simultâneas desses protocolos. Limites explícitos por chave ou função continuam válidos. Os limites diários de saída de dados do plano também valem nesses protocolos, e o controle de abuso independente do gateway é separado. O limite de bytes vem do catálogo ativo. Um valor fixo usado como alternativa não comprova a cota configurada em produção.

Por isso, analise o motivo específico de cada operação recusada pelo S3 ou WebDAV. As 60 requisições por minuto e duas transferências simultâneas da tabela pública antiga não bastam como diagnóstico. Use a mensagem específica de chave/função ou controle de abuso e Retry-After, quando fornecido.

## O que acontece ao atingir uma cota

As cotas de transferência por uso justo pausam novas operações em vez de reduzir a velocidade de todas. Requisições acima do limite são recusadas até o período se renovar, e um link de compartilhamento pode mostrar uma página temporária avisando que o serviço está ocupado. Transferências em andamento podem terminar. Atingir a cota não exclui arquivos nem revoga a credencial.

Limites de quantidade funcionam diferente. Com três chaves de API, as existentes continuam funcionando, mas só é possível criar outra após excluir uma ou mudar de plano. Com cinco links ativos no Free, os existentes continuam ativos. Revogue um ou espere sua validade terminar antes de criar outro.

Retenção é limpeza agendada, não um contador de uso. No Free, uma versão que ultrapasse o prazo de retenção pode ser removida automaticamente. A lixeira é esvaziada permanentemente no prazo previsto e atividades antigas saem do histórico visível. A limpeza de versões não remove a versão atual de um arquivo existente.

## Sem taxa de saída não significa transferência ilimitada no Free

O dosya não acrescenta cobrança por gigabyte de saída de dados à sua conta. O Free mantém cotas diárias documentadas de uso justo para credenciais de API ou protocolo e downloads por links públicos. Ao atingir uma delas, as operações pausam até o período se renovar. Não há cobrança surpresa por transferência.

Os planos pagos atualmente não mostram medição padrão do plano para API, WebDAV e S3 e oferecem downloads por links sem medição. Limites gerais de requisições contra abuso e por segurança ainda podem valer em todos os planos. Consulte a documentação de desenvolvedor para uso de protocolos e fale com o suporte antes de usar uma conta pessoal de armazenamento como infraestrutura de distribuição pública.

## Resultado esperado

Você identifica se o comportamento decorre de capacidade, cota de transferência por período, quantidade de objetos ou retenção. Sabe onde ver o armazenamento do espaço de trabalho atual e se deve esperar a renovação, remover um item sem uso, restaurar algo ainda no prazo de retenção ou conferir os planos pagos atuais.

## Limites e data de revisão

Este guia preserva a política pública revisada em 2026-10-12 e inclui uma conferência pontual da implementação em 2026-10-22. As páginas de [uso justo](https://dosya.dev/fair-use/) e [preços](https://dosya.dev/pricing/) descrevem a política pública. O código atual distingue limites de plano de limites explícitos de acesso. Limites ativos de bytes, momento de renovação e contador aplicável vêm do catálogo carregado e da resposta do produto. Esta revisão do código não consultou um catálogo de produção. Não presuma que criar outra credencial muda a cota de compartilhamento da conta.

## Solução de problemas

**Um envio informa armazenamento insuficiente.** Confira o espaço de trabalho ativo e o indicador da barra lateral. Remova dados desnecessários, revise a lixeira e versões armazenadas ou adicione capacidade. Alternar o espaço muda a capacidade exibida.

**Um cliente API, WebDAV ou S3 recebe resposta de limite de requisições.** Pare tentativas automáticas rápidas e leia a recusa exata. WebDAV, S3 e SFTP não recebem limites de contagem ou simultaneidade do plano. Limites explícitos de chave/função, saída diária de dados e controles independentes de abuso ainda podem recusar operações. REST também pode receber limites do plano carregados para essa interface. Siga Retry-After, se fornecido. Reduza o paralelismo em uma recusa explícita de simultaneidade e espere a renovação do período aplicável à cota de bytes. Nem todo 429 significa o limite de 60 requisições do Free.

**Um link de compartilhamento público mostra uma página temporária avisando que o serviço está ocupado.** A conta pode ter usado os 10 GB diários do Free para links. O link e o arquivo original continuam intactos. Visitantes podem voltar após a renovação do período diário.

**O dosya não cria outro link de compartilhamento.** O Free permite cinco links ativos por vez. Revogue um sem uso ou espere sua validade terminar. Links do Free duram até sete dias.

**O dosya não cria outro espaço de trabalho ou não convida outro membro.** O Free permite atualmente a propriedade de três espaços de trabalho e cinco membros por espaço, incluindo o proprietário. Atingir o limite não remove espaços ou membros existentes.

**Falta uma versão antiga, arquivo excluído ou registro de atividade.** Confira o prazo de retenção de sete dias do Free aplicável. Restaure os itens antes do prazo. Mudar de plano após a limpeza não recupera histórico expirado.

## Perguntas frequentes

### O plano Free expira?

Não. O plano Free publicado é permanente, começa com 5 GB e não exige cartão.

### Há recursos desativados no Free?

Alguns recursos exigem plano pago, como a identidade visual do espaço de trabalho e o compartilhamento de armazenamento com familiares. Usuários Free podem entrar no plano Família de outra pessoa. A página atual de preços lista chat ao vivo para planos pagos. Chamados de suporte também estão disponíveis no Free, que tem cotas menores e retenção mais curta. Confira a [comparação atual dos planos](https://dosya.dev/pricing/) antes de escolher.

### O dosya cobra por transferência excessiva de dados?

Não há cobrança por gigabyte de saída de dados. A cota aplicável do Free pausa novas requisições ou downloads até se renovar.

### Entrar no espaço de trabalho de outra pessoa conta no meu limite de três espaços próprios?

Não. O limite publicado vale para espaços de trabalho de sua propriedade.

## Guias relacionados

- [Criar uma conta e verificar seu e-mail](/account/create-and-verify-account)
- [Criar um link de compartilhamento](/sharing/create-link)
- [Criar um espaço de trabalho e escolher o local de armazenamento](/workspaces/create-and-choose-region)
- [Criar e proteger uma chave de API](/developers/api-key)
