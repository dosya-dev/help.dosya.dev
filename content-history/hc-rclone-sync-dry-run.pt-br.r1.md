---
{
  "articleId": "hc-rclone-sync-dry-run",
  "locale": "pt-br",
  "revision": 1,
  "title": "Simular sync no rclone",
  "summary": "Simule um espelhamento em sentido único com sync --dry-run no rclone, interprete transferências e exclusões previstas e só execute o comando real após conferir.",
  "category": "integrations",
  "articleSlug": "rclone-sync-dry-run",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-15: apps/web/src/pages/integrations/rclone.tsx, apps/web/src/lib/integrations.ts, src/pages/developer/rclone.astro, apps/help/src/content/articles/rclone-copy-vs-sync.md, apps/api/src/lib/webdav/methods/delete.ts e packages/prod-smoke/src/rclone-config.ts. Configuração nativa e alternativa S3 e exemplos de simulação revisados localmente. Nenhum sync em produção foi executado.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "simulação de sync no rclone",
    "simulação de espelhamento do armazenamento na nuvem",
    "plano de exclusão rclone",
    "conexão remota do rclone com o dosya"
  ],
  "sourceRevision": 6,
  "sourceHash": "38b3a4413425f4c3353aae3dbe432da6bfc656bf5eeb56f57e26e00fb4f38029"
}
---
`rclone sync` iguala o segundo caminho ao primeiro. Pode remover arquivos exclusivos do destino. Confirme a direção e simule sempre o par exato. `--dry-run` pede ao rclone que informe o trabalho previsto sem copiar, substituir ou excluir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14.webp" alt="Confira o espelhamento rclone em quatro etapas: escolha o provedor dosya integrado ou S3 alternativo, registre as duas árvores, confira a simulação de sync e aprove o comando real separadamente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Configure o módulo de acesso disponível na sua compilação rclone, guarde as duas listagens e aprove cada exclusão prevista antes de remover <code>--dry-run</code>. <a class="workflow-map-full" href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Configure o rclone sem uma versão derivada

O módulo de acesso do dosya vem nas versões atuais do rclone. Não instale uma versão derivada específica do dosya. Execute o comando padrão de configuração:

```sh
rclone config
```

Crie uma chave de API com as permissões da direção escolhida. Um destino na nuvem que receba envios e exclusões exige **Acesso total** e as permissões correspondentes da função no espaço de trabalho. Uma origem na nuvem usada só para baixar localmente pode usar **Somente leitura**. Não exponha a chave no histórico do terminal nem em registros compartilhados.

Crie uma nova conexão remota, dê o nome `dosya` e selecione **dosya** na lista de provedores de armazenamento. Informe o ID do espaço de trabalho desejado e a chave de API quando solicitado. Confira a conexão nativa antes de planejar o espelhamento:

```sh
rclone lsf dosya:
```

Se **dosya** não aparecer na lista de provedores, atualize o rclone ou configure o módulo de acesso S3 padrão como alternativa descrita na [documentação do rclone no dosya](https://dosya.dev/developer/rclone/):

```sh
rclone config create dosya s3 \
  provider=Other \
  access_key_id=dos_your_access_key \
  secret_access_key=your_secret_access_key \
  endpoint=https://api.dosya.dev/s3 \
  region=us-east-1

rclone lsf dosya:WORKSPACE_ID
```

Os demais comandos usam o caminho nativo `dosya:/mirror-check`. Na alternativa S3, use `dosya:WORKSPACE_ID/mirror-check`, pois o ID do espaço de trabalho é o bucket.

## Etapas

1. Execute `rclone config`, escolha o provedor **dosya** integrado e confirme que `rclone lsf dosya:` funciona. Se o provedor não aparecer, configure a alternativa S3 e liste `dosya:WORKSPACE_ID`.
2. Crie uma origem local pequena e conhecida, como `./sample-source`, e um destino isolado na nuvem, como `dosya:/mirror-check`. Faça backup de tudo que já estiver no destino.
3. Liste recursivamente a origem local e o destino `dosya:` e guarde a saída:

   ```sh
   rclone lsf ./sample-source --recursive
   rclone lsf dosya:/mirror-check --recursive
   ```

4. Simule com linhas detalhadas das operações:

   ```sh
   rclone sync ./sample-source dosya:/mirror-check --dry-run --progress -vv
   ```

5. Confira cada caminho marcado para cópia, substituição ou exclusão. **Skipped copy as --dry-run is set** confirma a simulação. Se um arquivo exclusivo do destino precisar ser mantido, pare e use `rclone copy` ou mova-o para fora do espelhamento.
6. Repita a simulação após mudar filtros, conteúdo da origem, diretório atual ou destino. Só após essa segunda conferência execute o comando real, removendo você mesmo `--dry-run`:

   ```sh
   rclone sync ./sample-source dosya:/mirror-check --progress -vv
   ```

<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Página de integração rclone dosya com provedor dosya integrado, campos de configuração da conexão remota, alternativa S3 e comandos de exemplo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Versões atuais do rclone incluem o provedor nativo <code>dosya:</code>. O gateway S3 continua disponível quando uma compilação antiga não o lista. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Regras de exclusão e recuperação

Origem vazia ou errada torna todos os itens do destino candidatos à remoção. Filtros também redefinem o espelhamento. `--delete-excluded` permite remover conteúdo do destino excluído pelos filtros. O rclone normalmente evita exclusões após erros de transferência, mas `--ignore-errors` flexibiliza essa proteção. Não acrescente nenhuma dessas opções para contornar um plano sem explicação.

Inverter caminhos muda o risco. Este comando iguala um diretório local ao dosya e pode remover arquivos que só existem localmente:

```sh
rclone sync dosya:/mirror-check ./sample-download --dry-run --progress -vv
```

O dosya não restaura dados excluídos só do computador. Mantenha backup local independente antes de aprovar essa direção. Um sync real para o destino nativo `dosya:` exclui cada item removido duas vezes: a primeira requisição o move para a lixeira do dosya, e a segunda o exclui permanentemente para liberar armazenamento. A lixeira não recupera um item exclusivo do destino removido por esse módulo de acesso. Guarde uma cópia independente antes de aprovar o comando real.

A simulação é reversível porque não grava nada. O comando real não é transacional: transferências podem ser concluídas antes de um erro posterior, e repetir não desfaz alterações anteriores.

## Confira a execução real

Registre o status de saída do comando, liste o destino de novo e compare os bytes sem alterar nenhum lado:

```sh
echo $?
rclone lsf dosya:/mirror-check --recursive
rclone check ./sample-source dosya:/mirror-check --download
```

O status de saída `0` indica que o comando não relatou erros restantes, mas não comprova transferência de arquivos. Um resultado diferente de zero pode deixar trabalho parcial concluído. Antes de repetir, confira a pasta no dosya e compare com a listagem salva antes da execução. Itens excluídos pelo módulo de acesso nativo já saíram permanentemente da lixeira.

## Resultado esperado

A simulação mostra o plano exato de espelhamento em sentido único sem alterar as árvores. Se o sync real aprovado for executado depois, o destino corresponde à origem, incluindo a remoção intencional dos itens exclusivos do destino, e `rclone check` não encontra diferenças de conteúdo.

## Guias relacionados

- [Copiar com rclone](/integrations/rclone)
- [Baixar com rclone](/integrations/rclone-download)
