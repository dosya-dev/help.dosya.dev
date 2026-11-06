---
{
  "articleId": "hc-rclone-download",
  "locale": "pt-br",
  "revision": 1,
  "title": "Baixar arquivos com rclone",
  "summary": "Baixe arquivos da nuvem com uma conexão remota WebDAV rclone só de leitura, simule os caminhos, resolva coincidências locais e confira o conteúdo obtido.",
  "category": "integrations",
  "articleSlug": "rclone-download",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado em 2026-10-14: apps/api/src/lib/webdav/auth.ts, apps/api/src/pages/webdav/[...path].ts, apps/api/src/lib/webdav/views.ts, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/methods/get.conditional.unit.test.ts, apps/api/src/lib/webdav/methods/get.ancestor-lock.unit.test.ts, apps/api/src/lib/webdav/xml.ts, apps/api/src/lib/usage/plan-limits.ts, apps/api/src/lib/plans.ts, apps/web/src/pages/integrations/webdav.tsx, apps/web/src/components/api-keys/create-key-dialog.tsx e src/pages/developer/rclone.astro. Referências oficiais conferidas: https://rclone.org/webdav/, https://rclone.org/commands/rclone_copy/, https://rclone.org/commands/rclone_check/, https://rclone.org/local/, https://rclone.org/docs/ e https://rclone.org/commands/rclone_obscure/. Removida a imagem não pertinente do Cyberduck e reutilizada a captura de tela real rclone-download-complete de 2026-10-11 e as conferências dos bytes de origem do histórico hc-rclone-copy. Mapa de fluxo de trabalho mantido. Novo check e opções apenas documentados, testados com segurança em ambientes locais, não em produção. Revisão local do repositório, comandos conferidos sem credenciais de produção. Correção da revisão: aquisição de vaga de uso por GET conferida em apps/api/src/lib/webdav/methods/get.ts, arquivos paralelos versus fluxos de intervalos por arquivo conferidos em https://rclone.org/docs/#multi-thread-streams-int e #multi-thread-cutoff-sizesuffix. Interpretação das opções e conteúdo do comando de download serial verificados em ambiente local temporário, não em conexão remota de produção.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "rclone baixar arquivos do armazenamento na nuvem",
    "download WebDAV com rclone",
    "cópia remota para local",
    "verificação com rclone",
    "chave de API só de leitura",
    "download de arquivo"
  ],
  "sourceRevision": 6,
  "sourceHash": "43ee537b264f63e493d012306cf6ac020ebf0f3cbbe76e612dfa975612ba844a"
}
---
Para baixar arquivos do armazenamento do dosya com rclone, informe primeiro o caminho remoto e depois o diretório local. Este exemplo baixa o conteúdo de `All/rclone-checks` para `./sample-download`, mantendo os originais na nuvem:

```sh
rclone copy dosya-webdav:All/rclone-checks ./sample-download --progress
```

Comece com um novo destino local. Confira a configuração e a simulação abaixo antes de executar nos seus arquivos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rclone-download-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-download-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-download-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho de “Baixar arquivos com rclone”: copie da conexão remota para uma pasta local vazia e confira se os arquivos locais correspondem à seleção remota." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho de “Baixar arquivos com rclone”: copie da conexão remota para uma pasta local vazia e confira se os arquivos locais correspondem à seleção remota. <a class="workflow-map-full" href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rclone-download-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Prepare uma conexão remota WebDAV só de leitura

