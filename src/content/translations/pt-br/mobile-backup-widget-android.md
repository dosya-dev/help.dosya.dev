---
{
  "articleId": "hc-mobile-backup-widget-android",
  "locale": "pt-br",
  "revision": 1,
  "title": "Adicionar o widget de backup do dosya no Android",
  "summary": "Adicione o widget de backup à tela inicial do Android e entenda os tamanhos pequeno e médio, a atualização, o estado desatualizado, o aviso de armazenamento e a ação ao tocar nele.",
  "category": "files",
  "articleSlug": "mobile-backup-widget-android",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/mobile/modules/dosya-backup-status/android/src/main/AndroidManifest.xml, apps/mobile/modules/dosya-backup-status/android/src/main/res/xml/backup_widget_info.xml, apps/mobile/modules/dosya-backup-status/android/src/main/java/dev/dosya/backupstatus/BackupWidgetProvider.kt, apps/mobile/modules/dosya-backup-status/android/src/main/java/dev/dosya/backupstatus/WidgetRenderer.kt, apps/mobile/src/backup/statusBridge.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "widget de backup no celular Android",
    "estados e widgets de backup no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "44764af822b2b9e05f5ea6dbf08a6ddc227db2724a17ed26d526a48af9f586c4"
}
---
O widget da tela inicial do Android é registrado como **dosya backup** e permite redimensionamento horizontal ou vertical. O renderizador escolhe o tamanho médio com largura mínima informada de 180 dp ou mais. Em espaços mais estreitos, usa o tamanho pequeno.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" alt="Fluxo do widget no Android com dosya backup no seletor, tamanho pequeno ou médio, uma execução que define o nome do espaço de trabalho e a conferência no app quando nome e armazenamento podem divergir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo do widget no Android: posicione **dosya backup**, inicie uma execução para definir o nome do espaço de trabalho, compare os dados dos tamanhos pequeno e médio e confira o espaço atual no app. <a class="workflow-map-full" href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Este é um widget nativo do Android. Ele só está disponível numa compilação de produção ou dev-client com o módulo `dosya-backup-status`. O Expo Go não pode carregar esse módulo nativo.

## Passos

1. Mantenha pressionada uma área vazia da tela inicial do Android e abra o seletor **Widgets** do launcher.
2. Encontre **dosya backup** em dosya e arraste-o para a tela inicial.
3. Redimensione para um cartão pequeno ou uma largura de pelo menos 180 dp para o layout médio de dados.
4. Abra o dosya e entre. O app pode publicar uma cópia instantânea de imediato, mas o nome do espaço de trabalho fica vazio até começar uma verificação de backup.
5. Inicie um backup pequeno. Compare **Backing up**, o progresso e a velocidade atual com a tela de backup.
6. Toque no widget para abrir o dosya e confira ali o espaço de trabalho ativo e a transferência. Não confirme o destino só pelo nome no widget.

### O que cada tamanho mostra

O cartão pequeno mostra **dosya.dev**, um anel de armazenamento, **Backing up** ou **Protected** e o horário da última execução, quando existe. O médio acrescenta o nome do espaço de trabalho, **Free**, **Used** e, durante a execução, **Progress** com **Speed now** ou, em repouso, **Last backup** com **Last speed**.

O anel de armazenamento passa à cor de aviso com 90% de uso. Sem dados de armazenamento, aparece um traço em vez de uma porcentagem inventada. Se não houver cópia instantânea, o widget mostra **Open dosya to see your backup**.

### Atualização e dados desatualizados

Mudanças de fase, de espaço de trabalho ativo, de tema e a conclusão de uma execução são enviadas de imediato. As cópias instantâneas comuns de progresso se limitam a uma a cada 15 segundos. Trocar de espaço de trabalho muda a consulta de armazenamento, mas não define `workspaceName`. Esse nome só é gravado no início de uma verificação e permanece após a execução voltar ao repouso. Antes da primeira execução, pode estar vazio. Após trocar de espaço em repouso, pode ficar desatualizado ou divergir do armazenamento do novo espaço ativo. O Android também considera desatualizada uma cópia instantânea fora do repouso com mais de 3.600 segundos e a exibe como **Protected**, sem afirmar que uma transferência de uma hora atrás ainda está em curso.

O widget acompanha o modo claro ou escuro do celular com as duas paletas do tema ativo do dosya. Tocar em qualquer ponto do cartão abre o app. O widget não tem botão para pausar nem tentar de novo.

## Resultado esperado

O widget posicionado mostra a última cópia instantânea de backup publicada, o armazenamento do espaço de trabalho ativo e os dados atuais ou da última execução. Confirme o destino no dosya sempre que o nome exibido estiver vazio ou diferir do espaço ativo. O widget é atualizado após eventos relevantes do app, muda de tema com o sistema e abre o dosya ao toque.

## Guias relacionados

- [Acompanhar o backup no celular](/files/mobile-backup-progress)
- [Corrigir o backup em segundo plano pausado](/troubleshooting/mobile-background-backup)
