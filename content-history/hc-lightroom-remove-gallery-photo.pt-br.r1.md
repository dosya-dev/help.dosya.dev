---
{
  "articleId": "hc-lightroom-remove-gallery-photo",
  "locale": "pt-br",
  "revision": 1,
  "title": "Remova uma foto de uma galeria do Lightroom",
  "summary": "Remova uma foto publicada, escolha se o arquivo fica na pasta ou vai para a lixeira recuperável e confira se os clientes não veem mais esse item na galeria.",
  "category": "integrations",
  "articleSlug": "lightroom-remove-gallery-photo",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente no código-fonte em 2026-10-14 em apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/tests/delete_sort_test.lua e apps/api/src/pages/api/galleries/[id]/items/remove.ts. Nenhuma instalação do Lightroom nem galeria de produção foi alterada. Conferência pontual do código em 2026-10-23: apps/web/src/components/files-sidebar.tsx usa common.label.deleted no filtro de arquivos recuperáveis na nuvem. Foi corrigido só o controle citado do proprietário, de Trash para Deleted. O comportamento genérico da lixeira e os controles em inglês da extensão Lightroom não mudaram. Nenhuma alteração em produção foi realizada.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "remover foto de galeria do Lightroom",
    "ciclo de vida de galeria do Lightroom",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "5e8e8691c62324c69e90d43e9ea089c006d7941282d7e58b22ce54c8c707c2af"
}
---
Remover uma foto de uma coleção publicada primeiro retira seu registro da galeria dos clientes. A configuração **When a photo is removed:** do serviço decide se o arquivo no dosya fica na pasta da galeria ou vai para a lixeira recuperável. Nenhuma opção o exclui permanentemente.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho em quatro passos para abrir a coleção publicada, remover sua foto, testar a galeria sem login e localizar o arquivo mantido ou enviado à lixeira." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho em quatro passos para abrir a coleção publicada, remover sua foto, testar a galeria sem login e localizar o arquivo mantido ou enviado à lixeira. <a class="workflow-map-full" href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14-dark.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Abra o módulo **Library** do Lightroom Classic e selecione a coleção publicada em **Publish Services → dosya.dev**.
2. Abra as configurações desse serviço e leia **When a photo is removed:** antes de alterar a coleção. **Hide it from the gallery (keep the file)** é o padrão. **Hide it and move the file to dosya trash** acrescenta uma requisição para a lixeira.
3. Selecione a foto publicada pretendida e remova essa foto desta coleção. O Lightroom deixa a remoção pendente para publicação.
4. Escolha **Publish** na coleção. Se a remoção do item falhar com erro diferente de não encontrado, a extensão mantém a remoção pendente, sem informar sucesso.
5. Abra o link num navegador sem login e confirme que a foto não aparece. As seleções desse item também são removidas quando o servidor retira seu registro.
6. Confira **Arquivos** ou **Excluídos** no dosya conforme a configuração salva. Uma falha ao enviar à lixeira ainda pode deixar a foto oculta dos clientes e gera um aviso de que o arquivo ficou na pasta da galeria.

A requisição de remoção da galeria aceita no máximo 1.000 IDs de arquivo por vez. A extensão confirma cada remoção bem-sucedida no Lightroom antes de tentar mover o arquivo para a lixeira, se essa opção tiver sido escolhida. Assim, uma falha nessa etapa não registra a foto de novo na próxima publicação.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referência de “Remova uma foto de uma galeria do Lightroom”: cartão de título da integração Lightroom Classic com uma ilustração da abertura de uma câmera." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Remova uma foto de uma galeria do Lightroom”: cartão de título da integração Lightroom Classic com uma ilustração da abertura de uma câmera. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

A foto escolhida desaparece da galeria pública. Com a opção padrão, o arquivo no dosya continua disponível na pasta da galeria. Com a opção de lixeira, ele vai para a lixeira recuperável, a menos que a extensão informe falha ao mover. Não há exclusão permanente neste fluxo de trabalho.

Se a extensão informar **photos were removed from the gallery but their files could not be moved to the dosya trash**, não publique repetidamente. Confira a remoção para os clientes e resolva o erro de permissão, bloqueio, armazenamento ou conexão indicado antes de mover o arquivo separadamente.

## Guias relacionados

- [Publique uma galeria](/integrations/lightroom-publish-gallery)
- [Edite opções da galeria](/integrations/lightroom-edit-gallery-options)
