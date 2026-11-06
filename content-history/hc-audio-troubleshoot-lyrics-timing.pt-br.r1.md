---
{
  "articleId": "hc-audio-troubleshoot-lyrics-timing",
  "locale": "pt-br",
  "revision": 1,
  "title": "Corrija letras que não acompanham o áudio",
  "summary": "Corrija o destaque de letras conferindo a sintaxe de tempo aceita, as marcações ordenadas, o tempo atual e o texto exibido sem sincronização no navegador.",
  "category": "files",
  "articleSlug": "audio-troubleshoot-lyrics-timing",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com base em packages/audio-player/src/lyrics/lrc.ts, apps/web/src/components/audio/use-lyrics.ts e apps/web/src/components/audio/lyrics-panel.tsx e nos testes unitários. A sincronização de letras em produção não foi testada novamente.",
  "related": [
    "hc-audio-queue",
    "hc-audio-lyrics-troubleshoot"
  ],
  "keywords": [
    "resolver sincronização de letras de áudio",
    "detalhes de solução de problemas de áudio",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "15c38616a6d99924550b3c85e62b6fa8d9855da65232150ad67ab32125a2ec6f"
}
---
O player web destaca a última marcação de tempo da letra lida cujo tempo seja menor ou igual à posição de reprodução atual. Rola essa linha até perto do centro ou salta sem movimento suave se a redução de movimento estiver ativa.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" alt="Correção de sincronização: comparar reprodução e marcações válidas, conferir sintaxe de tempo, enviar teste corrigido separado e navegar antes e depois das marcações." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Corrija a sincronização: compare o tempo de reprodução com marcações válidas, confira a sintaxe aceita, envie um teste corrigido separado e navegue antes e depois das marcações. <a class="workflow-map-full" href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

### Sintaxe de tempo aceita

Uma linha sincronizada precisa começar com `[mm:ss]`, `[mm:ss.xx]` ou `[mm:ss:xx]`. Minutos usam um a três dígitos, e segundos, exatamente dois. Várias marcações podem preceder uma linha. O dosya cria uma marcação de tempo para cada uma e ordena todas pelo tempo. Se ao menos uma for lida, linhas sem tempo inicial válido e cabeçalhos de metadados ficam fora do resultado.

## Etapas

1. Abra o MP3 no navegador e escolha **Letras**. Comece a reprodução numa linha fácil de identificar.
2. Compare o tempo decorrido com a letra ativa. Ir a pouco antes e depois da marcação de tempo ajuda a distinguir tempo incorreto de atraso na codificação do áudio.
3. Examine o quadro incorporado de letra numa cópia local. Procure colchetes ausentes, segundos com um só dígito, campos de hora incompatíveis, vírgulas decimais ou tempos após o texto.
4. Confira se as letras estão num quadro ID3 `USLT`/`ULT` compatível ou numa descrição aceita de `TXXX`/`TXX` e se estão acessíveis nos primeiros 256 KiB.
5. Corrija os tempos localmente e envie um arquivo de teste separado. Reabra e navegue antes e depois de várias marcações de tempo antes de substituir o original.


### Texto sem tempo e diferenças de sincronização

O texto sem sincronização só aparece quando nenhuma marcação é lida. Nesse caso, toda linha não vazia aparece no tempo zero, sem destaque, inclusive linhas malformadas ou com aparência de cabeçalho. Se uma única marcação for lida, só as sincronizadas válidas aparecem. Linhas sem tempo não ficam junto delas. O analisador ordena marcações fora de ordem, sem deduzir um deslocamento global nem compensar silêncio codificado antes da música.

Se todas as marcações estão adiantadas ou atrasadas de forma constante, ajuste os tempos na letra original. O dosya não tem editor de letras no app. Enviar mídia corrigida muda dados na nuvem e pode afetar compartilhamentos do arquivo atual. Guarde o original até conferir o teste.

## Resultado esperado

Com marcações de tempo, cada marcação válida fica ativa quando a reprodução chega ao tempo lido. Linhas sem marcação ficam ausentes. Sem nenhuma marcação lida, toda linha não vazia fica legível sem sincronização. Testar e mudar a posição não altera o áudio armazenado.

## Guias relacionados

- [Mostre letras de áudio sincronizadas](/files/audio-lyrics)
- [Resolva letras ausentes](/files/audio-lyrics-troubleshoot)
