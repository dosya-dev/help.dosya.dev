---
{
  "articleId": "hc-mobile-permissions",
  "locale": "pt-br",
  "revision": 1,
  "title": "Gerencie as permissões de fotos e notificações no celular",
  "summary": "Defina acesso total, limitado ou negado às fotos e controle as notificações no iPhone ou Android sem alterar os arquivos já armazenados no dosya.",
  "category": "account",
  "articleSlug": "mobile-permissions",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em 2026-10-14 com apps/mobile/src/onboarding/permissions.ts, apps/mobile/src/onboarding/steps/PhotoAccessStep.tsx, apps/mobile/src/onboarding/steps/PermissionDeniedStep.tsx, apps/mobile/src/backup/scanner.ts, apps/mobile/app/(tabs)/backup.tsx, apps/mobile/app/notification-settings.tsx e apps/mobile/src/notifications/push.ts. Nenhuma solicitação de permissão foi testada em aparelho físico ou no serviço de push em produção. Conferência pontual do rótulo do canal em 2026-10-23: apps/mobile/src/notifications/groups.ts:7 usa common.label.inApp (In-app) para o controle de entrega na caixa de entrada. Nenhuma afirmação sobre o comportamento da entrega mudou.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-limited-photo-access",
    "hc-notification-preferences"
  ],
  "keywords": [
    "permissões do dosya no celular",
    "acesso às fotos no iPhone",
    "fotos selecionadas no Android",
    "permissão de backup de fotos na nuvem",
    "configurações de notificações push"
  ],
  "sourceRevision": 7,
  "sourceHash": "a9c0d64a2851e57aa8cc76be8b2f62427466565ab4cced8e35d17bc70c0fc67a"
}
---
O sistema operacional do celular decide se o dosya pode ler fotos e exibir notificações. Dentro do acesso permitido, o dosya aplica seus filtros de backup e preferências de notificações. Nenhuma das permissões é concedida por uma função no espaço de trabalho ou por um plano pago.

O acesso às fotos tem três estados úteis: total, que expõe a biblioteca, limitado, que expõe só os itens selecionados, e negado, que impede a varredura. O iOS chama o acesso parcial de **Limited**. O Android 14 mostra **Select photos** e informa o mesmo estado limitado ao dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-permissions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-permissions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho de permissões com acesso às fotos, registro de notificações e volta ao dosya para conferir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Escolha o acesso no sistema operacional, volte à tela correspondente do dosya e confira uma ação segura. <a class="workflow-map-full" href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-permissions-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

### Definir o acesso às fotos

1. Abra o dosya e escolha **Backup**.
2. Se ainda não decidiu o acesso, toque na ação de configurar o backup e leia **Ativar backup de fotos**. Toque em **Continuar** para abrir a única solicitação do sistema usada na configuração inicial.
3. Escolha acesso total à biblioteca para uma cobertura ampla do backup. Escolha acesso só às fotos selecionadas ou acesso limitado para um conjunto menor controlado pelo sistema. Se não quiser que o dosya leia a biblioteca, negue a solicitação.
4. Se negar acesso, use **Abrir ajustes** na tela **Acesso a fotos desativado**. No iPhone, siga **Configurações → dosya.dev → Fotos → Acesso total**. No Android, siga **Configurações → Apps → dosya.dev → Permissões → Fotos e vídeos**.
5. Volte a **Backup**. O dosya confere a permissão sempre que a aba volta ao foco.
6. Se a lista de atenção mostrar **Acesso limitado às fotos** e **Só as fotos selecionadas têm backup. Toque para permitir acesso total nas configurações.**, toque nela para alterar o acesso no sistema.
7. Confira **Ajustes do backup → Conteúdo do backup**. A permissão de fotos expõe os candidatos. **Fotos**, **Vídeos**, **Pastas do aparelho**, **A partir de** e **Ignorar arquivos grandes** continuam determinando o que entra na fila do dosya.

### Definir o acesso às notificações

1. No dosya, abra **Ajustes → Notificações**.
2. Em **Entrega**, ative **Notificações push**. Em um celular físico, o dosya pede permissão ao sistema quando ainda é possível mostrar a solicitação. Depois, registra o token de push do aparelho na conta ativa.
3. Se aparecer **Ative as notificações do dosya.dev nas configurações.**, abra as configurações do sistema e permita notificações ali. Quando o sistema informar que o app não pode perguntar de novo, mudar o controle do dosya não abrirá outra solicitação do sistema.
4. Defina **No app** para o sino e a caixa de notificações do dosya. E-mail e push têm controles de entrega e regras de grupos próprios. Por isso, ambos podem continuar mesmo com **No app** desativado.
5. Em **Notificações sobre**, ative os grupos de eventos do dosya que espera receber. Desativar um grupo principal também desativa seus controles subordinados.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Cartões das plataformas iPhone e Android, cujos apps têm permissões gerenciadas por cada sistema operacional." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>O texto da permissão varia por plataforma. O dosya lê o estado resultante: permitido, limitado ou negado. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A aba **Backup** conta só as mídias visíveis no acesso permitido pelo sistema e reduz essa contagem conforme os filtros do dosya. Com push permitido, o controle **Notificações push** permanece ativado e o aparelho físico fica registrado na conta conectada. Negar qualquer uma das permissões não altera os arquivos já na nuvem.

## O que muda e o que permanece

- Revogar o acesso às fotos impede que novas varreduras leiam a biblioteca. Isso não remove cópias já enviadas a um espaço de trabalho.
- O acesso limitado pode fazer uma foto parecer ausente mesmo com **Fotos** e sua pasta ativadas nas configurações de backup.
- A primeira sessão conectada pode pedir permissão de notificações uma vez. As próximas reutilizam a decisão em silêncio, sem perguntar a cada abertura.
- O registro de push não funciona em simuladores e informa **Push exige um aparelho físico.** Uma versão sem ID de projeto EAS informa **Push não configurado nesta build (sem ID de projeto EAS).**
- Desativar **Notificações push** cancela o registro do token do celular na entrega pelo servidor. Isso não desativa os grupos de notificações.
- A permissão de contatos é solicitada separadamente na tela Contatos. A configuração inicial de fotos não pede essa permissão.

## Solução de problemas

**O backup ainda informa que o acesso às fotos está desativado.** Reabra o item do dosya nas configurações do sistema e confira se a mudança foi salva. Saia da aba **Backup** e volte para o app conferir a permissão quando a aba voltar ao foco.

**Só algumas imagens são contadas.** Confira **Acesso limitado às fotos** ou o modo de fotos selecionadas do Android antes de mudar os filtros do dosya. O app não consegue listar os itens que o sistema não disponibilizou.

**O push está ativado, mas nenhum alerta chega.** Confira se o grupo do evento está ativado, o aparelho continua registrado e o sistema permite notificações. O registro de push exige aparelho físico e conexão à internet. O controle **No app** afeta o sino e a caixa de entrada, não a entrega de push.

**O sistema não mostra mais a solicitação.** Siga o caminho manual nas configurações. O dosya não repete uma solicitação de permissão que a plataforma marcou como indisponível.

## Guias relacionados

- [Configure o backup de fotos no celular](/files/mobile-photo-backup)
- [Amplie o acesso limitado às fotos](/files/mobile-backup-limited-photo-access)
- [Escolha as preferências de notificações](/account/notification-preferences)
