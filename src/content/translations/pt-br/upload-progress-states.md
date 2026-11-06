---
{
  "articleId": "hc-upload-states",
  "locale": "pt-br",
  "revision": 1,
  "title": "Entender o progresso dos envios e os estados das transferências",
  "summary": "Entenda Na fila, Uploading, Concluído, Erro, Interrompido e Cancelado e escolha a ação adequada à transferência atual.",
  "category": "uploading",
  "articleSlug": "progress-and-states",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do código em 2026-10-14 com base em apps/web/src/lib/upload-types.ts, apps/web/src/stores/uploads.ts, apps/web/src/lib/upload-scheduler.ts, apps/web/src/lib/upload-runner.ts, apps/web/src/lib/upload-persistence.ts, apps/web/src/lib/upload-concurrency.ts, apps/web/src/components/uploads/upload-dock.tsx e apps/web/src/pages/uploads.tsx. Foram verificados os seis estados web, rótulos e ações exatos, progresso ativo ponderado por bytes, padrão de três arquivos e máximo de cinco para o usuário, redução pelo limite do espaço de trabalho, espera de três segundos por simultaneidade, comportamento de Limpar concluídos e recuperação da fila após recarregar. As duas imagens existentes foram examinadas. Nenhum recurso visual foi alterado.",
  "related": [
    "hc-upload-files",
    "hc-large-upload",
    "hc-failed-upload",
    "hc-cancel-upload"
  ],
  "keywords": [
    "progresso do envio",
    "estado do envio",
    "envio na fila",
    "enviando",
    "concluído",
    "erro",
    "interrompido",
    "cancelado",
    "retomar",
    "repetir"
  ],
  "sourceRevision": 2,
  "sourceHash": "1c4239a40a93b30e538e4305a4c5319d65bcd7aaacf9310d77f6cd5d0e2dd2c1"
}
---
Use o estado atual do envio para decidir o que fazer. **Na fila** aguarda uma vaga de transferência, **Uploading** transfere dados, **Concluído** terminou, **Erro** exige corrigir a causa, **Interrompido** exige selecionar o original novamente e **Cancelado** foi parado de propósito.

A fila web atual do dosya usa **Interrompido**, e não “Paused”, para uma transferência que perdeu acesso ao original no navegador após a página ser recarregada ou ocorrer uma interrupção semelhante. Siga o rótulo e a ação do seu app. As versões para computador e celular podem apresentar os controles de outra forma.

## Antes de começar

- Abra **Envios** no espaço de trabalho ativo e expanda a pequena lista de envios no canto inferior direito se estiver recolhida.
- Identifique o nome exato do arquivo e o destino. Nomes parecidos podem representar tentativas separadas.
- Mantenha o arquivo original disponível e sem alterações até verificar em Arquivos o envio marcado como **Concluído**.
- Não limpe uma linha com falha, interrompida ou cancelada antes de registrar sua mensagem e conferir o destino.

## Etapas: ler o estado atual

1. Encontre o arquivo na **Fila de envios** ou na lista de envios no canto inferior direito.
2. Compare **Na fila**, **Uploading**, **Concluído**, **Erro**, **Interrompido** ou **Cancelado** com a tabela abaixo.
3. Leia juntos nome do arquivo, bytes transferidos, porcentagem e mensagem. Um título como **Enviando 1/6 · 43%** usa os bytes dos itens ativos na porcentagem. Não é uma média simples de todas as linhas.
4. Use só a ação daquela linha: aguarde, Cancelar, Repetir, Retomar, Ver arquivo ou Abrir local de destino.
5. Após qualquer recuperação, aguarde **Concluído** e confira o arquivo armazenado.

| Estado web | Significado | Ação adequada |
| --- | --- | --- |
| **Na fila** | O item aguarda o agendador, uma vaga de transferência ou um intervalo temporário por simultaneidade. | Mantenha a aba aberta e espere as linhas ativas terminarem. |
| **Uploading** | O dosya transfere o arquivo. Porcentagem, bytes e velocidade podem mudar durante o processo. | Mantenha a aba e o dispositivo ativos. Cancele só se quiser parar esta tentativa. |
| **Concluído** | O serviço concluiu este envio. | Use **Ver arquivo** ou **Abrir local de destino** e verifique a cópia no destino. |
| **Erro** | A tentativa falhou por uma causa indicada. | Leia e corrija a causa. Use **Repetir** se o original ainda estiver disponível. |
| **Interrompido** | A linha mantida não tem mais acesso direto ao original no navegador, geralmente após recarregar. | Selecione **Retomar** e escolha novamente o original sem alterações. |
| **Cancelado** | Um usuário parou a tentativa, e o navegador descartou a referência ao original. | Confira em Arquivos se há uma cópia concluída. Inicie uma nova linha se ainda precisar do arquivo. |

<figure class="help-screenshot">
  <a href="/screenshots/upload-transfer-states-2026-10-12.webp"><img src="/screenshots/upload-transfer-states-2026-10-12.webp" alt="Página Upload files do dosya com exemplos fictícios dos estados de transferência Uploading, Queued, Done, Error, Interrupted e Canceled." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>A interface web atual distingue seis estados. Leia o nome e a mensagem de cada arquivo antes de usar Retry, Resume ou Cancel. Todos os exemplos desta captura são dados locais controlados de teste. <a href="/screenshots/upload-transfer-states-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Etapas: acompanhar um lote em andamento

