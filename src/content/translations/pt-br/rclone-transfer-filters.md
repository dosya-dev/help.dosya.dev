---
{
  "articleId": "hc-rclone-transfer-filters",
  "locale": "pt-br",
  "revision": 1,
  "title": "Filtrar arquivos numa transferência com rclone",
  "summary": "Exclua arquivos da seleção com regras do rclone, confira os caminhos, simule uma cópia WebDAV no dosya e verifique bytes sem excluir por sync acidentalmente.",
  "category": "integrations",
  "articleSlug": "rclone-transfer-filters",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em 2026-10-14 com implementação e testes locais. Evidências: src/pages/developer/rclone.astro, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/pages/integrations/webdav.tsx, apps/api/src/pages/webdav/[...path].ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/methods/delete.ts e apps/api/src/lib/versioned-write.ts. Referências oficiais: https://rclone.org/filtering/, https://rclone.org/webdav/, https://rclone.org/commands/rclone_copy/, https://rclone.org/commands/rclone_sync/, https://rclone.org/commands/rclone_check/, https://rclone.org/docs/ e https://rclone.org/commands/rclone_obscure/. Comandos externos derivados do código e conferidos em ambientes locais temporários onde indicado. Nenhuma credencial de produção ou gravação remota usada. Capturas existentes mantêm o escopo original de verificação. Correção da revisão: ilustração anterior substituída por diagrama derivado do código, seguindo o guia atual. Os dois temas 1200x675 foram inspecionados sem texto cortado e com comportamento de página estreita/tamanho real. Diagramas mostram etapas de comandos, não uma interface inventada.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "rclone excluir arquivos da transferência",
    "rclone regras filter-from",
    "regras de inclusão e exclusão",
    "envio WebDAV"
  ],
  "sourceRevision": 5,
  "sourceHash": "fb0cff1d62ccf508cad476e232637e5ed5872e6b9f7afcbfc24a87d928e86b4e"
}
---
Use filtros do rclone para deixar backups, pastas temporárias ou extensões indesejadas fora de uma transferência. Liste os caminhos selecionados e simule **copy** com as mesmas regras. O filtro restringe um comando do cliente, não o acesso de quem roubar uma credencial do dosya.

<figure class="help-screenshot"><a class="process-diagram-link" href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14-dark.webp"><picture class="process-diagram"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" alt="Diagrama do processo: liste os caminhos selecionados por transfer.rules, simule e execute a mesma cópia filtrada e compare os bytes selecionados no destino." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Diagrama do processo: liste os caminhos selecionados por transfer.rules, simule e execute a mesma cópia filtrada e compare os bytes selecionados no destino. <a class="process-diagram-full" href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Antes de começar

Os exemplos enviam o **conteúdo** de `./sample-source` para uma pasta existente `filter-checks` pela conexão remota WebDAV `dosya-webdav`. Crie uma árvore de origem inofensiva com `report.pdf`, `draft.bak`, `tmp/cache.txt` e `photos/photo.jpg`. Escolha um destino sem arquivos importantes.

Para uma nova conexão remota, crie uma chave em **Perfil → Chaves de API → Criar chave de API**. Escolha **Acesso total**, selecione seu **Espaço de trabalho** e permita **WebDAV** em **Restrições e validade → Protocolos → Somente os que eu escolher**. Guarde a chave `dos_…` completa ao gerá-la. Em **Integrações → WebDAV**, copie a URL HTTPS de montagem inteira. Execute `rclone config` e escolha uma nova conexão `webdav` com Vendor `other`. Informe essa URL, o e-mail do proprietário da chave em User e a chave de API no prompt oculto de Password. Mantenha a configuração privada: a senha ofuscada do rclone é reversível.

Uma montagem comum lista seis coleções. Grave por `All`, não por uma visualização inteligente como `Images`. Com uma chave ancorada, os itens da pasta escolhida já são a raiz: troque `dosya-webdav:All/filter-checks` abaixo por `dosya-webdav:filter-checks`. Crie o destino antes em **Arquivos** ou com `rclone mkdir`. A chave e a função do espaço de trabalho devem permitir WebDAV e a transferência. Escolher **Acesso total** não amplia sua função.

## Etapas: exclua arquivos da seleção e simule a transferência

1. **Confirme os dois caminhos.** O primeiro argumento de copy é a origem. O segundo recebe os arquivos. Para baixar, inverta-os e escolha um destino local vazio. Estes exemplos nunca usam `sync`.
2. **Liste os arquivos de origem selecionados.** Repetir `--exclude` omite arquivos `.bak` em qualquer lugar e a subárvore `tmp` no nível superior:

```sh
rclone lsf ./sample-source --recursive --files-only --exclude '*.bak' --exclude '/tmp/**'
```

Espere `report.pdf` e `photos/photo.jpg` da árvore de exemplo. Não devem aparecer `draft.bak` nem `tmp/cache.txt`. Uma `/` inicial ancora a regra na **raiz do argumento de origem**. `/tmp/**` não exclui `photos/tmp/cache.txt`. `**` atravessa separadores de diretórios, mas `*` fica num segmento do caminho. Use barras normais nos padrões em qualquer plataforma. A comparação diferencia maiúsculas, salvo se você adicionar `--ignore-case` deliberadamente.

