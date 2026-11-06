---
{
  "articleId": "hc-mobile-backup-settings",
  "locale": "pt-br",
  "revision": 1,
  "title": "Alterar as configurações de backup no celular",
  "summary": "Escolha as mídias do celular, quando os envios podem ocorrer e quais espaços recebem novas cópias, sem mover nem substituir envios anteriores.",
  "category": "files",
  "articleSlug": "mobile-backup-settings",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado no código-fonte local em apps/mobile/app/backup-settings.tsx, apps/mobile/src/backup/settings.ts, filters.ts, policy.ts, folders.ts, cleanup.ts e seus testes. O comportamento em produção não foi consultado. Esta revisão aguarda publicação. Conferência pontual de rótulo em 2026-10-23: apps/mobile/src/backup/ui/CoverageRing.tsx usa common.action.startBackup (Start backup) para o início manual. Comportamento inalterado.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-upload-states",
    "hc-mobile-backup-network"
  ],
  "keywords": [
    "configurações de backup no celular",
    "backup por Wi-Fi",
    "backup de vídeos",
    "armazenamento na nuvem",
    "backup de arquivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "833378a181d1c13eae346ecc53aa7f1f0f77156400b31f2bbcfaef49c82c70e7"
}
---
Os **Ajustes do backup** no celular controlam futuras varreduras e transferências. Eles não movem arquivos já armazenados na nuvem nem restauram originais removidos do celular.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-settings-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" alt="Fluxo de Backup settings com opções de mídia, data, tamanho, rede, energia, exclusão e espaço de trabalho de destino." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Defina as regras de inclusão e confirme a próxima cópia na pasta fixa Mobile Backup. <a class="workflow-map-full" href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. No app para celular, abra **Ajustes** e escolha **Backup** para acessar **Ajustes do backup**.
2. Em **Conteúdo do backup**, mantenha **Fotos**, **Vídeos** ou ambos ativos. O app impede que você desative o último tipo de mídia ativo.
3. Abra **Pastas do aparelho** para usar **Todas as pastas** ou um conjunto selecionado. Uma lista de inclusão sem pastas selecionadas não faz backup de nada.
4. Escolha **A partir de**: **Tudo na minha biblioteca**, **Somente a partir de hoje**, **Últimos 30 dias** ou **Último ano**.
5. Defina **Ignorar arquivos grandes** como **Sem limite**, **Ignorar arquivos acima de 200 MB**, **Ignorar arquivos acima de 1 GB** ou **Ignorar arquivos acima de 5 GB**. A regra se aplica após o original estar disponível localmente e seu tamanho em bytes ser conhecido.
6. Em **Quando fazer backup**, defina **Backup automático**, **Somente Wi-Fi** e **Somente carregando**. No iPhone, **Enviar bloqueado** permite que o transporte nativo em segundo plano continue após a suspensão.
7. Se a conta tiver vários espaços de trabalho, use **Backup em** para selecionar um ou mais. Sem seleção explícita, o espaço de trabalho ativo é usado. Cada execução processa os destinos selecionados em sequência.
8. Avalie **Excluir originais após o backup** com cuidado. Após os envios confirmados, o sistema pede uma vez para remover os originais daquela execução. Uma exclusão recusada ou malsucedida não se repete automaticamente. O dosya não restaura as cópias do aparelho pelo app.

Não há botão Salvar: cada opção é salva na hora. Alterar os filtros de mídia, data, pasta ou tamanho limpa só as linhas de varredura ainda não iniciadas e os marcos de varredura. Transferências na fila, registros concluídos, falhas e arquivos antes ignorados por tamanho continuam registrados.

As cópias na nuvem sempre vão para `Mobile Backup/<device name>/Camera Roll/YYYY/MM`, conforme o mês da captura no horário local do celular. As configurações de backup permitem escolher o espaço de trabalho, sem um seletor livre de pasta de destino. Sua função precisa permitir enviar arquivos e criar as pastas que faltarem nessa sequência.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Opções de download do dosya para instalar o app de iPhone ou Android que contém Backup settings." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Instale o app móvel atual para a plataforma cujos controles de segundo plano você está configurando. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A próxima mídia elegível segue as regras salvas de mídia, data, tamanho, rede, energia e espaço de trabalho. Mudar o destino cria futuras cópias no novo espaço de trabalho. Os arquivos anteriores na nuvem ficam onde foram enviados.

Se uma regra nova parecer ignorada, espere o trabalho já na fila terminar e use **Iniciar backup** com uma foto de teste que passou a ser elegível. Erros de limite de armazenamento, participação no espaço ou permissão de envio pausam as execuções automáticas até você corrigir a causa e tentar de novo manualmente para liberar a pausa.

Na versão atual do app para celular, os itens já marcados como **Ignorados pelo limite** continuam como registros históricos `skipped_large`, mesmo após aumentar o limite. O novo limite vale para mídias avaliadas depois da mudança. Para copiar imediatamente um original ignorado, use o envio normal pela aba Arquivos.

## Guias relacionados

- [Preparar cópias automáticas do celular](/files/mobile-photo-backup)
- [Conferir transferências do celular em andamento](/files/mobile-backup-progress)
- [Escolher dados móveis ou Wi-Fi para enviar](/files/mobile-backup-network)
