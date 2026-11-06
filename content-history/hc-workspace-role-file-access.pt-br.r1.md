---
{
  "articleId": "hc-workspace-role-file-access",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conceda acesso a arquivos em uma função personalizada",
  "summary": "Configure permissões de arquivos, pastas e páginas em uma função personalizada. Teste navegação, envio, download, renomeação e exclusão sem conceder acesso além do necessário.",
  "category": "workspaces",
  "articleSlug": "workspace-role-file-access",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/pages/role-create.tsx, apps/api/src/lib/permissions.ts, apps/web/src/hooks/use-files-listing.ts, packages/test-harness/tests/files.int.test.ts e packages/test-harness/tests/folders-crud.int.test.ts. Nenhuma função em produção foi alterada.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "acesso a arquivos por função no espaço de trabalho",
    "funções personalizadas do espaço de trabalho",
    "ajuda do dosya",
    "armazenamento na nuvem para equipes"
  ],
  "sourceRevision": 5,
  "sourceHash": "7fd63c9b6e5d00a380a55d8add2f2a1e8c9677271d6acc0f377c8616763a727b"
}
---
O acesso a arquivos combina permissões de entrada em páginas e de ações. **Acessar arquivos** abre a navegação de arquivos, sem permitir automaticamente enviar, baixar, renomear, criar pastas ou excluir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-role-file-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" alt="Mapa da função em quatro etapas: acesso a páginas, operações distintas de arquivos e pastas, exclusão de itens próprios ou quaisquer e teste de uma ação não permitida." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Conceda explicitamente acesso à página de arquivos e a cada operação necessária. Teste os limites de ações destrutivas com conteúdo descartável. <a class="workflow-map-full" href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Quem edita precisa de **Gerenciar funções** e só pode ativar permissões que já tem.
- Use um membro de teste e uma árvore de arquivos descartável. Pastas de acesso restrito, itens ocultos, bloqueios e condições da função continuam valendo.
- Ao configurar a função, diferencie **Excluir os próprios arquivos** de **Excluir qualquer arquivo**.

## Etapas

1. Abra a função personalizada em **Editar função personalizada** e role até **Arquivos**, **Pastas** e **Acesso às páginas**.
2. Ative **Acessar arquivos** se o membro precisar navegar pela página de arquivos.
3. Escolha entre **Enviar arquivos**, **Baixar arquivos**, **Renomear arquivos**, **Criar pastas** e **Renomear pastas** conforme a tarefa.
4. Ative **Excluir os próprios arquivos** apenas para conteúdo criado pelo próprio membro ou **Excluir qualquer arquivo** apenas para quem tiver a responsabilidade e a confiança necessárias para limpar arquivos.
5. Selecione **Salvar alterações**, aguarde **Função atualizada** e recarregue a sessão do membro de teste depois que o cache refletir a mudança.
6. Teste a navegação e cada operação desejada. Tente uma ação não concedida em conteúdo descartável para confirmar a recusa.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Referência para conceder acesso a arquivos em uma função personalizada: editor de funções da dosya com permissões do espaço de trabalho antes da atribuição." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referência para conceder acesso a arquivos em uma função personalizada: editor de funções da dosya com permissões do espaço de trabalho antes da atribuição. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Controles independentes

**Acessar envios** controla a página de envios separadamente. **Bloquear arquivos e pastas** e **Ocultar arquivos e pastas** são permissões administrativas, não incluídas na navegação de arquivos. O acesso por protocolo também exige **Usar WebDAV**, **Usar o gateway S3** ou **Acesso SFTP**.

Editar uma função compartilhada afeta todos os membros que a têm. Remover uma permissão não desfaz envios, renomeações, compartilhamentos ou movimentações para a lixeira já realizados.

## Resultado esperado

O membro só pode entrar nas páginas previstas e realizar exatamente as operações de arquivos e pastas selecionadas. Os controles destrutivos ou administrativos continuam ausentes ou com acesso negado.

## Solução de problemas

**Arquivos está indisponível.** Ative **Acessar arquivos**, além das permissões de ações necessárias.

**Envio recusado apesar de Enviar arquivos.** Confira **Acessar envios** para a página web, a cota do espaço de trabalho, a política de arquivos, os limites da função e a restrição a pastas.

**Excluir só funciona em alguns itens.** **Excluir os próprios arquivos** vale para quem os enviou. Use **Excluir qualquer arquivo** só se precisar ampliar a permissão de exclusão.

## Guias relacionados

- [Entenda as funções](/workspaces/roles)
- [Altere a função de um membro](/workspaces/workspace-change-role)
