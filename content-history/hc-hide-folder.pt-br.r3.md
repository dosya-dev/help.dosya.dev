---
{
  "articleId": "hc-hide-folder",
  "locale": "pt-br",
  "revision": 3,
  "title": "Ocultar uma pasta para funções selecionadas",
  "summary": "Oculte uma pasta de todos, usuários ou funções selecionados. Entenda a visibilidade herdada, verificações de permissão, limites de alvos e recuperação.",
  "category": "files",
  "articleSlug": "hide-folder",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14 em apps/web/src/components/hide-modal.tsx, apps/api/src/pages/api/folders/[id]/hide.ts, apps/api/src/lib/hidden/decide.ts e apps/api/src/lib/hidden/rest-gate.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "ocultar pasta",
    "proteção de arquivos e pastas",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "8dc162bded539959b803e96ba2c7e150bb61a7b114360192e8fde761801b281d"
}
---
Ocultar muda quem pode encontrar uma pasta e seus descendentes. É uma ação separada do bloqueio: não cria senha, e quem não é afetado pela ocultação continua podendo usar a pasta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/hide-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/hide-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/hide-folder-workflow-map-2026-10-14.webp" alt="Mapa de quatro passos no tema claro com Hide folder, seletor de função, verificação de membro e ações de atualização." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa do fluxo de trabalho mostra a ação Hide folder, escolha de função, teste com membro autorizado e reabertura da visualização após a mudança. <a class="workflow-map-full" href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/hide-folder-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Modos disponíveis**

O diálogo **Ocultar pasta** oferece **Visível**, **Oculto para todos**, **Oculto para pessoas específicas** e **Oculto para funções específicas**. Modos direcionados aceitam até 200 usuários ou funções. A opção correspondente ao seu próprio usuário ou à sua função fica desativada para impedir que você oculte a pasta da sua identidade atual. É necessária a permissão **Ocultar arquivos e pastas**. Caso contrário, a API retorna **You don't have permission to hide folders**.

## Passos

1. Em **Arquivos**, confirme o caminho exato da pasta e liste as pessoas ou funções que devem perder a visibilidade. Lembre que os descendentes herdam a regra.
2. Abra o menu da pasta e escolha a ação de ocultar. Selecione o modo de menor alcance que atenda à necessidade.
3. Em um modo direcionado, selecione ao menos um usuário ou função. Sem seleção, o formulário web mostra **É necessário selecionar pelo menos um usuário.** ou **É necessário selecionar pelo menos uma função.** A API pode responder **You must select at least one user** ou **You must select at least one role**.
4. Escolha **Aplicar**. A mensagem de sucesso atual usa **Arquivo oculto** e **Este arquivo está oculto.** mesmo se o alvo for uma pasta.
5. Entre como um membro afetado e um não afetado. Atualize **Arquivos**, a pesquisa, os resultados do mapa e a navegação direta à pasta para conferir ambos os resultados.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Diálogo de bloqueio do dosya com Unlocked, View only e Password, separado da ocultação." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>O diálogo de bloqueio da imagem ilustra outro controle de proteção. Ocultar muda quem encontra o conteúdo. As opções de bloqueio visíveis controlam o uso do conteúdo acessível. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Visibilidade e recuperação**

Membros afetados podem ver **Folder not found** em vez de uma explicação, para a interface não revelar um nome oculto. Pessoas com o privilégio de gerenciar itens ocultos ainda veem conteúdo protegido. Modos de bloqueio, raízes atribuídas e funções do espaço de trabalho continuam valendo de forma independente para quem ainda pode vê-lo.

Ocultar é reversível. Para que o conteúdo possa ser encontrado de novo, reabra o diálogo como gestor autorizado, escolha **Visível**, aplique e peça ao membro que atualize a tela. A ação não move conteúdo para a lixeira nem apaga bytes. Uma regra ampla demais pode retirar uma subárvore inteira das listas e da navegação dos membros afetados imediatamente.

## Resultado esperado

A pasta e os descendentes desaparecem só para o público escolhido, continuam visíveis a usuários autorizados e voltam após mudar o modo para Visível e atualizar os clientes.

## Guias relacionados

- [Bloquear e ocultar arquivos](/files/lock-and-hide)
- [Políticas do espaço de trabalho](/workspaces/policies)
