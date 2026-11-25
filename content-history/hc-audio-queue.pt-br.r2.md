---
{
  "articleId": "hc-audio-queue",
  "locale": "pt-br",
  "revision": 2,
  "title": "Gerencie a fila de reprodução de áudio",
  "summary": "Use as filas de áudio do dosya na web e no celular. Entenda a ordem, o limite de 500 faixas no celular e como agir se uma faixa não carregar ou não for decodificada.",
  "category": "files",
  "articleSlug": "audio-queue",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com base em apps/web/src/components/audio/audio-player.tsx, apps/web/src/components/audio/queue-panel.tsx, apps/mobile/src/player/queue.ts e apps/mobile/src/player/controller.ts. A reprodução em produção não foi testada. Nenhuma ação em produção foi executada.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "fila de áudio",
    "prévias de mídia e documentos",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "b63a223d0885d06aff148ec93e8551f5669c31b4c62733a314c50abc106ac9de"
}
---
O visualizador web monta a lista **A seguir** com os áudios já presentes na lista carregada. No celular, pode buscar as páginas restantes com a mesma pasta, filtro e ordenação, mas para em 500 faixas reproduzíveis.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-queue-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-queue-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-queue-workflow-map-2026-10-14.webp" alt="Fluxo da fila: ordem de Up next, indicador da faixa ativa, seleção direta de linha, controles de pular faixa e limite da fila no celular." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Leia a ordem visível antes de selecionar uma linha ou usar Previous track e Next track para testar a mudança de faixa. <a class="workflow-map-full" href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-queue-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Abra um áudio sem restrições na pasta desejada. O celular exclui da fila arquivos com modo de bloqueio diferente de **none**. Áudios bloqueados podem ser reproduzidos separadamente na própria prévia após o desbloqueio.
- Confira a ordenação e o filtro atuais de Arquivos no celular. A fila mantém essa ordem ao buscar páginas posteriores.
- O visualizador web não busca páginas ainda não vistas para **A seguir**. Uma faixa fora dos arquivos disponíveis ao visualizador não aparece só por existir em outra parte da pasta.

## Etapas

1. Abra uma prévia de áudio e localize **A seguir**. A contagem informa as faixas disponíveis ao visualizador atual.
2. Ache a linha ativa. O número da posição vira três barras. Elas pulsam durante a reprodução e ficam paradas na pausa.
3. Selecione outra linha para ir direto à faixa. A origem do áudio, os metadados, a forma de onda, a repetição A-B e o índice ativo passam a corresponder ao arquivo escolhido.
4. Use **Próxima faixa** para avançar uma linha. Quando a faixa termina naturalmente, o visualizador web também avança. O controle fica desativado na última entrada.
5. Use **Faixa anterior**. Após mais de 3 segundos de reprodução, esse botão reinicia a faixa em 0. Com 3 segundos ou menos, seleciona a linha anterior. O botão fica desativado no início da fila.
6. No celular, **Aleatório** embaralha só as faixas após a atual e pode restaurar a ordem original. **Repetir** alterna entre desligado, fila e faixa. Uma pasta com mais de 500 faixas elegíveis informa **Fila limitada a 500 faixas.**

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Visualizador de mídia do dosya representando a lista de arquivos usada para obter as outras faixas da fila web." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A fila web segue as faixas disponíveis ao visualizador aberto, sem mover nem duplicar os objetos na nuvem. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Limites atuais da web e recuperação

A lista **A seguir** no visualizador web é somente para leitura. Selecionar uma linha muda o áudio, mas não é possível arrastar para reordenar nem remover itens. Os botões visíveis **Embaralhar fila** e **Repetir fila** não alteram a reprodução no player web atual. Confira a ordem nas linhas e nos controles de pular faixa, sem presumir que esses botões tenham mudado a ordem.

Se aparecer **Este navegador não consegue decodificar este formato de áudio. Baixe o arquivo para reproduzir em outro app.** na web, a fila permanece intacta, mas essa faixa não toca no navegador. Baixar cria uma cópia local separada. Operações da fila não movem, copiam, renomeiam nem excluem arquivos na nuvem. A fila web é reconstruída, sem ser salva como playlist.

## Resultado esperado

A linha destacada corresponde à faixa audível. A seleção e a mudança de faixas seguem a ordem visível, e a fila no celular para corretamente em 500 itens. Arquivos na nuvem continuam nas pastas originais.

## Guias relacionados

- [Controles de prévia de mídia](/files/media-preview-controls)
- [Veja a prévia de arquivos](/files/preview-files)
