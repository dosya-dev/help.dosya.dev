---
{
  "articleId": "hc-request-troubleshoot",
  "locale": "pt-br",
  "revision": 1,
  "title": "Corrija um envio rejeitado ou incompleto na solicitação de arquivos",
  "summary": "Identifique a causa pelo erro exato da solicitação de arquivos, recupere uma transferência interrompida e confirme se o dosya recebeu o arquivo antes de tentar novamente.",
  "category": "sharing",
  "articleSlug": "troubleshoot-file-request",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do código em 2026-10-14 com base em src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/part/[partNumber].ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/lib/upload-request/access.ts, apps/api/src/lib/quota.ts e seus testes unitários específicos. Confirmados: mensagens exatas ao visitante, seleção de envio em várias partes a 50 MiB, partes de 10 MiB, três processos de arquivos e três de partes por arquivo, nova tentativa na mesma página desde a parte 1 com confirmação idempotente de partes existentes, novo desbloqueio de acesso, resultados separados e sem garantia de sucesso para encerrar sessão e liberar vaga, conferência de comprovante de entrega entre abas e retirada definitiva pelo visitante. As capturas existentes foram inspecionadas e continuam corretas.",
  "related": [
    "hc-request-upload",
    "hc-request-limits",
    "hc-request-password",
    "hc-request-manage",
    "hc-storage-usage"
  ],
  "keywords": [
    "falha no envio da solicitação de arquivos",
    "solicitação de arquivos rejeitada",
    "envio incompleto do cliente",
    "repetir envio interrompido",
    "limite de arquivos da solicitação",
    "mensagem de erro de envio",
    "cota de armazenamento na nuvem"
  ],
  "sourceRevision": 2,
  "sourceHash": "137b9d3246fc9595f92a3c9f420c04774ee9b8abfb4744d81b2c55a536082f1a"
}
---
Leia a mensagem ao lado do arquivo antes de iniciar outra transferência. O dosya verifica o nome, o tamanho em bytes, as vagas restantes da solicitação, o status, o bloqueio do destino e o armazenamento do espaço de trabalho em momentos distintos. Tentar novamente só ajuda após falha de conexão. Não contorna regras nem reabre uma solicitação encerrada.

## Etapas: identifique onde o envio parou

| Etapa | Evidência na página | Significado |
| --- | --- | --- |
| Antes do envio | Um motivo vermelho aparece sob o nome do arquivo preparado | Nenhum byte desse arquivo foi enviado |
| Durante o envio | A linha mostra porcentagem, depois **Retry** e um erro | O navegador não concluiu a transferência |
| Após o envio | O arquivo vai para a lista datada do comprovante de entrega, e a página diz que o solicitante o tem | O dosya registrou o arquivo |
| Após reabrir | O arquivo aparece em uma data anterior com **Received** | Este navegador ou link de destinatário pode ver a entrega concluída |

Se a conexão cair, a página pode mostrar **The connection dropped. Nothing was saved.** É a mensagem de erro de rede do navegador, não uma prova de que o servidor não concluiu antes da perda da resposta. Mantenha a página original aberta para preservar o arquivo selecionado e a sessão de envio em várias partes, se houver. Abra a mesma solicitação em outra aba e confira o histórico de recebidos. Só tente novamente na página original se nenhum comprovante de entrega confirmar a conclusão.

## Corrija um arquivo rejeitado antes da transferência

A página pública faz as mesmas verificações básicas antes de habilitar **Upload N files**:

- **This file has no extension, so its type cannot be checked** indica que a solicitação tem uma lista de extensões permitidas e o nome não tem sufixo. Pergunte ao proprietário qual formato real fornecer.
- Uma mensagem como **.exe is not accepted here - send .pdf, .docx** indica que a extensão final está fora de **Accepts**. Renomear conteúdo de outro tipo não o converte.
- Uma mensagem como **84 MB is over the 50 MB limit for this request** compara um arquivo com o máximo exibido em **Per file**.
- **This file is empty** recusa um item de zero bytes.
- **There is no slot left on this request** indica que arquivos concluídos e sessões em andamento reservadas consumiram **Máx. arquivos**.

