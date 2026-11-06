---
{
  "articleId": "hc-navigate-web-app",
  "locale": "pt-br",
  "revision": 1,
  "title": "Oriente-se no app web",
  "summary": "Use o seletor de espaços de trabalho, a barra lateral e a busca para achar arquivos, envios, compartilhamentos, controles de equipe, integrações e configurações no app web do dosya.",
  "category": "account",
  "articleSlug": "navigate-web-app",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "App web atual em inglês verificado localmente em 2026-10-12 com conta isolada de proprietário e dois espaços de trabalho de exemplo. A captura confirmou o painel inicial carregado, busca global, entradas Dashboard, Files, Uploads, Shared, Vault, Team, Integrations e Settings, indicador de armazenamento, nome do espaço ativo e ações do seletor. A interface foi verificada em janela de 1160 por 900 no computador. Menus limitados por função e menus estreitos no celular foram confirmados no código atual e em testes de permissão existentes, sem novas capturas para este artigo. Elementos visuais e textos repetidos revisados pelas instruções existentes e pelo tema da captura deste guia. Migração: apps/help/scripts/rewrite-task-copy.mjs. Nenhum comportamento ou imagem do produto mudou.",
  "related": [
    "hc-upload-files",
    "hc-create-link",
    "hc-file-request",
    "hc-invite-team"
  ],
  "keywords": [
    "navegação do app web",
    "painel",
    "Arquivos e Envios",
    "seletor de espaços de trabalho",
    "buscar arquivos",
    "barra lateral",
    "configurações"
  ],
  "sourceRevision": 2,
  "sourceHash": "5636f6a15f40321d783ae7b7703a194c7b4d17a77b0e71b53c3853505ab89724"
}
---
O app web do dosya mostra o espaço de trabalho ativo no canto superior esquerdo, os destinos comuns na barra lateral esquerda e a busca no topo. Confira o nome do espaço antes de enviar, compartilhar ou mudar configurações: cada um tem seus próprios arquivos, membros, integrações e políticas.

O menu pode variar conforme sua função. O proprietário normalmente vê todos os destinos do espaço de trabalho. Uma função personalizada ou um vínculo limitado a uma pasta pode ocultar páginas ou mostrar apenas o conteúdo acessível à função.

## Antes de começar

