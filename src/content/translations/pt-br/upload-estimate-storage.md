---
{
  "articleId": "hc-upload-estimate-storage",
  "locale": "pt-br",
  "revision": 1,
  "title": "Estimar o armazenamento antes de um envio grande",
  "summary": "Some os bytes dos originais, compare com o espaço livre e considere versões, lixeira, envios simultâneos e limites de armazenamento do espaço de trabalho.",
  "category": "uploading",
  "articleSlug": "upload-estimate-storage",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do código em 2026-10-15. O comportamento em produção não foi testado nesta revisão. Verificado com base em apps/web/src/components/layout/dashboard-sidebar.tsx, apps/web/src/lib/upload-limits.ts, apps/api/src/pages/api/workspaces/[id]/upload-limits.ts, apps/api/src/lib/quota.ts e apps/api/src/lib/upload/measured-quota.ts.",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "estimar armazenamento para envio",
    "preparação e verificação prévia do envio",
    "ajuda do dosya",
    "envio de arquivo"
  ],
  "sourceRevision": 5,
  "sourceHash": "2f70b8a3502aed4652dc16cc742c8cc497f5a1af08eee15f77ad93c82705986b"
}
---
O seletor de espaços de trabalho mostra o espaço disponível com o texto **livres de**, seguido do total de armazenamento. A barra lateral mostra **Armazenamento** usado e total. A verificação prévia do envio também lê a indicação `storage_remaining_bytes`, baseada em uma cota em cache por 60 segundos. Ela serve de aviso, sem garantir que um lote simultâneo caiba.

A verificação definitiva do servidor considera os direitos de uso totais da conta do proprietário entre espaços de trabalho e qualquer limite menor do espaço de trabalho. Arquivos na lixeira consomem armazenamento até a exclusão permanente. Enviar um arquivo com o mesmo nome pode adicionar uma versão mantida em vez de substituir bytes na mesma proporção.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-estimate-storage-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas para estimar armazenamento: bytes dos originais, espaço livre, folga para dados ativos e regra Storage per member para todo o espaço de trabalho." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Some os arquivos de origem, confira o espaço de trabalho de destino e reserve uma folga. Uma recusa por membro corresponde a uma configuração de todo o espaço de trabalho aplicada aos membros. <a class="workflow-map-full" href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. No sistema operacional, selecione os arquivos de origem e anote o tamanho total em bytes. Conte cada arquivo dentro das pastas, não só a entrada da pasta.
2. Abra o seletor de espaços de trabalho do dosya e leia o valor **livres de** do destino. Confirme o nome do espaço de trabalho antes de subtrair valores.
3. Confira o uso/total de **Armazenamento** na barra lateral. Investigue diferenças causadas por outra transferência ativa, outro espaço de trabalho usando os direitos de uso do proprietário ou um limite do espaço de trabalho.
4. Deixe folga para envios em outras abas ou dispositivos e para itens de mesmo nome que se tornarão novas versões. A lixeira continua contando até a exclusão permanente.
5. Abra **Envios**, defina a **Pasta** final e adicione um item pequeno e representativo. Se um lote posterior exceder a indicação atual, o dosya avisa **Talvez nem tudo caiba** e informa aproximadamente quanto excede.
6. Espere a amostra chegar a **Concluído**, atualize o armazenamento exibido, adicione os demais arquivos de origem e acompanhe cada linha enquanto o servidor confere novamente os bytes medidos.

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="Visualização Files do dosya com o medidor Storage de uso/total na barra lateral e o botão Upload em destaque." width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption>A barra lateral de Files mostra o uso de armazenamento do espaço de trabalho antes de a ação <strong>Upload</strong> destacada iniciar uma transferência. <a href="/screenshots/files-upload-2026-10-10.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

O total planejado dos arquivos de origem fica abaixo do espaço livre atual do espaço de trabalho, com folga suficiente para mudanças simultâneas. O envio de teste é concluído na pasta desejada antes de você prosseguir com o lote grande.

Uma recusa iniciada por **You've used ... across all your workspaces** indica que os direitos de uso da conta do proprietário limitam o envio. Esvazie a lixeira ou amplie o armazenamento. **This workspace has a N GB storage limit and this doesn't fit** indica um limite menor do espaço de trabalho. Esvazie a lixeira ali ou peça ao proprietário ou administrador que o aumente. A recusa por membro diz **You've reached your N GB per-member storage limit**. É uma só configuração de **Armazenamento por membro** para todo o espaço de trabalho, aplicada igualmente aos membros. Peça ao proprietário ou administrador que aumente essa configuração.

## Guias relacionados

- [Enviar arquivos e pastas ao dosya](/uploading/files-and-folders)
- [Acompanhar os estados das transferências que dependem do armazenamento disponível](/uploading/progress-and-states)
