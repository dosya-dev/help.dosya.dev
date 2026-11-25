---
{
  "articleId": "hc-create-workspace-region",
  "locale": "pt-br",
  "revision": 3,
  "title": "Criar um espaço de trabalho e escolher o local de armazenamento",
  "summary": "Entenda o espaço pessoal criado automaticamente. Crie outro espaço de trabalho e escolha o local permanente de armazenamento antes de adicionar arquivos.",
  "category": "workspaces",
  "articleSlug": "create-and-choose-region",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado o fluxo atual de criação em inglês em 2026-10-12 com conta de proprietário isolada. A captura ao vivo pesquisou o catálogo de locais, escolheu Sydney Australia, enviou o formulário, confirmou o novo espaço pela API com default_region ap-southeast-2 e o reabriu pelo seletor de dois espaços. Os testes atuais da API cobrem sugestões, códigos de região válidos e desconhecidos, escolha padrão, participação do proprietário, alocação de armazenamento, limites de espaços e recusa de alterações do local após a criação. Migração de arquivos entre regiões e distribuição dos objetos em produção não foram testadas neste artigo. Visual e texto repetido revisados conforme as instruções existentes da tarefa deste guia e o tema da captura; migração: apps/help/scripts/rewrite-task-copy.mjs. Nenhum comportamento do produto ou arquivo de imagem mudou.",
  "related": [
    "hc-navigate-web-app",
    "hc-invite-team",
    "hc-upload-files",
    "hc-webdav-connect"
  ],
  "keywords": [
    "criar espaço de trabalho",
    "local de armazenamento",
    "região de armazenamento",
    "seletor de espaços de trabalho",
    "região de Sydney",
    "limite de armazenamento do espaço de trabalho",
    "local dos dados"
  ],
  "sourceRevision": 2,
  "sourceHash": "c3712fbdbb1da8eb4dedb75ef66158e1539e5a2ab3f5aad8d5147150b96937e5"
}
---
Toda conta nova recebe automaticamente um espaço de trabalho pessoal. O dosya escolhe o local inicial pela sugestão geográfica da requisição de criação de conta. Sem dados de local, usa o padrão da plataforma.

Ao criar outro espaço de trabalho, você escolhe o local de armazenamento no formulário. A escolha é fixa para esse espaço, e novos arquivos usam esse local. Confira antes de criar e antes de enviar dados com requisitos geográficos ou contratuais.

## Antes de começar

- Entre no app web e decida se precisa de outro espaço de trabalho. Uma pasta em um espaço existente pode bastar se arquivos, equipe e políticas puderem ficar juntos.
- Estime o armazenamento que pretende alocar. O limite opcional do espaço não pode superar o valor não alocado mostrado no formulário.
- Escolha conforme seus requisitos operacionais, contratuais e legais. O nome de uma cidade sozinho não certifica conformidade com lei ou norma específica.
- Não envie arquivos até conferir nome e local do novo espaço. O campo de local não pode ser editado após a criação.

## Entenda seu primeiro espaço pessoal

Criar uma conta com senha ou por um provedor de identidade compatível também cria um espaço chamado **Personal**. Após a verificação ou entrada pelo provedor, o fluxo de boas-vindas abre esse espaço.

Você não escolhe esse primeiro local no formulário de criação da conta. O dosya usa a sugestão mais próxima do catálogo disponível para a requisição. Se precisar de um local específico, crie outro espaço lá antes de enviar os arquivos afetados.

## Etapas: crie outro espaço de trabalho

1. Selecione o nome do espaço atual no topo da barra lateral esquerda.
2. Escolha **Criar espaço de trabalho**. Você também pode abrir **Painel dos espaços** e iniciar a criação por lá.
3. Insira um **Nome do espaço** claro, com até 80 caracteres. A prévia mostra as iniciais que aparecerão no seletor.
4. Escolha uma cor para diferenciar o espaço dos outros da conta.
5. Em **Local**, confira a sugestão pré-selecionada. Se precisar de uma opção específica, busque cidade, país ou código de região e selecione a linha.
6. Se quiser, insira um **Limite de armazenamento (opcional)** em GB. Deixe **Sem limite** se não quiser um limite específico para o espaço dentro do armazenamento disponível da conta.
7. Revise nome, local e alocação. Selecione **Criar espaço de trabalho**.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-location-picker-2026-10-12.webp"><img src="/screenshots/workspace-location-picker-2026-10-12.webp" alt="Formulário Create a new workspace com o nome Onboarding samples e Sydney Australia escolhido como local de armazenamento." width="448" height="780" loading="lazy" decoding="async" /></a>
  <figcaption>A pesquisa filtra o catálogo por cidade ou país. Nesta amostra isolada, Sydney corresponde ao código de região <strong>ap-southeast-2</strong>. <a href="/screenshots/workspace-location-picker-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

