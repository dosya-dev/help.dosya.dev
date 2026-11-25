---
{
  "articleId": "hc-file-request",
  "locale": "pt-br",
  "revision": 3,
  "title": "Crie uma solicitação de envio de arquivos para um cliente",
  "summary": "Crie uma solicitação de envio para um cliente, escolha o destino e os limites, teste a página pública e confira cada arquivo recebido no espaço de trabalho.",
  "category": "sharing",
  "articleSlug": "file-request",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código local conferido em 2026-10-14 com apps/web/src/pages/file-requests.tsx, apps/web/src/pages/file-request-detail.tsx, apps/api/src/pages/api/file-requests/create.ts, apps/api/src/lib/upload-request/title-folder.ts, apps/api/src/lib/upload-request/uploader-folder.ts, apps/api/src/lib/upload-request/guard.ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/pages/api/upload-request/[token]/files.purge.unit.test.ts, rotas de solicitação de envio em várias partes, src/pages/upload-request/[token].astro e testes específicos de solicitações. Conferidos rótulos atuais do proprietário e visitante, funções, modos por link/e-mail, convites para 100 endereços, pastas padrão por remetente, resultados da pasta com o título da solicitação, controles de destino, senhas, validade, limites de solicitação/espaço de trabalho, erros públicos, comprovantes de entrega, exclusão definitiva irreversível pela retirada pública e revogação irreversível da solicitação. As capturas existentes de testes de ponta a ponta foram inspecionadas e continuam corretas. Correção pontual da entrega ao visitante conferida no código em 2026-10-26 com src/pages/upload-request/[token].astro (campos de identidade, addFiles, preflight, showClosed e renderização do comprovante), apps/api/src/pages/api/upload-request/[token]/files.ts e o guia atual request-upload. Arquivos aceitos começam automaticamente ao serem adicionados. Os rótulos opcionais de identidade vêm antes, a entrega usa o comprovante com registro e envios anteriores são reconhecidos pelo navegador ou token do destinatário. Capturas obsoletas de preparação/linha Received removidas. A ilustração do comprovante de 2026-10-12 foi inspecionada e reutilizada só para o estado correspondente. Corrigidos os textos de recusa do navegador/servidor e a orientação sobre vagas de teste. A data lastReviewed do artigo completo não mudou. Nenhuma solicitação ou envio real foi feito.",
  "related": [
    "hc-request-upload",
    "hc-request-limits",
    "hc-request-recipients",
    "hc-request-manage",
    "hc-create-link"
  ],
  "keywords": [
    "criar solicitação de envio de arquivos para cliente",
    "receber arquivos sem conta",
    "link de envio para cliente",
    "solicitação de arquivos na nuvem",
    "coletar documentos de clientes",
    "pasta de destino da solicitação de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "d457e1879b513448645663fb48f1a2b81d60191c044fd89389e0340968fbefc3"
}
---
Uma solicitação de arquivos permite ao cliente enviar arquivos para um destino sob seu controle sem entrar no espaço de trabalho do dosya. Em **Solicitações de arquivos**, selecione **Nova solicitação**, escolha **Por link** ou **Por e-mail**, defina as regras de aceitação e teste a página do destinatário antes de usá-la para uma entrega importante.

Um link de compartilhamento envia arquivos para fora. Veja o guia [Crie um link de compartilhamento](/sharing/create-link) se os arquivos já estão no espaço de trabalho e os destinatários precisam abri-los.

## Antes de começar

- Selecione o espaço de trabalho que será proprietário dos arquivos recebidos. Criar uma solicitação exige a permissão **Enviar arquivos**, pois a URL delega essa permissão a alguém de fora do espaço de trabalho.
- Escolha um destino existente, ativo e visível na subárvore de pastas permitida. Um **bloqueio completo** configurado nessa pasta ou em uma pasta ancestral bloqueia envios públicos, mesmo que você a tenha desbloqueado pessoalmente por uma hora.
- Confira o armazenamento restante do plano da conta proprietária e qualquer limite total do espaço de trabalho. Solicitações não têm armazenamento separado: os bytes aceitos consomem a alocação comum desse espaço de trabalho.
- Decida entre uma URL pública acessível a quem a tiver ou convites por e-mail. **Por link** não exige conta. **Por e-mail** registra e envia convites para até 100 endereços válidos numa solicitação.
- Prepare uma amostra inofensiva. Um teste bem-sucedido usa armazenamento e uma vaga de **Máx. arquivos**. Reserve espaço para o teste e a entrega do cliente. A exclusão comum de um arquivo pelo proprietário não devolve a vaga da solicitação.

## Etapas

### Crie a solicitação

1. Abra **Solicitações de arquivos** e selecione **Nova solicitação**. Na página vazia, **Criar solicitação** abre a mesma caixa **Solicitar arquivos**.
2. Selecione a aba de **Solicitar arquivos** adequada à entrega deste cliente:
   - **Por link** cria uma URL para você copiar e distribuir.
   - **Por e-mail** exige ao menos uma entrada em **Endereços de e-mail** e envia um convite. Divida listas com mais de 100 endereços entre solicitações.
3. Preencha **Título (opcional)** e **Mensagem (opcional)** com os documentos exatos, regras de nomes e prazo. Não inclua credenciais da conta.
4. Adicione **Senha (opcional)** quando a URL precisar de um segredo compartilhado. A senha, após remover espaços nas pontas, precisa ter ao menos oito caracteres.
5. Defina **Expira** como **Nunca**, **1 dia**, **7 dias**, **30 dias** ou **90 dias**. O formulário começa em **7 dias**. O fim da validade impede novos envios, mas não exclui arquivos recebidos.
6. Selecione **Destino do envio**. **Raiz (nível superior do espaço de trabalho)** significa a raiz do espaço de trabalho para um membro sem restrição e a pasta de acesso restrito atribuída ao membro com função limitada a pastas.
7. Confira **Criar uma pasta para cada pessoa que enviar arquivos**. A opção vem ativada:
   - Com um título, o dosya primeiro cria no destino uma nova pasta com esse título e usa um sufixo como “(2)” se precisar.
   - Cada navegador recebe sua própria subpasta, nomeada a partir do nome digitado, endereço convidado associado à URL do destinatário, e-mail digitado, nome da pasta solta ou referência de visitante de seis caracteres, nessa ordem.
   - Desativar a opção põe os caminhos enviados diretamente no destino. No editor web atual, essa configuração é definida na criação e não pode ser alterada depois. Crie outra solicitação se precisar mudar a organização.
8. Expanda **Opções avançadas** se a entrega exigir regras mais restritas:
   - **Extensões permitidas** aceita uma lista separada por vírgulas, como `.pdf, .docx, .jpg`. O navegador rejeita extensões ausentes ou não permitidas. A verificação é pelo nome, não pelo conteúdo.
   - **Tamanho máximo de arquivo (MB)** limita cada arquivo, não a entrega inteira.
   - **Máx. arquivos** conta arquivos aceitos de todos os remetentes. Tentativas simultâneas reservam vagas de forma atômica para que dois clientes disputando a última vaga não excedam o limite.
9. Em **Por link**, selecione **Gerar link**, salve a URL em **Link da solicitação** e selecione **Fechar**. Em **Por e-mail**, escolha **Enviar solicitação** e aguarde **Solicitação enviada**.

<figure class="help-screenshot">
  <a href="/screenshots/request-settings-2026-10-10.webp">
    <img src="/screenshots/request-settings-2026-10-10.webp" alt="Caixa Request files para criar URL de envio do cliente, com By link, destino Root do espaço de trabalho e Generate link identificados." width="454" height="604" loading="lazy" decoding="async" />
  </a>
  <figcaption>Escolha <strong>By link</strong>, confira onde os arquivos do cliente chegarão e revise as regras antes de selecionar <strong>Generate link</strong>. <a href="/screenshots/request-settings-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/request-created-2026-10-10.webp">
    <img src="/screenshots/request-created-2026-10-10.webp" alt="Solicitação de arquivos criada com Request link, controle Copy e botão Done." width="454" height="298" loading="lazy" decoding="async" />
  </a>
  <figcaption>Salve a URL completa com <strong>Copy</strong>. <strong>Done</strong> fecha o resultado depois que você registra o endereço com segurança. <a href="/screenshots/request-created-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

### Teste a página pública de envio

1. Cole o endereço de envio gerado numa janela privada do navegador. Compare a identidade do espaço de trabalho, o título, a mensagem, o prazo e as vagas restantes com o formulário do proprietário.
2. Se a página pedir senha, digite a senha da solicitação e selecione **Unlock**. Isso cria uma autorização de acesso específica da solicitação por 30 minutos, sem relação com a senha da conta do dosya.
3. Antes de adicionar arquivos, preencha opcionalmente **Your name (optional)** e, quando aparecer, **Your email (optional)**. Esses rótulos organizam entregas. Os valores digitados não verificam a identidade do remetente.
4. Confira o nome, o conteúdo e o tamanho da amostra no aparelho. Use **Browse files**, **Choose a folder** ou **Drop files here**. Em aparelhos com tela sensível ao toque, podem aparecer **Photo library**, **Take a photo** e **Browse files**. Adicionar, soltar ou colar arquivos aceitos inicia o envio automaticamente. Não há botão Upload separado.
5. Acompanhe **This transfer**. Linhas ativas mostram bytes transferidos e porcentagem. Linhas rejeitadas mostram o motivo. Uma linha aguardando ou rejeitada tem **Remove**. Uma transferência ativa tem **Cancel**. O envio já pode ter começado. Cancelar não prova que nenhum arquivo chegou ao servidor.
6. Mantenha a página aberta até o comprovante verde dizer que o solicitante **has this file** ou **has these _N_ files**. Ele registra o tamanho recebido, a data e a hora locais e a referência da solicitação. Só um nome na fila ou uma porcentagem de progresso não confirma entrega.
7. Se a autorização da senha expirar num envio longo, digite-a de novo em **Your access timed out** e escolha **Unlock and continue**. Em outras falhas, leia a mensagem da linha e siga o [guia de envio](/sharing/request-upload) antes de tentar de novo. Se houver dúvida sobre o resultado, confira os envios anteriores e o destino do proprietário antes de adicionar o mesmo arquivo outra vez.

<figure class="help-screenshot">
  <a href="/screenshots/request-upload-receipt-2026-10-12.webp">
    <img src="/screenshots/request-upload-receipt-2026-10-12.webp" alt="Exemplo de comprovante de entrega da solicitação com nome do solicitante, tamanho recebido, horário e referência, e um arquivo rejeitado separado acima." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>O comprovante verde confirma a entrega aceita. Uma linha rejeitada pode continuar acima dele. Confira quais arquivos deram certo antes de dizer ao cliente que o lote inteiro terminou. <a href="/screenshots/request-upload-receipt-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

### Confira o que você recebeu

1. Volte a **Solicitações de arquivos** e abra os detalhes da solicitação. Recarregue uma aba já aberta.
2. Compare os nomes e os tamanhos pretendidos pelo cliente com as linhas recebidas. Use o tamanho total, o horário e a referência no comprovante para identificar a entrega. Esse comprovante não lista cada nome de arquivo.
3. Abra **Arquivos** e examine o destino configurado. Com pastas por remetente, siga a pasta com o título da solicitação e a pasta por remetente, em vez de esperar o arquivo diretamente no nível selecionado.
4. Só diga ao cliente que a entrega foi aceita quando os dois lados concordarem sobre o item recebido. Envios anteriores são associados ao cookie do navegador do visitante ou ao link de convite específico do destinatário. Nenhum deles transforma um nome digitado em prova de identidade.

<figure class="help-screenshot">
  <a href="/screenshots/request-owner-receipt-2026-10-10.webp">
    <img src="/screenshots/request-owner-receipt-2026-10-10.webp" alt="Detalhes da solicitação do proprietário com envio concluído de client-example.txt, tamanho e informações da entrega." width="1160" height="720" loading="lazy" decoding="async" />
  </a>
  <figcaption>O proprietário confirma a entrega concluída do cliente na tabela de arquivos enviados da solicitação e confere o mesmo arquivo na pasta de destino. <a href="/screenshots/request-owner-receipt-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

O cliente vê o comprovante com os dados da entrega, o proprietário vê o mesmo nome e tamanho em bytes nos detalhes da solicitação, e o arquivo existe na estrutura de destino escolhida. O envio consome armazenamento comum do espaço de trabalho sem tornar o cliente um membro.

## Limites e recusas exatas

Valem as regras da solicitação e os limites de armazenamento do plano da conta proprietária e do espaço de trabalho. Aplica-se o mais restrito.

<div class="help-table" role="region" aria-label="Limites e respostas da solicitação de arquivos. Role na horizontal em telas estreitas." tabindex="0">

| Condição | Resposta do navegador ou envio |
| --- | --- |
| Solicitação encerrada | **This request was closed** |
| Prazo vencido | **This request has expired** |
| Quantidade esgotada | **This request has reached its file limit.** |
| Regra de tamanho não atendida | **File is too large. Maximum size is N.N MB** |
| Extensão recusada | O navegador diz **.ext is not accepted here - send …**. No envio, pode dizer **File type .ext is not allowed. Accepted: …** |
| Extensão ausente com filtro ativo | **This file has no extension, so its type cannot be checked** |
| Destino recebe bloqueio completo depois | **This upload request can no longer accept files.** |
| Armazenamento do espaço de trabalho esgotado | Recusa de cota. O proprietário precisa liberar capacidade ou mudar o plano |

</div>

O navegador verifica antes de começar, e o servidor confere as regras atuais durante o envio. Outro cliente pode usar uma vaga restante ou capacidade de armazenamento depois que esta página carregou.

Campos vazios significam ausência de limite específico da solicitação para extensão, tamanho por arquivo ou quantidade. Os direitos de uso de armazenamento da conta proprietária e o limite total do espaço de trabalho ainda podem impedir a aceitação dos bytes. **Nunca** só remove o prazo, não cria armazenamento extra.

## Gerencie ou encerre a coleta

Enquanto a solicitação estiver ativa, a página de detalhes oferece **Copiar link**, **Editar**, **Destinatários**, a tabela de arquivos recebidos e **Revogar**. Editar regras futuras não revalida envios concluídos. Mudar o destino não move entregas anteriores.

Revogar é irreversível e interrompe futuras chamadas de envio único e em várias partes. Notifica os destinatários registrados, mas mantém os arquivos concluídos no espaço de trabalho e o registro de entregas do proprietário. Use [Editar ou encerrar uma solicitação](/sharing/manage-file-request) antes de excluir material retido.

## Solução de problemas

**Não é possível criar a solicitação numa pasta.** Confira se ela existe, está na subárvore atribuída a você e é visível à sua função. Um destino oculto parece ausente. Bloqueio completo configurado retorna `folder_locked`. A autorização pessoal para desbloquear é ignorada de propósito, pois a URL pública dura mais que ela.

**Um convite não chegou.** A solicitação pode existir mesmo se a entrega falhar após a criação. Copie a URL em **Solicitações de arquivos**, confira o endereço e use os controles do destinatário para reenviar sem criar outra solicitação.

**O remetente vê um nome de arquivo, mas não um comprovante.** Arquivos aceitos começam a ser enviados automaticamente. Peça que mantenha a página aberta e leia o progresso ou a rejeição da linha. Só um nome em **This transfer** não confirma entrega. Se a conexão terminou sem resultado claro, confira os detalhes e o destino antes de ele tentar de novo para evitar duplicatas.

**O cliente vê uma recusa de armazenamento.** Só um membro do espaço de trabalho pode liberar capacidade, aumentar o limite ou mudar o plano da conta proprietária. Quem envia de fora não resolve isso entrando numa conta ou trocando de navegador.

**Um envio grande parou após revogação, expiração ou novo bloqueio no destino.** Esses controles são verificados durante toda a transferência em várias partes. Reabra a coleta com validade futura editada quando couber, ou crie outra solicitação após resolver o bloqueio configurado. Um token revogado não pode ser reativado.

## Perguntas frequentes

### O cliente precisa de uma conta do dosya?

Não. A URL pública autoriza o envio conforme a senha, o prazo, o destino e as regras de arquivos da solicitação.

### Enviar por e-mail torna a solicitação de arquivos privada?

O convite pode identificar um destinatário registrado, mas quem tiver uma URL simples da solicitação ainda pode acessar a página pública, a menos que a senha a proteja. Compartilhe endereços sensíveis de solicitação com cuidado.

### Quem enviou pode remover um arquivo entregue?

A página pública pode mostrar **Remove** ao mesmo visitante enquanto a solicitação estiver utilizável. Confirmar exclui definitivamente o arquivo recebido, as versões, os registros de compartilhamento e os objetos armazenados referenciados. Essa retirada não passa por **Excluídos**. Nem o remetente nem o proprietário recuperam o arquivo na lixeira do dosya. O **Excluir** comum do proprietário em **Arquivos** é diferente: o item com exclusão reversível aparece em **Excluídos** e segue a retenção do espaço de trabalho até ser excluído definitivamente.

## Guias relacionados

- [Envie por uma solicitação de arquivos](/sharing/request-upload)
- [Defina limites da solicitação](/sharing/request-limits)
- [Convide destinatários e acompanhe entregas](/sharing/request-recipients)
- [Edite ou encerre a solicitação](/sharing/manage-file-request)
- [Resolva uma entrega rejeitada](/sharing/troubleshoot-file-request)
