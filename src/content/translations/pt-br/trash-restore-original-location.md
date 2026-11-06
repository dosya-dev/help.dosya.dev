---
{
  "articleId": "hc-trash-restore-original-location",
  "locale": "pt-br",
  "revision": 1,
  "title": "Restaurar um item no local original",
  "summary": "Restaure arquivos e pastas na pasta superior registrada. Entenda o retorno à raiz do espaço de trabalho e resolva o caso em que a pasta de um arquivo ainda está na lixeira.",
  "category": "files",
  "articleSlug": "trash-restore-original-location",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts e apps/api/src/lib/files/purge.ts em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "restaurar da lixeira no local original",
    "retenção e limpeza de itens excluídos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "27b3742cf1c36e9064f781c08d81febe734fe2491e450e7d53f36b9285d58f59"
}
---
A restauração normalmente reativa um item na pasta superior registrada. As pastas podem voltar à raiz do espaço de trabalho quando a pasta superior anterior já não está ativa. Arquivos individuais não usam essa alternativa.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-restore-original-location-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" alt="Mapa de quatro passos adaptado ao tema: selecionar um item excluído, restaurar, ler o aviso de retorno à raiz e conferir o destino ativo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O fluxo de trabalho de restauração mostra as diferentes regras de destino para arquivos e pastas. <a class="workflow-map-full" href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Abra **Excluídos** e identifique a raiz correta na lixeira. Um item incluído na exclusão de uma pasta é restaurado por meio dela, não como uma raiz separada.
2. Escolha **Restaurar** em uma linha ou selecione várias raízes e use **Restaurar** na ação em lote.
3. Para um arquivo, aguarde **Restaurado — Restauração concluída: “[nome]”.** Se a pasta superior ainda estiver excluída, restaure-a primeiro. O endpoint do arquivo retorna 409 em vez de criar um registro ativo invisível.
4. Para uma pasta, leia o resultado com atenção. Se a pasta superior original não estiver ativa, o dosya restaura a pasta em **Raiz (nível superior)** e informa explicitamente que a pasta original também está na lixeira.
5. Acesse o destino informado. Um conflito de nomes de pasta pode gerar um nome disponível com numeração. Use o nome exibido na mensagem.
6. Atualize uma vez se a lista em cache ainda não mudou. Depois, confira se o item abre e não aparece mais como uma entrada no nível principal de Excluídos.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Tela Deleted com arquivos e pastas recuperáveis abaixo do aviso de retenção de armazenamento." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A restauração começa na linha de Deleted, mas o resultado pode indicar a raiz do espaço de trabalho ou um nome de pasta ajustado para resolver um conflito. <a href="/screenshots/deleted-items-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Armazenamento e tempo.** Restaurar não acrescenta bytes contabilizados, pois a exclusão recuperável nunca os liberou. A interface desativa a restauração da linha enquanto a requisição está em andamento, evitando tentativas sobrepostas que poderiam corromper a contagem.

## Resultado esperado

O item volta a ficar ativo na pasta superior registrada, quando possível. Uma pasta cuja pasta superior está indisponível aparece na raiz do espaço de trabalho com um aviso explícito. Um arquivo aguarda a restauração da pasta superior excluída.

## Guias relacionados

- [Conferir itens recuperáveis em Excluídos](/files/review-deleted-items)
- [Usar o fluxo de trabalho padrão de restauração](/files/restore-deleted)
