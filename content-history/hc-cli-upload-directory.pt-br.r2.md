---
{
  "articleId": "hc-cli-upload-directory",
  "locale": "pt-br",
  "revision": 2,
  "title": "Envie um diretório com a CLI do dosya",
  "summary": "Envie uma pasta pela linha de comando com opções de espaço de trabalho e pasta, caminhos recursivos, progresso, relatório de falhas parciais, transferências com retomada e novas execuções que pulam arquivos já enviados.",
  "category": "developers",
  "articleSlug": "cli-upload-directory",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Revisado localmente em 2026-12-11 com base em apps/cli/src/commands/upload.ts, apps/cli/src/compare.ts, apps/cli/src/multipart.ts e apps/cli/tests/unit/backup-ready-2026-12-11.test.ts para a CLI 1.2.0. Comandos de produção não foram executados.",
  "related": [
    "hc-cli-install",
    "hc-cli-transfer",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "envio de diretório pela CLI",
    "enviar pasta pela linha de comando",
    "envio recursivo",
    "envio em várias partes",
    "retomar envio",
    "ID do espaço de trabalho",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "4d4256f88c6d947aae5e9a04fced2d20ea8b35d815332e82a454576c7ce4bbaa"
}
---
Use `dosya upload ./sample-source --recursive --workspace ws_example` para enviar uma pasta pela linha de comando. Troque o espaço reservado pelo ID real do espaço de trabalho. Por padrão, o dosya cria ou reutiliza uma pasta de destino chamada `sample-source` e preserva os caminhos dos arquivos abaixo dela. `--contents` põe o conteúdo direto no destino escolhido.

<figure class="help-screenshot"><a href="/screenshots/cli-upload-directory-help-workflow-2026-10-14.webp"><img src="/screenshots/cli-upload-directory-help-workflow-2026-10-14.webp" alt="Fluxo de envio de diretório pela CLI do dosya: execute o envio recursivo e guarde o resumo da transferência. O destino contém a estrutura esperada de diretórios." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Fluxo de envio de diretório pela CLI do dosya: execute o envio recursivo e guarde o resumo da transferência. O destino contém a estrutura esperada de diretórios. <a href="/screenshots/cli-upload-directory-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

A imagem do fluxo é uma ilustração. As opções e os limites abaixo foram conferidos no processamento atual dos comandos e na implementação da transferência.

## Autentique-se e escolha o destino

Instale a CLI e confira `dosya upload --help`. Em [Perfil → Chaves de API](https://app.dosya.dev/profile/api), selecione **Criar chave de API**, escolha **Acesso total** para navegar e enviar, permita **API REST** nas restrições de protocolo e fixe o espaço de trabalho desejado se precisar. Guarde a chave completa após **Gerar chave**.

```sh
dosya auth login
dosya workspace list
dosya workspace use ws_example
```

Digite a credencial no campo oculto **Enter API key:**. Troque `ws_example` pelo ID retornado na lista de espaços de trabalho. O último comando salva o padrão. Você pode omiti-lo e passar `--workspace` em todo envio. A variável `DOSYA_API_KEY` fornecida pelo ambiente tem prioridade sobre a chave salva. A CLI tem uma configuração salva, sem perfis nomeados de conta. Confira a conta autenticada e o espaço de trabalho antes da transferência de arquivos privados.

Sua participação no espaço de trabalho deve permitir o envio e a criação das pastas necessárias. Uma chave só de envio não executa a sequência de navegação e verificação. Uma só de leitura não envia. Regras do espaço de trabalho, limites da chave, capacidade de armazenamento e restrições de pasta ainda valem para acesso total. Para escolher uma pasta existente, obtenha o ID em `dosya ls --workspace ws_example` e passe `--folder fld_example`. A pasta deve pertencer ao espaço selecionado e estar no alcance permitido.

## Revise a árvore local antes de enviar

- Diretórios internos são percorridos recursivamente. Arquivos comuns ocultos, incluindo `.env` e arquivos com ponto inicial, são incluídos. O comando não tem arquivo de exclusões nem opção de excluir caminhos. Prepare um diretório só com o que deseja enviar se houver segredos ou arquivos indesejados.
- Links simbólicos internos, sockets e entradas de dispositivo são ignorados. A saída normal mostra **Skipping … non-regular file(s)**. O caminho superior fornecido usa stat normal do sistema de arquivos. Não use um link simbólico como origem se pretende evitar seu destino.
- Só são criados diretórios necessários para arquivos aceitos. Subpastas vazias não são copiadas. Uma árvore sem arquivos comuns falha com **Directory is empty.**
- Arquivos enviados com o mesmo nome de arquivos ativos na mesma pasta de destino tornam-se novas versões, sem criar outro arquivo independente. Uma chave Somente envio recusa esses arquivos. Sem `--skip-existing`, uma nova execução cria versões até de arquivos inalterados. Arquivos que existem só no destino remoto nunca são removidos.

Mantenha a origem inalterada até terminar a transferência e a verificação. Escolha uma pasta nova de teste se o destino já contiver cópias de trabalho.

## Etapas: envie o diretório

```sh
dosya upload ./sample-source --recursive --workspace ws_example --parallel 3
```

Para colocar o diretório dentro de uma pasta remota existente:

```sh
dosya upload ./sample-source --recursive --workspace ws_example --folder fld_example
```

Para pular o nível extra `sample-source`:

```sh
dosya upload ./sample-source --recursive --contents --workspace ws_example --folder fld_example
```

Ponha entre aspas caminhos locais com espaços. A forma curta de `--recursive` é `-r`. A de `--workspace` é `-w`. Por padrão, são **3** envios simultâneos de arquivos, com máximo de **16**. Defina o número com `--parallel` ou `-c`. A CLI reduz a simultaneidade do diretório ao limite de sessões do espaço de trabalho quando ele é menor. Num único arquivo em várias partes, a opção controla partes paralelas.

Arquivos comuns de até **5 MiB** são agrupados em requisições de até **200 arquivos** e **48 MiB** de dados. Até **4** lotes são executados ao mesmo tempo, com limite adicional da simultaneidade escolhida. Se não puder usar um lote, a CLI passa a envios individuais. Arquivos acima de **50 MiB** usam envios com retomada e partes de **10 MiB**. A última pode ser menor. São limites da transferência, sem garantir permissão para qualquer tamanho. Regras de extensão, tamanho máximo, cota do membro e armazenamento disponível ainda podem impedir o envio.

A CLI lê as regras do espaço de trabalho antes de criar pastas. A saída normal lista até **10** caminhos recusados e continua com os aceitos. Ignorar violações não comprova o envio do diretório inteiro. Com `--json`, qualquer arquivo recusado gera `files_rejected` e saída **2** antes de criar pastas. Se a estimativa não couber na cota, avisa e deixa o servidor decidir por arquivo. Alguns podem falhar.

## Leia o resultado e verifique a árvore remota

A saída normal informa primeiro a contagem e o tamanho total. O progresso interativo vai para stderr, seguido de **Done. N uploaded, M failed.** Use JSON se o script precisar de IDs e resultados por arquivo:

```sh
dosya upload ./sample-source --recursive --workspace ws_example --json > upload-result.json
```

O resultado do diretório contém `uploaded`, `failed`, `failures` e `files`. Entradas bem-sucedidas incluem ID, nome, tamanho e versão do arquivo. Confira o código de saída junto com o JSON. Uma falha de transferência ou de criação de pasta resulta no código **1**, mesmo se outros arquivos terminarem. Categorias globais incluem **2** uso, **3** autenticação, **4** rede, **5** sem permissão e **75** manutenção. Sucesso é **0**.

Abra **Arquivos** no mesmo espaço de trabalho e confira a raiz criada e as pastas internas. Compare nomes, tamanhos e contagens esperadas com a árvore local. Baixe e abra um arquivo representativo. Revise caminhos ignorados e avisos. Um aviso ao criar uma pasta pode fazer os arquivos descendentes serem enviados para uma pasta pai existente. Só a contagem de sucesso não comprova a estrutura correta.

## Interrupções, retomada e novas tentativas seguras

Ctrl+C mostra **Interrupted.** e sai com **130**. Arquivos concluídos e pastas criadas continuam no armazenamento na nuvem. Interromper não desfaz a transação nem os remove.

Para arquivos em várias partes, a CLI grava `<local-file>.dosya-upload` antes de enviar bytes e o remove após concluir. Outro envio desse arquivo exato pode reutilizar partes salvas se o tamanho em bytes e a hora de modificação ainda coincidirem e as URLs de retomada pertencerem ao host de API configurado. Guarde o arquivo auxiliar de retomada e não o edite. Envios em fluxo único repetem falhas temporárias até **3** vezes após **1, 3 e 8 segundos**. Recusas 4xx não são repetidas como erro temporário.

Num diretório interrompido, ou numa pasta que você envia de novo toda noite, execute o mesmo comando com `--skip-existing`:

```sh
dosya upload ./sample-source --recursive --skip-existing --workspace ws_example
```

Antes de enviar qualquer coisa, a CLI lê o que já existe no destino e compara cada arquivo local com o arquivo do mesmo caminho por tamanho e SHA-256. Arquivos iguais são pulados, arquivos alterados são enviados como nova versão e arquivos novos são enviados normalmente. A saída normal informa **N file(s) already on dosya, skipped** antes da transferência, e `--json` acrescenta `skipped` e `skipped_files`. Um arquivo que o dosya ainda não calculou o hash é comparado só pelo tamanho, e a saída diz quantos foram comparados assim. A opção exige uma chave que possa listar arquivos. Chaves Somente leitura não podem enviar e chaves Somente envio não podem listar, então use Backup ou Acesso total. Se não for possível ler a listagem, nada é enviado. Sem a opção, uma nova execução envia todos os arquivos de novo, e cada um vira uma nova versão de si mesmo.

A varredura recursiva nunca envia arquivos auxiliares `.dosya-upload`. Se a sessão antiga não servir mais, remova só o arquivo auxiliar de retomada daquele arquivo ao reiniciar de propósito. Remover o auxiliar local não afeta arquivos já na nuvem.

## Resolva a recusa exata

| Saída | Próxima ação |
| --- | --- |
| `Use --recursive to upload a directory.` | Adicione `--recursive` após conferir a árvore de origem. |
| `Workspace ID required.` | Forneça `--workspace` ou defina um padrão com `dosya workspace use`. |
| `Every file was refused by this workspace's upload rules.` | Revise restrições de extensão e tamanho. Não repita a mesma entrada. |
| `--version-of can only be used with a single file.` | Use envio recursivo comum ou envie um arquivo substituto com alvo de versão explícito. |
| `Warning: failed to create folder` | Pare de confiar nas contagens, confira onde os arquivos foram salvos e corrija permissão ou destino da pasta antes de tentar de novo. |

A opção `--version-of` só se aplica a um arquivo, não a um diretório. Permite indicar explicitamente um arquivo existente. Recuperar versões depende da retenção do histórico do espaço de trabalho. Guarde a pasta local original até verificar tudo.

## Resultado esperado

Arquivos aceitos aparecem abaixo do destino escolhido com os caminhos relativos esperados ou direto no destino ao usar --contents. O resultado completo inclui caminhos ignorados e recusados e falhas parciais, além de arquivos enviados. Confira antes de declarar a pasta concluída.

## Guias relacionados

- [Instale a CLI do dosya](/developers/cli-install)
- [Histórico de versões de arquivo](/files/version-history)
- [Faça backup de uma pasta com a CLI do dosya](/developers/cli-backup-folder)
