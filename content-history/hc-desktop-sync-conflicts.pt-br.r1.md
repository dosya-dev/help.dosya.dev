---
{
  "articleId": "hc-desktop-sync-conflicts",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva conflitos de sincronização e mantenha as duas cópias",
  "summary": "Identifique uma cópia de conflito automática, use Manter ambas em conflitos pendentes e confira as duas versões antes de escolher o que preservar.",
  "category": "desktop",
  "articleSlug": "sync-conflicts",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código atual de reconciliação SQLite, segurança do histórico adotado, nomes e resolução de conflitos conferido em 2026-10-11. Execuções nativas reais no macOS com API/D1/R2 isolados verificaram erro real de permissão negada na resolução, Manter ambas manual com sucesso e automático após nova abertura. Amostras manuais de 36/46 bytes e automáticas de 41/56 bytes coincidiram com as cópias locais e baixadas da nuvem, com exatamente uma cópia preservada por original e três ciclos solicitados sem erros após cada recuperação. Escolhas destrutivas, tentativas simultâneas durante transferências ativas, outros modos, Windows, Linux e produção não foram testados manualmente. As correções correspondentes do app precisam ser lançadas antes destas instruções.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes",
    "hc-version-history"
  ],
  "keywords": [
    "conflito de sincronização",
    "manter ambas",
    "cópia de conflito",
    "manter local",
    "manter na nuvem",
    "sincronização completa",
    "duas versões"
  ],
  "sourceRevision": 1,
  "sourceHash": "0f38f79dba3f89e24141b0d178a1b6bbe7856f1a312dda43500cc8e7c537de6e"
}
---
Com **Manter as duas cópias**, o app para computador normalmente preserva conflitos automaticamente e os informa em **Sincronização → Problemas**. A versão local é renomeada como **cópia de conflito** datada. A versão na nuvem volta com o nome original num ciclo seguinte. Se restar um cartão de conflito pendente, selecione **Manter ambas**, deixe a sincronização terminar e confira os dois arquivos antes de remover qualquer um.

## Antes de começar

- Selecione o espaço de trabalho e a vinculação do arquivo afetado. Confira a pasta na nuvem, o caminho local e **Modo** em **Sincronização → Visão geral**.
- Estas etapas usam **Completa**, que leva alterações nas duas direções. [Modos de sentido único](/desktop/sync-modes) têm outras regras de transferência. Não comece a resolver um conflito mudando o modo da vinculação.
- Feche o arquivo nos apps que possam continuar salvando durante a resolução. Peça aos colaboradores que terminem suas edições antes de escolher uma versão final.
- Guarde cópias separadas das versões importantes antes de uma ação que possa substituir ou remover uma delas. Se não souber qual preservar, mantenha ambas.
- Deixe o app para computador aberto, com a unidade necessária conectada e a rede funcionando, para enviar a cópia renomeada e baixar o original.

## Por que ocorre um conflito

Pode haver conflito quando o mesmo arquivo muda neste computador e na nuvem antes de um lado receber a alteração do outro. Também pode ocorrer quando o mesmo caminho já existe dos dois lados, sem histórico compartilhado de sincronização.

Numa nova vinculação de sincronização Completa, o assistente usa **Manter as duas cópias** por padrão em **Resolução de conflitos**. Vinculações existentes mantêm a regra salva. **Última gravação prevalece** pode escolher uma atualização pelos horários de modificação, sem sempre criar outra cópia. O horário mais recente não comprova qual versão tem o trabalho que você quer.

## Etapas: encontre uma cópia de conflito preservada automaticamente

