---
{
  "articleId": "hc-lightroom-gallery-password",
  "locale": "pt-br",
  "revision": 1,
  "title": "Proteja uma galeria do Lightroom com senha",
  "summary": "Defina uma senha de ao menos oito caracteres após remover espaços nas pontas, confira a aplicação imediata na galeria do Lightroom e entenda as exigências do espaço de trabalho.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-password",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua e apps/api/src/lib/share/update.ts em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "senha de galeria do Lightroom",
    "opções de galeria do Lightroom",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "61a5e5e8148d314dfcf8054131be8161da2e5d6619c227e79c2a11df22e0d832"
}
---
A senha da galeria protege o link dos clientes existente. O Lightroom remove espaços nas pontas antes de comparar os dois valores e conferir o tamanho mínimo. A senha salva deve ter ao menos oito caracteres após essa remoção.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" alt="Mapa do fluxo de trabalho em quatro passos para proteger uma galeria do Lightroom com senha: abra Edit Gallery da coleção e localize os controles de senha. Corrija valores curtos ou diferentes, mantendo oito caracteres após remover espaços nas pontas. Teste a senha no modo privado, sem sessão em cache. Compartilhe o segredo separadamente e confira a remoção numa sessão nova." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Abra Edit Gallery da coleção e localize os controles de senha.” e termina com “Compartilhe o segredo separadamente e confira a remoção numa sessão nova.” <a class="workflow-map-full" href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14-dark.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Clique com o botão direito na coleção publicada do dosya desejada, escolha **Edit Gallery** e localize a linha **Password** em **dosya gallery**.
2. Escolha **Set password...**. Digite o mesmo valor em **Password:** e **Confirm:**, com ao menos oito caracteres sem contar espaços nas pontas.
3. Corrija `The password needs at least 8 characters.` ou `The two passwords do not match.` antes de voltar à janela da coleção.
4. Confira se o status mostra `Password set. Applied right away when you save (or on the first publish).` e salve **Edit Gallery**.
5. Abra a galeria em um navegador no modo privado e digite a senha sem espaços nas pontas. Sessões já autenticadas podem ocultar o pedido, então uma sessão limpa é o teste decisivo.
6. Compartilhe a senha por um canal separado. Para removê-la depois, escolha **Remove password**, salve e confira o status e uma nova sessão privada.

**Tratamento do segredo.** O texto em claro pendente fica no repositório de senhas do Lightroom. As configurações da coleção guardam uma referência não secreta e um número de série. Após o dosya aceitar a mudança, a extensão marca essa série como aplicada e limpa o valor da senha pendente.

**Política do espaço de trabalho.** Se o espaço de trabalho exige senhas nos compartilhamentos, ele recusa a remoção com `This workspace requires a password on all share links`. Uma atualização que falha aparece como `Gallery settings were not updated: ...`. A proteção anterior continua valendo.

## Resultado esperado

Uma nova sessão privada não abre a galeria sem a senha aceita. O mesmo link abre após você digitar a senha com sucesso, e o Lightroom deixa de guardar um valor pendente depois de aplicá-lo.

## Guias relacionados

- [Publique uma galeria do Lightroom](/integrations/lightroom-publish-gallery)
- [Proteja um compartilhamento com senha](/sharing/password-link)
