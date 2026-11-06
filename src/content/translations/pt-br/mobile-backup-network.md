---
{
  "articleId": "hc-mobile-backup-network",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolher backup por Wi-Fi ou dados móveis",
  "summary": "Controle dados móveis, Wi-Fi, carregamento e bateria fraca. Depois, use uma exceção por execução sem mudar as regras do backup automático nas próximas execuções.",
  "category": "files",
  "articleSlug": "mobile-backup-network",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/mobile/app/backup-settings.tsx, app/(tabs)/backup.tsx, src/backup/policy.ts, background.ts, orchestrator.ts, upload/pacing.ts e testes específicos. Nenhuma instância de produção foi consultada. A publicação está pendente. Conferência pontual de rótulo em 2026-10-23: apps/mobile/src/backup/ui/CoverageRing.tsx usa common.action.startBackup (Start backup) para o início manual. Comportamento inalterado.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "rede do backup no celular",
    "backup de fotos por Wi-Fi",
    "backup por dados móveis",
    "armazenamento na nuvem",
    "backup de arquivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "d34974b68d3e9fa0237616ab2b9afb76646ac08578b89246374440882eb69194"
}
---
As regras de backup no celular definem se uma execução automática pode começar e quando uma transferência ativa deve esperar. Uma execução manual pode liberar dados móveis ou dispensar o carregador temporariamente, sem mudar a automação futura.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-network-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" alt="Fluxo de regras de rede que compara a espera automática por Wi-Fi com a confirmação manual de dados móveis." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Defina as regras habituais em Backup settings e decida à parte se uma execução manual pode abrir uma exceção uma vez. <a class="workflow-map-full" href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Ajustes → Backup** e encontre **Quando fazer backup**.
2. Mantenha **Somente Wi-Fi** ativo para impedir inícios automáticos por dados móveis. Desative só se aceitar o uso recorrente de dados móveis. A mudança é salva na hora.
3. Ative **Somente carregando** se as execuções automáticas devem esperar pelo carregador. Mesmo com a opção desativada, um aparelho fora da tomada com bateria abaixo do mínimo interno de 20% não inicia uma nova execução.
4. Volte à aba Backup e confira os avisos. **Aguardando Wi-Fi** indica backup automático pausado em dados móveis. **Você está offline** indica que ele retoma quando a conexão volta.
5. Para usar dados móveis uma vez com **Somente Wi-Fi** ainda ativo, pressione **Iniciar backup**, leia **Fazer backup usando dados móveis desta vez?** e escolha **Usar dados móveis**. O diálogo explica que a exceção vale só para essa execução.
6. Usar **Iniciar backup** manualmente também ignora **Somente carregando** nessa execução. Parar ou concluir a fila remove a exceção temporária. Depois, a atividade automática volta a usar as opções salvas.

Se a conexão cair, o Wi-Fi se desconectar ou o carregador for removido numa execução sujeita à regra, os envios são pausados com **offline**, **waiting for Wi-Fi** ou **waiting for charger**. A varredura espera até 5 minutos. Se a condição não se resolver, a execução termina normalmente, mantém os registros incompletos pendentes e permite retomar numa execução posterior.

A regra de bateria de 20% só é verificada antes de iniciar, com o aparelho fora da tomada. Ela não interrompe uma transferência em andamento quando a bateria cai para 19%. O sistema ainda pode atrasar ou parar o trabalho em segundo plano conforme suas próprias regras de bateria e agendamento.

Com o app ativo, o Android usa um serviço de sincronização de dados em primeiro plano para o backup. O iPhone pode entregar envios compatíveis ao transporte nativo em segundo plano com **Enviar bloqueado** ativo. O Expo Go não oferece esse transporte nativo do iOS.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Cartões de plataformas móveis do dosya para obter o app nativo com controles de rede para backup." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>O app nativo lançado fornece as APIs de rede, bateria e segundo plano usadas por esses controles. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Uma execução automática só começa com conexão e alimentação permitidas. Uma exceção manual confirmada usa dados móveis ou dispensa o carregador. **Somente Wi-Fi** e **Somente carregando** mantêm os valores salvos para a próxima execução automática.

Se **Iniciar backup** mostrar **Primeiro permita acesso às fotos. Veja a lista no início desta tela.**, corrija a permissão da biblioteca antes de testar as regras de rede. **Falha no backup: <message>** indica um problema na requisição. Falhas de armazenamento, participação no espaço ou permissão de envio também podem pausar o backup automático até serem corrigidas e uma nova tentativa ser feita.

## Guias relacionados

- [Iniciar backup do celular priorizando Wi-Fi](/files/mobile-photo-backup)
- [Conferir todos os controles de backup](/files/mobile-backup-settings)
