---
{
  "articleId": "hc-request-limits",
  "locale": "pt-br",
  "revision": 1,
  "title": "Defina tipos, tamanhos, quantidades e validade da solicitação de arquivos",
  "summary": "Escolha o que a solicitação aceita, onde as entregas chegam, quando o envio termina e como organizar as pastas por remetente.",
  "category": "sharing",
  "articleSlug": "request-limits",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Caixas atuais Request files e Edit request, regras públicas e erros de verificação prévia, código web/API e testes específicos conferidos em 2026-10-12. As capturas de tela usam dados isolados locais da API atual e solicitações fictícias. A revisão confirmou campos de extensão, tamanho por arquivo, quantidade total e validade, aplicação no servidor, pastas padrão por remetente, criação da pasta com o título da solicitação, visibilidade e bloqueio completo do destino e limites de armazenamento do espaço de trabalho. Entrega de e-mail em produção e transferência grande em várias partes não foram testadas. Aspecto visual e texto recorrente conferidos com as instruções existentes deste guia e o assunto da captura de tela. Migração: apps/help/scripts/rewrite-task-copy.mjs. Nenhum comportamento do produto ou recurso de imagem mudou.",
  "related": [
    "hc-file-request",
    "hc-request-password",
    "hc-request-recipients",
    "hc-request-upload",
    "hc-storage-usage"
  ],
  "keywords": [
    "limites da solicitação de arquivos",
    "extensões permitidas",
    "tamanho máximo por arquivo",
    "quantidade máxima de arquivos",
    "validade da solicitação",
    "pastas por remetente",
    "destino do envio"
  ],
  "sourceRevision": 2,
  "sourceHash": "1cd58caa872542fbbed21aae46da2ec06a68e456aca73f84ed3f300d8058814d"
}
---
Abra **Solicitações de arquivos → Nova solicitação**, escolha **Por link** ou **Por e-mail** e expanda **Opções avançadas**. Use **Extensões permitidas** para tipos, **Tamanho máximo de arquivo (MB)** para cada arquivo e **Máx. arquivos** para o total de vagas da solicitação. A página pública mostra as regras ativas antes da seleção dos arquivos por quem envia.

## Antes de começar

- Escolha um destino ativo acessível. Pastas ocultas, ausentes ou com bloqueio completo não podem ser destino de envio público.
- Estime o maior arquivo original pretendido e a quantidade total de entregas. Envios de teste também consomem vagas da solicitação.
- Confira o armazenamento disponível do espaço de trabalho receptor. Deixar um campo vazio não contorna as políticas de armazenamento ou do espaço de trabalho.
- Decida se cada remetente deve ter uma pasta separada. A opção vem selecionada em novas solicitações.

## Etapas: defina as regras da solicitação

1. Abra **Solicitações de arquivos** e selecione **Nova solicitação**.
2. Escolha **Por link** para distribuir a URL ou **Por e-mail** para criar convites que você pode acompanhar.
3. Preencha o título e a mensagem de forma clara para dizer o que enviar.
4. Escolha **Expira**: **Nunca**, **1 dia**, **7 dias**, **30 dias** ou **90 dias**. A seleção inicial é **7 dias**.
5. Escolha **Destino do envio**. Sem pasta selecionada, o controle mostra **Raiz (nível superior do espaço de trabalho)**.
6. Mantenha a opção **Criar uma pasta para cada pessoa que enviar arquivos** selecionada para separar entregas. Com um título, o dosya cria uma pasta com o título da solicitação e outra para cada remetente abaixo dela.
7. Expanda **Opções avançadas**.
8. No campo **Extensões permitidas**, digite as extensões separadas por vírgulas, com ponto inicial, como `.pdf, .svg, .png`.
9. Preencha **Tamanho máximo de arquivo (MB)** para o maior arquivo individual permitido.
10. Preencha **Máx. arquivos** para o total de vagas de arquivos concluídos da solicitação.
11. Gere ou envie a solicitação, abra a página pública em uma janela privada e confira as linhas **Accepts**, **Per file** e **Slots**.

