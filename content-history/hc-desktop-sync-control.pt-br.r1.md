---
{
  "articleId": "hc-desktop-sync-control",
  "locale": "pt-br",
  "revision": 1,
  "title": "Pause, retome ou pare a sincronização no computador",
  "summary": "Pause uma pasta ou todas as transferências, retome ou inicie outro ciclo e remova uma vinculação sem excluir os arquivos já existentes no computador ou na nuvem.",
  "category": "desktop",
  "articleSlug": "pause-resume-sync",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "App nativo atual para macOS verificado com par de sincronização salvo isolado em 2026-10-12. Pausar mudou o par para Pausado e exibiu Retomar. O menu da linha mostrou Abrir pasta e Remover. Controles globais, por espaço de trabalho e da bandeja e menus, além da retenção dos arquivos após remover, conferidos no código e nos testes. Remover não foi executado em dados de produção. Visual e textos repetidos conferidos pelas instruções existentes da tarefa deste guia e pelo tema da captura de tela. Migração: apps/help/scripts/rewrite-task-copy.mjs. Nenhum comportamento do produto ou imagem foi alterado.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes",
    "hc-desktop-one-off-upload"
  ],
  "keywords": [
    "pausar sincronização",
    "retomar sincronização",
    "parar sincronização no computador",
    "remover pasta de sincronização",
    "sincronizar agora",
    "sair do app para computador"
  ],
  "sourceRevision": 2,
  "sourceHash": "9efb78f321b62ea613c9d175d01f7a8c60e0c6198c0febfdee04b5a8f45fe904"
}
---
Use **Sincronização → Visão geral** para pausar uma vinculação de pastas ou as do espaço de trabalho, retomá-las ou solicitar **Sincronizar**. Para encerrar uma vinculação, abra seu menu de três pontos e escolha **Remover**. A remoção mantém os arquivos já existentes no computador e na nuvem.

## Antes de começar

- Identifique a vinculação pela pasta na nuvem, pelo caminho local e pelo modo.
- Confira o trabalho em andamento em **Atividade** e, quando possível, deixe as transferências importantes terminarem.
- Preserve cópias separadas dos arquivos importantes antes de permitir que os dois lados divirjam durante a pausa.
- Anote o modo e a lista de exclusão antes de remover uma vinculação. Uma vinculação recriada faz uma nova comparação.

## Escolha a ação necessária

| Objetivo | Ação |
| --- | --- |
| Parar uma pasta temporariamente | Selecione seu controle **Pausar** |
| Parar temporariamente todas as vinculações exibidas do espaço de trabalho | Selecione **Pausar tudo** no alto de **Sincronização** |
| Parar todas as vinculações do app por um tempo | Use **Pausar sincronização** na bandeja ou no menu do app, ou a pausa com duração nas configurações ou no menu de **Sincronização**, se disponível |
| Retomar uma vinculação pausada | Selecione **Retomar** na linha |
| Pedir uma nova comparação | Selecione **Sincronizar** após corrigir a causa |
| Encerrar a vinculação entre duas pastas | Abra o menu da linha e selecione **Remover** |

## Etapas: pause e retome uma pasta

1. Abra **Sincronização** e fique em **Visão geral**.
2. Identifique a vinculação pela pasta na nuvem, pelo caminho local e pelo modo.
3. Selecione o ícone de pausa da linha. Espere o **Status** mostrar **Pausado**.
4. Só faça alterações seguras no computador ou na nuvem quando entender o que o modo selecionado fará ao retomar.
5. Selecione **Retomar** na linha. Confira **Atividade**. Quando o ciclo se estabilizar, confira o destino desejado.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-pause-remove-2026-10-12.webp">
    <img src="/screenshots/desktop-sync-pause-remove-2026-10-12.webp" alt="Sync Overview no computador com par Paused, Resume all no alto e menu da linha com Open folder e Remove." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>O status da linha confirma <strong>Paused</strong>. Resume está disponível na linha, <strong>Resume all</strong> vale para a visão do espaço de trabalho e o menu de três pontos contém <strong>Remove</strong>. <a href="/screenshots/desktop-sync-pause-remove-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Pause ou retome várias pastas

O controle **Pausar tudo** ou **Retomar tudo** no alto vale para as vinculações exibidas do espaço de trabalho ativo. A bandeja e o menu **Sincronização** do app também oferecem pausa e retomada globais. **Pausar por 1 hora** ou outro controle de duração retoma automaticamente.

Confira o aviso e cada linha após usar um controle amplo. Uma pasta também pode precisar de permissão, estar sem conexão ou ter um erro próprio. A retomada global não corrige essas condições.

