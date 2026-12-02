---
{
  "articleId": "hc-large-upload",
  "locale": "pt-br",
  "revision": 3,
  "title": "Enviar arquivos grandes com o armazenamento disponível",
  "summary": "Confira o armazenamento e os limites do espaço de trabalho, mantenha a transferência ativa e verifique o arquivo concluído antes de remover o original.",
  "category": "uploading",
  "articleSlug": "large-files",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Revisão do código em 2026-10-14 com base em apps/web/src/pages/uploads.tsx, apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-runner.ts, apps/web/src/lib/upload-limits.ts, apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/upload/extension-policy.ts e seus testes específicos. As capturas de tela controladas usam dados locais fictícios. Nenhum arquivo de produção foi transferido. Verificação pontual do código em 2026-10-23: apps/api/src/lib/upload/body-pipeline.ts define MULTIPART_THRESHOLD como 50 × 1024 × 1024 e PART_SIZE como 10 × 1024 × 1024 bytes. As unidades explicativas foram corrigidas para 50 MiB e 10 MiB. O navegador continua enviando até quatro partes de cada arquivo ao mesmo tempo. Não houve transferência em produção. Verificação do código em 2026-11-22: apps/api/src/lib/upload/part-size.ts dimensiona as partes em 10 MiB até 10.000 partes e depois as aumenta em MiB inteiros até no máximo 32 MiB, então um arquivo pode ter no máximo 10.000 × 32 MiB = 312,5 GiB. apps/api/src/pages/api/upload/init.ts recusa um arquivo maior com HTTP 413. O teto de 10.000 partes é o limite de envio em várias partes documentado pelo backend de armazenamento.",
  "related": [
    "hc-upload-files",
    "hc-upload-states",
    "hc-failed-upload",
    "hc-free-plan"
  ],
  "keywords": [
    "envio de arquivo grande",
    "tamanho máximo de arquivo",
    "armazenamento restante",
    "limite de envio do espaço de trabalho",
    "envio em várias partes",
    "envio retomável",
    "cota de armazenamento"
  ],
  "sourceRevision": 5,
  "sourceHash": "06716753243d837e30f5982f697f95ee087eb34ffdfa873a9dedbe54800d34d9"
}
---
O dosya não limita o tamanho por arquivo conforme o plano: contas Free e pagas podem enviar arquivos do mesmo tamanho. Um único arquivo pode ter até **312,5 GiB** (cerca de 335 GB) no app web. No WebDAV é diferente: um envio WebDAV fica limitado a cerca de 100 MB, como explica o [guia de transferência por WebDAV](/integrations/webdav-transfer-files). Abaixo disso, vale o menor limite aplicável: armazenamento restante da conta do proprietário, cota restante do espaço de trabalho, **Tamanho máximo de arquivo enviado**, **Armazenamento por membro** ou limite da credencial. Regras de tipo de arquivo e função podem recusar um arquivo mesmo que o tamanho caiba.

No app web, arquivos maiores que **50 MiB** usam uma sessão retomável de envio em várias partes. São partes de **10 MiB**, e o navegador envia até **quatro partes desse arquivo ao mesmo tempo**. Arquivos menores usam uma requisição e recomeçam do zero após recarregar a página. Mantenha o original disponível e sem alterações até terminar a verificação.

## Antes de começar

