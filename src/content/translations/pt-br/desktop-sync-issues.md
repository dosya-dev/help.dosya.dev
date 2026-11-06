---
{
  "articleId": "hc-desktop-sync-issues",
  "locale": "pt-br",
  "revision": 1,
  "title": "Diagnostique a sincronização com Problemas e Atividade",
  "summary": "Encontre erros de pastas, avisos e arquivos com falha. Use Atividade para entender o progresso, corrija a causa, tente novamente e confira o destino.",
  "category": "desktop",
  "articleSlug": "sync-issues",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "UI de sincronização, IPC, registro de falhas, Repetir do processo de consulta periódica real e código da reconciliação em fila conferidos em 2026-10-11. Capturas de tela nativas reais no macOS com API/D1/R2 isolados mostram Problemas, Atividade e controles de arquivos com falha da Visão geral. Um EACCES real numa amostra ilegível de 41 bytes gerou a entrada de falha. Restaurar a permissão e selecionar Repetir enviou a amostra, limpou seu erro e confirmou bytes iguais no destino baixado. Manter as duas cópias manual e automático também terminaram sem pendências. Repetir durante transferências tem cobertura automatizada SQLite/processo de consulta periódica. Recuperação de rede, Repetir de erro de pasta, Limpar, Windows/Linux, recuperação de permissão no Mac App Store com isolamento de segurança e produção seguem conferidos no código ou não verificados. As correções correspondentes do app precisam ser lançadas antes destas instruções. Visual e texto repetido conferidos com as instruções existentes e tema da captura de tela deste guia. Migração: apps/help/scripts/rewrite-task-copy.mjs. Sem mudanças no comportamento do produto ou imagens.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-desktop-sync-modes",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "sincronização no computador",
    "problemas de sincronização",
    "atividade",
    "arquivos não sincronizados",
    "tentar novamente",
    "sem conexão",
    "permissão da pasta"
  ],
  "sourceRevision": 2,
  "sourceHash": "146c1b5026280002ed7f222bf10a214d7fa82d5e0a2b1a5decbb85ccd172da00"
}
---
Abra **Sincronização**, confira a pasta afetada em **Visão geral** e use **Problemas** para erros e avisos de pastas e **Atividade** para operações recentes. Para arquivos com falha, selecione **N arquivos não sincronizados** na Visão geral. Corrija a causa antes de selecionar **Repetir** e depois confirme que os arquivos pretendidos chegaram ao destino.

## Antes de começar

- Selecione o espaço de trabalho da vinculação afetada. Anote a pasta na nuvem, o caminho local e o **Modo** na Visão geral.
- Mantenha o app aberto e o computador fora do repouso enquanto confere uma transferência. Reconecte unidades externas usadas pela vinculação.
- Guarde uma cópia separada do trabalho importante antes de uma decisão de recuperação que possa substituir ou remover um arquivo.
- Confira a [direção do modo de sincronização](/desktop/sync-modes). Alterações locais não são enviadas em Receber da nuvem ou Salvar no aparelho. Alterações na nuvem não são baixadas em Enviar para a nuvem ou Proteger e enviar.
- Registre o erro antes de limpar uma lista ou reiniciar. Nomes e caminhos podem ser pessoais. Omita credenciais e conteúdo privado dos relatórios.

## Etapas: identifique o que precisa de atenção

1. **Encontre a vinculação na Visão geral.** Selecione **Sincronização** na barra lateral. Confira a pasta na nuvem e o caminho local, depois **Modo** e **Status**. **Pausado** exige retomada, **Offline** indica problema de conexão e **Aguardando** pode indicar limite temporário de requisições. **Em dia** descreve o ciclo atual da pasta. Confira também o indicador de arquivos com falha.
2. **Abra Problemas.** Selecione a aba **Problemas**. Um erro de pasta mostra a mensagem, o caminho, **Repetir** e **Relatório**. O pedido de permissão do macOS oferece **Reescolher pasta**: escolha a pasta local pretendida novamente no seletor do sistema. Avisos explicam condições como monitoramento atrasado, arquivos ignorados ou cópia de conflito. Leia o aviso antes de decidir. Ele não significa necessariamente que a pasta inteira parou de sincronizar.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-issues-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-sync-issues-verified-2026-10-11.webp" alt="Aba Sync Issues do app com aviso informativo de cópia de conflito e a ação Show both versions." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Issues</strong> também mostra avisos informativos. Este exemplo relata uma cópia de conflito preservada. Os controles de arquivos com falha ficam em Overview. <a href="/screenshots/desktop-sync-issues-verified-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

