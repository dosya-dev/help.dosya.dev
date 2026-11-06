---
{
  "articleId": "hc-cli-download-folder",
  "locale": "pt-br",
  "revision": 1,
  "title": "Baixe uma pasta com a CLI do dosya",
  "summary": "Localize uma pasta remota, baixe a árvore para um diretório local vazio, revise falhas parciais e compare nomes e tamanhos do resultado com segurança.",
  "category": "developers",
  "articleSlug": "cli-download-folder",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Fontes revisadas em 2026-10-14. Sintaxe de comando recursivo, resolução de pasta, cópias instantâneas da árvore, confinamento de caminhos relativos, lotes de manifesto com 500 arquivos, arquivos temporários, saída e comportamento de falha verificados em apps/cli/src/commands/download.ts, apps/cli/src/resolver.ts, apps/cli/src/sync/remote.ts, apps/cli/src/sync/safe-path.ts, apps/api/src/pages/api/sync/download-manifest.ts, apps/cli/tests/unit/sync-safe-path.test.ts, apps/cli/tests/unit/sync-safe-path-symlink.test.ts e apps/cli/README.md. Só evidências locais do repositório. Nenhuma requisição em produção.",
  "related": [
    "hc-cli-transfer",
    "hc-cli-workspace",
    "hc-download-folder-archive"
  ],
  "keywords": [
    "baixar pasta pela CLI do dosya",
    "download recursivo de pasta",
    "baixar pasta da nuvem",
    "comando dosya download recursive",
    "backup de pasta pela CLI"
  ],
  "sourceRevision": 5,
  "sourceHash": "fe8b286b28ee2d5bb64851a711bbeb568ac92b3379a18b04b4952181669b0c0e"
}
---
Use `dosya download --recursive` para copiar cada arquivo visível de uma pasta do dosya para um diretório local, mantendo a árvore relativa. Comece com um destino vazio. O modo recursivo grava cada caminho retornado sem pedir confirmação de substituição por arquivo.

## Prepare a origem e o destino

A credencial precisa de acesso de leitura ao espaço de trabalho. A função deve permitir acesso a arquivos e downloads. Restrições a pastas, conteúdo oculto e bloqueios podem reduzir o que a cópia instantânea da árvore retorna.

Liste primeiro a pasta pai e copie o ID da pasta ou confirme o caminho exato:

```bash
DOSYA_WORKSPACE_ID='ws_REPLACE_ME'
dosya ls --workspace "$DOSYA_WORKSPACE_ID"
```

Crie outro destino local e confirme que está vazio:

```bash
DEST='./dosya-folder-check'
mkdir -p "$DEST"
find "$DEST" -mindepth 1 -print -quit
```

Se o último comando mostrar algo, escolha outro diretório. O download recursivo não aplica a confirmação interativa de substituição do comando de arquivo único, a verificação de `--force`, o arquivo auxiliar de retomada segmentada nem o verificador de integridade por ETag.

<figure class="help-screenshot"><a href="/screenshots/cli-download-folder-help-workflow-2026-10-14.webp"><img src="/screenshots/cli-download-folder-help-workflow-2026-10-14.webp" alt="Download recursivo de pasta na CLI do dosya: use um caminho remoto verificado e destino vazio. Depois, compare árvore e tamanhos." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Localize a pasta remota primeiro, mantenha o destino local vazio e compare a árvore concluída com a origem após o comando terminar. <a href="/screenshots/cli-download-folder-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

Use um caminho relativo ao espaço de trabalho:

```bash
dosya download --recursive reports/2026 \
  --workspace "$DOSYA_WORKSPACE_ID" \
  --output "$DEST"
```

Você também pode usar o ID da pasta ou incluir o espaço de trabalho na referência:

```bash
dosya download -r fld_REPLACE_ME -w "$DOSYA_WORKSPACE_ID" -o "$DEST"
dosya download -r "${DOSYA_WORKSPACE_ID}:reports/2026" -o "$DEST"
```

