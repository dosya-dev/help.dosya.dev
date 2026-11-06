---
{
  "articleId": "hc-request-destination-folder",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolha um destino para arquivos solicitados",
  "summary": "Escolha onde os arquivos solicitados chegam, entenda a raiz e as pastas por remetente e confira o destino com segurança antes de convidar pessoas de fora para enviar arquivos.",
  "category": "sharing",
  "articleSlug": "request-destination-folder",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Conferido com apps/web/src/pages/file-requests.tsx, apps/api/src/pages/api/file-requests/create.ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts e apps/api/src/lib/upload-request/guard.ts. O comportamento em produção não foi testado.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "pasta de destino da solicitação",
    "operações de solicitação de arquivos",
    "ajuda do dosya",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "57e48bb384b61edb7dd249eb84de53c966da53df8972fac4aca0c9eab64714ff"
}
---
**Destino do envio** controla onde o dosya armazena cada entrega aceita. Decida antes de distribuir o link, pois escolher outra pasta depois só afeta envios futuros.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-destination-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-destination-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" alt="Mapa claro e escuro da configuração para escolher destino de envio, decidir sobre pastas por remetente e confirmar um arquivo de teste." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Defina o local de armazenamento e a organização das pastas antes de os convites saírem do espaço de trabalho. Confirme a rota com uma entrega controlada. <a class="workflow-map-full" href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-destination-folder-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de escolher

A caixa de criação na web tem um seletor de pasta. Os formulários no computador e no celular não têm. Solicitações criadas neles usam a raiz efetiva do espaço de trabalho. Use o app web quando precisar de uma pasta de recebimento específica.

Criar uma solicitação exige a permissão **Enviar arquivos** no espaço de trabalho atual. Para um membro limitado a pastas, a raiz efetiva é a pasta de acesso restrito atribuída a ele. Toda pasta escolhida deve ficar nessa subárvore. O destino precisa estar ativo, visível e permitir gravação. Uma pasta com bloqueio completo não aceita solicitações. O endpoint de criação não aplica um controle separado por plano pago para esse recurso.

O formulário web ativa **Criar uma pasta para cada pessoa que enviar arquivos** por padrão. Com a opção ativa, o dosya separa remetentes abaixo do destino da solicitação. Só desative se todos os arquivos recebidos devem compartilhar uma pasta.

## Etapas

1. No app web, abra **Solicitações de arquivos** e escolha **Nova solicitação**.
2. Selecione **Por e-mail** para enviar convites ou **Por link** para copiar uma URL pública.
3. Preencha **Título (opcional)** e **Mensagem (opcional)**. Um título claro facilita reconhecer a pasta de armazenamento resultante.
4. Abra **Destino do envio** e selecione a pasta ativa desejada. Deixar o campo vazio mostra **Raiz (nível superior do espaço de trabalho)**. Membros com escopo limitado continuam restritos à sua pasta de acesso restrito.
5. Decida se quer manter a opção **Criar uma pasta para cada pessoa que enviar arquivos** ativada. Com a opção ativa, os arquivos de cada remetente ficam agrupados sob o local da solicitação.
6. Configure **Expira**, **Senha (opcional)** e **Opções avançadas**, como **Extensões permitidas**, **Tamanho máximo de arquivo (MB)** ou **Máx. arquivos**.
7. Conclua a solicitação. O modo por e-mail exige ao menos um endereço válido e aceita no máximo os primeiros 100 endereços de destinatários enviados. O modo por link retorna a URL compartilhável.
8. Antes de distribuir amplamente, envie um arquivo inofensivo pela página pública e confirme sua pasta exata no armazenamento do espaço de trabalho.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Painel de destinatários da solicitação de arquivos após configurar o destino para conferir endereços convidados e o estado pendente de envio deles." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Após conferir a rota de armazenamento, o painel de destinatários confirma quais convites por e-mail pertencem à solicitação configurada. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Como o dosya cria as pastas

Se as pastas por remetente estiverem ativas e a solicitação tiver título, o dosya cria primeiro uma pasta com esse título abaixo do destino escolhido e a registra como local de recebimento. As pastas individuais por remetente ficam abaixo dela. Sem título, ficam diretamente abaixo do destino selecionado.

A página pública pode usar uma identidade verificada de destinatário, o nome ou o e-mail digitado, o nome da pasta arrastada ou um rótulo de visitante gerado para criar o caminho do remetente. Os nomes são padronizados antes do armazenamento. Quem envia vê o espaço de trabalho e os detalhes da solicitação, não um navegador da árvore interna do proprietário.

O destinatário não precisa de uma conta do dosya. Seus arquivos aceitos viram dados do espaço de trabalho que membros autorizados veem conforme o escopo de pastas e as regras de itens ocultos. O armazenamento da solicitação consome a cota do espaço de trabalho.

## Resultado esperado

Um envio de teste é aceito uma vez, aparece abaixo do destino ativo escolhido e segue a organização em pasta compartilhada ou pastas por remetente. Os convites continuam usando a mesma política da solicitação confirmada na configuração.

## Solução de problemas

**Criar diz “You don't have upload permission in this workspace.”** Use uma função com **Enviar arquivos** ou peça a um administrador do espaço de trabalho para criar a solicitação.

**Você recebe “Destination folder not found.”** Reabra o seletor. A pasta pode estar excluída, oculta, em outro espaço de trabalho ou fora do escopo do membro atual.

**A resposta contém “folder_locked.”** O bloqueio completo impede criar qualquer arquivo ou pasta abaixo do destino. Escolha outro local ou peça a um membro autorizado para desbloqueá-lo.

**O dosya diz que não criou a pasta com o título.** A API retorna **Could not create the “Title” folder for this request** se a configuração por remetente não criar a pasta da solicitação. Confira os nomes, o acesso de gravação, o estado da pasta e a cota do espaço de trabalho antes de tentar de novo.

**A solicitação abre, mas os envios falham depois.** O destino pode ser bloqueado ou o espaço de trabalho ficar cheio após criar a solicitação. A página pública pode mostrar **This upload request can no longer accept files.** para um bloqueio posterior. Escolha um destino disponível ou libere armazenamento antes de tentar de novo.

## Guias relacionados

- [Crie uma solicitação de arquivos](/sharing/file-request)
- [Gerencie uma solicitação de arquivos](/sharing/manage-file-request)
