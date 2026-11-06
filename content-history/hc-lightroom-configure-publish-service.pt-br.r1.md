---
{
  "articleId": "hc-lightroom-configure-publish-service",
  "locale": "pt-br",
  "revision": 1,
  "title": "Configure o serviço de publicação do dosya no Lightroom",
  "summary": "Antes de publicar uma galeria, configure o serviço do dosya com os controles exatos de geração das imagens, destino, remoção, seleção e envios simultâneos.",
  "category": "integrations",
  "articleSlug": "lightroom-configure-publish-service",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua e apps/lightroom/README.md em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "configurar serviço de publicação no Lightroom",
    "publicar galerias do Lightroom",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "6e55173f9fc61a5aca3dc6a95acbe1c849176548c2cf79b18f21442506b086be"
}
---
O serviço **dosya.dev** no Lightroom Classic controla os JPEGs gerados e como as coleções são organizadas no dosya. Os padrões favorecem galerias web, mas as escolhas de remoção e de seleção de fotos pelos clientes têm efeitos duradouros. Revise antes da primeira publicação.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" alt="Mapa do fluxo de trabalho em quatro passos para configurar o serviço de publicação dosya no Lightroom: abra dosya.dev e confira usuário e espaço de trabalho. Escolha a política de remoção: manter o arquivo ou mover para a lixeira do dosya. Defina Uploads at once de 1 a 4, com padrão 3. Salve as configurações de saída JPEG e confira qualidade 85 e lado maior 2.560." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Abra o serviço de publicação dosya.dev e confira seu usuário e espaço de trabalho.” e termina com “Salve as configurações de saída JPEG e confira qualidade 85 e lado maior 2.560.” <a class="workflow-map-full" href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14-dark.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Abra o Publishing Manager do Lightroom Classic, adicione ou edite o serviço de publicação **dosya.dev** e confira se a linha da conta mostra o usuário e o espaço de trabalho pretendidos.
2. Em **dosya options**, defina **Folder in dosya**. A raiz padrão é `Lightroom`. Cada coleção publicada vira uma subpasta, e conjuntos de coleções adicionam segmentos de pastas superiores ao caminho.
3. Em **When a photo is removed**, escolha **Hide it from the gallery (keep the file)** ou **Hide it and move the file to dosya trash**. Nenhuma opção exclui o arquivo permanentemente.
4. Decida se a sincronização deve **Set the Pick flag** ou **Set color label**. As cores disponíveis são Red, Yellow, Green, Blue e Purple.
5. Defina **Uploads at once** de 1 a 4. O padrão é 3. Reduza esse valor em conexões lentas ou instáveis para diagnosticar falhas de transferência, em vez de mudar a qualidade da imagem.
6. Revise as configurações de saída do Lightroom e salve. Os padrões iniciais são JPEG com qualidade 85, sRGB, lado maior de 2.560 pixels, sem ampliar, metadados só de direitos autorais e localização removida.

**Saída compatível.** O serviço de publicação aceita JPEG em sRGB e não publica vídeos. Exige Lightroom Classic 10 ou mais recente. O aplicativo Lightroom na nuvem não carrega esta extensão.

**Escopo da credencial.** Conectar cria uma chave de API de acesso total fixada no espaço de trabalho escolhido. O membro que aprova precisa ter participação sem restrição e permissão para enviar arquivos, criar pastas e criar links de compartilhamento.

## Resultado esperado

O serviço fica em Publish Services com a raiz no dosya, a política de remoção, as marcações de seleção, os envios simultâneos e as configurações de geração de imagens prontos para fotos novas ou alteradas.

## Guias relacionados

- [Conecte um catálogo do Lightroom](/integrations/lightroom-connect-catalog)
- [Crie um link de compartilhamento](/sharing/create-link)
