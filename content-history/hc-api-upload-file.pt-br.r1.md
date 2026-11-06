---
{
  "articleId": "hc-api-upload-file",
  "locale": "pt-br",
  "revision": 1,
  "title": "Envie um arquivo com a API REST",
  "summary": "Inicialize um envio REST, envie bytes em uma ou várias partes retomáveis, verifique o arquivo armazenado e trate limites, conflitos e respostas perdidas com segurança.",
  "category": "developers",
  "articleSlug": "api-upload-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Fontes revisadas em 2026-10-14. Evidências: src/pages/developer/api.astro, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/pages/api/upload/init.ts, apps/api/src/pages/api/upload/init.force-multipart.unit.test.ts, apps/api/src/lib/upload/open.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/upload/extension-policy.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/api/src/lib/upload/finalize-session.ts, apps/api/src/lib/upload/content-hash.ts, apps/api/src/lib/upload/stale-multiparts.ts, apps/api/src/lib/upload/stale-multiparts.unit.test.ts, apps/api/src/lib/usage/durable-object.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/pages/api/upload/[sessionId].ts, apps/api/src/pages/api/upload/[sessionId].abort.unit.test.ts, apps/api/src/pages/api/upload/[sessionId].content-hash.unit.test.ts, apps/api/src/pages/api/upload/[sessionId]/status.ts, apps/api/src/pages/api/upload/[sessionId]/part/[partNumber].ts, apps/api/src/pages/api/upload/[sessionId]/part/[partNumber].capped-body.unit.test.ts, apps/api/src/pages/api/upload/[sessionId]/complete.ts, apps/api/src/pages/api/upload/[sessionId]/complete.response-integrity.unit.test.ts, apps/api/src/lib/validation-policy.generated.ts, apps/api/src/lib/versioned-write.ts, apps/api/src/lib/versioned-write.unit.test.ts, apps/api/src/pages/api/files/index.ts, apps/api/src/lib/listing/folder-listing-core.ts, apps/api/src/lib/versioned-write.allowance.unit.test.ts, apps/api/src/lib/access/rest-scope.unit.test.ts, apps/api/src/middleware.ts e apps/api/src/lib/upload/begin.ts. Contratos e testes do repositório verificados localmente, sem usar requisições nem credenciais de produção.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "API REST",
    "envio de arquivos",
    "armazenamento na nuvem",
    "envio em várias partes",
    "autenticação da API"
  ],
  "sourceRevision": 6,
  "sourceHash": "a86e962ffe2d04610cc22e3e78d6f39b3d4d9c75aa9f5e9de100de7a310a2b5b"
}
---
Envie um arquivo pela API REST abrindo uma sessão de envio, enviando seus bytes e lendo a resposta final do arquivo. A inicialização reserva uma transferência. Ela **não** indica que o arquivo armazenado está pronto. Arquivos pequenos terminam com um PUT. Envios em várias partes exigem uma chamada de conclusão separada.

## Credencial e destino

