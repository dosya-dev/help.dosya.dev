---
{
  "articleId": "hc-upload-retry-one-item",
  "locale": "pt-br",
  "revision": 1,
  "title": "Repetir um item de envio com falha",
  "summary": "Repita uma linha com falha enquanto a aba tiver seus bytes ou selecione o arquivo com o mesmo nome e tamanho após recarregar, preservando os itens concluídos.",
  "category": "uploading",
  "articleSlug": "upload-retry-one-item",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do código em 2026-10-15. O comportamento em produção não foi testado nesta revisão. Verificado com base em apps/web/src/pages/uploads.tsx, apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-runner.ts, apps/web/src/stores/uploads.ts e apps/api/src/pages/api/upload/init.ts.",
  "related": [
    "hc-failed-upload",
    "hc-cancel-upload"
  ],
  "keywords": [
    "repetir um item de envio",
    "detalhes de recuperação de envio",
    "ajuda do dosya",
    "envio de arquivo"
  ],
  "sourceRevision": 5,
  "sourceHash": "ccbe6972e79352dc91a464f40d7d929b7235b0d2f6f1b10b98b976ab048cac17"
}
---
Use **Repetir** na linha de um item **Erro** enquanto a aba atual tiver os bytes do arquivo. A ação só recoloca essa linha na fila, mantém as concluídas sem mudanças e limpa o erro anterior durante a nova tentativa. **Reenviar todas as falhas** é uma ação separada para o lote.

Após recarregar, uma linha **Erro** mantém esse estado, mas perde os bytes do arquivo. Repetir nessa linha fica desativado. **Reenviar todas as falhas** processa todas as linhas Erro: as sem bytes viram **Interrompido**, e as que ainda têm bytes voltam à fila. Só então **Retomar** aparece em cada linha interrompida. Uma sessão de envio em várias partes mantém as partes registradas no servidor. Um envio com um só PUT recomeça do zero.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-retry-one-item-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" alt="Mapa de repetição do envio em quatro etapas: examinar o erro, corrigir a causa, Retry all failed mudando linhas sem bytes para Interrupted após recarregar e verificar Resume em uma linha." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Corrija a causa primeiro. Após recarregar, use <strong>Retry all failed</strong> para mudar de Error para Interrupted. Depois, use <strong>Resume</strong> só na linha desejada. <a class="workflow-map-full" href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Expanda a **Fila de envios** e leia a mensagem completa da linha com falha antes de decidir se outra tentativa pode dar certo.
2. Corrija a causa indicada: restabeleça a conexão, libere armazenamento, mude o arquivo para uma extensão permitida, destrave o destino ou obtenha a permissão necessária.
3. Se a linha ainda oferecer **Repetir**, use o controle dela uma vez. Antes de recarregar, este é o único caminho que isola uma linha Erro.
4. Se Repetir estiver desativado após recarregar, escolha **Reenviar todas as falhas** sabendo que afeta todas as linhas Erro. As sem bytes viram **Interrompido**. Escolha **Retomar** na linha desejada e selecione o arquivo local com o mesmo nome e tamanho em bytes.
5. Não aceite um arquivo parecido que gere **O arquivo não corresponde: o nome ou o tamanho é diferente.** Acompanhe a linha retomada passar por **Na fila** e pelo progresso em porcentagem, enquanto as concluídas permanecem **Concluído**.
6. Quando a linha chegar a **Concluído**, escolha **Ver arquivo** ou **Abrir local de destino** e compare nome e tamanho exibidos no destino com o original.

<figure class="help-screenshot"><a href="/screenshots/upload-error-retry-2026-10-11.webp"><img src="/screenshots/upload-error-retry-2026-10-11.webp" alt="Fila de envios do dosya com recovery-example.txt em Error após Network error e a ação Retry ao lado da linha." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>O controle <strong>Retry</strong> ao lado do arquivo com falha isola uma tentativa de recuperação. <a href="/screenshots/upload-error-retry-2026-10-11.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

Repetir na linha só recoloca na fila a linha com falha selecionada. Após recarregar, a recuperação em lote pode recolocar todas as falhas com bytes na fila e muda todas as sem bytes para Interrompido. Retomar atua então em uma linha selecionada. Uma tentativa bem-sucedida chega a **Concluído** sem reiniciar transferências já concluídas.

Após uma recusa de simultaneidade do espaço de trabalho, o cliente espera três segundos e tenta novamente automaticamente, até cinco vezes, antes de mostrar erro. Não clique repetidamente em Repetir durante essa espera na fila. Cancelar interrompe as requisições ativas e marca a linha **Cancelado**. Remover só limpa a entrada da fila. Uma nova tentativa de enviar um arquivo com o mesmo nome ainda pode virar uma nova versão se já houver um item ativo com esse nome no destino.

## Guias relacionados

- [Solução de problemas de envio](/troubleshooting/failed-upload)
- [Cancelar um envio com segurança](/uploading/cancel-upload)