- Entre no [app dosya](https://app.dosya.dev), selecione o espaço de trabalho de destino e confirme que sua função permite enviar arquivos ali.
- Confira o indicador de armazenamento no fim da barra lateral. Ele pertence ao espaço de trabalho ativo. Ao trocar de espaço de trabalho, a capacidade exibida muda.
- Pergunte ao proprietário ou administrador se há, em **Configurações → Limites rigorosos**, limites por arquivo, por membro, para todo o espaço de trabalho ou restrições por tipo de arquivo.
- Deixe uma folga além do tamanho exibido do original. A indicação do limite de envio fica em cache por até **60 segundos**, e outra aba ou membro pode consumir espaço antes de o servidor medir este envio.
- Mantenha a aba aberta, o dispositivo fora do modo de suspensão e o arquivo no mesmo local até o resultado mostrar **Concluído**.

## Etapas: conferir capacidade e limites do espaço de trabalho

1. **Selecione o espaço de trabalho correto.** Leia seu nome no topo da barra lateral do app.
2. **Confira o armazenamento disponível.** Veja o indicador no fim da barra lateral. Compare o espaço disponível com o tamanho do original exibido pelo sistema operacional.
3. **Confira as regras do espaço de trabalho.** Se sua função permitir a alteração correspondente, abra **Configurações → Limites rigorosos**. Confira **Tamanho máximo de arquivo enviado**, **Armazenamento por membro**, **Limite total de armazenamento do espaço de trabalho**, **Máximo de envios simultâneos**, **Tipos de arquivo permitidos** e **Tipos de arquivo bloqueados**. Caso contrário, peça a um administrador que consulte os valores.
4. **Use o menor limite aplicável.** O armazenamento restante do plano não anula um limite menor por arquivo ou membro. Um arquivo pode caber no plano e ainda ser recusado pelas regras do espaço de trabalho.
5. **Escolha uma amostra segura para testar.** Use um arquivo sem dados confidenciais, grande o bastante para testar o fluxo de trabalho, mas pequeno o bastante para deixar uma boa folga de armazenamento.

<figure class="help-screenshot">
  <a href="/screenshots/large-upload-hard-limits-2026-10-12.webp"><img src="/screenshots/large-upload-hard-limits-2026-10-12.webp" alt="Limites Hard limits do espaço de trabalho no dosya: tamanho de arquivo, armazenamento por membro e total, envios simultâneos e tipos de arquivo." width="704" height="529" loading="lazy" decoding="async" /></a>
  <figcaption>Um espaço de trabalho pode impor limites menores que a capacidade disponível no plano. Confira todos os campos aplicáveis antes de considerar apenas o indicador de armazenamento. Os valores são dados locais fictícios de teste. <a href="/screenshots/large-upload-hard-limits-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Etapas: enviar e acompanhar o arquivo grande

1. Abra **Envios** e escolha **Opções de envio → Pasta**. Confirme o destino antes de adicionar o arquivo.
2. Selecione **Escolher arquivos**, escolha o original e confirme a seleção. A página exige as permissões de função **Acessar envios** e **Enviar arquivos**. Se um aviso de permissão substituir a área de envio, quem gerencia as funções precisa conceder a permissão que falta.
3. Encontre o arquivo na **Fila de envios** ou na lista de envios no canto inferior direito. Uma transferência ativa mostra a porcentagem e os bytes transferidos. Um item **Na fila** espera uma vaga de transferência. Isso não indica falha; outro arquivo apenas está sendo enviado primeiro.
4. Mantenha a aba aberta e o dispositivo fora do modo de suspensão. Você pode navegar por outras páginas do app web do dosya enquanto a lista global de envios continua ativa. Fechar ou recarregar a aba pode interromper o acesso do navegador ao original.
5. Se a conexão estiver instável, reduza **Opções de envio → Envios simultâneos**. O navegador oferece **1–5** e usa o menor valor entre sua escolha e **Máximo de envios simultâneos** do espaço de trabalho. Se outra aba ocupar todas as vagas do servidor, o dosya espera três segundos e tenta novamente a linha afetada, até cinco vezes, antes de deixá-la com erro.
6. Aguarde **Concluído**. Uma porcentagem próxima de 100% não indica conclusão. O serviço ainda precisa finalizar e registrar o arquivo.

<figure class="help-screenshot">
  <a href="/screenshots/upload-transfer-states-2026-10-12.webp"><img src="/screenshots/upload-transfer-states-2026-10-12.webp" alt="Página Upload files do dosya com um arquivo compactado em envio e exemplos nos estados Queued, Done, Error, Interrupted e Canceled." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>O arquivo compactado em envio mostra o progresso em porcentagem e bytes. Queued aguarda uma vaga. Interrupted permite recuperar o envio com o original. Os nomes e estados são exemplos locais controlados. <a href="/screenshots/upload-transfer-states-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Etapas: verificar o arquivo concluído

1. Confirme que a linha do arquivo mostra **Concluído**.
2. Selecione **Ver arquivo** ou **Abrir local de destino** nessa linha concluída.
3. Em **Arquivos**, confira espaço de trabalho, pasta, nome e tamanho exibido. Para dados importantes, baixe ou abra o arquivo concluído e use sua própria soma de verificação ou uma verificação no aplicativo, se houver.
4. Mantenha o original até a verificação dar certo. Limpar uma linha concluída só remove seu histórico de transferência da tela. Isso não valida nem exclui o arquivo armazenado.

<figure class="help-screenshot">
  <a href="/screenshots/upload-completed-2026-10-10.webp"><img src="/screenshots/upload-completed-2026-10-10.webp" alt="Fila Upload queue do dosya com uma amostra concluída e as ações Done, View file e Go to location." width="1160" height="460" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Done</strong> confirma que o dosya concluiu esta transferência. Use <strong>View file</strong> ou <strong>Go to location</strong> para conferir o resultado armazenado antes de remover o original. <a href="/screenshots/upload-completed-2026-10-10.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Resultado esperado

O envio chega a **Concluído**, e o destino contém o arquivo esperado, com nome e tamanho corretos. Você pode abri-lo ou baixá-lo. Se usar uma verificação de integridade independente, o resultado confirma que o conteúdo corresponde ao original.

Se o arquivo não chegar a Concluído, mantenha o original e investigue o estado exibido. Não deduza a conclusão pelo tempo decorrido, por uma barra aparentemente cheia ou por uma linha que sumiu da fila.

## Limites e expectativas de recuperação

- Um único arquivo pode ter no máximo **312,5 GiB** em qualquer plano. Um arquivo maior é recusado antes de a transferência começar, com `File is too large. The maximum size for a single file is 312.5 GiB.`
- Abaixo disso, vale o menor limite aplicável: armazenamento disponível, tamanho máximo de arquivo do espaço de trabalho, armazenamento por membro e total, regras de tipo de arquivo e sua permissão de envio.
- Uma sessão de envio em várias partes preserva as partes confirmadas pelo servidor. Ao retomar, o app consulta quais partes chegaram e envia as que faltam. Um envio em uma só requisição não reaproveita bytes parciais.
- Após recarregar, o navegador não tem mais o objeto do arquivo original. Uma linha **Interrompido** pode pedir que você selecione o original novamente. O dosya confere nome e tamanho, o que não garante a integridade do conteúdo.
- Só as **50** transferências mais recentes ficam neste navegador. Considere o destino em **Arquivos**, e não o histórico da fila, como o registro duradouro do envio concluído.
- O armazenamento do navegador pode ser limpo, sessões podem expirar e regras do espaço de trabalho podem mudar. O suporte à retomada não garante recuperação por tempo indeterminado.
- As cotas de armazenamento e transferência do plano Free são separadas. Veja [Cotas do plano Free](/account/free-plan-allowances) e consulte a política pública atual antes de planejar automação contínua.

## Solução de problemas

**O arquivo é menor que o armazenamento disponível, mas é recusado.** Compare a linha com estas mensagens exatas das regras: `File exceeds the N GB size limit for this workspace`, `You've reached your N GB per-member storage limit` ou `File type .ext is not allowed in this workspace`. O valor da barra lateral não anula nenhuma delas.

**O arquivo fica Na fila por muito tempo.** Confira as outras linhas ativas e **Envios simultâneos**. Se a linha terminar com `You have N uploads in progress. Wait for them to finish before starting more.`, espere os envios de outra sessão terminarem em vez de adicionar o original repetidamente.

**A transferência mostra Erro.** Leia a mensagem exata antes de tentar novamente. Restabeleça a conexão ou resolva o problema indicado de armazenamento, permissão, destino ou tipo de arquivo. Clicar repetidamente em Repetir não remove uma restrição do espaço de trabalho.

**A transferência mostra Interrompido após recarregar a página.** Expanda a lista de envios no canto inferior direito, selecione **Retomar** e escolha o arquivo original sem alterações. Veja o fluxo completo em [Solução de problemas de envio](/troubleshooting/failed-upload).

**A transferência chegou a 100%, mas não mostrou Concluído.** Mantenha a aba aberta enquanto o dosya termina a requisição. Se mudar para Erro ou Interrompido, siga esse estado. Confira Arquivos antes de enviar outra cópia.

**O espaço de trabalho está quase cheio.** Remova dados desnecessários só após conferir versões, lixeira e requisitos de retenção, ou adicione capacidade. Confirme o espaço de trabalho ativo antes de excluir qualquer coisa.

## Perguntas frequentes

### Qual é o tamanho máximo de arquivo?

Um único arquivo pode ter até **312,5 GiB** (cerca de 335 GB), e o limite é o mesmo nos planos Free e pagos. Dentro disso, na prática vale o armazenamento disponível para o arquivo, salvo se o espaço de trabalho definir um limite menor ou aplicar outra regra.

### O proprietário do espaço de trabalho pode definir um limite menor?

Sim. O proprietário ou administrador configura **Tamanho máximo de arquivo enviado** em Limites rigorosos, com as regras por membro, armazenamento total, simultaneidade e tipos de arquivo.

### Posso navegar pelo app durante um envio grande?

Sim. Você pode navegar pelo app web enquanto a lista global de envios continua ativa. Mantenha a aba aberta. Fechá-la ou recarregá-la pode interromper o acesso do navegador ao arquivo original.

Para comparar a soma de verificação de um arquivo antes e depois do envio, use a calculadora gratuita do dosya listada em [Usar as ferramentas gratuitas do dosya no navegador](/files/free-browser-tools).

## Guias relacionados

- [Enviar arquivos e pastas](/uploading/files-and-folders)
- [Entender o progresso e os estados das transferências](/uploading/progress-and-states)
- [Solução de problemas de envio](/troubleshooting/failed-upload)
- [Cotas do plano Free](/account/free-plan-allowances)
- [Por que envios grandes falham](https://dosya.dev/blog/why-large-uploads-fail)
