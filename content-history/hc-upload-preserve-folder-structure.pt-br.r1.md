---
{
  "articleId": "hc-upload-preserve-folder-structure",
  "locale": "pt-br",
  "revision": 1,
  "title": "Preservar a estrutura de pastas durante um envio",
  "summary": "Use Escolher pasta ou solte uma pasta. Deixe o dosya recriar as pastas superiores primeiro e confira as subárvores ignoradas, sem aceitar um envio que elimine a hierarquia.",
  "category": "uploading",
  "articleSlug": "upload-preserve-folder-structure",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do código em 2026-10-15. O comportamento em produção não foi testado nesta revisão. Verificado com base em apps/web/src/pages/uploads.tsx, apps/web/src/lib/upload-drop.ts, apps/web/src/lib/dropped-entries.ts, apps/web/src/lib/folder-upload.ts e apps/api/src/pages/api/folders/index.ts.",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "preservar estrutura de pastas no envio",
    "preparação e verificação prévia do envio",
    "ajuda do dosya",
    "envio de arquivo"
  ],
  "sourceRevision": 5,
  "sourceHash": "e4bb39c624cea4ceb963010f513774cff38bdfb13a9821f8025a274614e9c674"
}
---
Use **Escolher pasta** ou arraste uma pasta para **Solte arquivos ou pastas aqui para enviar**. O navegador fornece o caminho relativo de cada arquivo. O dosya cria as pastas superiores antes das filhas e envia cada arquivo à pasta correspondente. Selecionar arquivos avulsos não inclui a árvore.

Ao adicionar uma pasta, são aceitos os primeiros 2.000 arquivos. Arrastar e soltar uma pasta pode preservar pastas vazias pela FileSystem Entry API. **Escolher pasta** recria pastas só pelos caminhos relativos dos arquivos. Pastas totalmente vazias ficam ausentes. As entradas `.DS_Store`, `Thumbs.db`, `desktop.ini` e AppleDouble `._` são ignoradas. Você precisa de `access_upload`, `upload_files` e `create_folders`. Sem permissão para criar pastas, o dosya deixa de fora os arquivos das subárvores afetadas em vez de colocá-los diretamente no destino sem a hierarquia.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" alt="Mapa de envio de pastas em quatro etapas: destino, Select folder ou arrastar e soltar para manter pastas vazias, conferência de linhas aninhadas e comparação dos caminhos finais." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use <strong>Select folder</strong> para caminhos que contêm arquivos ou arraste e solte se precisar manter pastas totalmente vazias. Depois, confira as linhas aninhadas e os caminhos resultantes. <a class="workflow-map-full" href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Abra **Envios** e use **Pasta** em **Opções de envio** para escolher a pasta que deve conter a pasta de nível superior enviada.
2. Escolha **Escolher pasta** para recriar pastas representadas pelos caminhos dos arquivos. Arraste e solte a pasta se também precisar preservar pastas totalmente vazias. Não use **Escolher arquivos** se precisar de caminhos relativos.
3. Autorize o acesso à pasta no aviso do navegador. Mantenha a aba aberta enquanto o dosya informa **Recriando N pastas. O envio começa em seguida.**
4. Expanda a **Fila de envios** para conferir linhas de pastas aninhadas, contagens de arquivos, bytes totais e falhas. Árvores com mais de 50 linhas visíveis abrem só o nível superior inicialmente.
5. Se o dosya informar **Não foi possível criar algumas pastas.**, anote as contagens de pastas com falha e arquivos deixados de fora. Corrija o problema indicado de permissão, bloqueio ou nome e tente enviar essa subárvore novamente.
6. Quando cada arquivo esperado mostrar **Concluído**, escolha **Abrir local de destino** em linhas representativas e compare os caminhos de pastas superiores e filhas com a árvore de origem.

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="Visualização Files do dosya com a pasta Client delivery e a ação Upload destacada antes de escolher uma árvore de pastas." width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption>Abra o local desejado em Files antes de iniciar o envio de pastas, para que a árvore recriada tenha a pasta superior correta. <a href="/screenshots/files-upload-2026-10-10.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

O destino escolhido contém a hierarquia que o método de envio permite preservar. Os arquivos aceitos seguem seus caminhos relativos. Pastas vazias só são mantidas quando o navegador as fornece ao arrastar e soltar a pasta. Os arquivos de origem no dispositivo não são movidos nem excluídos.

O aviso **Muitos arquivos de uma só vez.** indica que só os primeiros 2.000 entraram na fila. O aviso informa quantos ficaram de fora, e eles devem ser adicionados separadamente. **You don't have permission to create folders** exige que um proprietário ou administrador altere a função. A falha em uma pasta superior provoca falha nas descendentes, cujos arquivos ficam fora da fila. Isso evita que a árvore perca sua hierarquia sem aviso.

## Guias relacionados

- [Enviar arquivos e pastas ao dosya](/uploading/files-and-folders)
- [Acompanhar linhas de pastas aninhadas na fila de envios](/uploading/progress-and-states)
