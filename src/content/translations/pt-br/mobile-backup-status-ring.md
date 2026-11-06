---
{
  "articleId": "hc-mobile-backup-status-ring",
  "locale": "pt-br",
  "revision": 1,
  "title": "Ler o anel de status do backup no celular",
  "summary": "Entenda os estados protegido, pendente, com falha, ignorado, pausado e filtrado no backup do celular, incluindo a atualização do anel a cada três segundos.",
  "category": "files",
  "articleSlug": "mobile-backup-status-ring",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/mobile/app/(tabs)/backup.tsx, apps/mobile/src/backup/coverage.ts, apps/mobile/src/backup/ui/CoverageRing.tsx, apps/mobile/src/backup/ui/CoverageFigures.tsx, apps/mobile/src/backup/ui/coverageScope.ts, apps/mobile/src/backup/ui/engineStatus.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "anel de status do backup no celular",
    "estados e widgets de backup no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "e65e5cb86aca471fde934751d522110aed4e80959a465dcf1ef0eb64833686fd"
}
---
O anel de backup mede fotos e vídeos elegíveis no escopo dos filtros atuais. Não é um medidor de armazenamento nem usa só as linhas já incluídas no registro pela varredura.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho do backup no celular: fração protegida, contagens Backed up e Pending, contagens Failed e de itens grandes demais, texto de escopo e estados do controle do anel." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho do status do backup: leia a fração protegida e o escopo, compare as três colunas de contagem, abra os itens com falha ou grandes demais e interprete a ação e a pausa do anel. <a class="workflow-map-full" href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Se a permissão da biblioteca de fotos permitir a contagem, o destaque mostra **_uploaded_ de _total_ protegidos**. O arco usa essa fração. Durante a execução, as contagens do registro são atualizadas a cada 3 segundos. O relógio do tempo decorrido é atualizado a cada segundo.

## Passos

1. Abra **Backup** e leia o destaque dentro do anel antes de interpretar o arco.
2. Leia a linha de escopo, como **Somente fotos**, **3 pastas** ou **Desde 17 de set. de 2025**. Toque nela para mudar a configuração que limita o escopo.
3. Compare **Com backup**, **Pendente** e **Falhou** abaixo do anel. Uma linha **_N_ grandes demais** pode aparecer sob **Falhou**.
4. Toque na coluna **Falhou** se houver erros ou itens ignorados por tamanho para abrir **Itens com falha** e ver nomes e mensagens.
5. Leia o centro e a legenda do anel: **Iniciar backup**, **Continuar backup**, **Toque para parar**, **Toque para tentar** ou **Selecione um espaço para o backup**.
6. Confirme a conclusão em **Arquivos** na nuvem quando o anel mostrar **Protegido**. O anel descreve a cobertura da biblioteca, sem garantir que um arquivo específico na nuvem abre.

### Como as contagens são calculadas

**Com backup** é a contagem de envios do registro, limitada ao tamanho atual da biblioteca elegível. **Pendente** é o total elegível menos as linhas enviadas, ignoradas por tamanho e com erro. Assim, transferências na fila ficam pendentes. Uma biblioteca grande não parece quase concluída só porque a varredura preencheu uma pequena janela de trabalho.

Sem um total legível da biblioteca, o dosya usa as contagens do registro: a contagem de enviados continua sendo a de itens concluídos, e `pending` e `queued` entram em **Pendente**. Uma permissão restrita de fotos pode deixar o denominador indisponível ou menor que a biblioteca inteira do celular.

### Estados do anel

- **Verificando…** indica que o dosya está descobrindo mídias elegíveis.
- **Backup ativo** usa um centro ativo verde. A legenda pode acrescentar velocidade, estimativa de tempo restante e tempo decorrido.
- Com **Pausado, aguardando Wi-Fi**, **Pausado, aguardando carregador** ou **Pausado, offline**, o backup retoma automaticamente quando a condição se resolve.
- **Resfriando…** indica controle por temperatura e o backup também retoma automaticamente.
- **Pausado** na cor de ação destrutiva, com **Toque para tentar**, indica falha bloqueante, não espera por regras.
- **Protegido** aparece com o backup automático ativo e sem trabalho bloqueante em curso. **Pronto** aparece com o backup automático desligado.

## Resultado esperado

A fração protegida corresponde aos tipos de mídia, pastas e data inicial selecionados. **Pendente** cai conforme os itens elegíveis são resolvidos. Falhas e itens grandes demais continuam podendo ser tratados à parte. A legenda do anel informa se um toque inicia, para, continua ou tenta de novo.

## Guias relacionados

- [Acompanhar o backup no celular](/files/mobile-backup-progress)
- [Corrigir o backup em segundo plano pausado](/troubleshooting/mobile-background-backup)
