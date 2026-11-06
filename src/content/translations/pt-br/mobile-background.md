---
{
  "articleId": "hc-mobile-background",
  "locale": "pt-br",
  "revision": 1,
  "title": "Retome o backup pausado em segundo plano no celular",
  "summary": "Retome o backup de fotos do dosya após interrupções por permissões, rede, energia, espaço de trabalho, armazenamento, parada manual ou agendamento do sistema.",
  "category": "troubleshooting",
  "articleSlug": "mobile-background-backup",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado em 2026-10-14 com base em apps/mobile/src/backup/background.ts; apps/mobile/src/backup/policy.ts; apps/mobile/src/backup/settings.ts; apps/mobile/src/backup/runState.ts; apps/mobile/src/backup/ui/engineStatus.ts; apps/mobile/src/backup/ui/CoverageRing.tsx; apps/mobile/src/backup/orchestrator.ts; apps/mobile/src/backup/ledger.ts; apps/mobile/src/onboarding/permissions.ts; apps/mobile/src/upload/uploadBlock.ts. Nenhuma execução em segundo plano foi feita em aparelho físico. Só evidências do repositório local, sem requisição em produção.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-progress",
    "hc-storage-usage"
  ],
  "keywords": [
    "backup do celular pausado",
    "backup de fotos em segundo plano",
    "aguardando Wi-Fi",
    "backup do dosya não executa"
  ],
  "sourceRevision": 6,
  "sourceHash": "b9f19b917a473df4c9550fb7df09671ff45a29d3b96d69246b9b0d71ba3d9e77"
}
---
Primeiro, comprove que uma foto pode ser enviada com o dosya aberto. Se falhar, confira permissão, conta, espaço de trabalho, armazenamento ou política de arquivo. Se funcionar, mas não houver progresso com o app fechado, investigue agendamento ou restrições do sistema em segundo plano.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-background-backup-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" alt="Recuperação do backup no celular: ler o status Backup, corrigir acesso às fotos e bloqueios de política, concluir um envio com o app aberto e testar uma ativação posterior em segundo plano." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Diferencie uma recusa de transferência de um atraso do agendamento do sistema: abra uma cópia recente na nuvem antes de testar com o app fechado. <a class="workflow-map-full" href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

Abra **Backup** e confira o espaço de trabalho no topo. O texto central indica o que conferir:

- **Pausado, aguardando Wi-Fi**: conecte ao Wi-Fi ou desative a opção de usar só Wi-Fi.
- **Pausado, aguardando carregador**: conecte à energia ou desative o backup só durante a carga.
- **Pausado, offline**: restabeleça a rede antes de tentar de novo.
- **Resfriando…**: pare atividades pesadas e deixe o celular esfriar. A execução pode continuar automaticamente.
- **Pausado** com **Tap to retry**: uma condição de falha fatal no envio foi registrada. Corrija a causa visível e toque uma vez para limpar o bloqueio e tentar de novo.
- **Pronto**: o backup automático está desligado. Ative ou inicie manualmente.
- **Protegido**: o mecanismo está ligado e ocioso. Confira a cobertura e as atividades recentes, sem esperar um indicador de envio constante.

Se você selecionou **Stop**, os gatilhos automáticos ficam parados até iniciar o backup de novo. Só reabrir o app não muda essa escolha.

## Corrija o acesso e a seleção de fotos

O dosya precisa de acesso à foto ou ao vídeo para enviar. Nas configurações do app no sistema, permita acesso a Fotos/Mídia. No iPhone, **Limited Access** inclui só os itens escolhidos para o dosya. Adicione o item ausente à seleção permitida ou amplie o acesso se for o que deseja.

Volte a **Backup → Conteúdo do backup** e confira filtros de álbum, tipo de mídia, data e tamanho. Itens excluídos dos filtros não contam na cobertura nem ficam pendentes. Um item que não puder ser carregado, como um original indisponível no iCloud ou uma foto com acesso recém-restrito, tem uma nova tentativa em outra execução e é sinalizado para revisão.

## Confira as regras de energia e rede

O padrão usa só Wi-Fi, não exige carregador e só inicia com 20% de bateria ou mais se estiver fora da tomada. A bateria mínima é condição de início. Um envio ativo é pausado se mudarem rede, Wi-Fi ou exigência de carregador. A queda abaixo da bateria mínima durante a execução, por si só, não pausa essa transferência.

O sistema decide quando executar em segundo plano. O dosya pede uma tarefa periódica com mínimo de 15 minutos. Android e iOS podem adiar por bateria, temperatura, rede ou agendamento. Considere 15 minutos um mínimo solicitado, não uma promessa de entrega.

Permita atividade e dados em segundo plano para o dosya nas configurações do celular. Se o backup contínuo for importante, desative otimizações de bateria do app que impeçam tarefas agendadas. No iPhone, envios compatíveis podem continuar pela transferência nativa em segundo plano após bloquear a tela. No Android, o app usa o serviço de backup em primeiro plano durante a transferência. Forçar a parada ou uma restrição do sistema pode impedir ativações posteriores.

## Comprove o envio com o app aberto

1. Mantenha o dosya aberto em **Backup**, com rede permitida e energia suficiente.
2. Escolha uma foto recente sem dados confidenciais e incluída nos filtros atuais.
3. Inicie ou tente o backup uma vez. Observe **Verificando…**, as atividades na fila e o estado de envio por arquivo.
4. Se a tela mostrar recusa por armazenamento, participação no espaço de trabalho, permissão de envio, extensão bloqueada ou tamanho, resolva a restrição no espaço indicado. O agendamento em segundo plano não contorna políticas do servidor.
5. Aguarde o item sair das atividades pendentes ou na fila. Abra **Arquivos** no mesmo espaço de trabalho e abra a cópia na nuvem.

Cada item que continua ilegível ou falha tem um máximo de cinco tentativas automáticas. Depois, fica na contagem de falhas até você abrir os itens com falha e tentar explicitamente. Um item marcado **too large** só é tentado após mudar o filtro de tamanho ou o original. Tentar de novo sem mudar esse limite não torna os mesmos bytes aceitáveis.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Página de disponibilidade do app para celular do dosya para identificar o cliente iPhone ou Android instalado antes de conferir as configurações específicas da plataforma." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Use as instruções do sistema da plataforma instalada. Configurações de permissão do navegador não controlam o backup nativo de fotos. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Após o teste com o app aberto funcionar, deixe o backup automático ligado e crie uma foto sem dados sensíveis que atenda aos filtros. Bloqueie a tela ou saia do app normalmente, sem forçar a parada. Depois, reabra o dosya. Ao voltar ao primeiro plano, o app finaliza o trabalho já executado em segundo plano e confere o que falta. Confira **Atividade** e abra a nova cópia na nuvem em **Arquivos**.

A execução é ignorada se a conta estiver desconectada, o backup automático desligado, não houver espaço de trabalho de destino, você tiver parado o mecanismo, a política impedir ou um bloqueio fatal de envio aguardar tentativa manual. Se a cópia com o app aberto funciona, mas o backup não avança mesmo após várias oportunidades de execução em segundo plano, inclua em um chamado privado: modelo do celular, versões do sistema e do dosya, status Backup, espaço de trabalho escolhido, regras de energia/rede, horário aproximado do teste e se houve parada forçada. Não anexe fotos privadas sem um método de transferência aprovado pelo suporte.

## Guias relacionados

- [Gerencie permissões no celular](/account/mobile-permissions)
- [Acompanhe o progresso do backup](/files/mobile-backup-progress)
- [Entenda o uso do armazenamento](/uploading/storage-usage)
