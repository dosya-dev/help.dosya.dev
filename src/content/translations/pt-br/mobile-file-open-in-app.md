---
{
  "articleId": "hc-mobile-file-open-in-app",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abra um arquivo do dosya em outro app para celular",
  "summary": "Use Compartilhar… para enviar um arquivo do dosya a outro app para celular quando o download for permitido. Entenda o cache local e os limites de bloqueio, rede e compatibilidade.",
  "category": "files",
  "articleSlug": "mobile-file-open-in-app",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14 com apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/files/download.ts, apps/mobile/src/files/byteStore.ts, apps/mobile/src/files/lock.ts e apps/mobile/src/viewer/ViewerMoreSheet.tsx. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "abrir arquivo em outro app no celular",
    "detalhes de operações com arquivos no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "f62bbb16aba40b9f4599ecb710b218e346463746370bacda22806e8d3933eb75"
}
---
O dosya usa o painel de compartilhamento do sistema operacional para abrir um arquivo da nuvem em outro app. O comando exato no visualizador é **Mais** → **Compartilhar…**. Não há um botão **Open in** separado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho para abrir em outro app: arquivo no visualizador, More e Share via, download para o cache do dosya, seletor do sistema e conferência no app escolhido." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho para abrir em outro app: confirme o arquivo, escolha **More** e **Share via…**, aguarde uma cópia local, selecione um app compatível no seletor do sistema e confira o recebimento. <a class="workflow-map-full" href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

Os bytes do arquivo são baixados primeiro para o cache do dosya. Se já houver uma cópia sem restrições da versão atual no cache, o dosya a reutiliza em vez de baixar de novo.

## Etapas

1. Abra o arquivo e confirme nome, tipo, tamanho, prévia e contexto do espaço de trabalho.
2. Se houver bloqueio completo, digite a senha antes de tentar enviar os bytes a outro app.
3. Toque em **Mais** e escolha **Compartilhar…**. Essa ação não aparece quando downloads não são permitidos.
4. Mantenha o dosya disponível enquanto ele busca o arquivo. Um item grande pode demorar mesmo antes de aparecer o seletor do sistema.
5. Selecione um app confiável que aceite o tipo de arquivo no painel de compartilhamento do iOS ou Android.
6. No app que recebeu o arquivo, confira nome e conteúdo antes de editar, enviar ou excluir qualquer cópia de origem.

### Como o acesso funciona

Um arquivo `view_only` permite prévia no dosya, mas não **Compartilhar…**, pois isso criaria uma cópia para download. Um arquivo `full_lock` oculta ações que dependem dos bytes até existir um token de desbloqueio válido. Se o servidor recusar o download ou a rede falhar, o dosya mostra o erro retornado ou **Não foi possível compartilhar.**

O outro app recebe uma cópia local do arquivo, sem acesso contínuo ao espaço de trabalho do dosya. Alterações feitas nele não atualizam o arquivo na nuvem, a menos que o app depois exporte ou envie um substituto.

### Cache e privacidade

Arquivos sem restrições podem permanecer no cache de bytes limitado do dosya para reutilização. Bytes de arquivos apenas para visualização ou bloqueados usam armazenamento temporário, limpo entre sessões. Você pode limpar conteúdo em cache que pode ser reconstruído em **Configurações** → **Armazenamento** sem excluir o arquivo na nuvem.

O seletor do sistema controla quais destinos aparecem. Se o app desejado não aparecer, confirme que está instalado e aceita a extensão ou o tipo MIME do arquivo. O dosya não pode forçar um destino incompatível a se registrar.

## Resultado esperado

O app compatível escolhido recebe o arquivo desejado completo pelo compartilhamento do sistema. O original permanece no dosya, a cópia enviada é independente e arquivos restritos não mostram **Compartilhar…**.

## Guias relacionados

- [Navegue pelos arquivos no celular](/files/mobile-browse-files)
- [Baixe um arquivo pelo celular](/files/mobile-download-file)
