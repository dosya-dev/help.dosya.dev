---
{
  "articleId": "hc-request-recipients",
  "locale": "pt-br",
  "revision": 1,
  "title": "Convide remetentes e acompanhe os envios da solicitação de arquivos",
  "summary": "Envie convites individuais, interprete Pendente e Enviado, reenvie com segurança e entenda os limites de entrega, remoção e encaminhamento.",
  "category": "sharing",
  "articleSlug": "request-recipients",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do código em 2026-10-14 com base em apps/web/src/pages/file-requests.tsx, apps/web/src/pages/file-request-detail.tsx, src/pages/upload-request/[token].astro, apps/api/src/pages/api/file-requests/create.ts, apps/api/src/pages/api/file-requests/[id]/recipients.ts, apps/api/src/pages/api/file-requests/[id]/resend.ts, apps/api/src/pages/api/file-requests/[id]/uploads.ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/lib/repo/repo-d1/requests.ts e testes específicos de repositório e acesso. Confirmados: limite inicial de 100 endereços, adições posteriores individuais sem limite total separado, duplicatas em minúsculas, limites dos registros de data e hora do envio, atribuição pelo token do destinatário sem verificar a caixa de entrada, status da primeira conclusão e efeitos de encaminhar e remover. As capturas de destinatários existentes continuam corretas.",
  "related": [
    "hc-file-request",
    "hc-request-password",
    "hc-request-uploader-confirm-invite",
    "hc-request-upload",
    "hc-request-manage"
  ],
  "keywords": [
    "destinatários de solicitação de arquivos",
    "convidar clientes para enviar arquivos",
    "acompanhar entregas de arquivos",
    "solicitação de arquivos pendente",
    "reenviar convite para envio",
    "status de envio do destinatário",
    "e-mail de coleta de arquivos"
  ],
  "sourceRevision": 3,
  "sourceHash": "4c04358f55750354845212e44f6da83ae802c92285f35cf46caef8811b2eb474"
}
---
Escolha **Por e-mail** para o dosya enviar uma URL individual a cada remetente e registrar a primeira entrega concluída naquele endereço. Os convites indicam entrega e atribuição. Eles não restringem a solicitação de arquivos a convidados nem verificam o controle da caixa de entrada do destinatário.

Adicione uma senha à solicitação se a URL, sozinha, não deve abrir os controles de envio.

## Etapas: envie a lista inicial de destinatários

1. Abra **Solicitações de arquivos** e selecione **Nova solicitação**.
2. Mantenha **Por e-mail** selecionado.
3. **Adicione cada destinatário.** Digite um endereço e pressione Enter, vírgula ou Espaço. O diálogo remove espaços nas pontas, converte em minúsculas e ignora endereços já inseridos.
4. Adicione um título e uma mensagem que os destinatários reconheçam.
5. Escolha a validade, o **Destino do envio** e se deseja **Criar uma pasta para cada pessoa que enviar arquivos**.
6. Adicione uma senha ou **Opções avançadas**, se necessário.
7. Selecione **Enviar solicitação**.
8. Abra **Destinatários** na nova linha e confira os endereços registrados.

Na criação, os endereços válidos são considerados em ordem, até os primeiros 100. A API só grava destinatários se o serviço de e-mail estiver configurado. Em produção, a entrega na caixa de entrada ocorre de forma assíncrona. Um convite ou um horário de envio registrado não prova que o provedor o colocou nela.

Cada destinatário recebe o mesmo token base da solicitação e um valor exclusivo de destinatário na URL. O e-mail identifica o remetente e a solicitação e pode incluir a mensagem e a validade.

## Adicione alguém após a criação

1. Abra **Destinatários** na linha da solicitação.
2. Digite um endereço em **Adicionar endereço de e-mail…**.
3. Selecione **Adicionar e enviar**.
4. Confira se o endereço aparece como **Pendente**.

Após a criação, cada ação aceita um endereço. O endpoint não aplica o limite dos primeiros 100 endereços da criação nem um limite total separado de destinatários. Use-o para adições legítimas, não para envio em massa.