Remova a linha rejeitada, corrija o problema indicado e selecione o arquivo novamente. A comparação de extensões ignora maiúsculas e minúsculas. O servidor ainda pode recusá-lo se outro remetente ocupar a última vaga ou se o proprietário mudar uma regra após sua página carregar.

<figure class="help-screenshot">
  <a href="/screenshots/request-upload-ready-2026-10-12.webp">
    <img src="/screenshots/request-upload-ready-2026-10-12.webp" alt="Solicitação pública de arquivos com SVG aceito pronto para transferência e EXE rejeitado pela regra de extensão." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>O arquivo aceito continua preparado enquanto a linha rejeitada indica a regra de extensão a corrigir. <a href="/screenshots/request-upload-ready-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Relacione erros do servidor à ação do proprietário

| Erro ou estado da página | O que mudou | Recuperação |
| --- | --- | --- |
| **This request has expired** | O prazo passou | O proprietário pode definir um prazo futuro ou **Nunca** |
| **This request was closed** | O proprietário revogou | A revogação é irreversível. O proprietário precisa criar outra solicitação |
| **This request has reached its file limit.** | A reserva atômica de vaga não encontrou capacidade | O proprietário aumenta ou remove **Máx. arquivos**, ou cria outra solicitação |
| **This upload request can no longer accept files.** | O destino ou um ancestral agora tem bloqueio completo | O proprietário remove ou muda o bloqueio configurado, ou edita o destino |
| **File is too large. Maximum size is N MB** | O tamanho medido ou declarado supera o máximo atual | Forneça um arquivo menor permitido ou peça ao proprietário que reveja o limite |
| **File type .ext is not allowed. Accepted: ...** | O servidor rejeitou a extensão final | Envie um dos formatos listados |
| Uma mensagem de limite de armazenamento do espaço de trabalho | Falta alocação disponível no espaço de trabalho que recebe | O proprietário libera armazenamento definitivamente, muda a capacidade permitida ou escolhe outro espaço de trabalho |

O proprietário pode conferir **Solicitações de arquivos**, abrir a solicitação e usar **Editar** para conferir **Expira**, **Destino do envio**, **Extensões permitidas**, **Tamanho máximo de arquivo (MB)** e **Máx. arquivos**. Editar não restaura um token revogado.

<figure class="help-screenshot">
  <a href="/screenshots/request-advanced-limits-2026-10-12.webp">
    <img src="/screenshots/request-advanced-limits-2026-10-12.webp" alt="Formulário de solicitação com extensões permitidas, tamanho máximo e quantidade máxima de arquivos configurados para os envios recebidos." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Compare o arquivo com falha com os controles atuais do proprietário para extensão, tamanho por arquivo e quantidade total antes de tentar novamente. <a href="/screenshots/request-advanced-limits-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Recupere uma transferência interrompida

Arquivos acima de 50 MiB usam uma sessão retomável. O dosya divide os arquivos em partes de 10 MiB, envia até três partes daquele arquivo de uma vez e pode trabalhar em até três arquivos ao mesmo tempo. Enquanto a mesma página carregada mantém o arquivo de origem e o ID da sessão, **Retry** reutiliza a sessão, mas reinicia as requisições na parte 1. O navegador repete cada requisição de parte. Se o servidor já registrou aquele número, devolve o resultado armazenado sem gravar os bytes novamente no object storage.

1. Deixe a aba da solicitação aberta e mantenha o arquivo original disponível no dispositivo.
2. Quando a linha mudar para falha, leia o erro exato.
3. Restabeleça uma conexão estável e selecione **Retry** nessa linha.
4. Se a solicitação tiver senha e mostrar **Your access timed out**, digite a senha atual e escolha **Unlock and continue**. Os arquivos restantes continuam. As linhas concluídas do comprovante de entrega mantêm esse estado.
5. Aguarde o comprovante de entrega datado e a mensagem de que o solicitante tem o arquivo.

