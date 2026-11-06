---
{
  "articleId": "hc-sftp-resume-transfer",
  "locale": "pt-br",
  "revision": 1,
  "title": "Retomar uma transferência SFTP interrompida",
  "summary": "Retome downloads SFTP de arquivos inalterados por deslocamento. Reinicie envios do byte zero para evitar corrupção por ausência dos bytes iniciais e confira todos os bytes.",
  "category": "integrations",
  "articleSlug": "sftp-resume-transfer",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em 2026-10-14 com base em apps/web/src/pages/integrations/sftp.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, src/pages/developer/sftp.astro, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/vfs.ts, apps/ftp-server/src/config.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/memory-limit.ts, apps/ftp-server/src/streaming-writer.ts, apps/ftp-server/dosya-sftp.service, apps/api/src/middleware.ts, apps/api/src/middleware.sftp-metering.unit.test.ts, apps/api/src/lib/usage/plan-limits.ts, apps/api/src/lib/upload/open.ts, apps/api/src/lib/upload/finalize-session.ts, apps/api/src/lib/versioned-write.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/lib/folder-trash.ts, apps/api/src/pages/api/internal/files/purge-trash.ts, apps/api/src/pages/api/internal/files/trim-versions.ts, apps/ftp-server/src/sftp.unit.test.ts, apps/ftp-server/src/sftp.write-size-limit.unit.test.ts, apps/ftp-server/src/streaming-writer.unit.test.ts, apps/ftp-server/src/sftp.stale-read.unit.test.ts, apps/api/src/pages/api/files/[id]/download.ts e apps/api/src/lib/usage/enforce.ts. Conferida a contabilização da saída pelo tamanho total da origem ao emitir a autorização, com getFileDownloadUrl/openRangeReader em apps/ftp-server/src/api.ts. Semântica de download por deslocamento derivada de READ. Ausência de suporte à retomada de envios derivada do OPEN de gravação vazio e da montagem em CLOSE. O mapa do processo substitui o diagrama anterior enganoso. Sem teste de transferência em produção. Referências oficiais: https://man.openbsd.org/sftp.1 e https://man.openbsd.org/ssh_config.5. Correção pontual do código conferida em 2026-10-23 com base em apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts e apps/api/src/lib/kv-cache.ts. Diferenciados os prazos dos caches SFTP da propagação dos caches separados de autorização da API. Ressalvadas a latência configurável das listagens e a substituição de versões, quando aplicável. A data de revisão do artigo completo e as capturas existentes mantêm o escopo original. Nenhuma ação em produção. Correção pontual da semântica do comando conferida em 2026-10-23 com arquivos locais descartáveis: shasum -a 256 imprimiu hashes diferentes para entradas diferentes e retornou exit0 sem comparar a igualdade. As instruções de macOS e PowerShell agora exigem explicitamente comparar os hashes informados. A data de revisão do artigo completo e as capturas existentes mantêm o escopo original. Nenhuma transferência em produção.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "retomar transferência SFTP",
    "operações do cliente SFTP",
    "ajuda dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 7,
  "sourceHash": "7163ea3b370196b19442ab140d1d6e22272e2942c5c17f453e7d4680a08643fc"
}
---
**Só retome um download se o arquivo local parcial for o início inalterado do arquivo remoto atual. Reinicie um envio interrompido do byte zero.** O servidor SFTP do dosya permite leituras por deslocamento, mas cada OPEN de gravação começa com memória vazia. A opção Resume de envio do cliente não pode reconstruir com segurança o início existente.

Essa diferença importa mesmo que o cliente ofereça **Resume** e **Overwrite**. Um recurso genérico do cliente SFTP não comprova que o servidor de armazenamento conectado o suporta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-resume-transfer-process-2026-10-14.webp" data-light-href="/screenshots/sftp-resume-transfer-process-2026-10-14.webp" data-dark-href="/screenshots/sftp-resume-transfer-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-resume-transfer-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-resume-transfer-process-2026-10-14.webp" alt="Mapa de decisão para SFTP interrompido: diferencie download de envio, confira o início inalterado do download, use reget no arquivo local parcial e compare todos os bytes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>A retomada de downloads exige bytes de origem inalterados. A recuperação de envios manda o original completo do deslocamento zero. <a class="workflow-map-full" href="/screenshots/sftp-resume-transfer-process-2026-10-14.webp" data-light-href="/screenshots/sftp-resume-transfer-process-2026-10-14.webp" data-dark-href="/screenshots/sftp-resume-transfer-process-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Decida se deve retomar

