---
{
  "articleId": "hc-api-list-files",
  "locale": "pt-br",
  "revision": 2,
  "title": "Liste pastas e arquivos com a API REST",
  "summary": "Use GET /api/files com uma chave de leitura, percorra páginas de um espaço de trabalho ou pasta e interprete falhas de acesso, bloqueio, conteúdo oculto e escopo.",
  "category": "developers",
  "articleSlug": "api-list-files",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Código-fonte revisado em 2026-10-14. Parâmetros de consulta, limites de paginação, campos de resposta, ordenação, controles de espaço de trabalho e pasta, conteúdo oculto, pastas bloqueadas, permissão de função e escopo REST verificados em apps/api/src/pages/api/files/index.ts, apps/api/src/lib/listing/folder-listing-core.ts, apps/api/src/lib/paging.ts, apps/api/src/lib/list-sort.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.unit.test.ts, apps/api/src/pages/api/files/index.homes.unit.test.ts, apps/api/src/pages/api/files/index.hidden-parent.unit.test.ts e apps/api/src/pages/api/files/index.folder-lock-ancestor.unit.test.ts. Evidências apenas do repositório local. Nenhuma requisição de produção foi feita. Exemplo corrigido em 2026-10-22: DOSYA_WORKSPACE_ID exportado para o exemplo de paginação em Python. Propagação verificada em shell local isolado, sem requisições à API.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "requisição GET /api/files",
    "API para listar arquivos no armazenamento na nuvem",
    "listagem de arquivos da API REST",
    "paginação de arquivos na API",
    "parâmetro de pasta folder_id"
  ],
  "sourceRevision": 8,
  "sourceHash": "6c92d9f8cae89f38d41e9acf10ac28d88ef3aebe92379e349fbb7ca389e0f161"
}
---
Use `GET https://api.dosya.dev/api/files` para listar as pastas e os arquivos visíveis em um local do espaço de trabalho. A requisição retorna metadados, caminhos de navegação, permissões e paginação da página de arquivos. Não retorna bytes dos arquivos nem cria link de compartilhamento.

## Requisitos de credencial e acesso

Crie uma chave de API **Somente leitura**, **Backup** ou **Acesso total** com o protocolo **API REST** permitido em **Protocolos**. Fixe a chave no espaço de trabalho desejado se a integração não deve listar outros espaços. Chaves comuns restritas a uma pasta são recusadas por REST. Para este endpoint, fixe um espaço de trabalho sem pasta de acesso restrito.

A chave restringe o acesso da conta que a criou. A conta ainda precisa ser membro do espaço de trabalho, e sua função precisa de `access_files`. Restrição a uma pasta, regras de pastas ocultas, bloqueios completos e participação no espaço de trabalho são verificados antes de retornar a listagem.

Uma chave **Somente envio** não pode chamar este endpoint GET. A recusa cita a operação exata: `This credential's scope is 'upload' and cannot perform GET /api/files`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-list-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-list-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-list-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-list-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-list-files-workflow-map-2026-10-14.webp" alt="Fluxo de listagem de arquivos REST: do ID do espaço de trabalho e chave de leitura aos metadados paginados e às verificações de limites de acesso." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Liste a raiz de um espaço de trabalho conhecido, siga a paginação e confira se conteúdo restrito ou oculto não aparece na resposta. <a class="workflow-map-full" href="/screenshots/api-list-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-list-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-list-files-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

Defina o segredo de forma privada e use um ID de espaço de trabalho retornado por `GET /api/workspaces`:

```bash
read -r -s -p 'API key: ' DOSYA_API_KEY
printf '\n'
export DOSYA_API_KEY
export DOSYA_WORKSPACE_ID='ws_REPLACE_ME'

curl --fail-with-body --silent --show-error --get \
  'https://api.dosya.dev/api/files' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  --data-urlencode "workspace_id=$DOSYA_WORKSPACE_ID" \
  --data-urlencode 'page=1' \
  --data-urlencode 'per_page=100' \
  --data-urlencode 'sort=name' \
  --data-urlencode 'dir=asc' \
  -o files-page-1.json

python3 -m json.tool files-page-1.json
```

`workspace_id` é obrigatório. Se for omitido, a resposta é `workspace_id is required`. Sem `folder_id`, a rota lista a raiz do espaço de trabalho ou a raiz restrita do membro, se essa conta estiver restrita a uma pasta.

O JSON de sucesso contém:

- `folders`: metadados das pastas filhas no local atual.
- `files`: página atual de metadados dos arquivos, com IDs usados nas rotas seguintes.
- `breadcrumbs`: nomes das pastas da raiz até a atual ao listar uma subpasta.
- `workspace_id` e o `folder_id` resolvido.
- `can_lock`, `can_hide` e `folder_view_only` para a função atual de quem faz a chamada e o estado da pasta.
- `pagination.page`, `per_page`, `total_files` e `total_pages`.

