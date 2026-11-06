---
{
  "articleId": "hc-rename-folder",
  "locale": "pt-br",
  "revision": 1,
  "title": "Renomear uma pasta sem perder o conteúdo",
  "summary": "Renomeie uma pasta do dosya sem mover nem reenviar seu conteúdo, seguindo os limites de nome e resolvendo conflitos de nome na mesma pasta ou problemas de permissão.",
  "category": "files",
  "articleSlug": "rename-folder",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente com base em apps/web/src/pages/files.tsx, apps/mobile/src/files/mutations.ts, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/[id]/rename.ts, packages/shared/src/validation/policy.ts e testes de conflito de renomeação. O comportamento em produção não foi testado nesta atualização da documentação.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "renomear pasta",
    "gerenciamento de pastas",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "47f2ec9de66b02a2d2d2779163851f64e174d1844004d321e8529a5292b7c4da"
}
---
Renomear altera o nome de uma pasta dentro da mesma pasta superior. O ID, os descendentes, os bytes dos arquivos e o uso do espaço de trabalho não mudam.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rename-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rename-folder-workflow-map-2026-10-14.webp" alt="Diálogo Rename do dosya alterando o nome de uma pasta, com a pasta superior e a árvore interna intactas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>A renomeação grava outro nome no mesmo registro da pasta e atualiza as listagens por caminho da pasta superior. <a class="workflow-map-full" href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-folder-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- A função atual precisa de `rename_folders`. A web e os apps para celular e computador ocultam **Renomear** sem essa permissão.
- O nome da pasta é um segmento de caminho de 1 a 100 caracteres, descontados os espaços nas pontas. `/`, `\`, caracteres de controle, `.` e `..` são inválidos.
- Veja se há uma pasta não excluída com o nome proposto na mesma pasta superior. O servidor recusa conflitos em vez de mesclar pastas.
- Uma pasta dentro de um backup bloqueado do WordPress, ou que contenha um vínculo de backup protegido, só pode ser renomeada quando o bloqueio desse backup permitir.

## Passos

1. Abra o menu de contexto ou de ações da pasta e escolha **Renomear**.
2. Na janela **Renomear**, troque o nome. Não insira um caminho aninhado. Use **Mover para...** para mudar a pasta superior.
3. Pressione **Renomear** ou Enter.
4. Aguarde **Renomeado** ou **Renomeação concluída: pasta.**
5. Atualize a pasta superior e abra a pasta renomeada.
6. Confira o caminho de navegação e um arquivo interno para confirmar que a árvore interna continua acessível.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Árvore de pastas do dosya com a pasta renomeada no mesmo local da pasta superior." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>A pasta renomeada fica no mesmo nível da árvore. Só seu segmento de caminho muda para a sincronização e os clientes de protocolos. <a href="/screenshots/move-file-picker-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A pasta com o mesmo ID aparece sob a mesma pasta superior, com o novo nome. Subpastas e arquivos não são regravados. O compartilhamento por ID continua apontando para a mesma pasta. WebDAV, S3, sincronização no computador e favoritos locais que usam o caminho antigo precisam passar a usar o novo caminho.

## Solução de problemas

- **“Name is required.”** Insira ao menos um caractere que não seja espaço.
- **“Name too long (max 100).”** Encurte o nome. O limite conta os caracteres após remover os espaços nas pontas.
- **“Name contains invalid characters.”** Remova separadores e caracteres de controle. Não use `.` ou `..` como nome.
- **“A folder with this name already exists in this folder.”** Escolha um nome único na mesma pasta superior. A requisição recusada mantém o nome e o conteúdo originais.
- **“You don’t have permission to rename folders.”** Peça a um administrador do espaço de trabalho a permissão `rename_folders`.
- **O nome antigo continua em outro dispositivo.** Atualize o diretório ou aguarde a próxima cópia instantânea de sincronização desse cliente. Não crie uma segunda pasta enquanto a listagem estiver desatualizada.

## Guias relacionados

- [Organizar arquivos](/files/organize-files)
- [Mover e renomear arquivos](/files/move-and-rename)