3. **Confira os arquivos com falha na Visão geral.** Volte a **Visão geral** e selecione **N arquivos não sincronizados** abaixo do status da pasta, se aparecer. A lista expandida mostra cada caminho, motivo e **nova tentativa** ou **Não tentará**. **Não tentará** significa que as tentativas automáticas pararam. Isso não impede tentar manualmente após corrigir a causa.
<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-failed-files-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-sync-failed-files-verified-2026-10-11.webp" alt="Overview do app com a lista de arquivos com falha expandida, erro de acesso a retry-notes.txt e botões Retry e Clear." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>O indicador <strong>1 file not synced</strong> expande a lista de arquivos com falha. Neste exemplo, é preciso corrigir a permissão de acesso local antes de <strong>Retry</strong>. <strong>Clear</strong> só dispensa o erro registrado. <a href="/screenshots/desktop-sync-failed-files-verified-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

4. **Confira o progresso e contexto em Atividade.** Selecione **Atividade**. Leia as mensagens de operações da pasta afetada. Durante um ciclo, o cabeçalho ao vivo mostra a fase atual e o tempo decorrido. A preparação pode demorar antes de aparecer uma porcentagem de transferência. Atividade pode incluir vinculações de outros espaços de trabalho. Use o nome da pasta para identificar as entradas relevantes.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Aba Sync Activity do app com mensagens de operações recentes, horários e nomes de pastas." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Activity</strong> ajuda a entender o que aconteceu e o que acontece agora. Associe cada mensagem à pasta. As entradas recentes podem abranger vários espaços de trabalho. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Etapas: corrija a causa e tente novamente

1. **Corrija o motivo exibido.** Restaure a conexão ou a unidade, feche o app que mantém um arquivo ocupado ou corrija permissões locais. Para erros de armazenamento na nuvem ou permissão do espaço de trabalho, resolva o limite aplicável ou peça o acesso necessário ao administrador. Para baixar, confira também o espaço disponível neste computador.
2. **Retome uma vinculação pausada de propósito.** Na Visão geral, use **Retomar** na linha. O botão **Retomar tudo** do espaço de trabalho retoma suas vinculações pausadas. Se o aviso da visão geral mostrar **Sincronização pausada em todas as pastas.**, a ação **Retomar tudo** libera a pausa global. Uma pasta aguardando permissão do macOS ainda precisa de **Reescolher pasta**.
3. **Use a ação Repetir adequada.** Para erro de pasta, selecione **Repetir** no cartão em Problemas. Para arquivos com falha, expanda **N arquivos não sincronizados** na Visão geral e selecione **Repetir** nessa lista. Isso tenta novamente todos os arquivos com falha da vinculação, inclusive os marcados como **Não tentará**. Eles ficam listados até que transferências bem-sucedidas limpem os erros.
4. **Deixe o ciclo terminar.** Use **Sincronizar** na linha se precisar de outro ciclo após corrigir a causa. O controle solicita trabalho, sem conceder permissões nem resolver conflitos. Evite pressioná-lo repetidamente durante um ciclo. Confira o resultado em Atividade.
5. **Confira o destino.** Siga a direção da vinculação até a pasta local ou na nuvem correta. Confirme os nomes pretendidos e abra suas cópias no destino para conferir se são as versões esperadas. Para arquivos importantes, compare com as cópias separadas que guardou.

## Resultado esperado

Os arquivos afetados chegam ao destino pretendido e suas entradas de falha desaparecem. A pasta volta ao estado normal após o ciclo, sem erro ou conflito relevante pendente. Um aviso informativo restante ainda pode explicar uma limitação da vinculação.

Confira o destino e a interface. **Sync complete**, **Em dia**, um horário recente em **Última sincronização** ou um aviso temporário de sucesso não bastam, por si só, para comprovar que todos os arquivos foram transferidos. Arquivos excluídos por um padrão ficam fora do conjunto de transferências da vinculação.

## Ações que exigem cuidado

**Limpar** na lista de arquivos com falha dispensa os erros registrados. Não corrige a causa nem comprova uma transferência bem-sucedida. A transferência desses arquivos pode ser tentada novamente em outro ciclo. Prefira Repetir após corrigir a causa quando quiser confirmar a recuperação.

O menu de três pontos da linha contém **Abrir pasta** e **Remover**. Remover encerra a vinculação e apaga sua configuração e o estado de sincronização salvos. Arquivos locais e na nuvem permanecem. Remover e adicionar a vinculação inicia outra comparação. Faça isso só quando precisar reconstruir a vinculação, após registrar o destino, o modo e as exclusões e preservar cópias importantes.

