---
{
  "articleId": "hc-rclone-copy-vs-sync",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolher entre copy e sync no rclone",
  "summary": "Compare copy e sync no rclone, simule exclusões no destino, entenda versões e retenção na lixeira do dosya e confira a operação concluída.",
  "category": "integrations",
  "articleSlug": "rclone-copy-vs-sync",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado em 2026-10-14: src/pages/developer/rclone.astro, apps/api/src/lib/webdav/auth.ts, apps/api/src/pages/webdav/[...path].ts, apps/api/src/lib/webdav/views.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/delete.ts, apps/api/src/lib/webdav/methods/delete.subtree-authz.unit.test.ts, apps/api/src/lib/webdav/methods/delete.ancestor-lock.unit.test.ts, apps/api/src/lib/versioned-write.ts, apps/api/src/pages/api/internal/files/trim-versions.ts, apps/api/src/pages/api/internal/files/purge-trash.ts, apps/api/src/lib/files/purge.ts, apps/api/src/lib/usage/plan-limits.ts e apps/cron/src/index.ts. Referências oficiais: https://rclone.org/commands/rclone_copy/, https://rclone.org/commands/rclone_sync/, https://rclone.org/commands/rclone_check/, https://rclone.org/webdav/ e https://rclone.org/docs/. O histórico atual de rclone-copy de 2026-10-11 verifica só a preservação por copy, não a exclusão remota por sync. Mantida a ilustração correta de copy versus sync e removida a imagem de visão geral de marketing. Exemplos conferidos com segurança em arquivos locais. Nenhuma sincronização em produção. Revisão local do repositório, com comandos conferidos sem credenciais de produção.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "rclone copy versus sync",
    "simulação com rclone",
    "exclusão no destino",
    "sincronização WebDAV",
    "versões de arquivos",
    "retenção na lixeira",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "7bbcabd45036e823c8d6f328c0e2f5d5d25726c9c871ea935d6f4e51de7ab0d3"
}
---
Escolha `rclone copy` se os arquivos exclusivos do destino devem permanecer. Use `rclone sync` só para espelhar uma origem completa e confiável. Ambos podem substituir um arquivo alterado no mesmo caminho relativo. Só sync também remove do destino os arquivos ausentes na origem.

| Operação | Do computador para o dosya | Do dosya para o computador |
| --- | --- | --- |
| `copy` | Adiciona ou atualiza arquivos selecionados na nuvem. Mantém os exclusivos da nuvem | Adiciona ou atualiza arquivos locais. Mantém os exclusivos locais |
| `sync` | Iguala o destino selecionado na nuvem à origem, incluindo exclusões | Iguala o destino local selecionado à origem na nuvem, incluindo exclusões |