- Entre em [app.dosya.dev](https://app.dosya.dev/) em um navegador atualizado.
- Se você pertence a vários espaços de trabalho, saiba em qual está o arquivo ou a equipe que quer gerenciar.
- Conclua ou pule o tour de boas-vindas se ele cobrir o painel. Você ainda pode usar a barra lateral enquanto um espaço vazio mostra a tela do primeiro envio.
- Use os rótulos de menu exibidos na sua conta. Pergunte ao proprietário do espaço quando um guia citar uma página que sua função não mostra.

## Passos: navegue pelo app web

1. Leia o nome do espaço de trabalho acima da barra lateral esquerda. Troque se não for o destino desejado.
2. Escolha a página da barra lateral para sua tarefa: **Envios** para enviar, **Arquivos** para cópias concluídas e **Compartilhado** para compartilhamentos existentes.
3. Use a busca no topo se souber o nome do arquivo ou pasta, mas não onde está.
4. Confira de novo o título da página e o espaço ativo antes de criar, mover, compartilhar ou excluir algo.
5. Use o controle de perfil para a segurança da conta e **Configurações** na barra lateral para as configurações do espaço de trabalho.

## Entenda a tela principal

<figure class="help-screenshot">
  <a href="/screenshots/web-app-navigation-2026-10-12.webp"><img src="/screenshots/web-app-navigation-2026-10-12.webp" alt="Painel inicial carregado do dosya com espaço de trabalho ativo, barra lateral, busca global e opções do primeiro envio." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>O espaço de trabalho ativo aparece acima da barra lateral. Um espaço vazio abre um painel inicial com opções de envio, importação e conexão. <a href="/screenshots/web-app-navigation-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

Use cada área para a tarefa correspondente:

| Área | Para que serve |
| --- | --- |
| **Painel** | Visão geral do espaço de trabalho. Um espaço vazio mostra as opções do primeiro envio e importação. Um espaço já em uso mostra armazenamento e atividades recentes. |
| **Arquivos** | Explore os arquivos e pastas já salvos na nuvem do espaço de trabalho. Renomeie, mova, visualize, baixe e organize itens se sua função permitir. |
| **Envios** | Inicie o envio de arquivos ou pastas e acompanhe o progresso. Um item pode aparecer aqui antes de terminar. Só fica disponível em Arquivos após a conclusão do envio. |
| **Compartilhado** | Consulte links e outros compartilhamentos disponíveis à sua conta. Use os controles de compartilhamento do arquivo ou pasta para criar um novo link. |
| **Vault** | Abra conteúdo criptografado do Vault. Ele tem seu próprio fluxo de desbloqueio e recuperação, separado dos arquivos comuns do espaço de trabalho. |
| **Equipe** | Confira membros, convites e funções do espaço ativo. A entrada pode ficar oculta se sua função não tiver acesso à equipe. |
| **Integrações** | Conecte importações, automações e clientes de arquivos compatíveis ao espaço ativo ou à conta. |
| **Configurações** | Gerencie os detalhes e políticas do espaço ativo que sua função permite alterar. Perfil e segurança da conta ficam no menu de perfil. |

O indicador de armazenamento no rodapé da barra lateral vale para o espaço de trabalho ativo. Ele ajuda a entender por que um envio falha em um espaço enquanto outro ainda tem lugar.

## Arquivos e Envios são diferentes

Use **Envios** para iniciar e acompanhar uma transferência. Use **Arquivos** para trabalhar com a cópia que chegou ao dosya.

Por exemplo, um arquivo grande pode aparecer na fila como aguardando, em envio ou com falha sem aparecer como arquivo concluído. Ao terminar a transferência, abra **Arquivos** e confirme nome, tamanho e destino. A barra de progresso sozinha não comprova que a cópia final na nuvem está pronta.

Veja o fluxo de trabalho completo em [Envio de arquivos e pastas](/uploading/files-and-folders).

## Troque de espaço de trabalho com segurança

1. Selecione o nome do espaço de trabalho no topo da barra lateral.
2. Confira **Seus espaços**. Uma marca indica o atual. Cada linha mostra o nome do espaço e o armazenamento disponível, quando há essa informação.
3. Selecione o espaço desejado. O dosya volta ao painel enquanto carrega os dados dele.
4. Confirme o nome do novo espaço acima da barra lateral antes de enviar, compartilhar ou abrir Configurações.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-switcher-navigation-2026-10-12.webp"><img src="/screenshots/workspace-switcher-navigation-2026-10-12.webp" alt="Seletor do dosya com dois espaços de trabalho de exemplo e marca ao lado do espaço ativo Onboarding samples." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>A marca identifica o espaço de trabalho ativo. <strong>Workspace dashboard</strong> gerencia os vínculos como membro no nível da conta. <strong>Create new workspace</strong> abre o fluxo de criação. <a href="/screenshots/workspace-switcher-navigation-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

Trocar o espaço de trabalho não move nem copia arquivos. Se um arquivo esperado sumir após a troca, volte ao espaço anterior e confira a página Arquivos antes de concluir que ele foi excluído.

## Busca e controles de perfil

Use a busca no topo para achar arquivos e pastas disponíveis à sua conta no contexto atual. A busca não revela conteúdo que sua função no espaço de trabalho ou restrição a pastas não permite acessar.

O controle de perfil no canto superior direito abre ações da conta, como perfil, segurança e sair. A entrada Configurações na barra lateral afeta o espaço de trabalho selecionado. As configurações de perfil e segurança afetam sua conta conectada. Confira em qual tela está antes de mudar nome, sessão ou política.

## Limites de navegação em telas estreitas

No navegador de um celular, abra o controle de navegação para ver os mesmos destinos principais. Em larguras intermediárias, a barra lateral pode mostrar só ícones. Use o título visível da página e o nome do espaço de trabalho ativo para confirmar onde está após abrir um link.

Pelo teclado, percorra links e botões comuns com Tab e ative-os com Enter ou Espaço. O atalho de busca aparece dentro do campo de busca nos navegadores compatíveis para computador.

## Resultado esperado

O nome do espaço de trabalho desejado continua visível. A entrada selecionada na barra lateral abre a página correspondente, e a busca só retorna itens disponíveis nesse espaço para a sua função. Envios concluídos aparecem em Arquivos. Trocar de espaço atualiza a árvore de arquivos visível sem mover dados.

## Solução de problemas

**Falta um item de menu citado neste guia.** Sua função no espaço de trabalho pode não permitir essa página. Confirme o espaço ativo e pergunte ao proprietário qual função ou restrição a pastas se aplica. Vault e Integrações também podem depender da disponibilidade na conta ou no plano.

**Os arquivos parecem ter sumido após a troca.** Leia o nome do espaço de trabalho no topo da barra lateral. A troca muda o espaço ativo, sem combinar as listas de arquivos.

**O painel está vazio.** Um espaço de trabalho novo ou vazio mostra a tela do primeiro envio de propósito. Envie uma amostra sem dados sensíveis, importe de um serviço conectado, cole uma URL compatível ou conecte um cliente.

**O envio aparece, mas o arquivo não.** Abra Envios e aguarde a conclusão ou examine o erro. Depois confira o destino correto em Arquivos.

**A busca não acha um item.** Confirme o espaço de trabalho ativo, tente o nome exato do arquivo e navegue pela pasta esperada. Membros limitados a uma pasta só veem essa pasta e o conteúdo permitido dentro dela.

**A página não termina de carregar.** Confira o [status do dosya](https://status.dosya.dev/), recarregue uma vez e teste outra página. Se persistir, contate o suporte privado com página, horário, navegador e erro visível. Não inclua senha nem link de compartilhamento privado.

## Perguntas frequentes

### Trocar de espaço de trabalho move meus arquivos?

Não. Muda o espaço de trabalho exibido no app web. Os arquivos ficam no espaço em que já estavam.

### Por que outro membro vê mais itens no menu?

O acesso às páginas segue a função do membro e as restrições a pastas. Os controles podem variar entre proprietários, administradores, leitores e membros com funções personalizadas.

### Onde gerencio minha conta em vez do espaço de trabalho?

Use o controle de perfil no canto superior direito para o perfil e a segurança da conta. Use **Configurações** na barra lateral para o espaço de trabalho ativo.

### Onde crio um link de compartilhamento?

Abra o arquivo ou pasta em **Arquivos** e use a ação de compartilhamento. Veja [Criação de um link de compartilhamento](/sharing/create-link) ou [Compartilhar uma pasta por link](/sharing/folder-link).

## Guias relacionados

- [Envio de arquivos e pastas](/uploading/files-and-folders)
- [Criação de um link de compartilhamento](/sharing/create-link)
- [Solicitações de arquivos](/sharing/file-request)
- [Convidar pessoas para um espaço de trabalho](/workspaces/invite-team)
