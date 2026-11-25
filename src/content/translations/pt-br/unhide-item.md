---
{
  "articleId": "hc-unhide-item",
  "locale": "pt-br",
  "revision": 2,
  "title": "Tornar um item oculto visível de novo",
  "summary": "Escolha Visível para um arquivo ou pasta oculto, preserve outros controles de acesso e teste se uma regra ancestral ainda oculta o item dos membros.",
  "category": "files",
  "articleSlug": "unhide-item",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado em 2026-10-14 em apps/web/src/pages/files.tsx, apps/web/src/components/hide-modal.tsx, apps/api/src/pages/api/files/[id]/hide.ts, apps/api/src/pages/api/folders/[id]/hide.ts, apps/api/src/lib/hidden/decide.ts, apps/api/src/lib/hidden/rest-gate.ts e apps/api/src/lib/repo/types.ts. Verificados rótulos Reexibir/Visível/Aplicar, permissão hide_files, erros e mensagens de sucesso exatos, remoção atômica de regras, limite de 200 alvos, visibilidade privilegiada e ocultação por ancestrais. Só código local e testes específicos. Nenhuma regra de visibilidade de produção foi alterada.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "reexibir item",
    "proteção de arquivos e pastas",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "349ab1cce50d273cc527dc44b6b838ed4d404e0f5bb0e9e6de8a86e40ca027e0"
}
---
Reexibir remove o modo oculto e as regras de público do próprio item selecionado. Não torna alguém membro do espaço de trabalho, não amplia a subárvore de um membro restrito a uma pasta, não remove bloqueios nem anula um ancestral oculto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unhide-item-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/unhide-item-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/unhide-item-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho para reexibir: menu do item, Visible, botão Apply e teste separado de visibilidade com o membro afetado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Remova a regra de ocultação do próprio item com **Visible**. Depois confira o resultado efetivo com uma conta que estava realmente excluída. <a class="workflow-map-full" href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unhide-item-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Entre com uma função que inclua **Ocultar arquivos e pastas**. Essa permissão também dá visibilidade privilegiada: quem a tem vê itens ocultos que membros comuns não veem.
2. Em **Arquivos**, clique com o botão direito no arquivo ou pasta oculto e escolha **Reexibir**. O título do diálogo continua **Ocultar arquivo** ou **Ocultar pasta**, pois o mesmo editor de visibilidade faz as duas ações.
3. Confira a opção ativa antes de mudá-la: **Oculto para todos**, **Oculto para pessoas específicas** ou **Oculto para funções específicas**. As variantes por usuário e função mostram os alvos atuais.
4. Selecione **Visível**, cuja descrição é **Todos podem ver**, e escolha **Aplicar**. O servidor grava `hidden_mode: none`, remove o indicador de oculto, apaga os registros de quem definiu a ocultação e quando e remove as regras de alvo armazenadas do item na mesma operação.
5. Aguarde a mensagem de sucesso. A interface web atual diz **Arquivo reexibido** e **Este arquivo está visível para todos.**, mesmo quando o alvo é uma pasta. Isso confirma a mudança de visibilidade, não de tipo de item.
6. Atualize a pasta do item usando a conta do membro antes afetado. Confirme se a linha só aparece caso ele também tenha o acesso normal permitido pelo espaço de trabalho, pela função e pela pasta.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Referência de proteção do dosya para distinguir regras de visibilidade dos controles separados Unlocked, View only e Password." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Visibilidade e modos de bloqueio são independentes. Reexibir um item mantém qualquer proteção **View only** ou **Password**. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

Se a linha continuar ausente, inspecione cada pasta superior. Uma regra de ocultação em qualquer ancestral ainda filtra o descendente, mesmo após seu próprio modo virar **Visível**. Confirme também se o membro de teste não está restrito a outra pasta raiz e se sua função inclui **Acessar arquivos**.

A API retorna `You don't have permission to hide files` para arquivos ou `You don't have permission to hide folders` para pastas se faltar **Ocultar arquivos e pastas**. Um alvo oculto para o solicitante é informado de propósito como `File not found` ou `Folder not found` antes de revelar a permissão. `Access denied` significa que a conta não é membro do espaço de trabalho.

Ao editar uma regra direcionada em vez de removê-la, a interface exige ao menos um usuário ou função e desativa a ocultação de você mesmo ou da sua função. As mensagens da API são `You must select at least one user` e `You must select at least one role`. O repositório mantém no máximo 200 alvos. Esses limites importam ao restringir o público de uma regra em vez de tornar o item totalmente visível.

Você pode reverter a reexibição aplicando um novo modo oculto. Porém, a visibilidade aumenta para todo membro já autorizado que a regra removida excluía. Confirme o público desejado antes de selecionar **Aplicar**, especialmente em uma pasta cujos descendentes herdam sua visibilidade.

## Resultado esperado

O item escolhido não tem regra direta de ocultação, os antigos alvos de público foram removidos e os membros elegíveis podem listá-lo após atualizar a tela. Qualquer regra superior de ocultação, bloqueio, limite de participação ou restrição por função continua controlando o acesso.

## Guias relacionados

- [Bloquear e ocultar arquivos](/files/lock-and-hide)
- [Políticas do espaço de trabalho](/workspaces/policies)
