---
{
  "articleId": "hc-request-edit-instructions",
  "locale": "pt-br",
  "revision": 1,
  "title": "Edite instruções da solicitação de arquivos",
  "summary": "Edite o título e a mensagem ao remetente nos apps compatíveis, entenda as regras de permissão e confira o que muda para quem já foi convidado à solicitação de arquivos.",
  "category": "sharing",
  "articleSlug": "request-edit-instructions",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Conferido com apps/web/src/components/file-request-edit-dialog.tsx, apps/desktop/src/renderer/pages/FileRequestsPage.tsx, apps/mobile/app/file-requests/[id].tsx, apps/api/src/pages/api/file-requests/[id].ts e apps/api/src/lib/access/manage-own.ts. O comportamento em produção não foi testado.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "editar instruções da solicitação",
    "controles do proprietário da solicitação de arquivos",
    "ajuda do dosya",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "b801e24ddb342385925f82dd531016423db08eb19f514a2eb9190beb681ad5c1"
}
---
O **Título** da solicitação identifica a coleta para quem envia. **Mensagem (opcional)** traz orientações, como regra de nomes ou prazo. Atualizar qualquer campo muda a página pública após recarregar. Não substitui o link, não move arquivos nem envia um e-mail revisado a quem foi convidado antes.

<figure class="help-screenshot"><a href="/screenshots/request-edit-instructions-help-workflow-2026-10-14.webp"><img src="/screenshots/request-edit-instructions-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas: abrir uma solicitação de arquivos, mudar título ou mensagem, salvar e conferir a página de quem envia." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Siga o caminho do proprietário da lista de solicitações até o texto atual para quem envia, sem mudar o destino ou o link de acesso. <a href="/screenshots/request-edit-instructions-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Quem pode editar o texto

Um Proprietário ou um Administrador normalmente gerencia todas as solicitações do espaço de trabalho. Um Membro edita as que criou se a função incluir **View own shares**. Um Leitor, por padrão, não pode gerenciar nem os próprios compartilhamentos nem os de outras pessoas. Quem tem uma função personalizada com **View all shares** pode gerenciar qualquer solicitação. **View own shares** limita a pessoa às que criou.

Alterar só o título ou a mensagem não exige a permissão **Enviar arquivos**. Alterar a validade, a senha, o destino, a extensão ou os limites de tamanho e quantidade de arquivos exige essa permissão adicional. Os endpoints não exigem um plano pago para alterar esses textos. As permissões do espaço de trabalho decidem o acesso.

Use o app web, para computador ou para celular. Na web, o comando é **Editar**. No computador e no celular, esses campos ficam em **Editar título e mensagem**.

## Etapas

1. Abra **Solicitações de arquivos** no espaço de trabalho proprietário da solicitação.
2. Na web, encontre a solicitação e escolha **Editar**. No computador ou celular, abra os detalhes e escolha **Editar título e mensagem**.
3. Altere **Título** ou **Mensagem (opcional)**. Espaços no começo e no fim são removidos ao salvar. Deixar um campo vazio limpa seu valor.
4. Selecione **Salvar alterações** na web ou a ação de salvar correspondente no cliente nativo. A web confirma com **Solicitação atualizada** e **Suas alterações foram salvas.**
5. Abra o link existente numa janela privada e recarregue. Confira o título e a mensagem como quem envia os veria.
6. Se os destinatários precisarem do novo texto na caixa de entrada, reenvie os convites separadamente. Só salvar esses campos não envia e-mail.

<figure class="help-screenshot"><a href="/screenshots/file-request-overview-2026-10-13.webp"><img src="/screenshots/file-request-overview-2026-10-13.webp" alt="Visão geral de File requests com o controle Edit para abrir o formulário de título e mensagem de uma solicitação." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A visão geral mantém **Edit** ao lado da solicitação selecionada. Confira o título da linha antes de abrir o formulário para não alterar outra solicitação ativa. <a href="/screenshots/file-request-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que muda para quem envia

O próximo carregamento da página pública mostra o título e a mensagem atuais. Um convite já entregue mantém o texto daquele e-mail, mas o link abre a página atualizada. Não mudam o token da solicitação, o token personalizado do destinatário, a senha, a validade, as extensões aceitas, o tamanho máximo, a quantidade máxima de arquivos e a pasta de recebimento.

Editar o texto não renomeia nem move arquivos. Registros de envios e estados dos destinatários também ficam intactos. Limpar a mensagem só remove o parágrafo opcional da página pública.

## Resultado esperado

O proprietário vê o texto salvo ao reabrir o formulário de edição. Quem envia vê o mesmo texto atual após atualizar a solicitação pública. Convites existentes não são reemitidos, e arquivos já recebidos ficam onde foram armazenados.

## Solução de problemas

**Você vê “You don't have permission to change this file request.”** Confira se criou a solicitação e tem **View own shares**, ou peça a alguém com a permissão **View all shares** para editar. Obter só **Enviar arquivos** não concede gerenciamento de solicitações.

**Não é possível abrir a solicitação.** A tela web de detalhes informa **Esta solicitação de arquivos não existe ou você não tem acesso a ela.** Confira o espaço de trabalho e a conta. Peça a um Administrador para verificar se a solicitação ainda existe e está no seu escopo de pastas.

**Um destinatário ainda vê o texto antigo.** Peça que recarregue o link público. Se estiver lendo a mensagem antiga do próprio convite, use **Destinatários** e **Reenviar** após conferir o novo texto.

**Você precisa alterar destino ou limites.** Use a caixa **Editar solicitação** na web com a permissão **Enviar arquivos**. Essas configurações mudam o comportamento dos envios e devem ser conferidas separadamente.

## Guias relacionados

- [Crie uma solicitação de arquivos](/sharing/file-request)
- [Gerencie uma solicitação de arquivos](/sharing/manage-file-request)
