---
{
  "articleId": "hc-carplay-search",
  "locale": "pt-br",
  "revision": 1,
  "title": "Busque áudio do dosya pela tela do carro",
  "summary": "Use a busca de áudio no carro só pela Siri, entenda as regras de resultado único e diagnostique silêncio por ambiguidade, falta de resultados ou sessão encerrada.",
  "category": "files",
  "articleSlug": "carplay-search",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com base em apps/mobile/src/incar/search.ts, voice.ts, apps/mobile/src/player/queue.ts, controller.ts, apps/mobile/src/files/api.ts, apps/mobile/app.config.ts e apps/api/src/pages/api/search.ts em 2026-10-14. Siri e CarPlay em produção não foram acionados.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "buscar áudio no CarPlay",
    "áudio no carro",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "815520cdad8eac9be26ce8a1b338d633451b9108825df1d60d777bea969a2117"
}
---
O dosya não tem controle **Search** para digitar nem tela de busca no CarPlay. A busca pela Siri no carro só existe numa compilação iOS autorizada criada com `DOSYA_CARPLAY=1`. Compilações padrão omitem as pontes Siri e CarPlay enquanto a autorização CarPlay da Apple, que é restrita, estiver indisponível. Se habilitada, a intenção da Siri busca no espaço de trabalho ativo e toca só um áudio sem ambiguidade.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-search-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-search-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-search-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-search-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-search-workflow-map-2026-10-14.webp" alt="Busca de áudio pela Siri: espaço de trabalho ativo, filtro de áudio, reprodução única e silêncio com resultados ambíguos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use uma consulta distinta para a busca retornar exatamente um áudio e nenhuma pasta correspondente antes de tocar. <a class="workflow-map-full" href="/screenshots/carplay-search-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-search-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-search-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Regras de busca

A ponte Siri nativa aceita consultas com o app aberto ou numa inicialização a frio. O dosya restaura a sessão salva antes de ler o espaço de trabalho ativo.

A busca exige a permissão `access_files` da função e retorna até 50 arquivos e 50 pastas na primeira página padrão. O dosya mantém pastas correspondentes, mas filtra arquivos para áudio reconhecido. Só tenta tocar se houver exatamente um áudio e nenhuma pasta, numa fila de uma faixa chamada **Resultados**.

Resultados com vários áudios, um áudio e uma pasta ou pastas sem áudio são ambíguos. Nenhuma pasta e nenhum áudio significam ausência de resultado. O app não oferece lista alternativa nem anúncio. Nos dois casos, a reprodução fica como estava. Não há segunda página nesse caminho Siri. Resultados após os primeiros 50 arquivos ou 50 pastas não afetam a decisão.

O único áudio também precisa estar desbloqueado. A busca pode retornar um arquivo com `lock_mode` definido, e o resolvedor de voz ainda relata internamente `played`. O player remove a faixa bloqueada, mantém a reprodução e mostra **Arquivo não reproduzível.** no iPhone.

## Etapas

1. Entre na sua conta no iPhone, escolha o espaço de trabalho desejado e use uma função com permissão `access_files`.
2. Escolha um trecho distinto do nome de um áudio desbloqueado que não seja também nome de pasta.
3. Com o carro estacionado, acione a intenção de áudio do dosya na Siri e fale esse trecho.
4. Aguarde o resultado único tocar.
5. Compare Now Playing com o nome esperado.
6. Se ficar em silêncio, ajuste a frase depois ou navegue por pastas, sem interagir ao dirigir.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Prévia no iPhone para confirmar o nome exato do áudio antes de uma consulta única pela Siri." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Confira nome e pasta no iPhone para os termos falados não coincidirem com outro resultado na nuvem. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Um áudio desbloqueado sem pasta correspondente inicia numa fila individual. A busca não altera nenhum item.

Sessão ausente, consulta vazia, espaço de trabalho ausente, falha da API, ambiguidade ou nenhum resultado mantêm a reprodução como estava. Erros ficam no registro do iPhone, sem alerta CarPlay.

## Solução de problemas

- **Não há botão Search.** Use a Siri. Não há busca digitada no carro.
- **Um título preciso não faz nada.** Procure uma pasta correspondente, outro nome de áudio ou resultado após os primeiros 50.
- **O iPhone mostra Arquivo não reproduzível.** O único áudio está bloqueado. Desbloqueie-o em Arquivos antes de repetir a consulta.
- **A função não tem resultados.** Peça `access_files` ao administrador ou use uma função que já tenha a permissão.
- **Busca no espaço errado.** Mude antes o espaço de trabalho ativo no iPhone.
- **A inicialização a frio fica em silêncio.** Restaure a sessão e tente com o carro estacionado.
- **Um PDF corresponde às palavras.** Arquivos sem áudio são filtrados.

## Guias relacionados

- [Controles de prévia de mídia](/files/media-preview-controls)
- [Navegue pelos arquivos no celular](/files/mobile-browse-files)
