---
{
  "articleId": "hc-mobile-audio-playback",
  "locale": "pt-br",
  "revision": 1,
  "title": "Reproduzir áudio no visualizador do celular",
  "summary": "Ouça áudio desbloqueado no dosya para celular. Entenda a fila de 500 faixas, anterior e próxima, controles em segundo plano, nova tentativa com link assinado e faixas puladas.",
  "category": "files",
  "articleSlug": "mobile-audio-playback",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14: apps/mobile/app/player.tsx, apps/mobile/src/player/controller.ts, apps/mobile/src/player/queue.ts e apps/mobile/src/player/service.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação. Rótulos conferidos em 2026-10-23: apps/mobile/app/player.tsx:144,156 usa audio.action.previousNextTrack e audio.action.nextTrack (Previous track / Next track). Nenhuma descrição do comportamento mudou.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "celular reprodução de áudio",
    "Visualização de mídia no celular",
    "Ajuda do dosya",
    "armazenamento em nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "b7539377f9a89f9d45f16e7a7481d8844fcae79a53907081e668925748fb6216"
}
---
O dosya para celular monta uma fila de áudio com a pasta, o filtro e a ordem atuais. Ele transmite a faixa atual por uma URL resolvida e prepara a próxima na hora de usá-la.

<figure class="help-screenshot"><a href="/screenshots/mobile-audio-playback-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-audio-playback-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho escuro em quatro etapas: arquivo de áudio no celular, controles, conferência do progresso e atualização." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O fluxo de trabalho mostra a abertura de um arquivo de mídia no visualizador do celular, o início da reprodução, os testes de avanço e pausa, a conferência do progresso e a reabertura da tela. <a href="/screenshots/mobile-audio-playback-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Regras da fila**

O membro precisa de acesso aos arquivos. Só entram na fila áudios cujo modo de bloqueio é **none**. Faixas apenas para visualização ou protegidas por senha ficam de fora. O dosya busca mais páginas até ter no máximo 500 faixas reproduzíveis. Se houver mais, informa **Fila limitada a 500 faixas.** Se a origem estiver vazia, informa **Sem áudio aqui.**

## Etapas

1. Em **Arquivos** no celular, entre na pasta desejada, aplique o filtro ou a ordem de classificação e abra um arquivo de áudio desbloqueado.
2. Use **Tocar**, **Pausar**, **Anterior**, **Próx.**, **Aleatório** e **Repetir**. A posição se atualiza enquanto a tela do reprodutor está montada.
3. Pressione **Anterior** após mais de três segundos para reiniciar a faixa atual. Até três segundos, abre a faixa anterior. Na primeira faixa, volta ao início.
4. Ao pressionar **Próx.**, a última faixa dá lugar à primeira. Com a repetição desligada, a reprodução automática ainda para no fim. A repetição alterna entre desligada, fila e faixa.
5. Bloqueie o celular ou deixe o app em segundo plano e teste os controles do sistema de reproduzir, pausar, anterior, próxima e posição. No Android, encerrar o app remove a notificação de reprodução.


**Recuperação da reprodução**

Se a reprodução falhar, o dosya resolve a URL assinada mais uma vez para essa faixa, recarrega, restaura a posição salva e retoma. Se a tentativa falhar, o aviso mostra **Não foi possível tocar “_title_”. Pulando.** Ao chegar ao fim da fila, o avanço após erro não volta ao início, evitando que uma última faixa que não pode ser reproduzida gere repetição sem fim.

Pedir a reprodução de um único arquivo bloqueado ou que não seja áudio retorna **Arquivo não reproduzível.** A reprodução e o cache local de metadados não criam uma cópia na nuvem nem uma nova versão do arquivo.

## Resultado esperado

A faixa desbloqueada toca na fila derivada da pasta. Os controles seguem os limites descritos. Se a URL falhar, uma única tentativa de renová-la recupera a posição ou pula a faixa com segurança.

## Guias relacionados

- [Usar prévias de mídia](/files/media-preview-controls)
- [Baixar no celular](/files/mobile-download-file)