1. Deixe as linhas **Uploading** ativas enquanto seus bytes ou porcentagem avançarem.
2. Deixe as linhas **Na fila** aguardarem as ativas. **Opções de envio → Envios simultâneos** tem padrão 3, oferece de 1 a 5 e diminui automaticamente se o limite do espaço de trabalho for menor.
3. Você pode navegar por outras páginas do dosya. A lista de envios no canto inferior direito continua disponível. Mantenha a aba aberta e evite recarregar durante o envio.
4. Se o servidor disser que o espaço de trabalho já tem envios em andamento, a fila web espera 3 segundos e tenta novamente até cinco vezes antes de mostrar erro. Deixe a linha na fila durante esse intervalo controlado.
5. Se uma linha mudar para **Erro**, leia sua mensagem. Os outros arquivos podem continuar e não devem ser reiniciados automaticamente.
6. Se, após recarregar, uma linha ficar no estado **Interrompido**, escolha **Retomar** e selecione no dispositivo um arquivo com o mesmo nome e tamanho. Essa conferência ajuda a localizar o original, mas não comprova conteúdo idêntico.
7. Aguarde até cada linha necessária mostrar **Concluído** ou apresentar uma exceção que você compreenda claramente.

## Etapas: confirmar a conclusão

1. Selecione **Ver arquivo** junto a uma linha Concluído ou **Abrir local de destino** para abrir sua pasta.
2. Confira espaço de trabalho ativo, pasta, nome e tamanho em **Arquivos**.
3. Abra ou baixe o arquivo **Concluído** e faça a verificação de integridade exigida pelo seu fluxo de trabalho.
4. Use **Limpar concluídos** só após verificar. Isso organiza o histórico da fila, sem remover os arquivos enviados.

<figure class="help-screenshot">
  <a href="/screenshots/upload-completed-2026-10-10.webp"><img src="/screenshots/upload-completed-2026-10-10.webp" alt="Linha concluída da Upload queue do dosya marcada Done, com ações View file e Go to location para verificação." width="1160" height="460" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Done</strong> é o resultado de transferência a procurar. Use as ações de destino para conferir o arquivo realmente armazenado antes de limpar a linha. <a href="/screenshots/upload-completed-2026-10-10.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Resultado esperado

Você distingue se o arquivo está esperando, em transferência, concluído, com falha, recuperável ou parado de propósito. Usa a ação da linha afetada e verifica um item Concluído no destino em vez de reiniciar o lote inteiro.

## Limites da exibição do progresso

- O progresso se refere à tentativa atual de transferência. Não substitui a verificação do arquivo no destino.
- Porcentagem, bytes transferidos e velocidade podem mudar em intervalos diferentes. Uma breve pausa no número não comprova falha.
- O título do lote resume vários arquivos. Pode mostrar um envio ativo enquanto outra linha está na fila, concluída ou com falha.
- O histórico mantém no máximo as 50 linhas mais recentes no navegador. **Limpar concluídos** remove linhas concluídas, com erro e canceladas. Mantém as linhas na fila, em envio e interrompidas.
- Apps web, para computador e para celular podem ter disposições ou rótulos diferentes. Estas instruções descrevem o app web atual em inglês.

## Solução de problemas

**Um arquivo continua Na fila após os outros terminarem.** Confira cada linha ativa e o limite de envios simultâneos do espaço de trabalho. Uma recusa temporária por simultaneidade pode adiar a execução do item por 3 segundos. Se cinco repetições controladas falharem, a linha muda para Erro.

**A porcentagem não mudou.** Confira se bytes ou velocidade mudam e se há conexão. Dê tempo para a requisição ativa terminar a parte atual. Se a linha mudar para Erro, investigue a mensagem em vez de adicionar uma duplicata.

**A página mostra Erro.** Resolva a causa indicada de rede, armazenamento, permissão, destino ou tipo de arquivo e selecione Repetir. Veja [Solução de problemas de envio](/troubleshooting/failed-upload).

**A página mostra Interrompido.** Expanda a lista de envios no canto inferior direito e selecione Retomar. Escolha o arquivo original sem alterações. Os [detalhes de recuperação de rede](/uploading/upload-resume-after-network) explicam quando o dosya reaproveita partes anteriores e quando recomeça.

**A página mostra Cancelado, mas ainda preciso do arquivo.** Confira Arquivos primeiro. Se não houver cópia concluída, adicione o original como novo envio. Uma tentativa cancelada não tem a ação Retomar.

**Uma linha mostra Concluído, mas não encontro o arquivo.** Use **Ver arquivo** ou **Abrir local de destino** dessa linha e confirme o espaço de trabalho. O envio mantém o destino escolhido ao adicionar a tentativa. Mudar a pasta depois só afeta novos itens.

## Perguntas frequentes

### Posso usar outra página do dosya durante um envio?

Sim. A lista global de envios pode continuar enquanto você navega pelo app web. Mantenha a aba do navegador aberta e o dispositivo fora do modo de suspensão.

### Por que um envio fica pendente após outro arquivo parecer concluído?

A requisição anterior pode ainda estar liberando a vaga, outro item pode estar ativo ou o espaço de trabalho pode impor um limite menor de simultaneidade. Confira todas as linhas e aguarde uma breve transição antes de considerar que o item na fila travou.

### Interrompido é o mesmo que Cancelado?

Não. Interrompido pode oferecer **Retomar** após selecionar de novo o original. Cancelado registra uma parada deliberada. Inicie um novo envio se não houver cópia concluída.

## Guias relacionados

- [Enviar arquivos e pastas](/uploading/files-and-folders)
- [Enviar arquivos grandes com o armazenamento disponível](/uploading/large-files)
- [Solução de problemas de envio](/troubleshooting/failed-upload)
- [Cancelar um envio com segurança](/uploading/cancel-upload)
