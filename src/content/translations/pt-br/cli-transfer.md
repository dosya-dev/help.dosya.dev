---
{
  "articleId": "hc-cli-transfer",
  "locale": "pt-br",
  "revision": 1,
  "title": "Envie e baixe arquivos com a CLI do dosya",
  "summary": "Transfira um arquivo de teste com espaço de trabalho e caminhos explícitos. Entenda retomada, simultaneidade e substituição. Verifique os bytes baixados com segurança.",
  "category": "developers",
  "articleSlug": "cli-transfer",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Fontes revisadas em 2026-10-14. Opções de comando, resolução de caminhos, verificação de envios, limites para novas tentativas e envio em várias partes, retomada por arquivo auxiliar, segmentação de download, renovação de URL, confirmação de substituição, verificação de ETag, saída JSON e comportamento de saída verificados em apps/cli/src/commands/upload.ts, apps/cli/src/batch-upload.ts, apps/cli/src/multipart.ts, apps/cli/src/commands/download.ts, apps/cli/src/resolver.ts, apps/cli/tests/integration/upload.test.ts, apps/cli/tests/integration/download.test.ts, apps/cli/tests/unit/multipart.test.ts e apps/cli/README.md. Só evidências locais do repositório. Nenhuma requisição em produção. Correção de unidade revisada localmente em 2026-10-22 com base em apps/api/src/pages/api/upload/init.ts e apps/api/src/lib/upload/body-pipeline.ts: o limite para envio em várias partes é 50 × 1024 × 1024 bytes. O texto agora usa MiB. Nenhuma requisição em produção.",
  "related": [
    "hc-cli-workspace",
    "hc-cli-download-folder",
    "hc-upload-files"
  ],
  "keywords": [
    "envio pela CLI do dosya",
    "download pela CLI do dosya",
    "envio de arquivo com retomada",
    "transferência de arquivo pela linha de comando",
    "envio de arquivo"
  ],
  "sourceRevision": 7,
  "sourceHash": "8ee67f68bcd13283faa88e7e2da8dab1d8e2aaa33c7edfc0bcb6ae9f684ff8cf"
}
---
Comece com um arquivo não confidencial, um espaço de trabalho explícito e caminhos locais separados de origem e download. Um envio bem-sucedido cria conteúdo salvo no dosya. Baixar com `--force` pode substituir um arquivo local. Verifique o envio e o download antes de automatizar qualquer comando.

## Etapas

Escolha um espaço de trabalho e, se quiser, um ID de pasta de destino:

```bash
DOSYA_WORKSPACE_ID='ws_REPLACE_ME'
DOSYA_FOLDER_ID='fld_REPLACE_ME'

printf 'Dosya CLI transfer check\n' > cli-transfer-check.txt
dosya upload ./cli-transfer-check.txt \
  --workspace "$DOSYA_WORKSPACE_ID" \
  --folder "$DOSYA_FOLDER_ID"
```

Omita `--folder` para enviar à raiz do espaço de trabalho. Sem `--workspace` nem padrão salvo, o comando para com `Workspace ID required. Use -w <id> or set default: dosya workspace use <id>`. Um caminho local ausente gera `File not found: …`. Um diretório sem `--recursive` é recusado, sem perder a estrutura de pastas de forma inesperada.

A CLI lê as regras atuais de envio do espaço de trabalho antes da transferência, se o endpoint estiver disponível. Extensões bloqueadas e arquivos acima do tamanho máximo são recusados localmente com a regra do servidor. Um total acima do armazenamento restante gera aviso. A decisão final da cota cabe ao servidor. A função e a chave devem permitir envio.

Arquivos acima de **50 MiB** usam envio em várias partes. Cada parte pode ser tentada de novo. Um arquivo auxiliar de retomada `<filename>.dosya-upload` registra a sessão. Repita o comando após uma interrupção. O arquivo auxiliar só é usado se tamanho e hora de modificação ainda coincidirem. É removido após o sucesso. Arquivos menores usam uma requisição em fluxo, com novas tentativas após 1, 3 e 8 segundos para falhas que permitem repetição.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-transfer-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-transfer-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" alt="Envio e download de arquivo na CLI do dosya com espaço de trabalho explícito, resultado do envio, destino separado e comparação de tamanho ou integridade." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Guarde o arquivo original, envie uma vez, baixe com outro nome e compare o resultado antes de ampliar o uso do comando. <a class="workflow-map-full" href="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-transfer-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Capture o ID do arquivo enviado