<figure class="help-screenshot">
  <a href="/screenshots/request-advanced-limits-2026-10-12.webp"><img src="/screenshots/request-advanced-limits-2026-10-12.webp" alt="Caixa Request files para Brand asset collection com Advanced options mostrando extensões PDF, SVG e PNG, tamanho máximo de 50 MB e máximo de 12 arquivos." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Confira juntos os limites de extensão, tamanho por arquivo e quantidade total. A opção separada de pastas por remetente controla a organização, não a aceitação. <a href="/screenshots/request-advanced-limits-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Como cada limite funciona

O campo **Extensões permitidas** compara a extensão final do nome sem diferenciar maiúsculas e minúsculas. Sem extensão, o arquivo não passa na verificação de tipo do navegador quando há uma lista. Renomear uma extensão não converte o conteúdo.

**Tamanho máximo de arquivo (MB)** se aplica a um arquivo, não ao tamanho total da transferência. O navegador rejeita um arquivo grande demais adicionado à fila antes de enviar. A API confere de novo antes de armazenar.

**Máx. arquivos** conta envios concluídos de toda a solicitação. A página subtrai a quantidade já enviada e mostra as vagas restantes. Quando todas são usadas, fecha a área para soltar arquivos e informa que a solicitação está cheia.

**Expira** grava um prazo a partir da criação ou edição. Depois dele, a página pública para de aceitar arquivos. **Nunca** remove esse prazo da solicitação, mas a revogação, o armazenamento e outros controles continuam valendo.

## Pastas por remetente e destino

Com pastas por remetente ativas, o dosya define o nome da pasta a partir do nome digitado, endereço de convite verificado, e-mail digitado, nome da pasta arrastada ou código de visitante gerado. Se duas pessoas escolherem o mesmo nome, o código mantém as pastas distintas.

A escolha de pastas respeita os limites do espaço de trabalho. Um membro limitado só pode usar sua subárvore permitida. Uma solicitação não pode apontar para uma pasta com bloqueio completo, mesmo que o criador a tenha desbloqueado temporariamente na própria sessão.

## Resultado esperado

A página pública informa as regras ativas. Arquivos aceitos podem entrar na fila e ser enviados. Extensões não permitidas, arquivos grandes demais, vazios ou além das vagas restantes são marcados antes da transferência. Arquivos concluídos chegam ao destino, organizados em pastas por remetente quando ativadas.

## Limites e comportamento da edição

- Campos avançados vazios não acrescentam uma restrição específica da solicitação para esse campo.
- Zero limpa a restrição de tamanho ou quantidade ao editar nos controles atuais. A API rejeita valores negativos e não finitos.
- Editar uma regra afeta entregas posteriores. Não reescreve nem remove arquivos recebidos.
- Limites da solicitação não reservam armazenamento. Outro envio ou uma política do espaço de trabalho pode consumir capacidade antes de quem envia terminar.

## Solução de problemas

**Um arquivo válido está marcado como não aceito.** Compare a extensão final com os indicadores mostrados. Exporte para um formato aceito, em vez de só mudar o nome.

**A solicitação diz que todas as vagas estão cheias.** Abra os detalhes e confira os envios concluídos. Aumente **Máx. arquivos** ou crie outra solicitação se precisar receber mais entregas.

**O arquivo cabe na solicitação, mas falha.** Confira o armazenamento do espaço de trabalho, os bloqueios de pasta e o status do serviço. O limite de tamanho é só um dos controles de envio.

**Não é possível selecionar o destino.** Confira se a pasta existe, é visível à sua função e não tem bloqueio completo. Escolha outra pasta acessível se precisar.

## Perguntas frequentes

### Máx. arquivos vale por remetente?

Não. É o total de arquivos concluídos da solicitação, somando todos os remetentes.

### Tamanho máximo de arquivo vale para o lote inteiro?

Não. Vale para cada arquivo separadamente.

### Posso mudar os limites após enviar o link?

Sim, enquanto você puder gerenciar a solicitação. Teste de novo a mesma URL pública após salvar, pois os envios posteriores usam as regras atualizadas.

## Guias relacionados

- [Solicitações de arquivos](/sharing/file-request)
- [Adicione uma senha à solicitação](/sharing/request-password)
- [Convide e acompanhe remetentes](/sharing/request-recipients)
- [Conclua um envio por solicitação](/sharing/request-upload)
- [Entenda o uso do armazenamento](/uploading/storage-usage)
