---
{
  "articleId": "hc-rest-api-connect",
  "locale": "pt-br",
  "revision": 1,
  "title": "Início rápido da API REST de armazenamento na nuvem",
  "summary": "Crie uma chave REST só de leitura, liste espaços de trabalho e arquivos com curl e investigue falhas de autenticação e acesso ou pedidos de nova tentativa, sem alterar dados armazenados.",
  "category": "developers",
  "articleSlug": "rest-api-quickstart",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado em 2026-10-14. Evidências: src/pages/developer/api.astro, apps/api/src/middleware.ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/api-key-auth.unit.test.ts, apps/api/src/lib/api-key-limits.ts, apps/api/src/pages/api/me/api-keys/index.ts, apps/api/src/lib/auth-guards.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/conditions.ts, apps/api/src/pages/api/workspaces/index.ts, apps/api/src/pages/api/files/index.ts, apps/api/src/lib/paging.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/pages/api/files/[id]/download-url.ts, apps/api/src/lib/listing/folder-listing-core.ts, apps/api/src/lib/access/rest-scope.unit.test.ts, apps/api/src/pages/api/me/api-keys/index.refusal.unit.test.ts. Contratos e testes do repositório verificados localmente. Nenhuma requisição ou credencial de produção foi usada.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-api-key-revoke"
  ],
  "keywords": [
    "API REST",
    "início rápido da API",
    "token Bearer",
    "integração com API",
    "requisição HTTP",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "d1335b2d00671adbbbec3fd70b8ed44cf95ba1d9205a82c68bd197fc4edcd1ea"
}
---
Use a API REST de armazenamento na nuvem em `https://api.dosya.dev/api` para listar seus espaços de trabalho, escolher um destino e ler seus arquivos. Este guia faz requisições autenticadas de leitura sem alterar arquivos armazenados. A API usa `/api`. Não adicione `/v1` nem `/v2`.

## Crie a credencial de teste

