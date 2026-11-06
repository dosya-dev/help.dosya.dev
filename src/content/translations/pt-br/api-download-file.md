---
{
  "articleId": "hc-api-download-file",
  "locale": "pt-br",
  "revision": 1,
  "title": "Baixe um arquivo com a API REST",
  "summary": "Obtenha uma URL assinada de download REST, escolha validade ou versão do arquivo, baixe e verifique os bytes e resolva falhas de bloqueio, permissões e uso.",
  "category": "developers",
  "articleSlug": "api-download-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado em 2026-10-14. Evidências: apps/api/src/pages/api/files/[id]/download-url.ts, apps/api/src/lib/download-ttl.ts, apps/api/src/lib/download-ttl.unit.test.ts, apps/api/src/lib/files/download-grant-core.ts, apps/api/src/pages/api/files/[id]/download-url.access.unit.test.ts, apps/api/src/lib/files/version-one.ts, apps/api/src/pages/api/files/[id]/unlock.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/pages/api/files/index.ts, apps/api/src/middleware.ts, apps/api/src/lib/r2-presign.ts, apps/api/src/lib/usage/enforce.ts, apps/api/src/lib/usage/plan-limits.ts, apps/web/src/components/api-keys/create-key-dialog.tsx. Contratos e testes do repositório verificados localmente. Nenhuma requisição ou credencial de produção foi usada.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "API REST",
    "download de arquivo",
    "armazenamento na nuvem",
    "URL assinada de download",
    "autenticação da API"
  ],
  "sourceRevision": 6,
  "sourceHash": "97c9d3f3a1550e770be7e327834f9d58c3e91ebc1a2aa4b7ec893964a80994f5"
}
---
Baixe um arquivo armazenado com a API REST em duas requisições: obtenha uma URL temporária autorizada de `GET /api/files/{file_id}/download-url` e depois busque essa URL no armazenamento. A resposta da autorização de download é JSON, não bytes nem redirecionamento. Mantenha a URL privada: quem a tiver poderá buscar o objeto autorizado até ela vencer.

## Selecione um arquivo que você possa baixar

Use uma chave de API **Somente leitura** ou **Acesso total** com o protocolo **API REST** ativado. Crie a chave em **Perfil → Chaves de API → Criar chave de API** se precisar e salve o token completo antes de fechar a tela em que ele é exibido uma única vez. Fixar um espaço de trabalho pode restringir a chave. Uma chave comum restrita a uma pasta é recusada nesse protocolo.

Use `GET /api/files?workspace_id=WORKSPACE_ID` para encontrar um ID de arquivo. Adicione `folder_id` ao buscar em uma pasta específica. O arquivo precisa pertencer a um espaço de trabalho de que você é membro, estar dentro de qualquer restrição do membro a uma pasta, ser visível para você e permitir download. Sua função precisa de acesso à página de arquivos e da permissão **download_files**. Poder ver a prévia não basta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-download-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-download-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-download-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-download-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-download-file-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho para baixar um arquivo com a API REST: pedir a URL autorizada e baixar logo, verificando se os bytes baixados correspondem ao arquivo de origem." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho para baixar um arquivo com a API REST: pedir a URL autorizada e baixar logo, verificando se os bytes baixados correspondem ao arquivo de origem. <a class="workflow-map-full" href="/screenshots/api-download-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-download-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-download-file-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas: peça e use a autorização de download

Defina `DOSYA_API_KEY` de forma privada e substitua o marcador de arquivo abaixo. Este exemplo Bash usa curl e Python 3, salva a autorização de download com permissões de arquivo privadas e não imprime sua URL assinada:

```bash
set -e
umask 077
DOSYA_FILE_ID='REPLACE_WITH_FILE_ID'
DOSYA_GRANT_FILE=$(mktemp)
curl --fail-with-body --silent --show-error \
  "https://api.dosya.dev/api/files/$DOSYA_FILE_ID/download-url" \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -o "$DOSYA_GRANT_FILE"
python3 - "$DOSYA_GRANT_FILE" <<'PYTHON'
import json, sys
from urllib.request import urlopen
grant = json.load(open(sys.argv[1]))
with urlopen(grant["url"]) as response, open("dosya-download.bin", "wb") as output:
    while chunk := response.read(1024 * 1024):
        output.write(chunk)
from pathlib import Path
actual = Path("dosya-download.bin").stat().st_size
if actual != grant["size"]:
    raise SystemExit(f"Size mismatch: received {actual}, expected {grant['size']}")
print("Downloaded", grant["name"], "bytes:", actual, "region:", grant["region"])
PYTHON
rm -f "$DOSYA_GRANT_FILE"
```

Pare se a autorização de download falhar, em vez de ler um JSON antigo. O exemplo Python exige Python **3.8 ou posterior** e grava em `dosya-download.bin`. Escolha outro nome para o arquivo local de saída antes de repetir se precisar preservar um download anterior.

Uma resposta bem-sucedida de autorização de download, com status **200**, contém os campos necessários: `url`, `size` em bytes, `name` e `region`. Não inclui `ok: true`. Busque a `url` exatamente como foi retornada, com todos os parâmetros de assinatura, sem anexar sua chave de API do dosya à requisição de armazenamento. A autorização verifica seus direitos. O armazenamento usa a assinatura da URL.

Compare o tamanho baixado com `size`. Para verificar melhor a integridade, compare um SHA-256 local com o hash de uma origem confiável. Só nome ou tamanho iguais não comprovam conteúdo idêntico. Guarde a identidade do arquivo/versão escolhido junto com o resultado.