3. **Simule sem gravar.** Mantenha exatamente esses filtros:

```sh
rclone copy ./sample-source dosya-webdav:All/filter-checks --exclude '*.bak' --exclude '/tmp/**' --dry-run -vv
```

Leia os caminhos previstos e os erros. A simulação pode contatar/listar o destino, mas não envia os arquivos previstos. Contadores de transferência simulados não comprovam que os bytes chegaram. Se um nome inesperado for selecionado, corrija a regra e repita a listagem e a simulação.

4. **Execute a cópia conferida.** Remova só `--dry-run` e mantenha caminhos/regras:

```sh
rclone copy ./sample-source dosya-webdav:All/filter-checks --exclude '*.bak' --exclude '/tmp/**' --progress
```

Coloque os padrões entre aspas para que o shell passe o curinga ao rclone. Aspas simples funcionam nestes exemplos em shells POSIX e PowerShell. No Windows Command Prompt, use aspas duplas. Não use `dosya-webdav:*.pdf` como filtro substituto.

## Inclua tipos selecionados ou ordene regras mistas

Para selecionar só PDFs, use a família de inclusão sozinha:

```sh
rclone lsf ./sample-source --recursive --files-only --include '*.pdf'
```

`--include` acrescenta implicitamente uma regra final que exclui tudo. Para tipos permitidos e exceções, use **só** a família de filtros, sem misturar `--include`, `--exclude` e `--filter`. Crie `transfer.rules` fora da árvore de origem com:

```text
# Drop private and temporary material before allowing document types.
- /private/**
- *.bak
+ *.pdf
+ *.jpg
- **
```

As regras seguem de cima para baixo. Vale a primeira correspondência. Só `+ *.pdf` não rejeita o restante, por isso `- **` explícito no fim é essencial. Comentários de linha inteira com `#` e `;` são aceitos. Comentário na mesma linha vira parte do padrão. Use o mesmo arquivo em todo o fluxo de trabalho:

```sh
rclone lsf ./sample-source --recursive --files-only --filter-from ./transfer.rules
rclone copy ./sample-source dosya-webdav:All/filter-checks --filter-from ./transfer.rules --dry-run -vv --dump filters
rclone copy ./sample-source dosya-webdav:All/filter-checks --filter-from ./transfer.rules --progress
rclone check ./sample-source dosya-webdav:All/filter-checks --filter-from ./transfer.rules --one-way --download
```

Na árvore de exemplo, esse arquivo seleciona `report.pdf` e `photos/photo.jpg`. `check --download` lê bytes para compará-los e consome a cota de download. `--one-way` confere os arquivos selecionados na origem sem exigir que o destino não tenha arquivos extras. O status de saída zero, a lista de candidatos esperada e os bytes conferidos com sucesso estabelecem o resultado da cópia filtrada. Um status diferente de zero exige investigação.

## Resultado esperado e riscos de exclusão

Só os arquivos selecionados pelas regras conferidas são copiados. Arquivos locais excluídos da seleção ficam no computador. **copy** comum não exclui objetos exclusivos do destino. Nomes correspondentes ainda podem ser substituídos se o rclone decidir que a transferência é necessária. O dosya grava uma nova versão com retenção finita de histórico, sem garantir recuperação permanente.

Se trocar para **sync**, arquivos do destino no escopo selecionado podem ser excluídos para corresponder à origem. Caminhos excluídos pelos filtros normalmente são protegidos da exclusão por sync. `--delete-excluded` remove essa proteção e pode excluir os arquivos que os filtros ocultam. `rclone purge` ignora filtros. Não use nenhum como atalho para limpar este teste. A exclusão remota move arquivos elegíveis para a lixeira e revoga seus links de compartilhamento. A exclusão no destino local não permite recuperação pela lixeira do dosya.

## Solução de problemas

**Nada selecionado.** Confira a barra relativa à raiz, o uso de maiúsculas no nome e se selecionou só um diretório (`/photos/`) em vez dos arquivos (`/photos/**`). `--dump filters -vv` mostra as regras aplicadas. Não mude a direção da transferência ao investigar padrões.

**Exceção ignorada.** Coloque a exclusão antes da inclusão mais ampla num arquivo de filtros. Misturar famílias não preserva a ordem visual da linha de comando. Converta o comando para um único arquivo `--filter-from`.

**403, Locked ou recusa de cota.** Filtros não contornam restrições de função/chave, destinos bloqueados, extensões bloqueadas ou cota de armazenamento. O envio WebDAV exige Content-Length e uma pasta pai existente. Para 429, respeite Retry-After e reduza a simultaneidade. Ao baixar, fluxos de intervalos GET podem exigir `--multi-thread-streams 0` além de `--transfers 1`.

## Guias relacionados

- [Configurar uma conexão remota do rclone com o dosya](/integrations/rclone)
- [Entender exclusões por copy e sync](/integrations/rclone-copy-vs-sync)
- [Regras oficiais de filtros do rclone](https://rclone.org/filtering/)