Instale o rclone pelos [downloads oficiais](https://rclone.org/downloads/) e execute `rclone version`. Entre no dosya com a conta proprietária da chave e selecione o espaço de trabalho dos arquivos. A conta precisa de acesso aos arquivos e permissão de download. Sua função deve permitir WebDAV.

Em [Perfil → Chaves de API](https://app.dosya.dev/profile/api), selecione **Criar chave de API**, escolha **Somente leitura** para baixar e permita **WebDAV** em **Restrições e validade → Protocolos**. Confira o alcance de espaço de trabalho e pasta e guarde a chave completa após **Gerar chave**. Credenciais de **Somente envio** não permitem leitura. Em **Integrações → WebDAV** do espaço de trabalho escolhido, copie o endereço HTTPS completo em **Endpoint e credenciais**, incluindo caminho de montagem e barra final.

Execute `rclone config`, crie a conexão remota `dosya-webdav` e informe:

| Configuração | Valor |
| --- | --- |
| Storage | `webdav` |
| URL | Endereço de montagem WebDAV do espaço de trabalho copiado |
| Vendor | `other` |
| User | E-mail do proprietário da chave de API |
| Password | Informe a chave de API completa nos prompts ocultos de senha |
| Bearer token | Vazio |
| Advanced configuration | No nesta configuração |
| Keep remote | Yes |


A [referência oficial do módulo de acesso WebDAV](https://rclone.org/webdav/) documenta essas configurações. Proteja o arquivo de configuração e não exponha a credencial em argumentos de processos. A senha ofuscada é reversível. Veja [rclone obscure](https://rclone.org/commands/rclone_obscure/).

## Etapas: encontre a origem correta e simule

```sh
rclone listremotes
rclone lsf dosya-webdav:
rclone lsf dosya-webdav:All/rclone-checks --recursive
rclone copy dosya-webdav:All/rclone-checks ./sample-download --dry-run --progress
```

Use uma pasta existente da nuvem que você possa ler. Uma conexão comum lista **All**, **Documents**, **Videos**, **Images**, **Shared** e **Deleted**. `All/` acessa a árvore ativa do espaço de trabalho. Uma chave ancorada mostra diretamente os itens da pasta permitida, então a origem correta pode ser `dosya-webdav:rclone-checks`. Se a chave estiver ancorada na própria `rclone-checks`, use `dosya-webdav:`. Confira a listagem da raiz em vez de acrescentar `All/` a todo endereço.

A simulação não faz transferência permanente. Confira os nomes e a direção da conexão remota para o computador, depois repita a cópia sem `--dry-run`. Coloque caminhos locais com espaços entre aspas. Caminhos relativos partem do diretório atual do terminal. O diretório de destino é criado se não existir e recebe o conteúdo da origem, sem um nível extra `rclone-checks`. Veja essas regras em [rclone copy](https://rclone.org/commands/rclone_copy/).

<figure class="help-screenshot">
  <a href="/screenshots/rclone-download-complete-2026-10-11.webp"><img src="/screenshots/rclone-download-complete-2026-10-11.webp" alt="Captura do Terminal baixando a amostra rclone-checks: duas transferências concluídas para sample-download com saída bem-sucedida do comando." width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Verificação nativa no Terminal: o rclone baixa os dois arquivos de <strong>All/rclone-checks</strong> para o diretório separado <strong>sample-download</strong> e termina com saída zero. <a href="/screenshots/rclone-download-complete-2026-10-11.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>


Esta captura real usa rclone **1.75.2 no macOS** num ambiente isolado de um espaço de trabalho do dosya. Os dois arquivos baixados foram comparados aos bytes da origem. Seu endereço e os nomes escolhidos serão diferentes. A captura não comprova transferência em produção nem verifica todos os sistemas operacionais.

## Arquivos locais existentes e downloads interrompidos

`copy` preserva arquivos locais exclusivos do destino, mas pode substituir um arquivo diferente no mesmo caminho relativo. Escolha um diretório vazio para evitar essa coincidência. Se quiser apenas acrescentar arquivos a uma pasta existente, `--ignore-existing` ignora caminhos existentes, inclusive arquivos desatualizados ou incompletos com esses nomes. Não é uma verificação de integridade. Veja as [opções de copy](https://rclone.org/docs/#ignore-existing).

Por padrão, o rclone baixa para um arquivo temporário e o renomeia ao concluir. `--inplace` muda isso e pode deixar o destino parcialmente gravado. Após interrupção, mantenha os arquivos locais concluídos e repita a cópia conferida. O rclone pode ignorar itens que considera inalterados, mas não presuma que retomará o arquivo parcial no mesmo byte entre execuções. Confira após tentar de novo, sobretudo com metadados de comparação limitados. Veja o [módulo de acesso local do rclone](https://rclone.org/local/) e a [opção de transferência no próprio destino](https://rclone.org/docs/#inplace).

O WebDAV do dosya informa suporte a intervalos de bytes e atende **um intervalo por requisição**. Um intervalo válido retorna **206** com `Content-Range`. Um intervalo impossível retorna **416**. Cada GET de fluxo, inclusive cada requisição de intervalo, ocupa sua própria vaga de transferência simultânea. Esse suporte não promete que o cliente retomará um arquivo parcial.

O rclone transfere **4 arquivos por vez**. Separadamente, um arquivo baixado para o computador acima do limiar padrão de **256 MiB** pode usar **4 fluxos de intervalos simultâneos**. Usar apenas `--transfers 1` limita arquivos paralelos, mas um arquivo grande ainda pode exceder uma vaga. Repita o download conferido com os dois controles:

```sh
rclone copy dosya-webdav:All/rclone-checks ./sample-download --progress --transfers 1 --multi-thread-streams 0
```

`--multi-thread-streams 0` desativa múltiplos fluxos por arquivo. O [controle de arquivos paralelos](https://rclone.org/docs/#transfers-int) e os [controles de múltiplos fluxos](https://rclone.org/docs/#multi-thread-streams-int) tratam de simultaneidades diferentes. Nenhum elimina limites diários de saída de dados ou frequência de requisições. Siga a orientação de nova tentativa HTTP **429**, se houver, antes de tentar de novo.

## Confira os bytes baixados

Confira o resumo de conclusão e o status de saída imediatamente após copiar: `echo $?` no macOS/Linux ou `$LASTEXITCODE` no PowerShell. O rclone retorna **0** quando não restam erros, inclusive se nenhum arquivo precisou de transferência. Uma saída diferente de zero exige conferir os erros anteriores. A [referência de códigos de saída](https://rclone.org/docs/#exit-code) lista as categorias.

Liste o diretório baixado, compare nomes e tamanhos com a seleção remota e abra arquivos representativos. Para conferir a fundo sem depender de um hash compatível fornecido pelo módulo de acesso:

```sh
rclone check dosya-webdav:All/rclone-checks ./sample-download --download --one-way
```

Isso relê os dados remotos e os compara aos locais, sem alterar nenhum lado. `--one-way` ignora arquivos extras só locais. Use a [referência rclone check](https://rclone.org/commands/rclone_check/) para interpretar divergências e arquivos ausentes. Ao baixar uma pasta inteira, confira os arquivos esperados, não só a contagem de arquivos concluídos com sucesso.

Com Vendor `other`, WebDAV básico não oferece os recursos completos de comparação de hash e data de modificação do rclone. O dosya retorna datas dos arquivos, ETags e propriedades SHA-256 salvas, quando disponíveis. Isso não garante que o cliente genérico as use numa comparação byte a byte. Esta configuração não garante propriedade Unix, permissões, atributos estendidos nem todos os metadados originais.

## Saída de dados, recusas de permissão e o que fica na nuvem

Baixar mantém intactos o arquivo de origem do dosya, sua configuração de compartilhamento e o histórico de versões. Cria uma cópia local independente que permanece no computador mesmo se o acesso à nuvem for revogado depois. Revogar a conta não apaga arquivos baixados.

Cada GET WebDAV desconta o tamanho solicitado do corpo das cotas de saída de dados antes de iniciar o fluxo. Intervalos descontam o comprimento solicitado. HEAD e respostas condicionais sem alteração não descontam corpo. Repetir downloads e `check --download` consome mais cota. Não presuma reembolso após interrupção. O padrão interno do plano grátis é **100 GiB por dia**, com teto efetivo definido pelo catálogo do plano ativo e restrições mais rígidas de chave/função. O tráfego de protocolo não sofre tetos de requisições/simultaneidade impostos pelo plano, mas limites explícitos de chave/função valem.

| Resposta do servidor | Resolva antes de repetir |
| --- | --- |
| `Unauthorized` (401) | Confira o e-mail do proprietário, a chave completa, a validade e a revogação. |
| `API key scope 'upload' cannot download files` (403) | Troque a credencial só de envio por uma que permita leitura. |
| `Download not allowed` (403) | Peça ao administrador do espaço de trabalho para conferir a permissão de download. |
| `Resource not found` (404) | Confira a raiz remota, o caminho, o alcance de pasta e se o item é visível a esse membro. |
| `Locked` (423) | Resolva o bloqueio do arquivo ou da pasta ancestral pelo fluxo de trabalho autorizado do dosya. |
| Recusa de uso (429) | Respeite `Retry-After` quando presente e confira restrições de saída de dados, requisições ou transferências. |


Guarde o diretório baixado e a listagem original da nuvem até concluir a verificação. Não troque por `move` ou `sync` só para resolver falha de leitura: esses comandos têm efeitos de exclusão diferentes.

## Resultado esperado

Os arquivos remotos selecionados podem ser lidos em sample-download e têm o conteúdo esperado. A pasta original do espaço de trabalho permanece, e a cópia não excluiu arquivos da nuvem nem arquivos extras locais.

## Guias relacionados

- [Configurar WebDAV no rclone](/integrations/rclone)
- [Escolher copy ou sync](/integrations/rclone-copy-vs-sync)