Pastas e arquivos vêm em arrays separados. `total_files` e `total_pages` descrevem a página de arquivos, não a quantidade de pastas filhas.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-12-11.webp"><img src="/screenshots/api-key-permission-2026-12-11.webp" alt="Seletor de permissões de chave de API do dosya com Somente leitura, adequado para listar metadados de pastas e arquivos por REST." width="580" height="737" loading="lazy" decoding="async" /></a><figcaption>Uma chave **Somente leitura** basta para listar e impede que a mesma credencial envie, mova, compartilhe ou exclua conteúdo. <a href="/screenshots/api-key-permission-2026-12-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Liste uma subpasta ou filtre pelo nome

Passe um ID de pasta conhecido para listar seus filhos diretos:

```bash
DOSYA_FOLDER_ID='fld_REPLACE_ME'
curl --fail-with-body --silent --show-error --get \
  'https://api.dosya.dev/api/files' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  --data-urlencode "workspace_id=$DOSYA_WORKSPACE_ID" \
  --data-urlencode "folder_id=$DOSYA_FOLDER_ID" \
  --data-urlencode 'q=invoice' \
  --data-urlencode 'page=1' \
  --data-urlencode 'per_page=100'
```

Os espaços nas extremidades de `q` são removidos, e o valor é comparado aos nomes sem diferenciar maiúsculas de minúsculas. Caracteres especiais de curinga são tratados como texto de busca, não como padrões SQL diretos. Um membro restrito que informe uma pasta fora da subárvore permitida recebe `This folder is outside the folder you're confined to` com HTTP 403.

Chaves de ordenação aceitas: `name`, `size`, `created`, `modified`, `taken`, `type`, `extension`, `version`, `uploader`, `region`, `origin`, `shares` e `comments`. Use `dir=asc` ou `dir=desc` com uma chave simples. Valores antigos como `newest`, `oldest`, `largest` e `smallest` também são aceitos. Ordenação desconhecida usa os mais recentes primeiro com segurança.

## Busque todas as páginas de arquivos

O tamanho padrão é 100 itens por página. `per_page` é limitado a **10–500**, e `page` começa em 1. Continue até a página retornada chegar a `pagination.total_pages`:

```python
import json, os, urllib.parse, urllib.request

base = 'https://api.dosya.dev/api/files'
workspace = os.environ['DOSYA_WORKSPACE_ID']
key = os.environ['DOSYA_API_KEY']
page = 1

while True:
    query = urllib.parse.urlencode({
        'workspace_id': workspace,
        'page': page,
        'per_page': 500,
        'sort': 'name',
        'dir': 'asc',
    })
    req = urllib.request.Request(base + '?' + query,
        headers={'Authorization': 'Bearer ' + key})
    with urllib.request.urlopen(req) as response:
        body = json.load(response)
    for item in body['files']:
        print(item['id'], item['name'], item['size_bytes'])
    if page >= body['pagination']['total_pages']:
        break
    page += 1
```

Arquivos podem mudar entre páginas baseadas em deslocamento. Para uma exportação estável, evite renomeações, envios e exclusões simultâneos durante a execução e elimine linhas duplicadas pelo ID do arquivo.

## Interprete respostas de acesso e bloqueio

| Resposta | Significado e próxima ação |
| --- | --- |
| **401**, `Not authenticated` ou texto de chave inválida | Reponha o token Bearer completo e confira a validade ou a revogação. |
| **403**, `This API key is not permitted to use the api surface` | Crie uma chave cuja seleção de protocolos inclua API REST. |
| **403**, `Not a member of this workspace` | Confirme o ID do espaço de trabalho e restaure a participação. Uma chave não pode conceder participação. |
| **403**, `You don't have access to the files page` | A função atual não tem `access_files`. Peça a um administrador do espaço de trabalho que ajuste. |
| **403** com `error: "folder_locked"` e `lock_mode: "full_lock"` | Desbloqueie a pasta por um fluxo autorizado e informe o token `ut` atual, se a integração aceitar pastas bloqueadas. |
| **404**, `Folder not found` | A pasta não existe para quem fez a requisição, incluindo pastas ocultas ou sob pastas ancestrais ocultas. Não use a resposta para deduzir conteúdo oculto. |

Arquivos e pastas ocultos são removidos dos resultados comuns, a menos que quem faz a chamada tenha permissão para gerenciar conteúdo oculto. Uma pasta `view_only` ainda pode ser listada, e a resposta define `folder_view_only: true` para o cliente ocultar ações de download.

## Resultado esperado

Cada requisição retorna HTTP 200 apenas com as pastas e os arquivos que o titular da credencial pode ver no local solicitado. Seguir `pagination.total_pages` retorna o conjunto de arquivos acessíveis sem baixar bytes nem alterar o espaço de trabalho.

## Guias relacionados

- [Comece com a API REST](/developers/rest-api-quickstart)
- [Escolha uma chave de API com leitura](/developers/api-key-scopes)
- [Trate erros e paginação da API](/developers/api-errors-pagination)
