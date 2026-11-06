---
{
  "articleId": "hc-audio-troubleshoot-seek-unavailable",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva a navegação indisponível no áudio",
  "summary": "Recupere a navegação no áudio sem análise da forma de onda usando o controle simples de posição e conferindo duração e limite de 80 MiB para análise.",
  "category": "files",
  "articleSlug": "audio-troubleshoot-seek-unavailable",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com base em apps/web/src/components/audio/use-peaks.ts, apps/web/src/components/audio/waveform.tsx, apps/web/src/components/audio/audio-player.tsx e packages/audio-player/src/peaks/extract.ts. A navegação no áudio em produção não foi testada novamente.",
  "related": [
    "hc-audio-queue",
    "hc-audio-lyrics-troubleshoot"
  ],
  "keywords": [
    "resolver navegação indisponível no áudio",
    "detalhes de solução de problemas de áudio",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "59308074c3c0b3f2feafd45d22b2fbd08952f68b69201eefa05544da99b243c9"
}
---
Gerar a forma de onda e mudar a posição do áudio são coisas distintas. Sem análise de picos de amplitude, o dosya mostra um controle deslizante simples **Buscar**, desde que o player obtenha uma duração útil.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14.webp" alt="Recupere a navegação no áudio: distinga a forma de onda do controle simples Seek, confirme a duração, teste um arquivo pequeno e identifique o limite de 80 MiB ou de decodificação." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Recupere a navegação: distinga forma de onda e controle simples Seek, confirme a duração, teste um arquivo pequeno e identifique o limite de 80 MiB ou de decodificação. <a class="workflow-map-full" href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

### Por que a forma de onda pode sumir

O navegador baixa o arquivo bruto inteiro para analisar picos de amplitude só se o tamanho armazenado for de até 80 MiB. Decodifica a 8 kHz, reduz a 900 picos de amplitude e guarda-os em cache por ID e versão do arquivo. O controle alternativo aparece se o tamanho for maior ou se houver falha ao buscar os bytes brutos ou decodificá-los.

## Etapas

1. Abra o arquivo e aguarde os metadados de mídia. Confira se vê a forma de onda no canvas ou um controle deslizante simples chamado **Buscar**.
2. Se aparecer o controle simples, arraste o marcador após a duração aparecer. Setas esquerda e direita sem modificador também mudam a posição em 5 segundos quando a tecla é processada pelo player.
3. Confira se o tempo decorrido muda. A posição fica entre zero e a duração conhecida. Por isso, um fluxo com duração `0` não pode ir a um ponto posterior.
4. Teste um áudio pequeno comprovadamente válido. Se a forma de onda aparecer nele, a análise está disponível. O original provavelmente passou de 80 MiB ou falhou ao decodificar.
5. Se o player mostrar **Este navegador não consegue decodificar este formato de áudio. Baixe o arquivo para reproduzir em outro app.**, use um player local compatível ou envie uma cópia de teste convertida separadamente.


### O que muda ao tentar de novo

A extração de picos de amplitude ocorre no navegador. Não há fila de processamento no servidor para aguardar. Reabrir a mesma versão pode resolver uma falha temporária de busca. Picos obtidos com sucesso e guardados em cache devem voltar para aquele arquivo e versão. Enviar bytes diferentes cria outro alvo de análise.

O controle alternativo pode aparecer mesmo sem picos da forma de onda. Se ficar em zero, confira a compatibilidade do navegador e a duração na origem, em vez de aguardar repetidamente uma tarefa em segundo plano inexistente. Controles de reprodução e análise não editam bytes na nuvem.

## Resultado esperado

A forma de onda criada a partir de 900 valores de pico ou o controle simples **Buscar** permite levar a reprodução a um tempo válido. Um limite documentado de tamanho ou decodificação explica os casos em que a visualização ou navegação continua indisponível.

## Guias relacionados

- [Navegue pelo áudio com a forma de onda](/files/audio-waveform-seek)
- [Resolva problemas de reprodução de áudio](/files/audio-troubleshoot-no-playback)
