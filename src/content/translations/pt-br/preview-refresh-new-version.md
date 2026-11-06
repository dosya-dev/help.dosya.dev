---
{
  "articleId": "hc-preview-refresh-new-version",
  "locale": "pt-br",
  "revision": 1,
  "title": "Atualizar a prévia após substituir um arquivo",
  "summary": "Atualize a prévia após enviar um arquivo com o mesmo nome, escolha a linha Atual e evite confundir uma versão antiga selecionada de propósito com conteúdo desatualizado.",
  "category": "files",
  "articleSlug": "preview-refresh-new-version",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14 em apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/web/src/lib/file-url.ts, apps/api/src/pages/api/files/[id]/versions.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-preview-files",
    "hc-preview-unsupported-download"
  ],
  "keywords": [
    "atualizar prévia de nova versão",
    "detalhes da solução de problemas de prévia de arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "dc2917eb1629e4751827672f0c52111e4788e905f323396f1c1d6b872c31c086"
}
---
Enviar outro arquivo com o mesmo nome cria uma nova versão no registro existente. O visualizador carrega primeiro as versões mais recentes e marca a linha mais recente como **Atual**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho da prévia de nova versão: atualizar Files, reabrir a linha canônica, selecionar a versão Latest e conferir o conteúdo alterado e número da versão." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho da prévia de nova versão: atualize a lista Files, reabra a linha canônica, selecione a versão Latest e confira o conteúdo alterado e número da versão. <a class="workflow-map-full" href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

As URLs de prévia de bytes brutos e PDF incluem a versão escolhida. Se clicar de propósito em uma versão antiga na aba **Versões**, fechar e reabrir o visualizador é a forma mais clara de voltar ao estado mais recente após atualizar a lista.

## Passos

1. Termine de substituir o arquivo, aguarde o envio ser concluído e só atualize a prévia quando a nova versão existir.
2. Feche o visualizador aberto para não confundir a versão selecionada nele com a lista atualizada.
3. Atualize a lista de Arquivos usando **Atualizar** no menu da área vazia ou recarregue a página. Reabra a mesma linha canônica do arquivo.
4. Abra **Versões** e selecione a primeira linha com o selo **Atual**.
5. Confirme o número da versão, o horário de envio, o tamanho e uma alteração conhecida no conteúdo na prévia.
6. Se o conteúdo antigo continuar, confira se o envio criou uma versão deste arquivo, em vez de um arquivo separado com nome de conflito. Depois, atualize mais uma vez.

Escolher **Restaurar** em uma linha antiga é uma ação de gravação: faz do conteúdo antigo o conteúdo atual e não serve como atualização inofensiva. Só selecionar uma versão antiga é uma ação de leitura. Prévias atuais em cache usam o arquivo e a versão como chave. Uma versão incrementada corretamente recebe outra URL de origem.

## Resultado esperado

O visualizador reaberto mostra a linha marcada como Atual e seu novo conteúdo. Versões antigas continuam selecionáveis. Não é preciso restaurar nem enviar de novo só para atualizar a prévia.

## Guias relacionados

- [Ver prévias de arquivos](/files/preview-files)
- [Lidar com prévias incompatíveis](/files/preview-unsupported-download)
