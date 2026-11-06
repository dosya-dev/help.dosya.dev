---
{
  "articleId": "hc-carplay-voice",
  "locale": "pt-br",
  "revision": 1,
  "title": "Use controle por voz com áudio do dosya",
  "summary": "Use a busca de mídia da Siri para um único áudio do dosya. Entenda espaço ativo, ambiguidade, ausência de resultado, inicialização a frio e limites de segurança.",
  "category": "files",
  "articleSlug": "carplay-voice",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com base em apps/mobile/src/incar/voice.ts, apps/mobile/src/incar/search.ts, apps/mobile/modules/dosya-siri-search/ios/SiriSearchModule.swift, apps/mobile/modules/dosya-siri-search/ios/DosyaPlayMediaIntentHandler.swift, apps/mobile/src/incar/carplayNative.ts e apps/mobile/app.config.ts. O reconhecimento Siri em produção não foi testado na estrada.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "voz no CarPlay",
    "áudio no carro",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "749977d1a0fa58d40d90cfc573259daf0165fffe1ade9eae1a7b118d2b2bc301"
}
---
O suporte a intenções de mídia da Siri só existe numa compilação iOS do dosya criada com `DOSYA_CARPLAY=1`. Compilações padrão de produção o omitem enquanto a autorização CarPlay da Apple, que é restrita, estiver indisponível. Numa compilação autorizada, a ponte passa o texto falado de mídia, artista ou álbum à busca do espaço de trabalho ativo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-voice-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-voice-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" alt="Fluxo Siri em compilação autorizada: confirmar intenções de mídia do dosya, pedir um único áudio desbloqueado e conferir o título no Now Playing nativo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo Siri em compilação autorizada: confirme intenções de mídia do dosya disponíveis, peça um único áudio desbloqueado e confira o título no Now Playing nativo. <a class="workflow-map-full" href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-voice-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

### Antes de começar

- Confira se a compilação instalada oferece a integração de mídia Siri. Entre na sua conta no iPhone e escolha o espaço de trabalho correto antes de conectar ao veículo.
- Escolha um nome de áudio ou uma frase de caminho com resultado único. A busca usa resultados do dosya. Não faz busca semântica nos metadados de artista ou álbum lidos pelo navegador.
- Pratique com o carro estacionado. O código JavaScript não implementa seletor de ambiguidade na tela nem recuperação falada.

## Etapas

1. Confira o áudio desejado em **Arquivos** no iPhone e anote um trecho distinto do nome armazenado.
2. Numa compilação autorizada, peça à Siri a reprodução de mídia no dosya com essa frase única. As palavras exatas variam com o idioma da Siri e o vocabulário disponível para o app.
3. O dosya restaura a sessão móvel e lê o último espaço de trabalho ativo. Uma consulta na inicialização a frio fica guardada até o JavaScript estar pronto. Com o app aberto, chega como evento.
4. A busca filtra arquivos por tipo de áudio, mas não remove resultados bloqueados. Com exatamente um áudio e nenhuma pasta, pede ao player uma fila **Resultados** de uma faixa. Um arquivo reproduzível e desbloqueado toca. Um resultado bloqueado ou inelegível é removido ao montar a fila, não toca e pode mostrar **Arquivo não reproduzível.**
5. Confira o título no Now Playing nativo. Se nada iniciar, examine antes no iPhone se há bloqueio ou recusa de reprodução. Confira então o espaço de trabalho ativo e torne a frase mais distinta se o resultado era ambíguo.


### Sem resultado, ambiguidade e erros

Se não houver arquivos nem pastas correspondentes, não há reprodução nem explicação visível. Um único áudio bloqueado ou não reproduzível pode mostrar **Arquivo não reproduzível.**, embora o resolvedor retorne internamente `played` após pedir ao player que o inicie. Erros de busca só ficam no registro do app. Resultados com vários arquivos ou até uma pasta junto de um arquivo são ambíguos e não iniciam a reprodução. Consulta vazia, espaço ativo ausente ou sessão encerrada terminam sem ação.

A ação por voz não renomeia, move, exclui nem edita o áudio. Renomear na nuvem para tornar o nome único é outra operação persistente e pode afetar links ou colaboradores. Prefira um item de teste distinto antes de mudar nomes em produção.

## Resultado esperado

Numa compilação autorizada, um único áudio reproduzível e desbloqueado inicia numa fila de um item. Resultados ambíguos, vazios, sem sessão, com falha, bloqueados ou não reproduzíveis exigem uma conferência no iPhone.

## Guias relacionados

- [Navegue pela biblioteca de áudio CarPlay](/files/carplay-browse-library)
- [Navegue pelos arquivos com backup no celular](/files/mobile-browse-files)
