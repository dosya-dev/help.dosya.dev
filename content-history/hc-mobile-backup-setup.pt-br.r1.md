---
{
  "articleId": "hc-mobile-backup-setup",
  "locale": "pt-br",
  "revision": 1,
  "title": "Configurar o backup automático de fotos no celular",
  "summary": "Permita o acesso às fotos, escolha o período inicial da biblioteca, inicie o backup automático e confira se as cópias em resolução máxima chegam ao espaço de trabalho correto.",
  "category": "files",
  "articleSlug": "mobile-photo-backup",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com apps/mobile/src/onboarding/OnboardingFlow.tsx e steps/PhotoAccessStep.tsx, ChooseStep.tsx, FirstBackupStep.tsx, além de backup/orchestrator.ts e folders.ts. A produção não foi usada como evidência. A implantação segue pendente. Rótulo conferido em 2026-10-23: apps/mobile/src/backup/ui/CoverageRing.tsx usa common.action.startBackup (Start backup) para a ação manual de iniciar. Comportamento inalterado.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings",
    "hc-storage-usage",
    "hc-mobile-backup-albums",
    "hc-mobile-backup-attention"
  ],
  "keywords": [
    "backup automático de fotos",
    "backup do celular",
    "backup de fotos da câmera",
    "armazenamento em nuvem",
    "backup de arquivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "f75c4750042baa00b46ef7abc035aed6b9c3cc9b05529777463d325d5e379556"
}
---
A configuração inicial ativa o backup automático e tenta imediatamente uma transferência em resolução máxima. Você precisa de acesso à biblioteca de fotos, armazenamento no espaço de trabalho e uma função com permissão para enviar arquivos e criar pastas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-photo-backup-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" alt="Sequência do primeiro backup no celular: seleção do espaço de trabalho, permissão de fotos e envio inicial à nuvem." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Crie ou selecione o espaço de trabalho, autorize a biblioteca, escolha o conteúdo e acompanhe a primeira execução do backup. <a class="workflow-map-full" href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Entre no app para celular. Se a conta não tiver espaço de trabalho, use **Dê um nome ao primeiro espaço**, escolha o **Local** de armazenamento e pressione **Continuar**. O local desse espaço de trabalho é escolhido uma só vez.
2. Em **Ativar backup de fotos**, pressione **Continuar**. A próxima caixa de diálogo é a solicitação real de permissão do iOS ou Android. O dosya copia os originais em resolução máxima, sem redimensioná-los para o backup.
3. Conceda **Full Access** para cobrir toda a biblioteca. O acesso limitado do iOS e a seleção de fotos do Android são aceitos, mas só os itens disponibilizados pelo sistema podem ser examinados.
4. Em **Escolha o conteúdo do backup**, ative **Fotos**, **Vídeos** ou ambos. Escolha **Sempre**, **12 meses** ou **Desde hoje**. A tela estima itens e bytes selecionados e avisa **Isso excede seu plano** se a estimativa exceder o total do espaço de trabalho.
5. Pressione **Iniciar backup**. A configuração ativa o uso exclusivo de Wi-Fi, desativa a exigência de carregador, aplica a seleção padrão de pastas da plataforma, ativa o backup automático e inicia a primeira execução.
6. Mantenha a tela visível até que **Backup em curso** mostre progresso ou a execução termine. Pressione **Fechar** quando quiser usar o restante do app. A aba **Backup** continua disponível para acompanhar e tentar novamente.
7. Abra **Arquivos** no mesmo espaço de trabalho e siga `Mobile Backup/<device name>/Camera Roll/YYYY/MM`. O ano e o mês usam a data de captura do item no fuso horário local do celular.

Em uma configuração nova do Android, o dosya tenta selecionar pastas que reconheça como Camera ou DCIM. Se não identificar uma com segurança, inclui todas as pastas e pede depois que você confira a escolha. O iPhone começa com toda a biblioteca acessível, pois os álbuns se sobrepõem e alguns itens não pertencem a nenhum álbum.

Se a permissão for negada, o app mostra **Acesso a fotos desativado**. Use **Abrir ajustes** ou siga `Settings → dosya.dev → Photos → Full Access` no iPhone e `Settings → Apps → dosya.dev → Permissions → Photos and videos` no Android. **Continuar sem backup** mantém disponíveis o envio, a navegação, o compartilhamento e o Vault, mas o backup automático de fotos não pode funcionar.

O trabalho automático depende do agendamento do sistema. O dosya pede intervalo mínimo de 15 minutos, mas Android WorkManager e iOS BGTaskScheduler decidem quando iniciar. Com o app ativo, eventos de mídia nova aguardam cerca de 2 segundos para serem agrupados. As tarefas em segundo plano do iOS reservam cerca de 120 segundos para preparar os arquivos. O backup de bibliotecas grandes continua nas próximas oportunidades.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Cartões de instalação no iPhone e Android do app dosya necessário para configurar o backup automático de fotos." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Use a versão do app para a sua plataforma, pois permissões e execução em segundo plano diferem entre iOS e Android. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

**Backup automático ativo** aparece após salvar as configurações, e os originais elegíveis começam a ser copiados para o espaço de trabalho selecionado. Os arquivos do dispositivo ficam intactos, a menos que você ative **Excluir originais após o backup** depois e aceite a solicitação de exclusão do sistema operacional.

Se a primeira execução mostrar **Falha ao iniciar backup**, conclua a configuração com **Fechar**, corrija acesso, armazenamento, participação no espaço ou permissões da função e use **Iniciar backup** na aba **Backup**. O mecanismo guarda impressões digitais por espaço de trabalho. Assim, uma execução posterior pode vincular um item já enviado sem enviar seus bytes outra vez.

## Guias relacionados

- [Permitir acesso à biblioteca do celular](/account/mobile-permissions)
- [Ajustar o comportamento futuro do backup](/files/mobile-backup-settings)
- [Conferir o uso de armazenamento do espaço de trabalho](/uploading/storage-usage)
- [Selecionar álbuns elegíveis do dispositivo](/files/mobile-backup-albums)
- [Resolver avisos do painel](/files/mobile-backup-attention)