| Direção interrompida | Recuperação segura |
| --- | --- |
| Download do dosya para o computador | Use um cliente com leitura por deslocamento, como `reget` do OpenSSH, só se o arquivo remoto e o início local não mudaram. |
| Envio do computador para o dosya | Desative Resume/Append e reenvie o original inteiro, de preferência com um nome exclusivo de teste/recuperação. |
| Direção ou identidade do arquivo parcial incerta | Guarde uma cópia do arquivo local parcial e inicie uma transferência do zero para outro caminho. |

Ao retomar um download, o cliente costuma iniciar a leitura na posição correspondente ao tamanho do arquivo local parcial. O servidor aceita requisições READ com deslocamento em bytes e retorna EOF quando esse deslocamento atinge o tamanho remoto. Não compara seus bytes parciais com o início remoto nem negocia uma cópia instantânea bloqueada entre sessões desconectadas. Só nomes ou tamanhos iguais não provam que o conteúdo não mudou.

## Etapas: retome um download inalterado com OpenSSH

1. Mantenha o arquivo interrompido no caminho local existente. Confirme o espaço de trabalho, a pasta remota e o nome do arquivo de origem. Não renomeie outro arquivo para fazê-lo passar por esse arquivo parcial.
2. Reconecte-se com seu e-mail/chave de API e a chave SSH confiável do host:

```sh
sftp -P 2222 -o User=you@example.com -o PreferredAuthentications=password -o PubkeyAuthentication=no sftp.dosya.dev
```

3. No prompt, entre no mesmo espaço de trabalho e na mesma pasta remota. Compare os dados de `ls -l` com a transferência original: origem menor, versão alterada ou arquivo diferente exige download do zero. Se outro membro ou uma integração puder tê-lo substituído, use `get` para um novo caminho local.
4. Para uma origem inalterada e seu arquivo parcial autêntico, execute:

```text
sftp> cd "My Workspace"
sftp> reget source.bin ./source.partial.bin
```