A comparação de endereços ignora maiúsculas e minúsculas. Um endereço existente retorna **This email is already a recipient**. Reenvie nessa linha em vez de mudar as letras. Dados inválidos mostram **Digite um endereço de e-mail válido** no diálogo ou **Valid email is required** na API.

Para adicionar destinatários, você precisa poder gerenciar a solicitação e ter permissão de envio no espaço de trabalho, pois o convite delega esse acesso. Quem tem uma função com **view_all_shares** pode gerenciar solicitações de qualquer pessoa. **view_own_shares** só vale para as do próprio criador. Membros restritos a pastas só gerenciam solicitações com destino dentro do seu escopo.

<figure class="help-screenshot">
  <a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Diálogo Recipients: um endereço uploaded, dois pending, Add and send, Resend all e controles Resend individuais." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Adicione um endereço ou reenvie uma linha pendente neste diálogo. O estado do destinatário e o último horário de envio registrado são campos distintos. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Reenvie um convite

Selecione **Reenviar** ao lado de um endereço ou **Reenviar todos** para processar cada linha sem horário de **Enviado**. O app web envia esses lembretes em sequência.

O endpoint de reenvio atualiza a data e a hora de envio do destinatário após a função auxiliar de e-mail terminar. Ela também termina quando um endereço está suprimido ou há uma falha tratada do provedor ou da rede. Assim, a data e a hora não provam aceitação pelo provedor nem entrega na caixa de entrada. Uma exceção genérica retorna **Failed to send email** e mantém a data e a hora anteriores. Já um erro de migração do espaço de trabalho é relançado e gera uma resposta 503 que permite nova tentativa. **Reenviar todos** informa quantas linhas pendentes tentou processar, mas a interface continua após falhas individuais. Reabra o diálogo e confira as linhas em vez de considerar o aviso temporário de resumo uma prova de entrega.

O reenvio reutiliza o token do destinatário. Não cria outra solicitação, não reinicia a validade, não muda a senha nem repõe vagas da solicitação já consumidas.

## Interprete Pendente e Enviado

Ao abrir uma URL válida de destinatário, a página pública mostra **Sending as** com o endereço registrado e oculta o campo opcional de e-mail. Nenhum código de seis dígitos é enviado ou solicitado. O token do destinatário é a credencial de atribuição.

**Pendente** indica que nenhum arquivo concluído marcou essa linha. Não significa que a mensagem não foi lida ou entregue, nem que foi ignorada.

**Enviado** é registrado quando o primeiro envio de arquivo pequeno é gravado ou um envio em várias partes termina com esse token de destinatário. A data e a hora continuam sendo as da primeira conclusão. Arquivos posteriores não criam outro status de destinatário.

Abra os detalhes da solicitação e compare o resumo dos destinatários com a tabela de envios. Vários arquivos podem ser associados ao mesmo endereço. A contagem de destinatários que enviaram e a de arquivos recebidos respondem a perguntas diferentes.

<figure class="help-screenshot">
  <a href="/screenshots/request-recipient-status-2026-10-12.webp"><img src="/screenshots/request-recipient-status-2026-10-12.webp" alt="Detalhe da solicitação com Recipients expandido, um endereço uploaded, dois pending e três arquivos recebidos identificados por remetente." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Use o estado do destinatário para identificar quem concluiu ao menos uma transferência. Depois, confira na tabela de arquivos o que de fato chegou. <a href="/screenshots/request-recipient-status-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Entenda a identidade e o encaminhamento

Um convite é uma URL acessível a quem a tiver, não um login de conta nem uma verificação da caixa de entrada. Quem receber a URL encaminhada pode:

- ver **Sending as** com o endereço convidado
- enviar arquivos atribuídos a esse endereço
- ver arquivos anteriores associados ao token desse destinatário
- retirar essas entregas visíveis enquanto a solicitação estiver ativa.

O campo opcional **Your name** é texto livre. Ajuda a identificar uma pessoa ou equipe, mas não é uma identidade verificada.

