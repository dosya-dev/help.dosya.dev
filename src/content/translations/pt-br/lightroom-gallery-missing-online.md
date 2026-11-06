---
{
  "articleId": "hc-lightroom-gallery-missing-online",
  "locale": "pt-br",
  "revision": 1,
  "title": "Corrija uma galeria do Lightroom ausente online",
  "summary": "Investigue uma URL de galeria do Lightroom que não abre mais, identifique se faltam os dados da galeria ou se o link está inativo e publique uma vez para reparar o vínculo.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-missing-online",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua e apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "galeria do Lightroom ausente online",
    "resolver problemas de conexão e publicação no Lightroom",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "608b486ee3d4398ae5271b20990c062b8c41b52b4cd8316ca93bfbb354b271ba"
}
---
O Lightroom guarda um ID remoto de galeria e uma URL pública. Publicar pode recuperar um registro de galeria ausente ou substituir um compartilhamento ausente, revogado ou expirado. Em cada caso, o endereço atual é apresentado de uma forma diferente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" alt="Mapa do fluxo de trabalho em quatro passos para reparar uma galeria do Lightroom ausente: anote a falha ao abrir, diferencie dados da galeria ausentes de link inativo, publique uma vez, copie ou abra o link atual e teste no modo privado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa separa a recriação da galeria ausente da substituição do link inativo. Depois, recupera o endereço atual com <strong>Copy gallery link</strong> ou <strong>Open dosya gallery</strong>. <a class="workflow-map-full" href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14-dark.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Selecione a coleção publicada do dosya e escolha **Library → Plug-in Extras → Open dosya gallery**. Se o Lightroom pedir que publique primeiro, a coleção não tem URL remota salva.
2. Execute **Check connection** em **File → Plug-in Manager → dosya.dev**. Reconecte se aparecer `dosya connection expired or was revoked. Reconnect in File > Plug-in Manager.`
3. Inspecione a galeria ou sua pasta no dosya. Veja se falta o registro da galeria ou se só o compartilhamento está revogado, expirado ou ausente.
4. Volte ao Lightroom e clique uma vez em **Publish**. Se a consulta pelo ID remoto indicar que a galeria não foi encontrada, a extensão cria ou recupera uma galeria com a referência de origem estável e pastas candidatas protegidas contra conflitos. Depois, registra no Lightroom o ID e a URL da galeria retornados.
5. Siga a orientação para o seu caso. Para uma galeria existente com compartilhamento ausente, revogado ou expirado, leia `The gallery's old link was revoked or had expired, so it has a new link: <url>`. Se o registro da galeria estiver ausente, não espere essa mensagem de novo link. Após publicar, use **Library → Plug-in Extras → Copy gallery link** ou **Open dosya gallery** para obter o endereço registrado.
6. Abra o link atual no modo privado, confira os itens e as configurações de acesso e atualize todas as mensagens aos clientes ou locais salvos que ainda contêm uma URL anterior.

**O que publicar pode reparar.** Um arquivo da nuvem ausente ou movido é enviado de novo para a pasta da galeria. Fotos que não puderam ser registradas são marcadas para republicação. Uma recusa das configurações da galeria é informada separadamente e não comprova falha no envio de fotos.

**Não deduza pelos nomes.** A referência de origem vincula a coleção à galeria. Uma pasta de mesmo nome de outro catálogo não é adotada automaticamente, e um conflito pode gerar uma pasta com sufixo.

## Resultado esperado

A coleção volta a apontar para uma galeria ativa. Um link inativo gera o aviso de novo link. O endereço registrado de uma galeria recriada ou recuperada fica disponível em **Copy gallery link** ou **Open dosya gallery**. O teste no modo privado confirma o funcionamento antes do envio aos clientes.

## Guias relacionados

- [Conecte o Lightroom](/integrations/lightroom-connect-catalog)
- [Publique uma galeria do Lightroom](/integrations/lightroom-publish-gallery)
