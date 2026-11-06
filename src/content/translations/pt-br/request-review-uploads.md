---
{
  "articleId": "hc-request-review-uploads",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira os arquivos enviados a uma solicitação",
  "summary": "Confira nome, tamanho, remetente e horário dos envios da solicitação na web e nos apps nativos. Depois, trate arquivos inesperados sem perder evidências.",
  "category": "sharing",
  "articleSlug": "request-review-uploads",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado com base em apps/web/src/pages/file-request-detail.tsx, apps/desktop/src/renderer/pages/FileRequestsPage.tsx, apps/mobile/app/file-requests/[id].tsx, apps/api/src/pages/api/file-requests/[id]/uploads.ts e apps/api/src/lib/repo/repo-d1/requests.ts. O comportamento em produção não foi testado. Correção pontual do resultado de envio conferida em 2026-10-22 com base em src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts e apps/api/src/pages/api/file-requests/[id]/uploads.ts: perder a resposta ou interromper o cliente não prova ausência após a conclusão no servidor. Confira o comprovante de entrega e o destino visível antes de tentar novamente. A data da revisão integral e as capturas existentes mantêm seu escopo original. Nenhum envio em produção foi feito.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "conferir envios da solicitação",
    "operações de solicitação de arquivos",
    "ajuda do dosya",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "4ddb419fbce5fe259c7ebf14aa9705942d6e0901760210578c6a6bc0541cf283"
}
---
Os detalhes da solicitação conciliam o que o dosya aceitou com o que você esperava receber. Confira primeiro o nome e o tamanho do arquivo. Use a identidade do remetente e a data e hora como contexto, não como prova de que o conteúdo é seguro.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-review-uploads-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-review-uploads-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" alt="Mapa de revisão claro e escuro para comparar nomes, tamanhos, identidades dos remetentes, datas e o destino final dado aos arquivos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira cada entrega esperada no registro da solicitação antes de baixar, renomear, compartilhar ou mover um arquivo desconhecido. <a class="workflow-map-full" href="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-review-uploads-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Escolha o app adequado

A tela de detalhes na web oferece a revisão mais completa. A tabela de envios tem as colunas **Nome**, **Tamanho**, **Quem enviou** e **Enviado**, além de busca e ordenação por **Mais novo**, **Mais antigo**, **Nome A-Z**, **Nome Z-A**, **Maior** ou **Menor**. Permite pré-visualizar, baixar, renomear, excluir, selecionar vários arquivos e gerar um download ZIP.

No app para computador, os detalhes mostram o nome e o tamanho do envio. O celular acrescenta a identidade do remetente, mas só permite consultar. Use o app web para conferir datas e horas ou agir sobre um arquivo.

Para visualizar, você precisa de **View all shares** ou de **View own shares** se criou a solicitação. Proprietários e Administradores das funções padrão costumam ver todas as solicitações; Membros, só as próprias; e Leitores, nenhuma. Restrições de pastas e regras de arquivos ocultos continuam valendo. Chaves de API de somente leitura podem listar registros permitidos, mas não recebem o token público.

## Etapas

1. Abra **Solicitações de arquivos** e selecione a solicitação cujo título, status e horário de criação correspondam à coleta esperada.
2. Escolha **Envios (n)** na web ou abra **Envios (n)** nos detalhes no app para computador ou celular.
3. Compare a contagem com a entrega esperada. O endpoint do proprietário só lista arquivos ativos visíveis no seu escopo atual. Itens na lixeira ou ocultos podem explicar diferenças.
4. Na web, busque pelo nome e escolha a ordem que evidencie duplicatas, arquivos grandes demais ou horários inesperados.
5. Leia **Quem enviou** com atenção. O dosya prioriza o nome digitado, depois o e-mail verificado do destinatário e, por fim, **Anônimo**. Só associa um e-mail ao registro do envio se o token individual do destinatário tiver sido resolvido com sucesso.
6. Compare **Enviado** com o horário informado pelo remetente, considerando a duração do envio. O status do destinatário registra o horário do primeiro envio verificado. Não é atualizado a cada arquivo posterior.
7. Pré-visualize um arquivo inofensivo de formato compatível ou baixe-o conforme o processo de verificação da sua organização. Um nome ou destinatário conhecido não valida o conteúdo.
8. Renomeie ou organize um arquivo confirmado, se necessário. Se for indesejado, registre os detalhes de que sua equipe precisa e depois exclua-o na web.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Painel de status de destinatários usado junto à revisão de envios para comparar endereços pendentes aos que concluíram o primeiro envio verificado." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>O estado do destinatário pode corroborar a primeira entrega autenticada, mas a tabela de envios continua sendo o registro de cada arquivo. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Identidade, retenção e exclusão

Um envio por link individual válido pode conter o e-mail verificado do destinatário. Um visitante anônimo pode digitar nome ou e-mail para organizar pastas, mas o registro do proprietário não considera o e-mail digitado uma identidade verificada. Hashes de endereços de rede não são mostrados como identidade humana.

Excluir um envio na tela web do proprietário usa a exclusão normal do espaço de trabalho e move o arquivo para a lixeira. É possível restaurá-lo até esvaziá-la. A exclusão definitiva ocorre ao limpar a lixeira. Se um destinatário remove um envio anterior próprio pela página pública, outro fluxo de retirada exclui definitivamente o arquivo, as versões, os links de compartilhamento e os blocos relacionados.

A lista de envios consulta arquivos ativos do espaço de trabalho. Por isso, um arquivo na lixeira sai da lista. Renomear muda o próprio arquivo. O download ZIP em lote lê os arquivos selecionados no momento e não remove os originais.

## Resultado esperado

Cada envio visível corresponde a um arquivo esperado ou é separado para acompanhamento, com tamanho real em bytes, identidade disponível do remetente e horário de aceitação registrados. Exclusões feitas pelo proprietário são recuperáveis da lixeira até a limpeza definitiva.

## Solução de problemas

**A página diz “Nenhum arquivo enviado ainda”.** Confira o título e o espaço de trabalho. Compare o comprovante de entrega do remetente com a lista de envios e o destino. Selecionar um arquivo não prova conclusão. Se a transferência foi interrompida ou cancelada, ou a resposta se perdeu, atualize a solicitação e confira o destino antes de presumir ausência. O servidor pode já ter gravado o arquivo.

**A busca informa “Nenhum envio corresponde à sua busca”.** Limpe o termo de busca e redefina a ordenação. A mensagem indica que o filtro atual não achou nada. Não prova que a solicitação está sem arquivos.

**Toda a solicitação está indisponível.** A tela web diz **Esta solicitação de arquivos não existe ou você não tem acesso a ela.** Confira o acesso a compartilhamentos próprios ou a todos, o escopo de pastas e a conta selecionada.

**O destinatário está Enviado, mas há menos arquivos que o esperado.** **Enviado** marca o primeiro sucesso verificado, não uma quantidade prometida. Confira a lixeira e a visibilidade de itens ocultos. Depois, peça o comprovante de entrega ou a referência de sucesso.

**Um remetente aparece como Anônimo.** O envio não correspondeu a uma identidade verificada de destinatário mantida no registro. Peça a referência de conclusão e compare o nome exato, o tamanho e a data e a hora do arquivo, em vez de atribuí-lo por suposição.

## Guias relacionados

- [Crie uma solicitação de arquivos](/sharing/file-request)
- [Gerencie uma solicitação de arquivos](/sharing/manage-file-request)