1. Entre em [Perfil → Chaves de API](https://app.dosya.dev/profile/api) e selecione **Criar chave de API**.
2. Informe um nome reconhecível em **Para que serve?** e escolha **Somente leitura** em **O que ela pode fazer?**
3. Expanda **Restrições e validade**. Em **Protocolos**, escolha **Somente os que eu escolher** e marque **API REST**. Selecione o **Espaço de trabalho** desejado se a integração só deve alcançar um espaço de trabalho. Não defina **Pasta**: chaves comuns restritas a uma pasta são recusadas por REST.
4. Escolha **Expira em 30 dias**, confira o resumo e selecione **Gerar chave**. Copie o token `dos_` completo do diálogo **is ready** antes de selecionar **Fechar**. A lista de chaves não pode mostrá-lo depois.

Uma conta gratuita pode ter três chaves de API. Nos outros planos, o limite de toda a conta é 20. Chaves vencidas contam para esses totais. As permissões da chave restringem o acesso da conta. Não concedem participação em espaços de trabalho nem permissões de função que você não tem.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rest-api-quickstart-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rest-api-quickstart-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho para conectar uma pequena integração à API REST: guardar o segredo em variável de ambiente ou gerenciador de segredos, testar uma operação sabidamente recusada e revogar a chave descartável." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho para conectar uma pequena integração à API REST: guardar o segredo em variável de ambiente ou gerenciador de segredos, testar uma operação sabidamente recusada e revogar a chave descartável. <a class="workflow-map-full" href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas: envie a primeira requisição

Os exemplos exigem um shell, curl e Python 3. Defina `DOSYA_API_KEY` pelo gerenciador de segredos ou por uma entrada interativa. Nunca substitua a variável por um token real em um comando salvo. Esta é uma opção interativa para Bash:

```bash
read -r -s -p 'API key: ' DOSYA_API_KEY
printf '\n'
export DOSYA_API_KEY
curl --fail-with-body --silent --show-error \
  'https://api.dosya.dev/api/workspaces' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -o workspaces.json
python3 -c 'import json; d=json.load(open("workspaces.json")); print([(w["id"],w["name"]) for w in d["workspaces"]])'
```

Uma requisição bem-sucedida retorna HTTP **200**, com `ok: true` e um array `workspaces`. Use um ID de espaço de trabalho retornado, não o nome exibido. Uma chave fixada em um espaço de trabalho só vê esse espaço. Um array vazio não prova que a conta toda está sem espaços: confira o alcance da chave e sua participação atual.

Leia arquivos da pasta raiz de um espaço de trabalho:

```bash
DOSYA_WORKSPACE_ID='REPLACE_WITH_RETURNED_WORKSPACE_ID'
curl --fail-with-body --silent --show-error --get \
  'https://api.dosya.dev/api/files' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  --data-urlencode "workspace_id=$DOSYA_WORKSPACE_ID" \
  --data-urlencode 'page=1' --data-urlencode 'per_page=100' \
  -o files.json
python3 -m json.tool files.json
```

A listagem retorna 100 itens por página por padrão e aceita `per_page` de 10 a 500. Informe `folder_id` para listar uma subpasta conhecida. Os IDs retornados são usados nas rotas de metadados e download. Sua função no espaço de trabalho precisa permitir a página de arquivos. Conteúdo oculto e restrição a uma pasta podem limitar a listagem.

## Confira falhas antes de adicionar gravações

| Resposta | O que mudar |
| --- | --- |
| **401**, `Invalid or expired API key` | Use o token completo, confira a validade e a revogação e mantenha o cabeçalho `Authorization: Bearer …` exato. |
| **403**, `This API key is not permitted to use the api surface` | Inclua API REST na seleção de protocolos da credencial. |
| **403**, `This API key is anchored at a folder and can only be used over WebDAV or the S3 gateway` | Gere uma chave REST fixada em um espaço de trabalho, sem pasta de acesso restrito. |
| **403**, `This API key is restricted to specific source addresses` | Envie de um endereço permitido. Não falsifique cabeçalhos de encaminhamento. |
| **403**, `This API key is being used outside its allowed hours` | Confira o fuso horário, os dias da semana e o intervalo semanal selecionados. |
| **429** com `Retry-After` | Aguarde os segundos indicados. Reduza as requisições simultâneas em vez de tentar de novo continuamente. |
| **503**, `Service temporarily unavailable` | Mantenha a credencial e tente de novo após os cinco segundos indicados na resposta. Essa falha na consulta de autenticação não é motivo para substituir uma chave. |

Após autenticar, o servidor verifica protocolo, endereço/horário, pasta de acesso restrito, escopo e espaço de trabalho fixado antes de contabilizar a requisição no contador da chave. Uma chave **Somente leitura** permite listar e baixar, mas uma tentativa de gravação é recusada com mensagem que cita escopo, método e caminho. Não teste esse limite em dados valiosos com uma chave de acesso total.

O status HTTP e `error` no JSON identificam uma falha. Muitas respostas JSON incluem `ok`, mas o endpoint de URL de download retorna `url`, `size`, `name` e `region`, sem o campo `ok`. Valide a resposta real do endpoint, sem presumir um formato universal. Guarde o status, o erro e qualquer identificador de requisição fornecido, ocultando o cabeçalho de autorização.

## Resultado esperado e limpeza segura do teste

Compare os IDs dos espaços de trabalho e os nomes dos arquivos retornados com o app conectado à conta. Listar não envia, exclui nem cria link de compartilhamento, e nenhum destinatário recebe um arquivo por essas requisições. Salve apenas metadados que você tem permissão para guardar.

Ao terminar o teste, volte a **Perfil → Chaves de API**, expanda a chave de teste, escolha **Revogar** e confirme **Revogar** de novo. A revogação é irreversível. Integrações que usam essa credencial deixam de autenticar. Criar, listar e excluir chaves por ID exige uma sessão autenticada, então uma chave Bearer não pode criar nem administrar outras chaves. Em produção, use credenciais separadas para leitura, envio e administração. Esclareça resultados incertos de gravação antes de repetir uma requisição.

## Guias relacionados

- [Crie e gerencie chaves de API](/developers/api-key)
- [Envie bytes de arquivos e retome transferências em várias partes](/developers/api-upload-file)
- [Baixe por uma URL assinada temporária](/developers/api-download-file)
- [Registre e verifique um receptor de webhook](/developers/webhook-create)