Para scripts, use JSON em vez de interpretar texto de progresso:

```bash
dosya upload ./cli-transfer-check.txt \
  --workspace "$DOSYA_WORKSPACE_ID" \
  --folder "$DOSYA_FOLDER_ID" \
  --json > upload-result.json

DOSYA_FILE_ID=$(python3 -c 'import json; print(json.load(open("upload-result.json"))["file"]["id"])')
printf '%s\n' "$DOSYA_FILE_ID"
```

A resposta do envio de um único arquivo contém `file.id` e `file.name`. Guarde `upload-result.json` só se precisar dos metadados. Ele não contém a chave de API. Para enviar uma substituição deliberada como nova versão, use `--version-of` com o ID ou caminho de um arquivo existente:

```bash
dosya upload ./report-v2.pdf --workspace "$DOSYA_WORKSPACE_ID" --version-of reports/report.pdf
```

Enviar uma versão muda a versão atual do arquivo salvo. Guarde a origem local até a nova versão aparecer no dosya. Não use `--version-of` ao criar um arquivo separado.

## Baixe para outro caminho local

Indique o arquivo pelo ID retornado ou caminho relativo ao espaço de trabalho:

```bash
mkdir -p ./dosya-transfer-check
dosya download "$DOSYA_FILE_ID" --output ./dosya-transfer-check/received.txt
cmp ./cli-transfer-check.txt ./dosya-transfer-check/received.txt
```

Se `--output` indicar um diretório, o nome do servidor é usado dentro dele. Sem a opção de saída, a CLI usa o diretório atual. Se o destino já existir, a CLI pede confirmação antes de substituí-lo no terminal interativo. Em JSON ou execução não interativa, para com `already exists. Use --force to overwrite.` `--force` substitui o caminho local sem outra confirmação.

Downloads usam uma conexão para arquivos pequenos e até **8 conexões paralelas por padrão** para objetos maiores. `--connections` aceita 1–16. Downloads segmentados interrompidos mantêm `<output>.dosya-download`. Repita o comando com o mesmo arquivo e caminho para retomar e aproveitar as faixas já concluídas. URLs temporárias expiradas são renovadas até três vezes.

Após a transferência, a CLI confere o conteúdo salvo com um ETag de origem reconhecido: MD5 normal ou formato composto de várias partes do dosya. Formatos desconhecidos são ignorados, sem adivinhar. `--no-verify` desativa a verificação de integridade. Use essa opção apenas em caso de incompatibilidade diagnosticada. Só o tamanho não detecta toda corrupção.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Página de configuração do Zapier no dosya, separada dos comandos de terminal e da chave de API usados pela CLI do dosya." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>A CLI usa sua própria chave de API com REST habilitado. Convite e configuração do Zapier não configuram transferências de terminal. <a href="/screenshots/zapier-setup-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Transfira pastas e vários arquivos

Envie um diretório com `--recursive`. Por padrão, o dosya cria uma pasta superior com o nome do diretório local. Adicione `--contents` para pôr só o conteúdo no destino selecionado:

```bash
dosya upload ./project --recursive --workspace "$DOSYA_WORKSPACE_ID" --parallel 3
dosya upload ./project --recursive --contents --workspace "$DOSYA_WORKSPACE_ID"
```

Por padrão, são 3 envios simultâneos, com máximo de 16. Esse número é reduzido se o limite de envios simultâneos do espaço de trabalho for menor. Para baixar uma pasta remota, use o fluxo recursivo específico. Para vários arquivos escolhidos num arquivo compactado, use `dosya download --zip FILE... -o bundle.zip`.

## Resultado esperado

O envio informa um ID específico de arquivo no espaço de trabalho e na pasta desejados. Baixar esse ID para outro caminho local termina sem ambiguidade de substituição. `cmp` ou a verificação de integridade da CLI confirma que os bytes recebidos coincidem com a origem.

## Guias relacionados

- [Selecione o espaço de trabalho certo na CLI](/developers/cli-workspace)
- [Baixe uma árvore inteira de pastas](/developers/cli-download-folder)
- [Envie arquivos no app web](/uploading/files-and-folders)
