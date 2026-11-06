---
{
  "articleId": "hc-lightroom-export-create-gallery",
  "locale": "pt-br",
  "revision": 1,
  "title": "Crie uma galeria de clientes ao exportar do Lightroom",
  "summary": "Crie uma galeria de clientes ao exportar do Lightroom. Entenda a pasta com data e as regras de conflito. Valide o link exibido ao terminar o envio.",
  "category": "integrations",
  "articleSlug": "lightroom-export-create-gallery",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/README.md em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "Lightroom criar galeria ao exportar",
    "Lightroom exportação e arquivamento",
    "ajuda do dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "672776fbe7ff20b4d83b33838baf3746dfd2789bfd0cc1391a287c6f8055aa95"
}
---
O serviço comum de exportação **dosya.dev** pode criar uma galeria avulsa de clientes sem uma coleção publicada. Com o destino padrão, envia para `Lightroom Exports/<date>/<title>` e retorna o link público no final.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" alt="Mapa do fluxo de trabalho em quatro etapas para criar uma galeria ao exportar do Lightroom: escolha o serviço dosya.dev e confira o espaço de trabalho de destino. Ative Create a client gallery e informe um título distinto. Exporte as fotos renderizadas e permita sufixos para conflitos de pastas. Abra Your dosya link e confira o título e a contagem completa de fotos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Choose the dosya.dev export service, verify the target workspace.” e termina com “Open Your dosya link, verify title and complete photo count.” <a class="workflow-map-full" href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra a caixa de diálogo Export do Lightroom e selecione o serviço **dosya.dev**. Confirme que a seção da conta indica o espaço de trabalho desejado.
2. Mantenha **Upload to folder** como `Lightroom Exports/<date>` ou informe outro caminho. O token `<date>` é substituído pela data atual no formato `YYYY-MM-DD`.
3. Ative **Create a client gallery from this export, titled:** e informe o título para o cliente. Se ficar vazio, será `Gallery YYYY-MM-DD`.
4. Confira a renderização JPEG e defina **Uploads at once** de 1 a 4. A criação da galeria ativa seleções dos clientes e downloads em tamanho original por padrão.
5. Selecione **Export** e mantenha o Lightroom aberto durante a renderização e o envio. Se a pasta padrão com o título já servir a outra galeria, o dosya tenta os sufixos de `(2)` a `(5)`.
6. Leia **Your dosya link**, abra-o em modo privado e confira o título, a quantidade e a ordem das fotos e o comportamento dos downloads antes de entregá-lo ao cliente.

**Limite de conflitos.** A exportação de uma galeria tenta no máximo cinco pastas candidatas. Se o conflito `folder_in_use` persistir após essas tentativas, a criação é interrompida. Escolha um título ou um destino diferente e exporte de novo.

**Conferência dos resultados.** Uma execução com problemas informa `Uploaded N, failed N, not attempted N.` Três falhas de rede consecutivas interrompem o trabalho restante. Confira o link exibido e a pasta na nuvem antes de presumir que toda a seleção chegou.

## Resultado esperado

O dosya cria uma galeria na pasta definida para a exportação. O Lightroom envia as fotos renderizadas e a caixa de diálogo final fornece um link para o cliente que abre essa galeria.

## Guias relacionados

- [Configure a publicação no Lightroom](/integrations/lightroom-configure-publish-service)
- [Retome um envio interrompido](/uploading/progress-and-states)