## Validade da URL, versões e contabilização

| Parâmetro de consulta | Comportamento aceito |
| --- | --- |
| `ttl` | Segundos inteiros. Padrão: **300 segundos (5 minutos)**. Valores positivos limitados a **3.600 segundos (1 hora)**. Na ausência de valor, ou com valor inválido ou não positivo, o padrão é 300. |
| `version` | Número de versão positivo seleciona a revisão armazenada. Omita para o arquivo atual. Uma versão válida inexistente retorna **404** `Version not found`. |
| `region` | Região esperada opcional. Divergência retorna **404** `File not found`, sem redirecionar o arquivo a outro local. |
| `ut` | Token válido para desbloquear o arquivo com bloqueio completo deste usuário, quando exigido. Não ignora verificações de função nem visibilidade. |

Por exemplo, `/api/files/FILE_ID/download-url?version=1&ttl=3600` pede a primeira versão com uma URL de uma hora. A versão inicial de um arquivo nunca editado é aceita mesmo sem entrada de versão anterior. Use inteiros positivos explícitos. Um valor `version` malformado não é forma confiável de selecionar revisão.

A validade importa para requisições Range posteriores e para o primeiro GET. Para downloads longos ou reprodutores de mídia, peça um prazo adequado até o limite de uma hora. Se o armazenamento recusar uma URL vencida, obtenha nova autorização de download com uma credencial ainda autorizada. Editar a validade da URL antiga invalida sua assinatura.

A cota de bytes de download da credencial/plano é debitada pelo tamanho completo da versão escolhida **ao emitir a autorização de download**, mesmo sem baixar ou ao ler só um intervalo. Repetir autorizações pode consumir a cota várias vezes. Guarde a autorização privada ainda válida em cache para a tarefa, em vez de pedir URL por bloco. O evento de auditoria de download registra a emissão. Não comprova que um destinatário recebeu todos os bytes.

## Investigue um download indisponível

| Status e erro | Significado e recuperação |
| --- | --- |
| **401**, `Invalid or expired API key` | Substitua o token ausente, revogado ou vencido antes de pedir outra autorização de download. |
| **403**, `Access denied` | Você não é membro do espaço de trabalho do arquivo. |
| **403**, `This file is outside the folder you're confined to` | A restrição de pasta da participação exclui esse arquivo. |
| **403**, `You don't have download permission` | Peça a um administrador a permissão de download. Permissão de prévia não a substitui. |
| **403**, `This file is view-only and cannot be downloaded` | Respeite o bloqueio de só visualização. O endpoint não fornece bytes para download. |
| **403**, `This file is locked. Enter the lock password to access it.` | Obtenha um token de desbloqueio válido pelo fluxo autorizado e envie `ut`. |
| **403**, `Invalid or expired unlock token. Please re-enter the password.` | Repita o desbloqueio autorizado. O token antigo não é mais válido. |
| **404**, `File not found` | Confira o ID e a região opcional. Conteúdo oculto e ancestrais bloqueados usam de propósito a mesma resposta de conteúdo ausente. |
| **429** com `Retry-After` | Aguarde os segundos indicados. O limite de requisições ou de bytes de download da chave pode recusar antes de existir uma URL. |
| **500**, `Download failed: …` | A assinatura da URL falhou. Guarde o erro sem dados sensíveis e tente depois. Não publique detalhes do armazenamento nem credenciais em registros. |

Um arquivo com bloqueio completo pode ser desbloqueado com `POST /api/files/{file_id}/unlock` e JSON `{"password":"REPLACE_WITH_LOCK_PASSWORD"}`. O `unlock_token` retornado vale por **uma hora**, pertence a quem faz a chamada e não remove o bloqueio. Esse POST exige escopo total: uma chave REST só de leitura não pode chamá-lo. Use uma credencial separada e autorizada de acesso total para essa etapa de senha ou o app conectado à conta e mantenha o token privado. Evite tentativas repetidas de adivinhar a senha. O desbloqueio tem limite de tentativas.

Antes de assinar a URL, são verificados a participação no espaço de trabalho, o acesso à página de arquivos, a restrição a uma pasta, a permissão de download, o conteúdo oculto/bloqueios de ancestrais, o bloqueio do próprio arquivo, a versão e a cota de bytes. Uma autorização vencida não apaga o arquivo armazenado. Baixar não cria link de compartilhamento nem notifica um destinatário escolhido.

## Proteja a cópia baixada e a URL

Revogar a chave de API impede novas autorizações autenticadas, mas não revoga uma URL de armazenamento já emitida. Aguarde o fim do seu curto prazo de validade. Não coloque URLs assinadas em capturas de tela, relatos de erro, registros de consulta ou análises de uso. Não execute comandos com rastreamento do shell enquanto houver segredos.

O arquivo local é uma cópia separada sob seu controle. Excluir ou alterar o arquivo na nuvem não remove essa cópia baixada. Remova o arquivo temporário da autorização de download após o uso e guarde os dados baixados com as permissões exigidas pelo conteúdo.

## Resultado esperado

A saída local tem a versão escolhida e o tamanho informado pela autorização de download. O arquivo armazenado fica em seu espaço de trabalho. A URL temporária dá acesso só durante a validade, e a cópia baixada fica disponível independentemente desse prazo.

## Guias relacionados

- [Autenticação da API REST e listagem de espaços de trabalho](/developers/rest-api-quickstart)
- [Gerencie a credencial usada para autorizações de download](/developers/api-key)