Use uma senha e envie-a separadamente se o encaminhamento acidental for uma preocupação. A senha cria uma barreira compartilhada, e o token do destinatário mantém a atribuição. Nenhum deles prova quem estava com o dispositivo.

Links restritos de compartilhamento usam outro controle: enviam um código de seis dígitos por e-mail, permitem cinco erros e criam uma concessão de acesso ao destinatário verificado por 30 minutos. Convites de solicitação de arquivos não usam esse fluxo de trabalho.

## Remova um destinatário ou encerre o acesso

Remover uma linha de **Destinatários** exclui seu registro de acompanhamento. Isso não:

- revoga o token base da solicitação
- fecha a página de envio
- remove arquivos já recebidos
- recolhe um e-mail já entregue
- garante que uma URL de destinatário copiada deixe de abrir a solicitação pública.

Após a remoção, o valor antigo de destinatário deixa de corresponder ao endereço. Como a solicitação base continua pública, a URL ainda pode abrir como link anônimo e permitir envios sem a atribuição removida, salvo se outra barreira bloquear o acesso.

Para encerrar todo o acesso futuro imediatamente, revogue a solicitação. A revogação é permanente e os destinatários registrados são avisados. Os arquivos concluídos ficam com o proprietário do espaço de trabalho. Mude ou adicione a senha para substituir o segredo de acesso compartilhado sem encerrar o token.

## Remoção de entregas e retenção

Remover um destinatário mantém seus arquivos concluídos no destino e no registro de entregas do proprietário. O proprietário pode gerenciá-los em **Arquivos**. A exclusão normal é reversível, move-os para **Excluídos** e não reduz a contagem de envios da solicitação.

O controle de remoção do remetente na página pública é diferente. Se um item recebido for retirado da página ainda ativa com o mesmo token de destinatário ou cookie de visitante, o dosya exclui o arquivo definitivamente, reduz a contagem da solicitação e libera armazenamento. Essa retirada não permite recuperar o arquivo na lixeira.

## Solução de problemas

**Nenhum convite chegou.** Confirme o endereço e confira o spam. Se o destinatário cancelou o recebimento de convites do dosya, ele pode abrir a página de cancelamento por uma mensagem anterior e selecionar **Undo, and start receiving them again**. Depois, reenvie. Se a data e a hora avançarem, mas as mensagens nunca chegam, pare de reenviar e contate o [suporte do dosya](https://dosya.dev/contact/) com o título da solicitação, o endereço do destinatário, o horário da tentativa e o fuso horário. Não inclua a URL nem a senha. Só compartilhe o link base manualmente se puder abrir mão da atribuição ao destinatário.

**O endereço já é um destinatário.** Encontre a linha existente em minúsculas e reenvie. O dosya não adiciona uma variação com maiúsculas.

**A linha continua Pendente após um suposto envio.** Confirme que o remetente usou aquela URL exata de destinatário e obteve o comprovante de entrega. Envios pela URL base, uma transferência interrompida ou a URL de outro destinatário não marcam o endereço esperado.

**Um destinatário removido ainda abre a página.** É esperado para uma solicitação acessível a quem tiver a URL. Adicione ou mude a senha, ou revogue toda a solicitação para encerrá-la imediatamente.

**O convite mostra remetente ou solicitação incorretos.** Peça ao remetente que pare e confirme por um canal já conhecido antes de selecionar arquivos.

## Resultado esperado

O proprietário vê cada endereço registrado, a última data e a hora de envio e o status da primeira entrega concluída. Os detalhes da solicitação listam os arquivos e a identificação dos remetentes. A pessoa convidada pode enviar sem criar uma conta do dosya.

## Guias relacionados

- [Crie uma solicitação de arquivos para clientes](/sharing/file-request)
- [Proteja uma solicitação com senha](/sharing/request-password)
- [Verifique um convite antes de enviar arquivos](/sharing/request-uploader-confirm-invite)
- [Envie arquivos por uma solicitação](/sharing/request-upload)
- [Edite ou revogue uma solicitação de arquivos](/sharing/manage-file-request)
