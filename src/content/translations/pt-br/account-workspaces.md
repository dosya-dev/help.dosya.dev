---
{
  "articleId": "hc-account-workspaces",
  "locale": "pt-br",
  "revision": 1,
  "title": "Revisar todos os espaços de trabalho da sua conta",
  "summary": "Confira Meus espaços de trabalho, identifique seus vínculos e funções e use o seletor de espaços de trabalho para inspecionar arquivos ou configurações.",
  "category": "account",
  "articleSlug": "manage-workspaces",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/web/src/pages/profile/workspaces.tsx, apps/web/src/lib/workspace-dashboard.ts, apps/api/src/pages/api/workspaces/index.ts e apps/api/src/lib/workspace/member-workspaces.ts. A revisão foi local, sem requisições à produção, ao banco de dados ou a provedores.",
  "related": [
    "hc-switch-workspaces",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "espaços de trabalho da conta",
    "participação em espaços de trabalho",
    "função no espaço de trabalho",
    "espaços de trabalho de armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "701035c0ebbbf68e69629588d3b3eb51795c377aa8d97a296ae2ee692039fed6"
}
---
A página **Meus espaços de trabalho** do perfil lista sua participação em toda a conta. Ela mostra todos os espaços de trabalho acessíveis que não estão em exclusão, inclusive os de outras pessoas. A página não muda o espaço de trabalho ativo nem permite abrir os espaços de trabalho listados.

Cada entrada mostra o nome e o ícone do espaço de trabalho, a data de entrada em formato relativo e um selo de função. Os selos padrão são **Proprietário**, **Administrador**, **Membro** e **Leitor**. Uma função definida no espaço aparece como **Função própria**, pois a lista não recebe o nome da função personalizada.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-workspaces-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/manage-workspaces-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" alt="Revisão dos espaços de trabalho da conta, com nomes e selos de função antes de alternar para inspecionar um deles." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira primeiro a linha do vínculo. Depois, use o seletor de espaços de trabalho para inspecionar os arquivos ou as configurações desse espaço. <a class="workflow-map-full" href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-workspaces-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Perfil** e selecione **Meus espaços de trabalho**. Na versão web com largura de celular, abra primeiro **Perfil** e escolha a linha **Meus espaços de trabalho**.
2. Confira se o nome e o ícone correspondem ao espaço de trabalho de que você espera participar. A lista é ordenada pela data de criação dos espaços, não pelos acessos mais recentes.
3. Leia o selo de função. **Proprietário** controla a propriedade. **Administrador**, **Membro** e **Leitor** têm permissões diferentes. Para **Função própria**, confira o nome exato nas configurações da equipe do espaço de trabalho.
4. Anote o horário em **Entrada:** se estiver investigando um vínculo desconhecido.
5. Para inspecionar o conteúdo, use o seletor principal de espaços de trabalho e escolha o mesmo espaço. Confirme o nome de novo antes de alterar arquivos, membros, regras de armazenamento ou configurações de compartilhamento.
6. Para sair de um espaço de trabalho ou excluí-lo, use a ação correspondente disponível. A lista do perfil é somente leitura.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Área de perfil do dosya que dá acesso à lista My workspaces dos vínculos da conta." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A navegação do perfil leva a <strong>My workspaces</strong>, que lista os vínculos da conta sem mudar o espaço de trabalho atual. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que a lista inclui

O servidor exclui da lista espaços cujo estado de conteúdo já é **deleting**. Sessões comuns do navegador e do app para celular recebem todos os vínculos do usuário atual. Uma chave de API restrita a um espaço recebe apenas esse espaço, mas usar uma chave de API não é o fluxo de trabalho normal do perfil.

Participar de espaços de trabalho de outras pessoas não conta para o limite de criação do plano Free. O limite se aplica aos espaços de que a conta é proprietária: no máximo **3**. Por isso, esta página pode mostrar mais de três vínculos.

## Solução de problemas

Se aparecer **Nenhum espaço de trabalho**, confirme o e-mail no cabeçalho do perfil e atualize a página. Se faltar um espaço de trabalho, talvez você não faça mais parte dele ou ele esteja em exclusão. Se o selo mostrar **Função própria**, abra a página da equipe desse espaço para conferir o nome da função e suas permissões.

Se não reconhecer um vínculo, evite alterar o conteúdo até identificar o proprietário e o convite. Ao relatar o problema, informe a data de entrada e o nome do espaço de trabalho.

## Resultado esperado

Você identifica cada espaço de trabalho listado, entende a função exibida e só alterna para o espaço desejado quando precisa inspecioná-lo mais de perto.

## Guias relacionados

- [Alternar entre espaços de trabalho](/account/switch-workspaces)
- [Sair de um espaço de trabalho ou excluí-lo](/workspaces/member-removal)