Abra [**Perfil → Chaves de API**](https://app.dosya.dev/profile/api), selecione **Criar chave de API**, escolha **Somente envio** e abra **Restrições e validade → Protocolos**. Escolha **Somente os que eu escolher** e marque **API REST**. Guarde de forma privada o token mostrado uma vez em **Gerar chave**. Fixar um espaço de trabalho é aceito, mas uma pasta de acesso restrito em uma chave comum não funciona por REST.

Você precisa do `workspace_id` de destino e, para uma subpasta, de `folder_id`. Uma chave só de envio abre e consulta sessões de envio, mas não lista arquivos comuns nem espaços de trabalho. Obtenha IDs com outra credencial autorizada para leitura ou pelas requisições do app autenticado. Não amplie temporariamente uma chave de produção só para descobrir o destino.

Para descobrir IDs com uma chave de leitura autorizada, forneça-a de forma privada como `DOSYA_READ_API_KEY` e requisite a lista de espaços de trabalho:

```bash
curl --fail-with-body --silent --show-error \
  'https://api.dosya.dev/api/workspaces' \
  -H "Authorization: Bearer $DOSYA_READ_API_KEY"
```

Copie o `id` do espaço de trabalho pretendido em `workspaces`. Depois, requisite `GET /api/files?workspace_id=THAT_ID` com a mesma autorização de leitura para ver a listagem da raiz. Copie o ID da pasta de destino das pastas retornadas. Para examinar uma pasta aninhada, informe também `folder_id`. Use esses IDs com a credencial de envio. Nomes legíveis não são IDs de API.

Sua participação no espaço de trabalho deve permitir **upload_files** e acesso à página de envios. O destino deve estar dentro da restrição do membro, ser visível a ele e aceitar novo conteúdo. Bloqueios de pasta ou arquivo, regra de extensão, cota do proprietário, limite de armazenamento do membro ou configuração de envios simultâneos podem impedir a transferência.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-upload-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-upload-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-upload-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-upload-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-upload-file-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho para enviar um arquivo com a API REST: criar o envio, enviar bytes, concluir e verificar o arquivo retornado na pasta de destino." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho para enviar um arquivo com a API REST: criar o envio, enviar bytes, concluir e verificar o arquivo retornado na pasta de destino. <a class="workflow-map-full" href="/screenshots/api-upload-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-upload-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-upload-file-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas: envie um arquivo pequeno de teste com curl

Forneça `DOSYA_API_KEY` de forma privada e troque o marcador do espaço de trabalho por um ID real autorizado. O exemplo exige curl e Python 3. Ele cria um arquivo de **12 bytes** e o envia à raiz do espaço de trabalho:

```bash
set -e
printf 'Hello dosya\n' > dosya-api-test.txt
DOSYA_WORKSPACE_ID='REPLACE_WITH_WORKSPACE_ID'
python3 - "$DOSYA_WORKSPACE_ID" <<'PYTHON' > upload-request.json
import json, sys
print(json.dumps({"workspace_id": sys.argv[1],
                  "file_name": "dosya-api-test.txt", "file_size": 12,
                  "mime_type": "text/plain"}))
PYTHON
curl --fail-with-body --silent --show-error \
  'https://api.dosya.dev/api/upload/init' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -H 'Content-Type: application/json' \
  --data-binary @upload-request.json -o upload-init.json
DOSYA_UPLOAD_PATH=$(python3 -c 'import json; print(json.load(open("upload-init.json"))["upload_url"])')
curl --fail-with-body --silent --show-error --request PUT \
  "https://api.dosya.dev$DOSYA_UPLOAD_PATH" \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -H 'Content-Type: text/plain' \
  --data-binary @dosya-api-test.txt -o upload-result.json
python3 -m json.tool upload-result.json
```

Pare se a inicialização falhar. Não faça o PUT com um caminho antigo de outra tentativa. Inclua `"folder_id": "REPLACE_WITH_FOLDER_ID"` no JSON de inicialização para uma pasta de destino conhecida. Nomes são normalizados para remover separadores de caminho, travessia e caracteres de controle, depois validados pelo limite de **255 caracteres**. Em `file_size`, envie o número inteiro de bytes reais, não MB nem texto formatado.

A inicialização retorna **201** com `session_id`, `upload_url`, `workspace_id`, `file_name`, `file_size`, `mime_type`, `extension`, `region` e `resumable`. Para arquivos de até **52.428.800 bytes (50 MiB)**, `resumable` é null, exceto se `force_multipart: true` tiver sido solicitado. A região vem do espaço de trabalho. Informar outra no cliente não altera a região do arquivo.

A resposta **201** do PUT contém `ok: true` e `file`, incluindo `id`, `name`, `size_bytes`, `version`, `region`, `content_hash`, `hash_verified` e `etag`. Compare `size_bytes` com o arquivo local e guarde o ID. Uma chave só de envio pode confirmar a conclusão pelo status da sessão. Use a lista do app autenticado ou uma chave de leitura para verificar o arquivo de forma independente. Só enviar não cria link público nem manda e-mail a destinatários.

## Envio em várias partes e retomada

Acima de 50 MiB, use os valores de `resumable` retornados. Cada parte tem **10.485.760 bytes (10 MiB)**, exceto a última, menor. `total_parts` é o tamanho declarado dividido pelo tamanho da parte, arredondado para cima. Para arquivos maiores que zero, você também pode solicitar `force_multipart: true`. Forçar várias partes para zero bytes é recusado.

Para um arquivo local maior, monte um novo corpo de inicialização com o tamanho real, sem manter os valores de teste de 12 bytes. Este comando Python substitui `upload-request.json` usando o espaço de trabalho já escolhido. Mude `path` e inclua `folder_id` conhecido se necessário:

```bash
python3 - "$DOSYA_WORKSPACE_ID" <<'PYTHON' > upload-request.json
import json, sys
from pathlib import Path
path = Path("REPLACE_WITH_LOCAL_FILE_PATH")
print(json.dumps({"workspace_id": sys.argv[1], "file_name": path.name,
                  "file_size": path.stat().st_size,
                  "mime_type": "application/octet-stream"}))
PYTHON
```

Execute o `POST /api/upload/init` anterior com esse corpo, salve a resposta em `upload-init.json` e use o mesmo arquivo local inalterado no programa retomável abaixo. Guarde o JSON de inicialização bem-sucedida para retomar a mesma sessão após interrupções. O programa Python 3 abaixo envia as partes faltantes em sequência e conclui o envio. Salve como `resume-upload.py`, defina a variável de ambiente privada `DOSYA_API_KEY` e execute `python3 resume-upload.py PATH_TO_UNCHANGED_FILE upload-init.json`. A inicialização precisa ter `resumable` diferente de null:

```python
import json, os, sys
from pathlib import Path
from urllib.request import Request, urlopen

base = "https://api.dosya.dev"
init = json.loads(Path(sys.argv[2]).read_text())
r = init["resumable"]
if r is None:
    raise SystemExit("Use the single PUT flow for this session")
file = Path(sys.argv[1])
if file.stat().st_size != init["file_size"]:
    raise SystemExit("Local size changed; open a new upload session")
headers = {"Authorization": "Bearer " + os.environ["DOSYA_API_KEY"]}

def call(path, method="GET", body=None):
    req = Request(base + path, data=body, method=method,
                  headers={**headers, "Content-Type": "application/octet-stream"})
    with urlopen(req) as response:
        return json.load(response)

state = call(r["status_url"])
if state["status"] == "complete":
    print("Already complete; file:", state["file_id"])
    raise SystemExit(0)
if state["status"] == "failed":
    raise SystemExit("Session failed; open a fresh session and resend the file")
done = set(state["uploaded_parts"])
with file.open("rb") as stream:
    for number in range(1, r["total_parts"] + 1):
        chunk = stream.read(r["part_size"])
        if number not in done:
            call(r["part_upload_url"] + "/" + str(number), "PUT", chunk)
result = call(r["complete_url"], "POST", b"")
print("Stored file:", result["file"]["id"], "bytes:", result["file"]["size_bytes"])
```

Mantenha o arquivo local inalterado. O mesmo tamanho não garante o mesmo conteúdo. A numeração das partes começa em um e não pode passar de `total_parts`. Repetir uma parte já registrada retorna seu ETag salvo com `already_uploaded: true`, sem substituir seus bytes. HTTP **413** com `Part exceeds the 10 MB part size` indica parte grande demais. Partes vazias são recusadas com `Empty part data`.

A requisição de conclusão é um `POST` a `complete_url`. O servidor já registra as partes, sem exigir uma lista de ETags do cliente. A resposta sobre partes faltantes informa `Only N of M parts uploaded. Upload remaining parts before completing.` Consulte o status, envie as partes faltantes e conclua de novo. Não repita a inicialização como operação idempotente: ela abre outra sessão, e nenhum cabeçalho `Idempotency-Key` protege este endpoint.

## Tempos limite, conflitos e recuperação segura

`GET /api/upload/{session_id}/status` retorna `status`, `bytes_uploaded`, `uploaded_parts`, `part_size`, `total_parts`, `has_multipart` e `file_id`. `file_id` é null até concluir. Se perder a resposta final, confira esse endpoint primeiro. Uma sessão `complete` e seu ID permitem recuperar o resultado sem enviar outra versão.

Uma sessão pendente nunca iniciada pode ser encerrada após **10 minutos** sem atividade. Sessões em várias partes iniciadas podem ser encerradas após **24 horas** sem gravar dados. A limpeza não promete um prazo de validade exato. Reinicie uma sessão encerrada com nova inicialização e reenvie todas as partes. Uma vaga abandonada no limite de transferências simultâneas da credencial expira após **15 minutos** sem renovação. Requisições de partes renovam a vaga do envio ativo.

| Erro | Recuperação |
| --- | --- |
| **403**, `You don't have upload permission in this workspace` | Peça ao administrador do espaço de trabalho a permissão necessária ou escolha um destino permitido. |
| **403**, `You don't have access to the upload page` | A função precisa de acesso à página e permissão de envio para envios REST. |
| **404**, `Destination folder not found` | Confirme que o ID é deste espaço de trabalho e está visível. Não use o nome da pasta no lugar. |
| **403**, `folder_locked` | Resolva o bloqueio de destino com um administrador autorizado antes de repetir. |
| **400**, `File exceeds the … GB size limit for this workspace` | Use um arquivo menor ou peça ao administrador para alterar essa regra do espaço de trabalho. |
| **413** por limite de tamanho de arquivo da credencial | Troque a chave só se houver autorização para limite maior. O servidor também confere os bytes recebidos. |
| **400** com `error_code: concurrent_upload_limit` | Conclua ou cancele outras transferências. Confira `max_concurrent_uploads` na resposta. |
| **409**, `Upload session is already complete` | Consulte o status e recupere o ID do arquivo armazenado. |
| **429** ou **503** que permite nova tentativa | Respeite `Retry-After`. Guarde o estado das partes e reenvie as faltantes em vez de abrir sessões substitutas em paralelo. |

As verificações de armazenamento, tamanho/extensão, limite por membro e envios simultâneos vêm antes da validação de destino/versão. A conclusão verifica de novo os limites aplicáveis com os bytes recebidos. Passar na inicialização não garante sucesso ao finalizar.

Um envio com nome igual pode virar nova versão de um arquivo existente se seu acesso permitir. Um envio nem sempre cria um arquivo novo. Para substituir de propósito, envie `file_id` e o último `expected_version` visto na inicialização. Uma versão desatualizada gera **409** `version_conflict`. Atualize e decida se vai substituir os dados mais recentes. Use nome único em testes para evitar mudar versões sem querer. A regra de retenção max_versions do espaço de trabalho pode apagar permanentemente objetos de versões antigas após uma substituição bem-sucedida. Sem essa configuração, o padrão é **10 entradas de versão retidas**. Salve as revisões antigas necessárias antes de substituir, sem supor que todo envio mantém histórico ilimitado.

Para abandonar uma sessão incompleta, envie `DELETE /api/upload/{session_id}` com a mesma autorização. Isso cancela o armazenamento parcial e encerra a sessão. Sessões ausentes ou com falha retornam `ok: true` com `already_gone: true`. Sessões concluídas retornam **409** e não são excluídas por este endpoint. Cancelar descarta o progresso não salvo da transferência, sem desfazer um arquivo ou versão concluídos.

No caminho de PUT único, você pode enviar `X-Dosya-Sha256` com exatamente 64 caracteres hexadecimais do SHA-256 esperado. Um hash igual define `hash_verified: true`. Divergência gera **400** `hash_mismatch` com hashes esperado e recebido. Sem esse cabeçalho, false indica que o cliente não enviou hash, não uma verificação malsucedida. A conclusão em várias partes não tem a mesma garantia de hash em uma única operação. Confira os bytes baixados separadamente quando a integridade for essencial.

Não inclua tokens nos registros de depuração e guarde os metadados da sessão de forma privada. Não é possível recuperar um token perdido pela linha mascarada da lista. Revogue credenciais comprometidas. Não envie cabeçalhos de autorização de envio ao suporte.

## Resultado esperado

Uma sessão concluída informa um arquivo durável no espaço de trabalho e na pasta escolhidos. O total de bytes retornado reflete o corpo recebido. Um alvo existente de mesmo nome pode ter recebido outra versão. Confirme ID, tamanho e versão antes de considerar o envio bem-sucedido.

## Guias relacionados

- [Crie uma credencial de API com escopo limitado](/developers/api-key)
- [Verifique os bytes do arquivo ao baixá-lo](/developers/api-download-file)