1. **Abra Sincronização → Problemas.** Encontre o aviso da pasta afetada. Um aviso de que as duas versões foram mantidas significa que o app tratou o conflito sem esperar uma escolha manual. Ele pode aparecer sem cartão com botões de resolução.
2. **Selecione Mostrar as duas versões.** Isso abre a pasta local de sincronização. Ela também fica em **Visão geral → menu de três pontos da linha → Abrir pasta**. Procure ao lado do nome original um nome com **conflict copy**, a data, a hora e o nome do dispositivo.
3. **Deixe o ciclo seguinte terminar.** A versão local foi renomeada, então o nome original pode ficar temporariamente ausente. Em Completa, a versão na nuvem é baixada nesse caminho original num ciclo seguinte. Confira **Atividade** ou use **Sincronizar** na linha se precisar de outro ciclo. Confira arquivos com falha na Visão geral se alguma transferência não terminou.
4. **Confira as duas versões.** Abra seus arquivos e confirme quais alterações cada um contém. A cópia de conflito datada representa a versão local no momento da renomeação. O nome original recebe a versão na nuvem. Confirme também que ambos aparecem na pasta pretendida na nuvem antes de confiar nesse destino como cópia.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-conflict-copies-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-conflict-copies-verified-2026-10-11.webp" alt="Fluxo de trabalho de conflito de sincronização no computador com arquivo original e cópia de conflito com outro nome." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>A lista Files do exemplo mostra o <strong>nome original e sua cópia de conflito datada</strong>. Confira as duas versões e os problemas restantes em Issues antes de remover qualquer uma. <a href="/screenshots/desktop-conflict-copies-verified-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/desktop-conflict-notice-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-conflict-notice-verified-2026-10-11.webp" alt="Issues do app com o aviso Show both versions após preservação automática do conflito, sem cartão de conflito pendente." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Após a preservação automática, <strong>Show both versions</strong> abre a pasta local. O aviso pode continuar após resolver o conflito. Confira também Overview e as cópias no destino. <a href="/screenshots/desktop-conflict-notice-verified-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Etapas: use Manter ambas num conflito pendente

1. **Encontre o cartão de conflito em Problemas.** Confira se o nome e o caminho local correspondem à vinculação afetada. O cartão tem detalhes **Local** e **Remoto** e três botões: **Manter local**, **Manter na nuvem** e **Manter ambas**. Local é este computador. Remoto é o arquivo correspondente na nuvem.
2. **Confira a disponibilidade da pasta local.** Reconecte a unidade e resolva erros de acesso. Se a cópia automática não foi criada, corrija a causa antes de tentar de novo. Tamanhos e horários ajudam a identificar as versões, sem comprovar qual deve prevalecer.
3. **Selecione Manter ambas.** A versão local ganha um nome separado de cópia de conflito e essa cópia é enviada. Na sincronização Completa, deixe um ciclo seguinte trazer a versão na nuvem de volta com o nome original. Não escolha Manter local ou Manter na nuvem só para limpar o cartão.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-conflict-choices-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-conflict-choices-verified-2026-10-11.webp" alt="Cartão de conflito de sincronização pendente no app com detalhes Local e Remote e botões Keep local, Keep remote e Keep both." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Num conflito pendente, <strong>Keep both</strong> preserva uma cópia separada em vez de escolher uma versão para substituir a outra. Confira os arquivos resultantes após a ação. <a href="/screenshots/desktop-conflict-choices-verified-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

4. **Confirme o resultado.** Volte à Visão geral e à Atividade, deixe as transferências terminarem e confira as pastas local e na nuvem. O cartão deve sumir após resolver o conflito com sucesso. Confirme que ambas as versões estão presentes e têm as alterações esperadas. Um aviso temporário **Conflito resolvido** não basta como prova.

## Resultado esperado

Após a sincronização Completa terminar, a pasta contém a versão na nuvem com o nome original e a local com um nome como `notes (conflict copy 2026-10-11 09-30-00 from My Computer).txt`. Data, hora e nome do dispositivo variam. A extensão é mantida. Um sufixo numérico adicional pode distinguir cópias criadas no mesmo instante.

As duas versões dos arquivos devem estar nos destinos pretendidos, sem conflito pendente ou entrada de falha nas transferências delas. Um aviso informativo de cópia de conflito pode continuar após o cartão sumir. Abra e confira suas cópias antes de considerar a recuperação completa.

## Escolha uma versão final após preservar ambas

Para comparar ou combinar as versões, pause a vinculação na Visão geral enquanto trabalha nas suas cópias. Guarde um backup separado dos dois originais e use o app adequado para criar a versão desejada. Retome a vinculação quando estiver pronto para a transferência das alterações e confira a cópia na nuvem novamente.

Excluir uma cópia de conflito é opcional. Na sincronização Completa, excluir um arquivo local pode excluir o correspondente na nuvem e excluí-lo na nuvem pode remover o local. Mantenha ambos até conferir a versão final e não precisar mais da outra cópia.

## O que fazem os outros botões

**Manter local** envia a versão local atual para substituir a versão na nuvem. Use só após confirmar que este computador tem a versão desejada. Não preserva automaticamente uma cópia de conflito separada.

