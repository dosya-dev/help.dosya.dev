---
{
  "articleId": "hc-contact-support-safely",
  "locale": "pt-br",
  "revision": 1,
  "title": "Saiba o que incluir em um pedido de suporte do dosya",
  "summary": "Prepare um pedido de suporte com horário exato, etapas e registros sem dados sensíveis. Mantenha senhas, códigos de recuperação e chaves de API privados.",
  "category": "troubleshooting",
  "articleSlug": "contact-support-safely",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente com base em Obter ajuda e Novo chamado de suporte em apps/web/src/pages/support.tsx, validação de anexos em apps/web/src/components/support/attach-images.tsx e limites de texto em apps/api/src/lib/validation-policy.generated.ts em 2026-10-14. Cada anexo tem limite de 5 MiB (5.242.880 bytes), conforme MAX_BYTES e a constante compartilhada MB.",
  "related": [
    "hc-contact-support",
    "hc-support-privacy",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "o que incluir em um pedido de suporte do dosya",
    "informações seguras em chamado de suporte",
    "ocultar dados sensíveis em captura para suporte",
    "nunca compartilhar chaves de API com suporte"
  ],
  "sourceRevision": 2,
  "sourceHash": "e1db40f21ffcd059bfdf272f41aeac16a50d7adfc9013e1b9d1d23e7c1140f9f"
}
---
Antes de enviar um chamado por **Perfil → Obter ajuda**, anote a ação, o horário exato e o fuso, os resultados esperado e obtido, a versão do cliente e o erro visível. Remova senhas, códigos de entrada e recuperação, chaves de API, cookies e tokens de links privados da mensagem e dos anexos.

Use **Obter ajuda** com a sessão iniciada para ajuda sobre a conta. Para ver o processo completo, siga [como procurar o suporte do dosya](/troubleshooting/contact-support).

<figure class="help-screenshot">
  <a href="/screenshots/support-ticket-form-2026-10-12.webp"><img src="/screenshots/support-ticket-form-2026-10-12.webp" alt="Formulário New support ticket do dosya com assunto breve, categoria de problema técnico e detalhes para reproduzir o problema." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Use New support ticket para uma conversa privada sobre a conta. Revise assunto, descrição e cada imagem antes de selecionar Create ticket. <a href="/screenshots/support-ticket-form-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Etapas: prepare detalhes úteis para o suporte

1. Em **Perfil**, abra **Obter ajuda** e selecione **Criar chamado**.
2. Em **Assunto**, resuma a tarefa que falhou e seu resultado em uma linha.
3. Em **Description**, liste em ordem as ações exatas que causaram o problema.
4. Adicione linhas com os títulos **Resultado esperado** e **Resultado obtido** para deixar a diferença clara.
5. Em **Description**, adicione data, horário local e fuso. Se for intermitente, diga quando funcionou pela última vez.
6. Adicione a versão do app do dosya ou do navegador e o sistema operacional.
7. Em **Description**, cole o erro exato após remover tokens, URLs privadas e dados pessoais.

Use uma amostra sem dados sensíveis se puder reproduzir com segurança. Em problemas de envio ou download, inclua tipo de arquivo, tamanho aproximado, destino e progresso visível. Em problemas de protocolo ou API, inclua método da requisição, status HTTP, data e hora e identificador da requisição sem dados sensíveis.

## Informações que você deve remover

Não envie senha, código de verificação, código de verificação em duas etapas, código de recuperação, cookie de sessão, chave de API, segredo S3, credencial WebDAV, URL privada de compartilhamento nem número completo de cartão. O suporte do dosya não precisa de segredos de autenticação para investigar um chamado.

Se um segredo já aparecer no rascunho ou na captura de tela, remova o anexo e oculte o texto sensível. Se já enviou ou expôs o segredo, primeiro revogue ou substitua esse segredo e avise o suporte. Se não reconhecer um acesso à conta, siga as [etapas de resposta a atividade suspeita](/account/suspicious-activity).

## Prepare uma captura de tela sem dados sensíveis

- Capture só o controle, status ou erro necessário para explicar o problema.
- Cubra nomes privados de arquivos, e-mails, caminhos locais de usuário, dados de pagamento e tokens de links.
- Confira a imagem sem dados sensíveis em tamanho original antes de anexar.
- Deixe o nome do controle e o erro legíveis para o suporte identificar a etapa que falha.

O formulário aceita até três imagens PNG, JPEG, WebP ou GIF por mensagem. Cada uma pode ter até 5 MiB (5.242.880 bytes). O formulário indica “under 5 MB”. Saiba mais em [como compartilhar registros de diagnóstico com segurança](/troubleshooting/support-privacy).

## Resultado esperado

O chamado descreve um problema reproduzível e traz contexto suficiente, sem segredos, para investigar. Quando a ação **Criar chamado** é concluída, a conversa abre em **Aberto**. Você pode manter os próximos registros na mesma conversa.

## Guias relacionados

- [Procure o suporte com informações úteis](/troubleshooting/contact-support)
- [Compartilhe registros de diagnóstico com segurança](/troubleshooting/support-privacy)
- [Responda a atividade suspeita na conta](/account/suspicious-activity)
