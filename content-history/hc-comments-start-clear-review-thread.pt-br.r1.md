---
{
  "articleId": "hc-comments-start-clear-review-thread",
  "locale": "pt-br",
  "revision": 1,
  "title": "Inicie uma conversa de revisão clara no arquivo",
  "summary": "Inicie uma revisão útil com pedido preciso, contexto de página ou tempo e menções elegíveis. Confira se as respostas ficam na mesma conversa de comentários.",
  "category": "files",
  "articleSlug": "comments-start-clear-review-thread",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/components/comments/mention-composer.tsx, apps/web/src/components/comments/comments-panel.tsx e apps/api/src/pages/api/comments/mentionable.ts em 2026-10-14. A entrega em produção não foi testada.",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "iniciar conversa clara de revisão de arquivo",
    "detalhes de colaboração por comentários",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "45f6a301e57680d3feb208ab65b48b74247de0b002000170baca8270b7209366"
}
---
Inicie a revisão com um comentário principal que indique uma ação. Um pedido preciso cria uma mensagem de referência estável para as respostas e mantém a decisão junto do arquivo, sem dispersá-la em mensagens separadas.

<figure class="help-screenshot"><a href="/screenshots/comments-start-clear-review-thread-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-start-clear-review-thread-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas: escolher o arquivo correto, dar contexto de seção ou tempo, informar a mudança pedida e conferir se os revisores podem responder." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O mapa mostra as informações que o primeiro comentário de uma revisão clara deve estabelecer. <a href="/screenshots/comments-start-clear-review-thread-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Prepare o contexto.** Abra o arquivo exato e a versão atual. No PDF, exiba a página desejada. Em áudio ou vídeo, vá ao momento relevante. Não inclua senhas, códigos de recuperação, dados de pagamento ou outros segredos num comentário ou captura de tela.

## Etapas

1. Na prévia, escolha **Comentários** e confira nome e espaço de trabalho. Use o campo geral, em vez de **Responder**, para criar um comentário principal.
2. Informe o local, o problema observado, a mudança pedida e o critério de aceitação. Exemplo: “Página 4, tabela de preços: alinhe o total anual à coluna mensal. Responda após a substituição do PDF exportado.”
3. Adicione `@mentions` só para quem precisa agir. A busca começa após uma pausa de 150 ms, avalia até 50 candidatos elegíveis do espaço de trabalho e mostra até 10 resultados. A consulta tem limite de 64 caracteres.
4. Mantenha o texto completo com até 5.000 caracteres e até 20 menções. Escolha **Enviar** uma vez.
5. Confira sua identidade, data e hora e o marcador opcional de página ou reprodução. Peça aos revisores que usem **Responder** sob a mensagem para manter a conversa agrupada.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Página Comments de Launch review.pdf com conversa cronológica e barra lateral FILE DETAILS." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A captura mostra o contexto compartilhado do arquivo, mensagens datadas e campo usado para iniciar uma revisão focada. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Visibilidade e entrega.** Só membros que têm acesso ao arquivo podem ser mencionados. Candidatos sem acesso são omitidos silenciosamente. As pessoas mencionadas, o proprietário do arquivo quando não for o autor e os participantes elegíveis podem receber avisos, sem entrega duplicada quando a mesma pessoa se enquadra em mais de uma dessas condições.

**Se não conseguir iniciar.** Texto vazio gera `Comment body is required`, texto longo demais gera `Comment too long (max 5000 characters)`, e destinatários demais geram `Too many mentions (max 20)`. Arquivo oculto ou fora do limite de pasta, falta de `access_files` ou pasta pai bloqueada podem impedir o acesso antes de escrever. Resolva essa condição em vez de levar a conversa a um arquivo sem relação.

## Resultado esperado

Um comentário principal identifica arquivo, local da revisão, resultado pedido e responsáveis. As respostas podem ficar sob ele, e versões posteriores mantêm o contexto de versão da mensagem original.

## Guias relacionados

- [Estruture uma conversa completa de revisão de arquivo](/files/comments-and-replies)
- [Abra a conversa desejada antes de convidar revisores](/files/comments-open-file-thread)
