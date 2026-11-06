---
{
  "articleId": "hc-cancel-upload",
  "locale": "pt-br",
  "revision": 1,
  "title": "Cancelar um envio com segurança",
  "summary": "Pare o envio desejado, na fila ou em andamento. Confira as outras transferências e se já existe um arquivo completo em Arquivos.",
  "category": "uploading",
  "articleSlug": "cancel-upload",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado em 2026-10-14 em apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-runner.ts, apps/web/src/stores/uploads.ts, apps/web/src/lib/upload-persistence.ts, apps/api/src/pages/api/upload/[sessionId].ts, apps/api/src/lib/upload/stale-multiparts.ts e testes de cancelamento, persistência e envios obsoletos em várias partes. As capturas usam transferências fictícias. O tempo de limpeza em produção não foi medido. A correção pontual do intervalo de inatividade foi conferida em 2026-10-23 em apps/api/src/lib/upload/stale-multiparts.ts e apps/api/src/lib/repo/repo-d1/sessions.ts: a limpeza de envios em várias partes considera a atividade updated_at da sessão, incluindo gravações de partes, recusas e reservas de conclusão, após 24 horas sem atividade. O limite de 10 minutos para envios nunca iniciados e a limpeza de segurança do bucket em 7 dias não mudaram. A data da revisão integral e as capturas mantêm o escopo original. Não foi feita limpeza nem envio em produção.",
  "related": [
    "hc-upload-states",
    "hc-upload-files",
    "hc-large-upload",
    "hc-failed-upload"
  ],
  "keywords": [
    "cancelar envio",
    "parar envio",
    "Cancelado",
    "fila de envios",
    "envio parcial",
    "arquivo concluído",
    "limpar histórico de envios"
  ],
  "sourceRevision": 3,
  "sourceHash": "f59e78f4cc36a2ec01bcfecb089d5790d575fde60ea3fb22d84d9e34f09918b7"
}
---
Cancele uma linha **Na fila** ou **Uploading** na lista de envios no canto inferior direito. O X tem a dica **Cancelar**. Ao clicar com o botão direito na linha, aparece **Cancelar envio**. As duas ações são imediatas e não pedem confirmação. Confira o nome do arquivo antes.

Cancelar uma tentativa não remove um arquivo que já chegou a **Concluído** nem cancela outras linhas. Confira **Arquivos** após cancelar para saber o que está armazenado.

## Antes de começar

- Confirme o espaço de trabalho ativo e o destino desejado.
- Leia o nome exato, o tamanho e o estado do arquivo. Nomes parecidos podem indicar uma cópia antiga concluída e uma nova tentativa.
- Guarde o arquivo de origem se puder enviá-lo depois. Cancelar descarta a referência do navegador à origem, e a linha não pode usar **Retomar** depois.
- Deixe continuar o envio de qualquer arquivo de que ainda precise. Cancelar afeta só a linha selecionada, então escolha com cuidado.

## Passos: cancelar o envio desejado

1. Expanda a lista de envios no canto inferior direito do app web.
2. Encontre a linha exata. Um item ativo mostra o progresso e tem um X. Um item na fila também pode ser cancelado antes de começar.
3. Selecione o X da linha com a dica **Cancelar** ou clique nessa linha com o botão direito e escolha **Cancelar envio**.
4. A ação é imediata. A interface web atual não pede confirmação.
5. Confira se a linha selecionada muda para **Cancelado**. Verifique se as outras linhas ativas, na fila e concluídas mantêm seus estados.

<figure class="help-screenshot">
  <a href="/screenshots/upload-cancel-control-2026-10-12.webp"><img src="/screenshots/upload-cancel-control-2026-10-12.webp" alt="Lista de envios da dosya com um arquivo compactado ativo selecionado e a ação Cancel upload no menu de contexto." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Confira o nome do arquivo antes de escolher <strong>Cancel upload</strong>. A ação não pede confirmação no app web atual. O arquivo compactado e a imagem concluída são exemplos locais fictícios. <a href="/screenshots/upload-cancel-control-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Passos: conferir o resultado

1. Confira **Cancelado** na linha desejada. Se ainda mostrar Uploading, verifique se usou o controle dessa linha.
2. Revise as outras transferências. Uma linha concluída deve continuar como **Concluído**, e outro arquivo ativo ou na fila deve continuar no próprio estado.
3. Abra **Arquivos** e confira o destino desejado. Cancelar interrompe as requisições do navegador, mas um arquivo que terminou logo antes da ação já pode estar registrado como completo.
4. Se já existir um arquivo com o mesmo nome, compare tamanho, data e hora da alteração, informações de versão ou conteúdo. Pode ser uma cópia antiga concluída, não a tentativa que acabou de cancelar.
5. Se ainda precisar do arquivo cancelado e não houver uma cópia concluída verificada, inicie outro envio do original sem alterações.

<figure class="help-screenshot">
  <a href="/screenshots/upload-canceled-result-2026-10-12.webp"><img src="/screenshots/upload-canceled-result-2026-10-12.webp" alt="Lista de envios da dosya após o cancelamento, com o arquivo compactado como Canceled e uma imagem separada ainda como Done." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>O arquivo compactado selecionado está como <strong>Canceled</strong>. A imagem separada continua como <strong>Done</strong>. O cancelamento é por transferência. Confira Files para saber quais objetos completos existem. <a href="/screenshots/upload-canceled-result-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Passos: limpar a fila só depois de conferir Arquivos