**Manter na nuvem** escolhe a versão na nuvem. Pode remover o arquivo local registrado antes de baixar essa versão. O app tenta primeiro a lixeira do sistema, mas pode remover o arquivo local permanentemente se ela estiver indisponível. Guarde uma cópia local separada antes de selecionar essa ação se a versão neste computador for importante.

Essas escolhas não mesclam edições. Se uma versão já foi substituída, procure uma versão anterior disponível no [Histórico de versões](/files/version-history). Valem a disponibilidade e os limites de retenção. Não presuma que toda versão substituída pode ser recuperada.

## Limitações

Manter ambas preserva versões, sem decidir qual está correta. As cópias precisam de armazenamento na nuvem, espaço em disco local e permissões suficientes para terminar a transferência. Se a cópia ou o envio falhar, o conflito pode permanecer ou voltar.

Os tamanhos e tempos relativos do cartão ajudam a identificar versões. Os horários podem ser afetados por relógios, tratamento de data e hora e último registro conhecido de sincronização. Não descarte uma versão só por eles.

O download com nome original descrito aqui é o fluxo de trabalho da sincronização Completa. Modos só de envio ou só de download têm outros comportamentos. Não presuma que Manter ambas transforma uma vinculação de sentido único em espelhamento de duas vias. Este guia cobre pastas comuns, não Vault.

## Solução de problemas

**Vejo Mostrar as duas versões, mas não Manter ambas.** A regra padrão pode resolver o conflito automaticamente. Use o aviso para abrir a pasta e conferir as cópias resultantes.

**O nome original sumiu após Manter ambas.** A versão local foi renomeada. Deixe o app aberto para o próximo ciclo de sincronização Completa, confira Atividade e procure arquivos com falha na Visão geral. Não exclua a cópia renomeada enquanto espera.

**O conflito volta após uma mensagem de sucesso.** Confira os arquivos e a lista de falhas. Se já houver uma cópia de conflito datada, preserve-a e confira sua transferência antes de escolher Manter ambas de novo. A cópia pode ser criada antes de seu envio falhar. Repetir a escolha pode afetar outro arquivo que agora ocupa o caminho original. Restaure o acesso à pasta, a conexão ou o armazenamento disponível e use os controles de recuperação de arquivos com falha para concluir a transferência da cópia preservada. Se nenhuma cópia foi criada e a versão local original ainda está presente, tente resolver o conflito pendente após corrigir a causa. Novas edições de qualquer lado também podem gerar outro conflito.

**Não encontro a cópia de conflito.** Abra o caminho local exato da vinculação, não outra pasta com o mesmo nome. Procure **conflict copy** no nome e confira a pasta pretendida na nuvem. Use [Problemas e Atividade](/desktop/sync-issues) para diagnosticar uma transferência incompleta.

**Continuam surgindo mais cópias de conflito.** Pare de editar dos dois lados ao mesmo tempo enquanto resolve as versões. Combine com os colaboradores como vão editar, pause a vinculação ao combinar suas cópias e retome quando a versão final pretendida estiver pronta. Se novas cópias surgirem sem mais edições, pause e use **Ajuda → Relatar um problema…** para relatar o nome, o modo e as mensagens relevantes de Problemas/Atividade antes de excluir cópias.

**Uma atualização foi substituída sem criar cópia.** A vinculação pode usar Última gravação prevalece. Confira o Histórico de versões disponível e preserve a versão atual antes de restaurar uma anterior. Não recrie a vinculação para desfazer a mudança.

## Perguntas frequentes

### A versão local mantém o nome original?

Com Manter ambas, o mecanismo atual renomeia a versão local como cópia de conflito. Na sincronização Completa, a versão na nuvem volta com o nome original num ciclo seguinte.

### Manter ambas combina as alterações?

Não. Mantém arquivos separados para você comparar ou combinar suas versões no app adequado.

### Preciso excluir a cópia extra?

Não. Você pode manter ambas. Se remover uma depois, confira o comportamento de exclusão do modo e guarde um backup separado se ainda precisar dessa versão.

### Todo conflito terá um cartão com três botões?

Não. Manter as duas cópias normalmente trata o conflito automaticamente e deixa um aviso. O cartão oferece escolhas manuais quando resta um conflito pendente.

## Guias relacionados

- [Diagnostique a sincronização com Problemas e Atividade](/desktop/sync-issues)
- [Escolha o modo de sincronização](/desktop/sync-modes)
- [Use o histórico de versões e restaure uma versão anterior](/files/version-history)