Após a criação, o dosya ativa o novo espaço de trabalho e abre seu painel. Um espaço vazio mostra a tela inicial de envio. Confira o nome no topo da barra lateral antes de adicionar um arquivo.

## Confira o resultado

1. Selecione o nome do espaço de trabalho para reabrir o seletor.
2. Confira se o novo nome aparece em **Seus espaços** com a marcação de ativo.
3. Abra **Configurações** e revise a visão geral. O local aparece como informação, sem campo editável.
4. Envie um arquivo de teste sem dados sensíveis só após conferir nome e local.
5. Volte ao seletor e escolha outro espaço. Confira se cada um mantém seus próprios arquivos, uso de armazenamento, membros e configurações.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-switcher-navigation-2026-10-12.webp"><img src="/screenshots/workspace-switcher-navigation-2026-10-12.webp" alt="Seletor com Help guide samples e Onboarding samples, incluindo a marcação do espaço de trabalho ativo." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>A marcação de ativo confirma o destino do próximo envio ou da próxima mudança nas configurações. Mudar de contexto não transfere arquivos entre os espaços. <a href="/screenshots/workspace-switcher-navigation-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

O novo espaço aparece no seletor, fica ativo e mostra nas informações o local escolhido na criação. Começa com uma árvore de arquivos vazia, seus próprios membros e configurações, pronto para que você faça e confira um envio de teste.

## Escolha do local

O local é uma escolha do espaço de trabalho. Todo arquivo comum enviado a ele recebe a identificação desse local. O seletor agrupa opções por continente e permite buscar cidade, país ou código de região.

Use um local próximo se a latência for sua principal preocupação. Considere também onde os colaboradores trabalham e os requisitos da organização. O caminho de rede de uma requisição e o local de armazenamento durável são conceitos diferentes. Uma borda de rede próxima não muda o local do espaço.

O formulário impede escolher códigos de região desconhecidos, e a API os recusa. Se a lista não carregar, a criação pode prosseguir com a sugestão atual do servidor, sem ficar permanentemente bloqueada. Se o local for importante, espere o catálogo e escolha explicitamente.

## Limites de armazenamento e propriedade

O limite opcional define quanto armazenamento o espaço pode usar. Não adiciona armazenamento à conta. A tela mostra o total do plano e o restante não alocado. Valores acima do restante são recusados.

Quem cria o espaço de trabalho vira proprietário. Depois, use **Equipe** para convidar membros e atribuir funções adequadas. As funções não unem contas nem copiam arquivos de outro espaço.

Contas e planos podem limitar quantos espaços uma pessoa possui. Se a criação for recusada por esse máximo, revise espaços sem uso ou o plano atual em vez de reenviar o mesmo formulário repetidamente.

## Solução de problemas

**O botão Criar espaço de trabalho está indisponível.** Insira um nome não vazio e escolha um local da lista carregada. Se o catálogo falhou, use **Tentar novamente** e espere carregar.

**O local necessário não aparece.** Busque cidade, país e código de região conhecido. Não substitua por uma cidade de nome parecido sem confirmar que atende ao requisito. Se o catálogo não oferecer o local, procure o suporte privado.

**O limite de armazenamento é recusado.** Insira um número positivo até o valor não alocado mostrado. Um limite de espaço não cria capacidade além do plano da conta.

**Criei o espaço no local errado.** Pare antes de enviar mais arquivos. O local é fixo e não pode ser editado nas configurações. Antes de reorganizar os dados, procure o suporte privado com nome do espaço e requisito. Não presuma que mudar um nome move bytes existentes.

**Meus arquivos antigos sumiram.** O novo espaço começa com sua própria árvore. Abra o seletor e volte ao anterior. Criar ou mudar de espaço não move arquivos.

**Não vejo Criar espaço de trabalho.** A conta ou o plano pode ter atingido o limite de espaços próprios, ou a tela atual pode estar restrita. Abra **Painel dos espaços** e confira a ação disponível. Se o motivo não estiver claro, procure o suporte.

## Perguntas frequentes

### Posso mudar o local do espaço de trabalho depois?

Não. O app web atual considera o local fixo após criar o espaço de trabalho e recusa alterações.

### Mudar de espaço altera onde os arquivos existentes ficam?

Não. Só muda a visualização ativa. Os arquivos existentes ficam no espaço original.

### O limite opcional compra mais armazenamento?

Não. Define um máximo dentro da alocação disponível da conta. Plano e cobrança determinam a capacidade total.

### Por que meu primeiro espaço foi criado sem esse seletor?

A criação da conta gera um espaço pessoal automaticamente com o local sugerido pela requisição. Se precisar de um local específico, crie outro espaço antes de enviar arquivos.

## Guias relacionados

- [Navegue no app web](/account/navigate-web-app)
- [Convide pessoas para um espaço de trabalho](/workspaces/invite-team)
- [Envie arquivos e pastas](/uploading/files-and-folders)
- [Conecte-se ao dosya por WebDAV](/integrations/webdav)
