---
{
  "articleId": "hc-share-recipient-download-file",
  "locale": "pt-br",
  "revision": 1,
  "title": "Baixe um arquivo permitido de um compartilhamento",
  "summary": "Conclua as etapas de acesso e use o controle Download exato. Entenda o modo de só visualização, os limites de download e do arquivo compactado e as interrupções de transferência.",
  "category": "sharing",
  "articleSlug": "share-recipient-download-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do comportamento atual no código em 2026-10-14. A implantação em produção não foi verificada. Fontes: apps/api/src/lib/share/access.ts, src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/lib/share/downloads.ts. Correção pontual conferida em 2026-10-23 com src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/share/[token]/unlock.ts e apps/api/src/lib/share/apply-update.ts. Alinhados envio atual do ZIP de conjunto de arquivos e recuperação de erro de rede. Ausência de resposta não comprova que a requisição nunca foi processada. Mudar a senha não redefine o limite independente por token e IP. Data de revisão do artigo completo e capturas mantêm o escopo original. Nenhuma ação de destinatário em produção foi realizada.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "destinatário baixar arquivo compartilhado",
    "acesso de destinatário a link de compartilhamento",
    "ajuda do dosya",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "9d1bcb396bb183aaa934d54842b8c4e7589d45fd6e677e6510429ab6d5e2b7e7"
}
---
Após a liberação do acesso, um item que permite download mostra **Download · size**. Páginas de pasta e conjuntos de vários arquivos oferecem ZIP por **Download all · size** quando as políticas de acesso e download permitem.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-download-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas: concluir verificações de acesso, baixar arquivo ou pasta pela ação disponível, lidar com View only e conferir nome e bytes do arquivo salvo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use só a ação de destinatário oferecida pelo dosya, respeite limites de arquivo compactado e políticas e compare o arquivo local concluído com o item exibido. <a class="workflow-map-full" href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra a URL completa do compartilhamento. Se for privado, verifique o código do email convidado. Se tiver senha, digite a enviada pelo remetente. Não precisa de conta do dosya.
2. Confira o nome, o tamanho e o tipo de arquivo na barra superior. Em uma pasta ou conjunto, abra o item desejado primeiro se precisar de só um arquivo em vez da coleção inteira.
3. Escolha **Download · size** para um item. Para uma pasta ou um conjunto de vários arquivos, **Download all · size** cria um ZIP dos arquivos compartilhados visíveis, com limite de 10.000 entradas e 5 GiB. Abra o item primeiro para baixar só aquele arquivo.
4. Se o painel disser **View only**, a página não oferece download e o destinatário não pode alterar isso. Peça um novo link que permita baixar. Ainda é possível capturar a tela, mas isso não é o arquivo original.
5. Se o dosya disser **This link has reached the number of downloads its sender allowed.**, não continue tentando. O remetente precisa aumentar ou remover o limite no celular, ou fornecer outro link.
6. Espere o navegador terminar o download e compare o nome e o tamanho em bytes do arquivo local com a página. Após interrupção de rede, tente de novo pelo mesmo link enquanto estiver ativo.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Etapa de acesso do destinatário antes que um compartilhamento protegido ou restrito mostre os controles de download." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Conclua primeiro a etapa de acesso mostrada. O painel do destinatário revela então a ação exata de download ou a recusa de só visualização. <a href="/screenshots/password-recipient-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O arquivo permitido ou o ZIP da pasta ou do conjunto chega pela ação de download escolhida. Confira os arquivos salvos. O tamanho total da origem exibido na página não é o tamanho do ZIP comprimido. Recusas por política continuam explícitas.

A recusa de arquivo compactado mostra **Too many files to archive at once (max 10000)** ou **Archive too large (max 5 GiB)**.
**Excluir, revogar, vencer a validade ou restringir a região da origem pode tornar indisponível uma URL antes válida.**

## Guias relacionados

- [Abra um link indisponível](/sharing/unavailable-link)
- [Use a verificação de destinatário](/sharing/share-recipient-verification)
