---
{
  "articleId": "hc-create-folder",
  "locale": "pt-br",
  "revision": 1,
  "title": "Criar uma pasta no espaço de trabalho certo",
  "summary": "Crie uma pasta ou um caminho aninhado no espaço de trabalho certo do dosya, respeitando os limites de nome e evitando locais bloqueados, ocultos ou fora do acesso permitido.",
  "category": "files",
  "articleSlug": "create-folder",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente com base em apps/web/src/pages/files.tsx, apps/mobile/src/files/mutations.ts, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/index.ts e packages/shared/src/validation/policy.ts. O comportamento em produção não foi testado nesta atualização da documentação. Verificação pontual do código em 2026-10-23: conferido handleCreateFolder em apps/web/src/pages/files.tsx. O sucesso atualiza a listagem atual, sem navegar automaticamente até a pasta final. A inclusão em grupos usa o ID da pasta final retornada, mesmo em caminhos aninhados. Confirmada a criação aninhada em apps/api/src/pages/api/folders/index.ts. Mantida a data original de revisão do artigo completo. Nenhuma ação em produção.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "criar pasta",
    "gerenciamento de pastas",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 7,
  "sourceHash": "a53654e2124088e061e5ce60de52fbdab9087e2511b34ee4391278ecdbe667f8"
}
---
**Criar nova pasta** permite criar uma pasta ou vários níveis aninhados em uma requisição. O espaço de trabalho ativo e a pasta atual definem onde o primeiro segmento ausente será inserido.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/create-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/create-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/create-folder-workflow-map-2026-10-14.webp" alt="Janela Create new folder do dosya com o caminho aninhado Projects Q2 Designs abaixo do caminho de navegação atual." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O campo de criação interpreta o texto separado por barras como um caminho e insere apenas os segmentos que ainda não existem. <a class="workflow-map-full" href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/create-folder-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Antes de começar

- Selecione o espaço de trabalho desejado e abra a pasta pai. Se um membro com acesso restrito a uma pasta criar algo na raiz, a criação será redirecionada à sua pasta de acesso restrito.
- Sua função precisa de `create_folders`. Caso contrário, **Nova pasta** fica oculta na web e no celular, ou a API retorna **You don’t have permission to create folders**.
- O caminho completo digitado tem limite de 500 caracteres. Cada segmento mantido tem limite de 100 caracteres e não pode ser `.`, `..` nem conter caracteres de controle. Partes vazias entre separadores são ignoradas.
- Tanto `/` quanto `\` separam níveis. Por exemplo, `Projects/Q2/Designs` cria até três pastas aninhadas.

## Etapas

1. Em **Arquivos**, confira o seletor de espaço de trabalho e o caminho de navegação. Escolha **Nova pasta**.
2. Em **Criar nova pasta**, digite um nome ou caminho aninhado. Na web, o exemplo no campo é **Ex.: Recursos da marca ou Projetos/Q2/Designs**.
3. Pressione **Criar** ou Enter. O dosya percorre o caminho a partir da pasta pai atual, reutiliza os segmentos existentes não excluídos e cria cada segmento ausente.
4. Aguarde **Pasta criada**. Na visualização de um grupo, a criação começa na raiz do espaço de trabalho. A pasta final retornada é adicionada ao grupo se a requisição separada posterior der certo. Em um caminho aninhado, essa pasta pode estar vários níveis abaixo da raiz.
5. Abra a pasta final retornada e confira seu caminho de navegação. Em um caminho aninhado, confira cada nível intermediário uma vez.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Hierarquia de pastas do dosya para conferir a pasta pai e os níveis aninhados após a criação." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>O caminho de navegação e a árvore confirmam onde começou o primeiro segmento do caminho e qual pasta final foi retornada. <a href="/screenshots/move-file-picker-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

A pasta final existe dentro da pasta pai solicitada. Abra-a seguindo a hierarquia. Os segmentos existentes e seu conteúdo permanecem inalterados. As novas pastas intermediárias contêm as subpastas solicitadas, mas a nova pasta final ainda não tem arquivos. Repetir a requisição para o mesmo caminho completo pode dar certo com `created_count: 0` e retornar a pasta final existente, sem criar uma duplicata.

## Solução de problemas

- **“Path too long (max 500 chars).”** Encurte o caminho aninhado completo, incluindo os separadores.
- **“Folder name ‘…’ is too long (max 100 chars)” ou “Folder name ‘…’ contains invalid characters.”** Corrija o segmento indicado e envie novamente.
- **“Parent folder not found.”** A pasta pai exibida foi excluída ou ficou indisponível. Volte a uma pasta ainda existente pelo caminho de navegação e reabra a janela.
- **Aparece uma solicitação de desbloqueio ou recusa `folder_locked`.** Destrave a cadeia de pastas pai. Não é possível criar conteúdo em uma pasta com bloqueio completo sem um estado de desbloqueio válido.
- **A pasta existe, mas não aparece no grupo.** A criação deu certo, mesmo que a requisição separada de inclusão no grupo tenha falhado. Siga o caminho criado desde a raiz do espaço de trabalho até a pasta final retornada. Adicione essa pasta ao grupo novamente.

## Guias relacionados

- [Organizar arquivos](/files/organize-files)
- [Mover e renomear arquivos](/files/move-and-rename)
