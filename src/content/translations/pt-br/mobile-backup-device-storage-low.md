---
{
  "articleId": "hc-mobile-backup-device-storage-low",
  "locale": "pt-br",
  "revision": 1,
  "title": "Liberar armazenamento no aparelho quando o backup pausa",
  "summary": "Corrija o backup do dosya pausado por pouco armazenamento no celular. Remova com segurança originais já confirmados na nuvem e tente processar de novo a fila de envios pendentes.",
  "category": "files",
  "articleSlug": "mobile-backup-device-storage-low",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado no código-fonte local atual em 2026-10-14: implementação da preparação temporária, pausa, Liberar espaço e nova tentativa do backup no celular. O guia distingue armazenamento do aparelho da cota na nuvem do espaço de trabalho. Texto visual e repetido revisado com as instruções existentes deste guia e o tema da captura de tela. Migração: apps/help/scripts/rewrite-task-copy.mjs. Nenhum comportamento do produto nem imagem foi alterado.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "pouco armazenamento no aparelho para backup",
    "liberar armazenamento no celular para backup",
    "backup no armazenamento na nuvem",
    "backup de fotos pausado",
    "backup do dosya no celular"
  ],
  "sourceRevision": 4,
  "sourceHash": "5a93d994ec81c5ebf6b06ea061e738e5ec7e3e71a0c0e38f1697626cd36b9626"
}
---
O dosya pode pausar o backup no celular com **Não há espaço livre suficiente neste dispositivo para preparar as próximas fotos**. A mensagem trata do armazenamento do celular, não da cota do espaço de trabalho no dosya. No iPhone, envios com tela bloqueada usam uma área de preparação temporária antes de o app entregar os arquivos ao sistema. O dosya remove cada cópia preparada após a confirmação do envio. O próximo lote ainda precisa de espaço local suficiente para começar.

<figure class="help-screenshot"><a href="/screenshots/mobile-backup-device-storage-map-2026-10-14.webp"><img src="/screenshots/mobile-backup-device-storage-map-2026-10-14.webp" alt="Fluxo para liberar armazenamento quando o backup pausa: espere o dosya conferir o espaço de trabalho atual. O app verifica cada candidato no servidor, sem depender só do histórico local. Toque em Remove originals e aprove a confirmação do sistema." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mapa da interface: identifique a pausa por armazenamento do aparelho, abra Free up space, confira os originais confirmados e tente o backup de novo. <a href="/screenshots/mobile-backup-device-storage-map-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

1. Abra o dosya e selecione a aba **Backup**.
2. Leia o item em **Things need attention**. Um problema de espaço no aparelho indica falta de espaço livre **neste aparelho**. Já um problema de cota menciona o limite de armazenamento do espaço de trabalho.
3. Confira a barra de armazenamento na página Backup. Se houver armazenamento disponível na nuvem do espaço de trabalho, libere espaço no celular antes de mudar o plano do espaço de trabalho.
4. Mantenha os itens pendentes como estão. O dosya os mantém elegíveis para outra execução. Não é preciso selecionar as fotos de novo.

## Passos: liberar armazenamento no aparelho com segurança

1. Abra **Ajustes** no app para celular e escolha **Ajustes do backup**.
2. Em **Espaço no aparelho**, toque em **Liberar espaço**.
3. Espere o dosya conferir o espaço de trabalho atual. O app verifica cada candidato de novo no servidor, sem depender só do histórico local de backup.
4. Confira **Pronto para remover**, o número estimado de fotos e vídeos e o espaço que pode ser liberado.
5. Confira **Mantidos aqui**. Esses itens não puderam ser confirmados no espaço de trabalho e não serão removidos.
6. Toque em **Remove originals** e aprove a confirmação do sistema.

Os originais removidos ficam no armazenamento na nuvem do dosya. O app para celular atual não oferece restauração em um toque à biblioteca de fotos do celular. Baixe os itens de que precisar localmente antes de removê-los.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Página de disponibilidade móvel do dosya sobre backup automático de fotos em resolução máxima." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O backup no celular copia originais em resolução máxima para seu espaço de trabalho. A conferência de Free up space só oferece originais confirmados pelo espaço de trabalho naquele momento. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Você também pode liberar espaço nas configurações de armazenamento do celular. Evite limpar os dados do dosya ou desinstalar o app com envios pendentes. Isso pode remover o estado local das transferências.

## Tentar o backup de novo

Volte a **Backup** e toque no botão de backup. Uma nova tentativa manual limpa a pausa salva do backup automático e varre de novo a fila pendente. Mantenha o dosya aberto até ver progresso na varredura ou no envio. No iPhone, deixe o dosya no seletor de apps se **Enviar bloqueado** estiver ativo.

A recuperação termina quando o aviso de pouco armazenamento some, a contagem de pendentes cai e a atividade recente mostra itens enviados. Se o aviso voltar na hora, libere mais espaço no aparelho e tente de novo com o celular ligado à energia.

## Solução de problemas

**A mensagem trata do armazenamento do espaço de trabalho.**

Limpar o aparelho não resolve um espaço de trabalho cheio. Mude para o espaço de trabalho desejado e confira a barra de armazenamento. Na **Lixeira**, confira os itens e exclua permanentemente só o que não precisa mais. Essa exclusão não pode ser desfeita. Você também pode ampliar o armazenamento do espaço de trabalho. Depois, volte à aba Backup e toque no botão de backup para tentar de novo.

## Resultado esperado

O aviso de armazenamento do aparelho some, a contagem de pendentes começa a cair e a atividade recente do Backup registra itens enviados no espaço de trabalho desejado.

## Limites e detalhes importantes

**Liberar espaço** só oferece mídias confirmadas naquele momento pelo espaço de trabalho selecionado. Não restaura no celular os originais removidos nem resolve um espaço de trabalho do dosya cheio.

## Guias relacionados

- [Tentar de novo os itens de backup com falha](/files/mobile-backup-retry-failed)
- [Escolher as configurações de backup no celular](/files/mobile-backup-settings)