Substitua os dois nomes pelos caminhos reais. O [manual sftp](https://man.openbsd.org/sftp.1) do OpenSSH documenta `reget` como retomada de download e alerta que alterações no conteúdo existente podem corromper o resultado. Confira no manual do cliente instalado se ele suporta esse comando. Não o troque por `reput`, que retoma envios.
5. Ao concluir, compare a contagem final de bytes e o SHA-256 completo com um original confiável ou uma referência baixada de forma independente. Um download retomado pode atingir o tamanho esperado com um início incompatível.

No macOS, execute `shasum -a 256 source.partial.bin source.reference.bin` para imprimir os dois hashes e compare você mesmo os valores hexadecimais. O comando não confere a igualdade automaticamente. No Windows PowerShell, use `Get-FileHash -Algorithm SHA256` em cada cópia local e compare os hashes informados. Valores SHA-256 iguais confirmam a igualdade de todos os bytes. Comparar nomes não confirma isso.

## Resultado esperado

O download retomado tem a contagem total de bytes e o SHA-256 do original. O envio reiniciado aparece como arquivo completo na nuvem após o fechamento final bem-sucedido, sem depender de um arquivo parcial anterior no servidor.

## Teste inofensivo de retomada de download

Use uma amostra remota descartável cujos bytes originais você já tenha localmente, com nome novo e sem edições simultâneas. Evite arquivos sensíveis ou insubstituíveis. Baixe para `resume-check.partial.bin`, interrompa o cliente após a chegada de alguns bytes e mantenha o arquivo local parcial no lugar. Reconecte à mesma origem e use `reget` no caminho exato desse arquivo parcial.

Compare o tamanho remoto/da origem, o tamanho local final e o SHA-256 com seu original. Se o cliente removeu o arquivo parcial ou concluiu antes da interrupção, não há o que retomar. Repita só com uma amostra inofensiva grande o suficiente. O teste valida apenas o download desse cliente. Não comprova suporte à retomada de envios em produção. Nenhum teste real do protocolo foi feito ao escrever este guia.

## Recupere um envio interrompido

O gateway reúne blocos de gravação por conexão e começa a confirmar o envio ao dosya em **CLOSE**. Antes disso, não expõe os blocos em memória como arquivo remoto parcial persistente. Perder a conexão antes de CLOSE não deixa um início salvo para retomar. Se a conexão cair durante ou após CLOSE, a operação no servidor já pode ter sido confirmada. Confira **Arquivos**, o tamanho e os bytes baixados antes de concluir que o envio falhou.

Cada novo OPEN de gravação começa com blocos vazios, mesmo se o nome já existir. Nesta implementação, as opções de acrescentar, truncar e criar exclusivamente não garantem preservar bytes anteriores nem evitar coincidência de nomes. Em envios pequenos, lacunas não enviadas podem virar bytes zero na montagem. A montagem em várias partes de envios maiores recusa lacunas não contíguas. Retomar só pelo deslocamento pode falhar ou substituir um arquivo por conteúdo corrompido. Evite **Resume**, **Append**, `reput`, `put -a` e a retomada automática de envios do cliente.

Para recuperar, mantenha o original local completo. Escolha um novo nome de destino, reconecte e use `put` normal para enviar o arquivo inteiro do deslocamento zero. Aguarde o resultado do fechamento, baixe a cópia concluída na nuvem para outro caminho local e compare todos os bytes ou seus hashes. Só após conferir, organize ou substitua intencionalmente o destino existente.

Se o mesmo nome já existe na nuvem, o envio completo normal usa a substituição/criação de versão do dosya. A retenção das versões é limitada: o padrão é 10 versões, e versões antigas de proprietários no plano grátis estão sujeitas à limpeza de sete dias. Substituir não garante backup indefinido. Operações `rm`/`rmdir` do cliente movem conteúdo da nuvem para a lixeira quando permitido e revogam os links relacionados. Não remova um original remoto íntegro para facilitar a retomada. A exclusão permanente causa a perda irreversível do conteúdo armazenado.

## Limites, tempos e erros

O gateway SFTP distribuído permite envios de até **352 MiB**. Armazenamento disponível, políticas de tamanho/tipo de arquivo do espaço de trabalho ou limites explícitos de chave/função podem ser mais restritivos. Enviar só o trecho restante não contorna o teto: o maior deslocamento gravado entra na verificação do tamanho. Downloads comuns usam leituras por deslocamento e, a partir de 64 MiB, buscas limitadas por intervalos em vez de uma leitura integral. A retomada pode reduzir os bytes retransmitidos ao cliente local, mas cada autorização de download nova ou renovada contabiliza o tamanho total da origem. Reabrir o download solicita nova autorização. Atualizar uma URL expirada de download por intervalos pode solicitar outra. Retomar não garante, portanto, que a cota de saída seja cobrada só pelo trecho restante.

Uma pausa no fechamento final é esperada: a transferência para a nuvem começa nessa etapa. Não é um arquivo SFTP parcial persistente aguardando Resume. Aguarde o sucesso ou a falha explícita e confira o destino. Não há prazo garantido de conclusão.

| Erro ou resultado suspeito | Próxima ação |
| --- | --- |
| **no such file** / **no such file or directory** | Confira o espaço de trabalho e o caminho remoto. Verifique se a origem foi movida ou removida. |
| **handle is not open for reading** ou **unknown or already-closed file handle** | Reconecte com um novo identificador de download. Não é possível reutilizar um identificador desconectado. |
| **write past the … MB per-file limit** | Envie o arquivo completo por outro meio adequado. Repetir tentativas por deslocamento não aumenta o teto. |
| **upload finished with … bytes of non-contiguous data still parked** | Reinicie o envio do deslocamento zero. O cliente deixou um intervalo ausente. |
| **close failed: API …** | Confira o status/detalhe de política da API e Arquivos. Porcentagem de progresso não comprova confirmação. |
| Tamanho correto, mas hash diferente | Preserve a cópia suspeita e faça um novo download completo de uma origem confirmada para um novo caminho. |

O cache SFTP de login ou função correspondente pode manter a decisão sobre chave/função por até 60 segundos. A autorização da API tem caches separados: esse intervalo não garante o tempo total de revogação. Confira o novo limite de acesso após a propagação da invalidação. As permissões são conferidas de novo no fechamento do envio. Se o acesso ao destino for revogado, a confirmação final pode ser recusada mesmo após a aceitação de bytes. Corrija o acesso ou a limitação de requisições antes de reiniciar. Use uma chave exclusiva para SFTP sem restrição a uma pasta nem lista de IPs permitidos.

## Guias relacionados

- [Conexão, confiança e credenciais SFTP](/integrations/sftp-connect)
- [Versões de arquivos e recuperação](/files/version-history)