A origem é o **primeiro** caminho, e o destino é o **segundo**. São operações de mão única, não uma vinculação de sincronização bidirecional. Consulte as referências oficiais de [copy](https://rclone.org/commands/rclone_copy/) e [sync](https://rclone.org/commands/rclone_sync/).

<figure class="help-screenshot"><a href="/screenshots/rclone-copy-vs-sync-help-workflow-2026-10-14.webp"><img src="/screenshots/rclone-copy-vs-sync-help-workflow-2026-10-14.webp" alt="Fluxo de “Escolher entre copy e sync no rclone”: compare comandos e escolha copy para preservar arquivos extras no destino ou sync para espelhamento exato. O comando selecionado tem o efeito de exclusão desejado." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Fluxo de “Escolher entre copy e sync no rclone”: compare comandos e escolha copy para preservar arquivos extras no destino ou sync para espelhamento exato. O comando selecionado tem o efeito de exclusão desejado. <a href="/screenshots/rclone-copy-vs-sync-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Configure uma conexão remota funcional antes de escolher a operação

Execute `rclone version` após instalar a partir de [downloads do rclone](https://rclone.org/downloads/). Para WebDAV do dosya, crie uma chave em [Perfil → Chaves de API](https://app.dosya.dev/profile/api) e permita **WebDAV** nas restrições de protocolo. Escolha **Acesso total** para um destino remoto que pretenda espelhar: excluir exige esse escopo. Sua participação como membro ainda precisa permitir envio, criação de pastas e as exclusões pertinentes. Uma chave só de leitura basta para baixar uma origem da nuvem para o computador.

Copie o endereço em **Integrações → WebDAV → Endpoint e credenciais** do espaço de trabalho desejado. Em `rclone config`, crie `dosya-webdav` com Storage `webdav`, Vendor `other`, a URL HTTPS completa, o e-mail do proprietário da chave em User e a chave de API completa no prompt oculto de Password. Deixe o token Bearer vazio e salve a conexão remota. A [referência WebDAV](https://rclone.org/webdav/) documenta as opções. Não inclua a configuração privada em diagnósticos compartilhados.

```sh
rclone lsf dosya-webdav:
rclone lsf dosya-webdav:All/rclone-checks --recursive
```

Montagens comuns expõem seis coleções. Use **All** para a árvore real com gravação. Uma chave restrita a uma pasta mostra diretamente os itens da pasta permitida: remova o prefixo `All/` e use o caminho relativo do item. Restrinja o espelhamento a uma subpasta dedicada, não à raiz da conexão, a uma visualização inteligente ou a um espaço de trabalho com arquivos de outras pessoas. Arquivos ocultos ou inacessíveis podem tornar a listagem da origem incompleta. Confirme que ela contém tudo que o destino deve manter.

## Etapas: simule com uma amostra inofensiva

Use uma pasta local `sample-source` com conteúdo selecionado e um destino de teste separado `rclone-checks`. O conteúdo da pasta de origem vai para o destino sem criar um nível extra com a pasta de origem.

```sh
rclone copy ./sample-source dosya-webdav:All/rclone-checks --dry-run --progress
rclone sync ./sample-source dosya-webdav:All/rclone-checks --dry-run --progress
```

Confira os caminhos informados e cada exclusão planejada. A simulação pode mostrar totais previstos, mas nenhuma cópia ou exclusão permanente ocorreu. Se um arquivo exclusivo remoto deve permanecer, o segundo plano é inadequado para essa pasta. Coloque entre aspas os caminhos com espaços e confira o diretório atual do terminal antes de usar caminhos relativos.

Uma origem local vazia ou errada é especialmente perigosa no espelhamento: pode fazer arquivos do destino parecerem indesejados. Filtros mudam o conjunto selecionado, e `--delete-excluded` permite que sync remova também os itens excluídos pelos filtros no destino. Não adicione essa opção para resolver uma divergência sem explicação. O rclone normalmente evita exclusões no destino após erros. `--ignore-errors` muda essa proteção. Esses efeitos estão documentados em [rclone sync](https://rclone.org/commands/rclone_sync/).

## Execute copy ou aprove deliberadamente o espelhamento

Para o teste de adição:

```sh
rclone copy ./sample-source dosya-webdav:All/rclone-checks --progress
```

Após conferir a simulação exata de sync e permitir a remoção de cada item exclusivo do destino, execute:

```sh
rclone sync ./sample-source dosya-webdav:All/rclone-checks --progress
```

O segundo comando faz exclusões reais. Este guia não o executa por você. As capturas do dosya já verificadas comprovam uma amostra bem-sucedida de **copy** e a preservação de um arquivo exclusivo remoto. Não demonstram exclusão concluída por sync. Os exemplos de sync seguem o contrato oficial do comando e o comportamento de exclusão do dosya verificado no código.

Inverter os caminhos torna a pasta local o destino. Por exemplo, `rclone sync dosya-webdav:All/rclone-checks ./sample-download` pode excluir arquivos exclusivos locais em `sample-download`. A lixeira do dosya não restaura arquivos removidos só do computador. Mantenha um backup local independente antes de sincronizar nessa direção.

## O que substituição e exclusão significam no dosya

Quando o rclone envia conteúdo diferente para um nome ativo correspondente na mesma pasta real da nuvem, o WebDAV grava uma **nova versão do arquivo existente**, preservando a identidade. Portanto, `copy` não significa “nunca substituir”. Com Vendor `other`, as comparações de metadados/hash do rclone são limitadas. Arquivos que ele decide reenviar podem gerar versões adicionais.

O histórico do espaço de trabalho tem teto padrão de **10 versões**. Um teto configurado em zero ou menos desativa o limite de quantidade. Versões antigas de proprietários no plano grátis podem ser removidas após **7 dias**, sempre mantendo a mais recente. O limite de quantidade também vale para espaços de trabalho pagos. O histórico não promete restauração ilimitada. Bytes originais e de versões retidas usam armazenamento.

Um DELETE WebDAV move o arquivo da nuvem para a lixeira e revoga seus links. Excluir uma pasta move sua subárvore para a lixeira. As permissões de exclusão dependem de cada item afetado ser seu ou de outra pessoa. Um bloqueio de arquivo, pasta ancestral ou backup pode impedir a operação mesmo com chave de acesso total. Arquivos na lixeira consomem armazenamento até a exclusão permanente.

Restaure conteúdo excluído elegível da nuvem pela **Lixeira** antes de vencer a retenção. O prazo de exclusão automática é **7 dias** para proprietários efetivamente no plano grátis e **30 dias** para os demais. Vale o plano efetivo do proprietário do espaço de trabalho, não a assinatura de quem opera o rclone. A exclusão permanente remove irreversivelmente os dados e versões retidas. Não presuma que restaurar conteúdo reativa links revogados.

## Confira a conclusão em vez de confiar na barra de progresso

```sh
rclone lsf dosya-webdav:All/rclone-checks --recursive
rclone check ./sample-source dosya-webdav:All/rclone-checks --download --one-way
```

Capture o status de saída do comando de transferência antes de listar: `echo $?` em um shell POSIX ou `$LASTEXITCODE` no PowerShell. A saída **0** indica ausência de erros restantes, mas não necessariamente uma transferência. Confira saídas diferentes de zero e erros na [lista de códigos de saída do rclone](https://rclone.org/docs/#exit-code).

`check --download --one-way` compara o conteúdo da origem com os bytes baixados do destino sem alterar arquivos e permite extras exclusivos do destino após copy. Após sync, omita `--one-way` se também precisar relatar diferenças dos dois lados. Consulte [rclone check](https://rclone.org/commands/rclone_check/). Confira a pasta do dosya em **Arquivos**. Se pretendia excluir, confira também a **Lixeira** e a lista dos itens ativos restantes.

Essas verificações releem bytes da nuvem e consomem saída de dados. Armazenamento do espaço de trabalho, restrições de envio, limites de simultaneidade da chave/função e cotas diárias de saída ainda limitam a execução. Se receber HTTP **429**, use a orientação de nova tentativa do servidor, quando fornecida, e investigue o limite aplicável em vez de repetir imediatamente.

## Recupere um espelhamento recusado ou parcial

- **API key scope must be 'full' to delete** indica escopo insuficiente da chave. **Delete not allowed** indica recusa por função/propriedade. Enviar com sucesso não prova que você pode excluir cada item do destino.
- **Locked** (423) exige resolver o bloqueio do arquivo ou da pasta ancestral pertinente. Repetir comandos não o contorna.
- Algumas transferências podem ser concluídas antes de uma falha posterior. Confira o destino ativo, a lixeira e as versões antes de tentar de novo. Uma saída diferente de zero não desfaz envios bem-sucedidos.
- Se os arquivos errados foram para a lixeira, pare a tarefa, restaure logo os itens elegíveis da nuvem e confira separadamente as versões geradas pelas substituições. Se o destino local foi danificado, recupere pelo backup local.

Mantenha copy como padrão se o destino contém arquivos criados de forma independente. Use uma pasta dedicada ao espelhamento e confira uma nova simulação sempre que mudar a seleção da origem ou o destino.

## Resultado esperado

O comando copy mantém itens exclusivos do destino. Uma execução de sync deliberadamente aprovada os remove do destino selecionado. Confira substituições e exclusões separadamente, sem presumir que um resumo de transferência bem-sucedida comprova a possibilidade de recuperação completa.

## Guias relacionados

- [Configurar e testar o rclone](/integrations/rclone)
- [Baixar arquivos com rclone](/integrations/rclone-download)
