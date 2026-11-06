---
{
  "articleId": "hc-mobile-backup-widget-ios",
  "locale": "pt-br",
  "revision": 1,
  "title": "Adicionar o widget de backup do dosya no iPhone",
  "summary": "Adicione o widget de backup no iPhone, escolha um tamanho compatível e entenda os dados atuais e da última execução, a atualização, o tema e a Atividade ao Vivo.",
  "category": "files",
  "articleSlug": "mobile-backup-widget-ios",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/mobile/targets/backup-widget/index.swift, apps/mobile/modules/dosya-backup-status/ios/DosyaBackupStatusModule.swift, apps/mobile/src/backup/statusBridge.ts, apps/mobile/app.config.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "widget de backup no celular iOS",
    "estados e widgets de backup no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "7f3fd9b4919f8994bf21ff14d6f7b583e1e2fe252950340727cfc2ae0ff9b6f8"
}
---
A extensão do dosya para iOS oferece **Backup status** nos tamanhos pequeno e médio do sistema. O mesmo alvo de compilação também oferece uma Atividade ao Vivo para um backup em curso nas versões compatíveis do iOS.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" alt="Fluxo do widget no iPhone com a posição de Backup status, uma execução que define o nome do espaço de trabalho e a conferência no app quando o nome retido e o armazenamento do espaço ativo podem divergir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo do widget no iPhone: adicione **Backup status**, inicie uma execução para definir o nome do espaço de trabalho, confira o espaço ativo no dosya e a Atividade ao Vivo durante a execução. <a class="workflow-map-full" href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

O widget exige uma compilação assinada de produção ou desenvolvimento com o alvo de compilação **BackupWidget** e o App Group compartilhado. Ele não está disponível no Expo Go.

## Passos

1. Mantenha pressionada a Tela de Início do iPhone, escolha **Edit** e **Add Widget** e busque dosya.
2. Selecione **Backup status** e escolha o tamanho pequeno ou médio. As famílias de widgets extragrande e da Tela Bloqueada não estão declaradas.
3. Abra o dosya e entre. O app pode preencher a cópia instantânea compartilhada de imediato, mas o nome do espaço de trabalho fica vazio até começar uma verificação de backup.
4. Inicie um backup pequeno e compare o estado **Backing up** do widget com o progresso no dosya.
5. Confira a Atividade ao Vivo na Tela Bloqueada ou na Dynamic Island quando o iOS 16.2 ou posterior permitir Atividades ao Vivo.
6. Termine a execução, reabra o widget e confira os dados do último backup. Depois, abra o dosya para confirmar o espaço ativo, pois o nome em repouso vem da última verificação.

### Dados nos tamanhos pequeno e médio

O widget pequeno mostra **dosya.dev**, o armazenamento livre dentro do anel, **Backing up** ou **Protected** e o horário da última execução. O médio mostra o nome do espaço de trabalho, a porcentagem usada, **Free**, **Used** e **Progress** com **Speed now**, ou **Last backup** com **Last speed**.

Com 90% do armazenamento usado, o anel e o valor de espaço livre passam à cor de aviso. Dados de armazenamento ou da última execução ausentes aparecem como um traço. O widget usa as paletas clara e escura do tema ativo do dosya e escolhe a que corresponde à aparência do iPhone.

### Atualização e Atividade ao Vivo

O dosya pede ao WidgetKit uma atualização imediata ao mudar a fase, o tema ou o espaço de trabalho ativo, ou ao concluir uma execução. As demais atualizações de progresso se limitam a um a cada 15 segundos. A linha do tempo agenda uma atualização de reserva após 30 minutos. O armazenamento vem da consulta do espaço de trabalho ativo, mas `workspaceName` só é definido no início da verificação e permanece após a execução ficar ociosa. O nome pode estar vazio antes da primeira execução ou desatualizado e divergente do armazenamento após trocar de espaço de trabalho em repouso.

A Atividade ao Vivo só começa quando a execução tem um total de itens maior que zero, é atualizada no máximo a cada 3 segundos, exceto ao mudar de fase, e termina quando a execução se esgota. O iOS pode desativá-la. A ausência dela, por si só, não indica que o backup parou. Confira no app.

## Resultado esperado

O widget da Tela de Início reflete a última cópia instantânea compartilhada, no tamanho e tema escolhidos. O dosya continua sendo a referência para o espaço de trabalho de destino ativo. Numa execução em curso compatível, a Atividade ao Vivo mostra o progresso à parte. Ao concluir, o widget passa ao estado protegido e aos dados da última execução.

## Guias relacionados

- [Acompanhar o backup no celular](/files/mobile-backup-progress)
- [Corrigir o backup em segundo plano pausado](/troubleshooting/mobile-background-backup)
