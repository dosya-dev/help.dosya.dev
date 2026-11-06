---
{
  "articleId": "hc-lightroom-open-gallery-command",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abra uma galeria do dosya pelo Lightroom",
  "summary": "Selecione a coleção publicada correta, execute Open dosya gallery no Lightroom e investigue uma URL ausente sem alterar a galeria.",
  "category": "integrations",
  "articleSlug": "lightroom-open-gallery-command",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado no código-fonte em 2026-10-14. O comando não foi executado numa galeria de produção. Afirmações conferidas em apps/lightroom/dosya.lrdevplugin/Info.lua, apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua, apps/lightroom/dosya.lrdevplugin/DosyaMenuOpenGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaHttp.lua e apps/lightroom/README.md. As imagens do fluxo de trabalho e da visão geral são materiais explicativos.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "comando para abrir galeria no Lightroom",
    "ciclo de vida de galeria do Lightroom",
    "abrir galeria do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "bcfa44098563ba93d8f68e3932b103ca425834ab3556c91876c464916f5cb665"
}
---
Abra a URL pública da galeria salva numa coleção publicada do dosya sem copiar e colar. Este comando abre o navegador do sistema e não altera a galeria, o arquivo nem o catálogo.

<figure class="help-screenshot"><a href="/screenshots/lightroom-open-gallery-command-help-workflow-2026-10-14.webp"><img src="/screenshots/lightroom-open-gallery-command-help-workflow-2026-10-14.webp" alt="Caminho no Lightroom Classic da coleção publicada dosya selecionada até a galeria no navegador, passando por Plug-in Extras." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Selecione a própria coleção publicada e execute **Open dosya gallery** para o Lightroom usar a URL remota salva nessa coleção. <a href="/screenshots/lightroom-open-gallery-command-help-workflow-2026-10-14.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Antes de começar

- Use Lightroom Classic 10 ou mais recente com a extensão `dosya.dev` instalada. A extensão atual declara SDK 14 e versão 0.1.0.
- A coleção deve pertencer ao serviço de publicação **dosya.dev** e ter sido publicada ao menos uma vez. Uma coleção comum, uma de outro serviço ou uma coleção do dosya ainda não publicada não tem URL de galeria utilizável.
- Abrir o link salvo não exige que a chave de API do Lightroom esteja válida naquele momento. O acesso no navegador continua seguindo a senha, a validade e o estado de revogação atuais da galeria.

O repositório verifica a lógica de seleção e URL deste comando com testes Lua, mas não registra um teste concluído dentro do próprio Lightroom. Experimente numa coleção publicada não crítica antes de incluí-lo na lista de conferência de entrega.

## Passos

1. No módulo **Library** do Lightroom Classic, localize **Publish Services → dosya.dev**.
2. Selecione a coleção publicada exata da galeria desejada. Selecionar só uma foto ou um conjunto de coleções superior não atende à verificação da extensão.
3. Escolha **Library → Plug-in Extras → Open dosya gallery**.
4. Considere **Open dosya gallery** bem-sucedido só quando o navegador padrão carregar a URL remota salva nessa coleção.
5. Compare o título e as fotos visíveis da galeria com a coleção selecionada no Lightroom antes de compartilhar a URL do navegador.

Você também pode clicar com o botão direito numa coleção publicada do dosya e usar **Open gallery in browser**. Para uma foto publicada individual, o Lightroom oferece **Show in dosya gallery**. Os dois caminhos usam a URL que o Lightroom fornece para o item publicado.

<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Visão geral da integração Lightroom Classic que representa o serviço de publicação dosya usado pelo comando de abrir galeria." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O comando faz parte da integração de publicação do Lightroom Classic. Ele fica nos menus do Lightroom, não na navegação do app web dosya. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

O Lightroom passa a URL remota existente da coleção selecionada ao sistema operacional, e o navegador padrão abre essa galeria. Isso não exige uma requisição de API para obter um novo link, e o comando não publica fotos pendentes.

## Quando a galeria não abre

- A extensão mostra **Select a dosya.dev published collection in the Publish Services panel first, then publish it at least once.** Selecione a linha da coleção e conclua seu primeiro **Publish**.
- Se nenhuma janela do navegador aparecer, teste outro link web comum pelo Lightroom ou pelo sistema operacional. O comando delega a abertura à API de navegador do Lightroom.
- Se a página disser que o link está indisponível, volte às configurações da coleção. Um link revogado ou expirado precisa ser republicado ou recriado para que a URL salva volte a funcionar.
- Se houver alterações ainda não publicadas, abrir o link mostra a galeria atualmente disponível. Clique em **Publish** separadamente para enviar essas edições.

## Guias relacionados

- [Publique uma galeria](/integrations/lightroom-publish-gallery)
- [Edite opções da galeria](/integrations/lightroom-edit-gallery-options)