Atualizar fecha a fila em memória do navegador e descarta o acesso aos objetos File selecionados. Uma página nova não reconstrói aquela sessão retomável a partir do disco. Após atualizar, confira o comprovante de entrega. Se o arquivo estiver ausente, selecione-o novamente e inicie outro envio.

Arquivos pequenos usam uma requisição, não uma sessão em várias partes. O progresso não retoma de um byte anterior. Tentar novamente envia o arquivo inteiro após você confirmar sua ausência no comprovante de entrega.

## Cancele, descarte ou retire

- **Cancel all** para requisições ativas do navegador. Um item preparado continua disponível para reenviar.
- Remover uma linha com falha de envio em várias partes tenta abortar no servidor, sem garantia de sucesso. Encerrar a sessão e liberar a vaga são gravações separadas, ambas sem garantia. Qualquer uma pode ficar pendente mesmo se o endpoint de aborto responder com sucesso. Senha rejeitada ou solicitação inativa podem impedir ambas. Se o encerramento falhar, a sessão pendente ou em envio fica para a limpeza de sessões antigas. Se a liberação falhar, uma vaga pode continuar contada sem redução automática com o tempo. O proprietário ou o suporte do dosya pode precisar conciliar a contagem ocupada. Se a sessão já foi concluída, abortar retorna conflito, e o arquivo registrado mantém legitimamente sua vaga.
- Remover um item preparado que nunca começou só muda a lista do navegador.
- O controle de remoção junto a um item **Received** anterior é uma retirada. Só está disponível ao mesmo token de destinatário ou identidade de visitante do navegador que enviou o arquivo.

Retirar exclui definitivamente o arquivo do espaço de trabalho, suas versões e compartilhamentos associados, reduz a contagem da solicitação e libera seu armazenamento medido. Não move o arquivo para **Excluídos**. Nem o remetente nem o proprietário podem restaurá-lo da lixeira do dosya. Se o proprietário excluir o arquivo recebido por **Arquivos**, é diferente: a exclusão comum é reversível, usa armazenamento enquanto o arquivo fica retido e não devolve a vaga à solicitação.

A retirada pública para de funcionar se a solicitação expirar ou for revogada. Pergunte ao proprietário sobre a retenção se ela já foi encerrada.

## Verificações de senha e convite

A senha da solicitação é separada da senha da conta dosya. Há cinco tentativas de desbloqueio por token e IP do cliente em 15 minutos. Após o limite, a página informa uma pausa de 15 minutos. Desbloquear com sucesso dá àquele navegador 30 minutos de acesso à solicitação.

Um convite por e-mail adiciona um token de destinatário à URL. Ele associa envios ao endereço convidado sem enviar nem conferir código da caixa de entrada. Encaminhar a URL pode atribuir o envio de outra pessoa ao endereço convidado. Use o link original do destinatário para acompanhar corretamente, mas não trate **Enviado** como prova de identidade.

## Resultado esperado

A transferência só está concluída quando o arquivo recebido aparece no registro datado e o carimbo inclui a quantidade, o tamanho recebido, o horário e a referência da solicitação. O proprietário também deve vê-lo na tabela de envios e na pasta de destino.

Se um teste pequeno permitido ainda falhar, envie ao proprietário o título da solicitação, o horário e o fuso, o navegador, o tamanho aproximado, a extensão real e a mensagem exata com dados sensíveis ocultos. Não publique a URL, a senha nem o conteúdo do arquivo. O proprietário deve conferir o status da solicitação, o acesso ao destino e o armazenamento do espaço de trabalho antes de contatar o [suporte do dosya](https://dosya.dev/contact/).

## Guias relacionados

- [Envie arquivos por uma solicitação de arquivos](/sharing/request-upload)
- [Defina tipos, tamanhos e quantidades da solicitação](/sharing/request-limits)
- [Proteja uma solicitação de arquivos com senha](/sharing/request-password)
- [Edite ou encerre uma solicitação de arquivos](/sharing/manage-file-request)
- [Entenda o uso de armazenamento do espaço de trabalho](/uploading/storage-usage)
