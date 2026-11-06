---
{
  "articleId": "hc-mobile-backup-charging",
  "locale": "pt-br",
  "revision": 1,
  "title": "Manter o backup em execução durante o carregamento",
  "summary": "Use Somente carregando para o backup automático, saiba o que uma execução manual ignora e entenda a espera de cinco minutos após desconectar a energia.",
  "category": "files",
  "articleSlug": "mobile-backup-charging",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/mobile/app/backup-settings.tsx, apps/mobile/src/backup/policy.ts, apps/mobile/src/backup/orchestrator.ts e apps/mobile/app/(tabs)/backup.tsx. O comportamento em produção não foi testado. Esta revisão aguarda publicação. Conferência pontual de rótulo em 2026-10-23: apps/mobile/src/backup/ui/CoverageRing.tsx usa common.action.startBackup (Start backup) para o início manual. Comportamento inalterado.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "backup do celular durante o carregamento",
    "controles de backup no celular",
    "ajuda do dosya",
    "transferência de arquivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "104db1ca23abb4f97bb0fc4328d0ac5272933a2fd3f10335132986f0939a86e0"
}
---
A opção **Somente carregando** controla inícios automáticos e pausas durante a execução. Um teste manual com **Iniciar backup** ignora de propósito a exigência de carregamento para a execução atual.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-charging-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" alt="Mapa de quatro passos no tema claro: Mobile Backup settings, regra de carregamento, conferência do estado e atualização." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O fluxo de trabalho abre Mobile Backup settings, altera a regra de carregamento, confere como o estado explica as pausas e reabre a tela. <a class="workflow-map-full" href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Definir a regra automática**

O backup automático também verifica a conexão, **Somente Wi-Fi** e o mínimo interno de 20% de bateria fora da tomada. A porcentagem da bateria é uma condição para iniciar. Uma execução ativa não pausa só porque a carga cai de 20% para 19%.

## Passos

1. Abra o app para celular, escolha o espaço de trabalho desejado e acesse **Ajustes do backup**.
2. Em **Quando fazer backup**, ative **Somente carregando**. Mantenha **Backup automático** ativo se quiser que o trabalho agendado comece sob essa regra.
3. Desconecte a energia antes de uma execução automática e confirme que ela não começa. O motivo nas regras é **waiting-for-charge**. Já a interface ativa do Backup usa **waiting for charger**.
4. Conecte um carregador reconhecido e mantenha disponíveis a rede e as permissões da biblioteca de fotos. O sistema controla a próxima oportunidade de trabalho em segundo plano. Carregar não garante execução imediata.
5. Durante uma pequena execução automática ativa, desconecte a energia. O controle dos envios entra em **waiting for charger** e espera até cinco minutos. Se a energia não voltar, a execução termina normalmente e os registros incompletos continuam elegíveis para uma execução futura.


**Exceção na execução manual**

Tocar em **Iniciar backup** ignora a exigência de carregamento só nessa execução e não muda a opção salva. Use esse caminho manual quando quiser continuar fora da tomada. Ele também pode oferecer, só nessa execução, uma exceção à regra de só Wi-Fi para usar dados móveis. Leia o aviso antes de continuar.

Parar ou atingir o tempo limite não apaga as mídias de origem com envio incompleto. Confira os bytes copiados em **Arquivos** antes de usar uma opção de exclusão após backup ou remover os originais por conta própria.

## Resultado esperado

O trabalho automático só começa conforme a regra de carregamento salva. Uma execução interrompida mostra a espera pelo carregador e é encerrada após cinco minutos. O backup manual continua sendo uma exceção explícita.

## Guias relacionados

- [Configurar o backup no celular](/files/mobile-photo-backup)
- [Alterar as configurações de backup](/files/mobile-backup-settings)