`ws_ID:path` tem prioridade sobre `--workspace`. `--workspace` tem prioridade sobre o padrão salvo. Se um caminho não for encontrado, o comando informa `No such folder: …` ou `No such file or folder: …`. Passar um arquivo ao modo recursivo falha porque o resolvedor exige uma pasta explicitamente.

O comando obtém uma cópia instantânea da árvore remota, monta os caminhos abaixo da pasta escolhida e pede URLs temporárias em grupos de até **500 IDs de arquivo**. Cada objeto é gravado primeiro num caminho `.dosya-partial` e só renomeado após a resposta terminar. Caminhos do servidor que saiam do destino, inclusive por navegação a diretórios superiores ou links simbólicos inseguros, são recusados.

Uma pasta remota vazia mostra `No files to download.` e termina com sucesso. As pastas são representadas pelos caminhos dos arquivos baixados. Uma subpasta interna vazia pode não criar um diretório local.

## Leia o resultado da execução

A saída interativa termina com `Downloaded N file(s) to DEST/`. Se um arquivo falhar, o comando mostra uma linha como `Failed: relative/path: HTTP STATUS`, continua baixando os demais, resume os downloads concluídos e sai com código diferente de zero.

Para automação, peça saída estruturada:

```bash
dosya download --recursive reports/2026 \
  --workspace "$DOSYA_WORKSPACE_ID" \
  --output "$DEST" \
  --json > recursive-download-result.json
python3 -m json.tool recursive-download-result.json
```

O JSON tem `ok`, `downloaded` e `failures`. Trate `ok: false` ou qualquer item com falha como cópia local incompleta. Os arquivos concluídos continuam no destino. Decida se vai tentar em outro diretório vazio ou reconciliar a árvore parcial de propósito. Não presuma que repetir seja uma substituição atômica.

## Compare conteúdo remoto e local

Registre a árvore local e os tamanhos sem alterá-la:

```bash
find "$DEST" -type f -print0 \
  | sort -z \
  | xargs -0 -n1 sh -c 'wc -c < "$1" | tr -d "\n"; printf "  %s\n" "$1"' sh
```

Compare contagem, nomes relativos e tamanhos em bytes com a pasta do dosya. Para verificar um backup com mais segurança, baixe arquivos críticos individualmente com `dosya download FILE -o NEW_PATH`, que executa a verificação de ETag compatível da CLI, ou calcule uma soma de verificação no nível da aplicação e compare com uma referência em que já confia. O modo recursivo confirma a conclusão HTTP e informa as falhas. Não calcula o hash de cada arquivo salvo.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Visão geral da CLI do dosya com o comando de download recursivo de pastas documentado para quem usa o terminal." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Use a compilação atual da CLI e `dosya download --help` se a versão instalada não tiver as opções recursivas mostradas aqui. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Recupere-se de falhas comuns

**`Folder required.`** Ponha a pasta remota após `--recursive`, como `dosya download -r reports -o ./backup`.

**`No workspace for "…".`** Adicione `ws_ID:` ao caminho, passe `--workspace` ou defina o espaço de trabalho padrão.

**Faltam caminhos, mas não aparece erro HTTP.** Confira se a chave ou o membro tem acesso restrito a uma pasta, se o conteúdo está oculto e se a função atual permite download.

**Um arquivo local já existia.** O modo recursivo exige um destino preparado e não pede confirmação para cada caminho. Se a cópia local anterior foi substituída, restaure seu backup. Repita num diretório vazio.

**Uma execução parou no meio.** Revise o array de falhas ou stderr, guarde essas informações para diagnóstico e use outro destino para verificar do zero. A retomada por `.dosya-download` de arquivo único não se aplica a pastas recursivas.

## Resultado esperado

O comando termina com sucesso e zero falhas. O destino tem os mesmos caminhos de arquivo visíveis e tamanhos em bytes da subárvore remota selecionada. O diretório local estava vazio antes de começar este download controlado.

## Guias relacionados

- [Envie e baixe arquivos individuais](/developers/cli-transfer)
- [Verifique o espaço de trabalho da CLI](/developers/cli-workspace)
- [Baixe uma pasta pelo app web](/uploading/download-folder-archive)
