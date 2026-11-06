---
{
  "articleId": "hc-comments-add-file-comment",
  "locale": "pt-br",
  "revision": 1,
  "title": "Adicione um comentário a um arquivo do dosya",
  "summary": "Adicione um comentário com marcador de página ou reprodução, menções e contexto claro de revisão. Confira autor, data e hora e o estado de entrega aos destinatários.",
  "category": "files",
  "articleSlug": "comments-add-file-comment",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/components/comments/comments-panel.tsx, apps/web/src/components/comments/mention-composer.tsx e apps/api/src/pages/api/comments/index.ts em 2026-10-14. Estas instruções fundamentadas no código não são um teste rápido em produção.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "adicionar comentário ao arquivo",
    "comentários e respostas em arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "520ac4ee0721d3e944da22e97d4c74c1c2be0e61ec02b4098be1c5c2682864d0"
}
---
Os comentários mantêm decisões de revisão junto do arquivo em questão. No visualizador web, um comentário também pode registrar a página do PDF ou a posição de reprodução ativa quando o campo de texto recebeu o foco.

<figure class="help-screenshot"><a href="/screenshots/comments-add-file-comment-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-add-file-comment-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas: abrir Comments, escrever um teste breve, conferir autor, data e hora e atualizar a conversa de comentários." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O mapa mostra a sequência de revisão para publicar um comentário no arquivo e conferir se ele permanece na conversa de comentários. <a href="/screenshots/comments-add-file-comment-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Antes de começar.** Entre no espaço de trabalho do arquivo. Você precisa ser membro, ter acesso ao arquivo e a permissão `access_files`. Desbloqueie antes uma pasta com bloqueio completo. O bloqueio de download no próprio arquivo não impede a conversa.

## Etapas

1. Abra **Arquivos**, selecione o item e abra a prévia. Escolha **Comentários** nos detalhes. A contagem junto da aba é o número de mensagens já anexadas a este arquivo.
2. No PDF, exiba a página desejada antes de focar o campo. Em áudio ou vídeo, vá antes ao momento relevante. O dosya registra páginas a partir de 1 ou posições de mídia em milissegundos inteiros a partir de 0.
3. Em **Escreva um comentário… Use @ para mencionar**, informe decisão, mudança pedida e localização suficiente para reconhecê-la depois. Espaços no início e no fim são removidos e o texto não pode ficar vazio. O máximo é 5.000 caracteres. O contador aparece após 4.500.
4. Digite `@` para escolher um colega que possa ver o arquivo. O seletor espera 150 ms após digitar, busca até 50 membros elegíveis e mostra até 10 opções. Um comentário pode mencionar até 20 pessoas.
5. Escolha **Enviar** ou pressione Enter. Use Shift+Enter para nova linha. Enter durante composição por método de entrada não envia.
6. Confira seu nome, data e hora na nova entrada. Se anexou uma página ou um ponto de reprodução, use o marcador para voltar ao contexto.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Página Comments do dosya para Launch review.pdf, com mensagens datadas, barra lateral de detalhes e campo de mensagem." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A imagem mostra a conversa sobre Launch review.pdf junto de propriedades, View file, Download e campo de mensagem. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**O que os outros recebem.** Cada membro elegível mencionado recebe um aviso de comentário. Se você não for o proprietário do arquivo, ele também é avisado. Outros participantes podem receber aviso, salvo se já incluídos como proprietário ou pessoa mencionada. Avisos de comentários em pastas são diferentes e não são usados neste fluxo de arquivos.

**Se não conseguir publicar.** `Comment body is required` indica que remover os espaços deixou o texto vazio. Encurte um texto que gere `Comment too long (max 5000 characters)`. `Too many mentions (max 20)` exige remover destinatários. Nos demais casos, o visualizador mostra **Não foi possível publicar o comentário**. A página separada mostra **Comment failed — Your comment could not be posted.** Atualize antes de tentar de novo para não duplicar um envio que só demorou.

## Resultado esperado

O comentário aparece uma vez na lista de mensagens, ordenada da mais antiga à mais nova, com sua identidade, data e hora. Página, ponto de reprodução e associação de versão opcionais ficam ligados à mensagem. Candidatos a menção sem acesso são omitidos sem serem expostos.

## Guias relacionados

- [Confira o fluxo completo de comentários em arquivos](/files/comments-and-replies)
- [Abra um arquivo no visualizador de prévia](/files/preview-files)
