---
{
  "articleId": "hc-lightroom-copy-gallery-link",
  "locale": "pt-br",
  "revision": 1,
  "title": "Copie e compartilhe o link de uma galeria do Lightroom",
  "summary": "Copie a URL remota de uma coleção publicada, use a alternativa à cópia automática no Lightroom e confira a galeria exata dos clientes antes de compartilhar.",
  "category": "integrations",
  "articleSlug": "lightroom-copy-gallery-link",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua, apps/lightroom/dosya.lrdevplugin/DosyaUI.lua e apps/lightroom/dosya.lrdevplugin/Info.lua em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "copiar link de galeria do Lightroom",
    "seleções de clientes no Lightroom",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "344ae3d92359902a001755c6014716f6906350c9feef9d76f9a4ea7e84d5ef17"
}
---
**Copy gallery link** lê a URL remota já salva na coleção publicada do dosya ativa. Não cria um link. A coleção precisa ter concluído a primeira publicação, e a coleção correta deve estar selecionada no painel Publish Services.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" alt="Mapa do fluxo de trabalho em quatro passos para copiar e compartilhar um link de galeria do Lightroom: selecione uma coleção publicada dosya, não uma coleção comum. Leia Gallery link copied e confira a URL HTTPS na confirmação da cópia. Teste a URL no modo privado e confira a galeria pretendida. Envie o endereço validado e substitua após avisos de novo link." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Selecione uma coleção publicada dosya, não uma coleção comum.” e termina com “Envie o endereço validado e substitua após avisos de novo link.” <a class="workflow-map-full" href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14-dark.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Em Publish Services, clique na coleção publicada do dosya exata que pretende compartilhar. Coleções comuns ou publicadas por outra extensão não são aceitas.
2. Escolha **Library → Plug-in Extras → Copy gallery link**. Se a coleção não tiver URL remota, o Lightroom mostra `Select a dosya.dev published collection in the Publish Services panel first, then publish it at least once.`
3. No macOS ou Windows, aguarde **Gallery link copied** e a URL. O comando só copia URLs HTTPS claramente seguras pelo comando de área de transferência da plataforma.
4. Se a cópia não estiver disponível ou falhar, o Lightroom abre **Gallery link** com um campo de URL selecionável. Selecione e copie esse campo manualmente.
5. Cole a URL num navegador no modo privado antes de enviar. Confira se o título, a capa, as fotos, o pedido de senha, a validade, os favoritos e o funcionamento dos downloads correspondem ao cliente pretendido.
6. Envie a URL validada pelo canal escolhido. Se uma publicação posterior informar que o link antigo foi revogado ou expirou e mostrar uma nova URL, substitua a mensagem ou o modelo salvo.

**O acesso continua controlado.** Copiar não contorna a senha, a regra de destinatário, o modo só visualização nem a validade. O destinatário recebe a mesma rota pública de galeria usada por **Open dosya gallery**.

**Detalhe da área de transferência.** A extensão usa `pbcopy` no macOS e `clip` no Windows após validar a URL. Outros ambientes recebem a alternativa do campo selecionável, sem um falso aviso de sucesso.

## Resultado esperado

A URL HTTPS copiada ou selecionada manualmente abre a galeria ativa escolhida com as configurações de acesso atuais, e a mensagem compartilhada contém esse mesmo endereço conferido.

## Guias relacionados

- [Ative os favoritos dos clientes](/integrations/lightroom-enable-client-favourites)
- [Publique uma galeria do Lightroom](/integrations/lightroom-publish-gallery)