1. Anote as informações de erro ou estado de que ainda precise.
2. Confira os arquivos concluídos por **Ver arquivo**, **Abrir local de destino** ou Arquivos.
3. Use **Limpar concluídos** na página Enviar ou **Limpar** no painel só para organizar linhas encerradas. Esses controles removem registros concluídos, com erro e cancelados. Os envios na fila, em andamento e interrompidos continuam visíveis.
4. Exclua um arquivo concluído indesejado em **Arquivos** pela ação normal do arquivo. Limpar sua linha de envio não exclui o objeto armazenado.

## Resultado esperado

A tentativa ativa ou na fila escolhida muda para **Cancelado**, e as outras transferências mantêm seus estados. A página Arquivos contém só as cópias concluídas de forma independente. Se ainda precisar do arquivo cancelado, uma nova tentativa parte do original depois de conferir se já existe uma cópia concluída.

## Limites e funcionamento da limpeza

- **Cancelar** aborta todas as requisições ativas de transferência de bytes do arquivo escolhido, incluindo partes simultâneas de um envio em várias partes. As outras linhas têm conjuntos separados de requisições e continuam.
- Um arquivo marcado como **Concluído** está completo, e a ação Cancelar da transferência não desfaz isso. Exclua-o em Arquivos se quiser removê-lo.
- A presença ou ausência de uma linha na fila não é um inventário do armazenamento. Confira Arquivos, versões e lixeira quando necessário.
- Partes incompletas de um envio em várias partes não são um arquivo completo na nuvem e têm limpeza separada. Uma sessão cuja primeira parte nunca chegou fica obsoleta após **10 minutos**. Depois de iniciado, um envio em várias partes fica sujeito à limpeza do app após **24 horas** sem atividade desde a última ação. Partes, recusas e reservas de conclusão podem atualizar esse horário. O ciclo de **7 dias** do bucket continua como último recurso para a limpeza. Esses prazos não prometem redução imediata no painel.
- Limpar o histórico da fila só muda a exibição local. Não cancela uma transferência ativa, não exclui um arquivo concluído nem prova que dados parciais foram removidos.
- O cancelamento é irreversível para aquela tentativa. Se ainda precisar do conteúdo, crie outro envio após confirmar que não existe uma cópia completa nem uma nova versão indesejada.

## Solução de problemas

**Cancelei o arquivo errado.** Guarde o original e confira Arquivos imediatamente. Se a tentativa escolhida não terminou, adicione o original de novo. Não reinicie outras linhas concluídas.

**O arquivo ainda aparece em Arquivos.** Ele pode ter terminado antes do cancelamento ou ser uma cópia antiga com o mesmo nome. Compare tamanho, data e hora, informações de versão e conteúdo. Se quiser remover um arquivo concluído verificado, exclua-o em Arquivos.

**O armazenamento disponível não mudou imediatamente.** As partes concluídas e os contadores de uso podem se ajustar por limpezas separadas. Confira Arquivos e Excluídos primeiro. Atualize após as transferências atuais pararem. Se a cota exibida continuar sem explicação após o intervalo de inatividade indicado, informe ao suporte o horário do cancelamento e o tamanho aproximado.

**Cancelado sumiu depois que selecionei Limpar.** Limpar remove o histórico de transferências da tela. Confira Arquivos para saber o resultado real. Se não existir cópia concluída e você precisar do arquivo, inicie outro envio.

**Não há ação Cancelar.** Um item **Concluído** está completo. Uma linha com **Erro**, **Interrompido** ou **Cancelado** não está transferindo. Use o controle disponível **Repetir**, **Retomar** ou **Remover**.

**Outro envio também parou.** Confira o estado e a mensagem dele. Uma queda de conexão ou o fechamento da página pode interromper várias linhas, embora Cancelar afete só uma transferência.

## Perguntas frequentes

### Posso cancelar um envio sem parar os outros?

Sim. Cancelar atua na linha escolhida. Confira se as outras continuam ou permanecem concluídas após a ação.

### Um arquivo incompleto é salvo depois que cancelo?

Não conclua que há um arquivo utilizável na nuvem pelo estado **Cancelado**. Confira Arquivos, pois a conclusão pode ocorrer logo antes do clique. Partes inacabadas de envios em várias partes passam pela limpeza e não aparecem como um item concluído.

### Posso cancelar um arquivo depois de aparecer Concluído?

Não. Concluído indica que o envio terminou. Use Arquivos para conferir ou excluir o arquivo armazenado.

### Posso retomar um envio cancelado?

Não. Retomar se aplica a uma tentativa com estado Interrompido. Inicie outro envio do original se ainda precisar do arquivo cancelado.

## Guias relacionados

- [Entender o progresso e os estados das transferências](/uploading/progress-and-states)
- [Enviar arquivos e pastas](/uploading/files-and-folders)
- [Enviar arquivos grandes com armazenamento disponível](/uploading/large-files)
- [Resolver problemas de um envio que falhou](/troubleshooting/failed-upload)
