---
{
  "articleId": "hc-share-file-bundle",
  "locale": "pt-br",
  "revision": 1,
  "title": "Compartilhe vários arquivos com um link",
  "summary": "Selecione até 100 arquivos no mesmo espaço de trabalho, crie uma URL para o conjunto no app web e confira se a página do destinatário mostra exatamente os arquivos desejados.",
  "category": "sharing",
  "articleSlug": "share-file-bundle",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Conferido localmente no código em 2026-10-14 com apps/web/src/pages/files.tsx, apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/lock-gate.ts e apps/api/src/lib/share/access.bundle-lock.unit.test.ts. Nenhum conjunto foi criado em produção.",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "compartilhar conjunto de arquivos",
    "vários arquivos em um link",
    "conjunto de arquivos na nuvem",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "a17eef17d46eeb6b4b254b3293ec3c5b123282e8512534e5df7f0e1678cbc57a"
}
---
Um conjunto reúne os arquivos selecionados em uma URL, com uma política de acesso. Crie o conjunto pela página Arquivos do app web do dosya quando for difícil gerenciar links separados. No celular, a tela de criação atual aceita um arquivo ou uma pasta. Criar um conjunto de vários arquivos é uma tarefa do app web.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-file-bundle-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-file-bundle-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" alt="Fluxo de conjunto no app web: seleção de vários arquivos, um diálogo Share e página do destinatário com o conjunto selecionado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira toda a seleção antes de gerar o único endereço que dará acesso aos arquivos juntos. <a class="workflow-map-full" href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-file-bundle-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Regras dos conjuntos

Um conjunto contém de 1 a 100 arquivos distintos e ativos do mesmo espaço de trabalho. Não pode misturar arquivos e pastas nem incluir arquivos fora da subárvore atribuída ao membro. A barra de Arquivos impede a seleção mista. A API também recusa arquivos de outro espaço de trabalho com **All files must be in the same workspace** e arquivos ausentes, repetidos, excluídos ou ocultos com **Some files were not found**.

O remetente precisa da permissão **Criar links de compartilhamento**. A política do espaço de trabalho pode desativar a criação de links, exigir senha de oito caracteres ou reduzir a validade. Um criador no plano grátis pode ter cinco links ativos e recebe validade máxima de sete dias, mesmo se pedir mais no seletor.

## Etapas

1. No app web, abra **Arquivos** no espaço de trabalho com todos os itens.
2. Selecione só os arquivos desta entrega. Desmarque todas as pastas. Uma pasta precisa de seu próprio link de pasta.
3. Use a ação em lote **Compartilhar**. O diálogo deve identificar o item como **N files · one link for all of them**.
4. Escolha **Por link** para uma URL que você mesmo entregará ou **Por e-mail** para informar até 50 destinatários.
5. Defina **Validade** e uma senha, se quiser. Para restringir o acesso a destinatários específicos, ative **Só essas pessoas podem abrir.** na aba de email.
6. Confira a quantidade selecionada antes de enviar. Escolha **Gerar link** ou **Enviar**.
7. Para um conjunto só por link, copie o endereço de **Link criado**. Na entrega por email, aguarde **Shared with N recipients.** ou o aviso de entrega parcial.
8. Abra a URL do conjunto num navegador sem login e compare cada nome de arquivo mostrado com a seleção da etapa 2.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Tela de atividades de link de vários arquivos com totais de acessos e downloads e lista de eventos de acesso ao conjunto." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Um conjunto é registrado como um compartilhamento. A atividade do link abrange o acesso à entrega combinada. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que muda após criar o conjunto

Os arquivos do conjunto ficam definidos ao criar a URL. Selecionar outro arquivo depois não o adiciona. O registro também mantém o primeiro arquivo no campo legado `file_id`. Se esse primeiro arquivo receber bloqueio completo, a etapa de acesso recusa todo o conjunto com **This content has been locked by its owner**. Se um arquivo posterior da lista receber bloqueio completo, ele sai individualmente da lista do destinatário. Uma requisição direta para esse arquivo retorna **File not found or has been deleted**. Nenhum caso muda o endereço do link. O email e as notificações ainda descrevem a entrega original pela quantidade total de arquivos.

Se nenhum arquivo for informado na requisição, o dosya retorna **file_ids array is required**. Selecionar 101 ou mais gera **Maximum 100 files per share link**. Essas recusas não criam o conjunto. Se o envio de todos os emails falhar após criar o conjunto, a API informa **Could not send email**. O registro do link pode já existir. Confira **Compartilhado** antes de tentar de novo.

## Resultado esperado

Uma URL ativa abre a página do destinatário com o conjunto conferido e as regras de validade, senha e destinatários escolhidas. Compartilhado registra a entrega como um link de conjunto, não um link por arquivo.

## Guias relacionados

- [Crie um link](/sharing/create-link)
- [Veja a atividade do link](/sharing/link-activity)