## Use Sincronizar

**Sincronizar** solicita outro ciclo para uma linha. Use esse controle após restaurar uma unidade, conexão ou permissão, ou para comparar alterações sem esperar a consulta normal. Não ignora pausas, exclusões, decisões de conflito, permissões do espaço de trabalho ou limites de armazenamento.

Evite pressionar **Sincronizar** repetidamente durante um ciclo ativo. Acompanhe o progresso em **Atividade** e confira **Problemas** ou o indicador de arquivos com falha se a conclusão tiver problemas.

## Remova uma vinculação

1. Espere as transferências ativas terminarem ou pause a vinculação e examine **Atividade**.
2. Anote a pasta na nuvem, o caminho local, o modo e as exclusões caso precise recriar a vinculação.
3. Mantenha uma cópia separada do trabalho importante e confira os dois lados.
4. Abra o menu de três pontos da linha e selecione **Remover**.
5. Confirme que a linha desaparece e que a pasta local e os arquivos já existentes na nuvem permanecem.

**Remover** limpa a vinculação salva e seu estado local de sincronização. Não envia uma operação de exclusão de todos os arquivos de nenhum lado. Acrescentar as pastas novamente cria outra vinculação e uma nova comparação. Confira o modo antes disso.

## Feche a janela e encerre o app

Fechar a janela principal não é o mesmo que pausar a sincronização. O app para computador pode continuar pela barra de menus ou bandeja do sistema. Use **Encerrar** para parar o processo do app. Ao reabrir, confira **Sincronização**, sem presumir que o estado temporário anterior foi mantido.

Não há transferências com o computador em repouso ou desligado, nem com o app encerrado. Retome com o app aberto, o caminho local disponível e a rede conectada.

## Resultado esperado

Uma vinculação pausada mostra **Pausado** e deixa de iniciar novos trabalhos de sincronização até ser retomada. Uma vinculação retomada volta ao ciclo normal. Uma vinculação removida desaparece da **Visão geral**, mas os arquivos já existentes no computador e na nuvem continuam disponíveis nos respectivos locais.

## Limites e distinções importantes

- Pausar não desfaz uma transferência já concluída.
- Arquivos alterados durante a pausa são comparados ao retomar a vinculação, conforme o modo e a estratégia de conflitos.
- Remover uma vinculação é diferente de excluir arquivos. Exclusões por **Arquivos** ou pelo sistema operacional podem se propagar nos modos que incluem exclusões.
- Retomar globalmente não concede uma permissão de acesso à pasta que falta no macOS nem reconecta uma unidade indisponível.
- **Sincronizar** é um pedido para executar, não prova de que todos os arquivos foram sincronizados. Confira **Problemas** e o destino.

## Solução de problemas

**A linha ainda diz Pausado após Retomar.** Confira se há aviso de pausa global e use o controle global **Retomar tudo**. Se continuar pausada, reinicie o app e examine **Problemas**.

**Fechar a janela não parou as transferências.** O app foi feito para continuar pela bandeja ou barra de menus. Pause a sincronização ou encerre o app explicitamente.

**Um par removido voltou.** Confirme que a remoção terminou e que outro aparelho ou outra vinculação não aponta para a mesma pasta na nuvem. Reinicie o app e examine **Visão geral**.

**Alterações durante a pausa geraram conflito.** Preserve as duas versões e siga o guia de conflitos. A pausa permitiu que os lados divergissem. Retomar não escolheu qual edição descartar.

**A retomada inicia, mas ainda falta um arquivo.** Confira o modo, as exclusões, **Problemas**, a lista de arquivos com falha e o armazenamento disponível. Retomar só libera o estado pausado.

## Perguntas frequentes

### Remover exclui meus arquivos?

Não. Remove a vinculação e seu estado salvo de sincronização. Os arquivos no computador e na nuvem permanecem.

### Fechar a janela do computador basta para pausar a sincronização?

Não. O app pode continuar pela bandeja ou barra de menus. Use um controle de pausa ou **Encerrar**.

### Posso pausar só um espaço de trabalho?

Use **Pausar tudo** em **Sincronização** do espaço de trabalho ativo para as vinculações ali exibidas. Use o controle da linha para a pausa mais restrita.

## Guias relacionados

- [Configure a sincronização no computador](/desktop/sync-folder)
- [Diagnostique com Problemas e Atividade](/desktop/sync-issues)
- [Escolha um modo de sincronização no computador](/desktop/sync-modes)
- [Resolva conflitos de sincronização no computador](/desktop/sync-conflicts)
