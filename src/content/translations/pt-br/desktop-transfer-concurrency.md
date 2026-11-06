---
{
  "articleId": "hc-desktop-transfer-concurrency",
  "locale": "pt-br",
  "revision": 1,
  "title": "Ajuste as transferências simultâneas no computador",
  "summary": "Ajuste transferências simultâneas e limites de largura de banda da sincronização. Entenda a contagem real de executores e confira a taxa de transferência sem sobrecarregar o computador.",
  "category": "desktop",
  "articleSlug": "desktop-transfer-concurrency",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado em `apps/desktop/src/renderer/pages/SyncPage.tsx`, `apps/desktop/src/main/sync/types.ts`, `transfer-concurrency.ts` e atualizações ao vivo do semáforo em `index.ts` em 2026-10-14. O comportamento em produção não foi testado nesta reescrita.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "computador transferências simultâneas",
    "sincronização avançada no computador",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "2a6c815b677b42356ee77691e248b76af8ec12307d4de5ae98d875724d65648d"
}
---
Use **Sincronização → Configurações** para equilibrar velocidade de transferência e uso de CPU, memória, disco e rede. **Máx. de transferências simultâneas** informa a faixa de 1–10 e tem o padrão 3. Considere essa a faixa recomendada. O salvamento atual aceita qualquer número positivo, inclusive valores acima de 10 e frações. A configuração muda o mecanismo assim que é salva. Não é preciso reiniciar o trabalho ativo.

<figure class="help-screenshot">
  <a class="workflow-map-link" href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14-dark.webp">
    <picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" alt="Mapa do fluxo de trabalho no computador para mudar Max concurrent transfers, salvar a configuração e conferir o progresso ao vivo das transferências." width="1200" height="675" loading="lazy" decoding="async" /></picture>
  </a>
  <figcaption>Defina a base de transferências simultâneas nas configurações de sincronização e salve. Avalie o resultado por um envio ou download real, não só pelo número. <a class="workflow-map-full" href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Antes de começar

- Não altere uma pasta importante durante o teste. Use uma vinculação com vários arquivos descartáveis para permitir mais de uma transferência.
- Anote os valores atuais de **Máx. de transferências simultâneas**, **Limite de envio (KB/s)** e **Limite de download (KB/s)** antes de editá-los.
- Confirme que a vinculação não está **Pausado**, **Offline**, **Aguardando**, **Precisa de atenção** ou **Precisa de permissão**. Transferências simultâneas não contornam esses estados.
- A configuração vale para a sincronização de todo o aparelho, não para uma função ou plano do espaço de trabalho. O membro conectado ainda precisa de permissão para ler e gravar os arquivos relevantes na nuvem.

## Etapas

1. Abra **Sincronização**, selecione **Configurações** e encontre **Máx. de transferências simultâneas**.
2. Digite um inteiro de **1** a **10**, a faixa informada pelo controle numérico. Comece pelo padrão **3**. Escolha 1–2 se o computador ou a conexão tiverem limitações. Aumente o valor em uma unidade por vez enquanto aparelho e rede continuarem respondendo bem. O salvamento e o mecanismo atuais aceitam frações positivas e valores acima de 10, mas essas entradas não são validadas como configurações compatíveis e podem gerar contagens inesperadas de executores.
3. Se a restrição for a largura de banda, defina **Limite de envio (KB/s)** ou **Limite de download (KB/s)**. **0** significa ilimitado. Cada limite é compartilhado por todas as transferências, não concedido a cada arquivo.
4. Selecione **Salvar configurações**. A confirmação é **Configurações salvas**. O app salva os campos de taxa em bytes por segundo e atualiza o controle de transferências em execução.
5. Volte a **Visão geral**, escolha **Sincronizar** para a vinculação de teste e acompanhe o progresso. A linha ao vivo pode mostrar porcentagem, contagem de arquivos ou bytes, velocidade e tempo restante estimado. Abra **Atividade** para distinguir varredura e comparação da transferência de bytes.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Sync Activity do dosya no computador com data e hora das operações para avaliar uma mudança nas transferências simultâneas." width="1100" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>**Atividade** identifica se o par está comparando, verificando arquivos, enviando ou baixando enquanto você avalia o novo limite de transferências. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

O número é um limite de base, não uma promessa de que haverá sempre essa quantidade exata de requisições de rede. A sincronização geral usa o valor positivo salvo no semáforo de transferências compartilhado pelas vinculações. Lotes diretos por URLs pré-assinadas primeiro arredondam para baixo e derivam grupos maiores de executores: arquivos padrão ou mistos usam `min(12, max(2, floor(setting) × 2))`. Arquivos de **256 KiB ou menos** podem usar até o dobro da contagem padrão, limitado a 16. Com o padrão 3, os tetos dos lotes são 6 executores padrão e 12 para arquivos muito pequenos. Um único arquivo, varredura, limitação de API e limites de largura de banda podem deixar capacidade ociosa.

## Resultado esperado

Após **Salvar configurações**, um ciclo de teste ativo continua com o novo limite do aparelho. Os arquivos chegam ao destino definido pelo modo da vinculação, e o app continua utilizável. Não há contador separado dos executores de envio direto derivados. Confira arquivos concluídos, velocidade e erros, em vez de tentar deduzir transferências simultâneas a partir de uma barra de progresso.

## Solução de problemas

**O valor se comporta de forma inesperada.** Volte a um inteiro de 1 a 10. O controle informa essa faixa, mas o salvamento atual não impõe o máximo nem exige um inteiro. Não use zero como ilimitado aqui. Zero só tem esse sentido nos dois campos de largura de banda.

**Um valor maior fica mais lento.** Volte ao valor anterior. Muitos arquivos pequenos, disputa pelo disco, limites de requisições do servidor ou limite de largura de banda compartilhado podem tornar executores extras inúteis. Uma linha **Aguardando** retoma conforme o prazo de nova tentativa do servidor.

**As transferências ainda parecem sequenciais.** Confira se vários arquivos elegíveis estão prontos ao mesmo tempo. Um arquivo grande, uma fase de varredura, um conflito ou uma fila com um único arquivo não demonstram trabalho paralelo.

**A página salvou as configurações, mas arquivos falharam.** Expanda **N arquivos não sincronizados** em **Visão geral** e leia o motivo de cada arquivo. Transferências simultâneas não corrigem permissões, limites de armazenamento, bloqueios ou um caminho local indisponível.

## Guias relacionados

- [Diagnostique a sincronização](/desktop/sync-issues)
- [Modos de sincronização](/desktop/sync-modes)