Se a Visão geral perguntar sobre arquivos que sumiram localmente, reconecte ou localize a unidade ou pasta pretendida primeiro. **Manter as cópias na nuvem** recusa a exclusão na nuvem retida. **Excluir também da nuvem** autoriza essa exclusão e move os arquivos afetados para a lixeira na nuvem. Não use a ação de excluir para dispensar uma pergunta sem explicação.

## Limitações

Problemas não é uma lista completa dos arquivos com falha. Seu indicador também não conta todos os avisos ou pedidos de permissão. Confira o indicador de arquivos com falha na Visão geral mesmo se Problemas mostrar **Sem problemas**.

Atividade mostra mensagens recentes de sincronização, não um histórico permanente completo. Os dados atuais de status trazem as últimas 50 entradas de todas as vinculações. A lista de arquivos com falha mostra até 200 erros recentes por vinculação, mas o total pode ser maior. Repetir abrange os arquivos com falha da vinculação, inclusive os que não aparecem na lista.

O modo, as exclusões e as permissões continuam regendo as transferências após tentar novamente. Este guia cobre a sincronização comum de pastas. Vault tem um fluxo de trabalho separado. O pedido de acesso à pasta do Mac App Store é específico da versão para macOS com isolamento de segurança.

## Solução de problemas

**A pasta está Offline.** Restaure a conexão e deixe o app aberto. A sincronização verifica a recuperação e retoma quando há conexão. Se Atividade indicar manutenção, espere o serviço voltar. Recriar a vinculação não restaura a conexão.

**A linha mostra Aguardando.** Um limite de requisições pode pausá-las temporariamente. Espere o prazo terminar. O mecanismo agenda a própria retomada. Tentativas repetidas não removem o limite.

**Problemas mostra Sem problemas, mas falta um arquivo.** Confira o indicador de arquivos com falha da Visão geral, o espaço de trabalho ativo, o modo e o caminho local. Veja se há uma exclusão aplicável. Depois confira o destino esperado.

**Repetir funciona como ação, mas o erro volta.** Releia o motivo: a causa pode continuar presente. Uma tentativa manual restaura a elegibilidade para tentativas automáticas, sem alterar limites de armazenamento ou permissões.

**Atividade parece ocupada com outra pasta.** Ela pode mostrar vários espaços de trabalho. Associe o nome da pasta à vinculação que está diagnosticando e confirme o espaço de trabalho selecionado na Visão geral.

**O app não consegue mostrar o status da sincronização.** A Visão geral oferece **Tentar novamente** quando não acessa o mecanismo de sincronização. Use essa ação e reinicie o app se o status continuar indisponível. Registre qualquer erro visível antes.

**Ainda não consigo identificar a causa.** Selecione **Relatório** no erro da pasta ou abra **Ajuda → Relatar um problema…**. Descreva a direção esperada, a pasta afetada, o erro e o que já tentou. Revise as opções de captura de tela e diagnóstico antes de **Enviar relatório**. O registro recente opcional inclui nomes de arquivos e vem desativado. A captura é feita ao enviar. Mostre só o que pretende compartilhar.

## Perguntas frequentes

### Por que uma pasta Em dia ainda mostra arquivos não sincronizados?

O status da linha e a lista de erros por arquivo descrevem coisas diferentes. Um ciclo pode terminar com arquivos que ainda apresentam falhas. Expanda o indicador e confira esses arquivos individualmente.

### Repetir inclui os arquivos marcados como Não tentará?

Sim. Repetir na lista torna os arquivos com falha da vinculação aptos a outra tentativa, inclusive os marcados como Não tentará. Corrija a causa primeiro.

### Limpar exclui os arquivos com falha?

Não. Só limpa a lista de erros. Os arquivos ficam onde estão. A transferência pode ser tentada de novo em outro ciclo.

### Devo mudar o modo de sincronização para fazer um arquivo aparecer?

Primeiro confira se o modo atual corresponde à direção pretendida. Mudar a vinculação pode introduzir outros comportamentos de atualização e exclusão. Diagnostique erros e exclusões antes de decidir criar outra vinculação.

## Guias relacionados

- [Configure a sincronização no computador](/desktop/sync-folder)
- [Escolha o modo de sincronização no computador](/desktop/sync-modes)
- [Resolva conflitos e mantenha as duas cópias](/desktop/sync-conflicts)
