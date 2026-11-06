---
{
  "articleId": "hc-map-missing-photo",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva uma foto ausente do mapa",
  "summary": "Diagnostique uma foto ausente do mapa: confira verificação, metadados GPS, origem do envio aproximada, filtros, bloqueios, ocultação, exclusão e atualização.",
  "category": "files",
  "articleSlug": "map-missing-photo",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14 com base em apps/api/src/pages/api/map/pins.ts, apps/api/src/lib/location/origin.ts, apps/web/src/pages/map.tsx e apps/mobile/app/map.tsx. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "foto ausente do mapa",
    "fluxos do mapa de fotos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "6b33bff0043e58d52091aba6ae4224ccf8103761074db095aeffb4479b839709"
}
---
Uma foto só aparece no mapa se o dosya tiver localização válida e o visualizador atual puder receber seu marcador. Confira metadados, processamento, visibilidade e filtros, nessa ordem.

<figure class="help-screenshot"><a href="/screenshots/map-missing-photo-help-workflow-2026-10-14.webp"><img src="/screenshots/map-missing-photo-help-workflow-2026-10-14.webp" alt="Fluxo em quatro etapas no tema escuro: Map, detalhes da foto, confirmação dos metadados e atualização para achar uma foto ausente." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Os cartões guiam do Map ativo aos detalhes do item, confirmação dos metadados de localização e visualização reaberta após processar. <a href="/screenshots/map-missing-photo-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**De onde vem um marcador**

O dosya usa coordenadas EXIF GPS incorporadas na imagem ou a origem aproximada registrada no envio. Essa origem pode apontar para um gateway ou uma VPN, em vez de onde a foto foi tirada. Se o registro de origem do envio estava desativado e o arquivo não tem EXIF GPS, o dosya não tem localização para criar um marcador.

## Etapas

1. Ache a foto exata em **Arquivos** e confirme que não está na lixeira. Anote nome, pasta, horário do envio, bloqueio e se o membro atual pode abri-la.
2. Abra **Mapa** no navegador. Se o cabeçalho mostrar **scanning…**, aguarde a verificação terminar e atualize. Uma imagem recém-processada pode não estar na resposta já exibida.
3. Limpe filtros de pasta, **De** e **Até**. Confira **Mostrar locais aproximados** à parte, pois **Limpar** não muda essa opção.
4. Se a foto veio de uma câmera, examine os metadados GPS no original. Uma cópia redimensionada, exportada ou sem dados privados pode ter perdido coordenadas EXIF mesmo que a origem as mantenha.
5. Confira o acesso como o membro afetado. Arquivos excluídos, ocultos e bloqueados são omitidos. O limite da pasta atribuída pode excluir uma pasta antes de aplicar filtros.


**Entenda a tela vazia**

**Sem fotos com localização** indica que não há marcador visível nem verificação pendente. **Ainda não há arquivos ou pastas com localização** junto de **Procurando locais nos seus arquivos…** indica processamento pendente. **Sem marcadores** com a mensagem de locais aproximados indica que a opção oculta todos os resultados atuais.

O mapa no celular não tem o painel de pasta e data do navegador e pode reutilizar a resposta por até cinco minutos. Reabra após a verificação no servidor ou confira antes no navegador. Mostrar localização não reescreve a foto. Desativar marcadores aproximados só muda a visualização atual.

## Resultado esperado

A foto aparece após o processamento se tiver EXIF GPS ou origem do envio permitida, passar pelos filtros ativos e estiver visível e desbloqueada para o membro.

## Guias relacionados

- [Explore arquivos no mapa](/files/file-map)
- [Visualize arquivos](/files/preview-files)
