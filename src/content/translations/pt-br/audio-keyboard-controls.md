---
{
  "articleId": "hc-audio-keyboard-controls",
  "locale": "pt-br",
  "revision": 3,
  "title": "Use o teclado para controlar o áudio",
  "summary": "Controle o áudio no navegador com Espaço, K, J, L, M e setas. Veja intervalos exatos dos saltos, mudança de faixa e exceções com foco em campos editáveis.",
  "category": "files",
  "articleSlug": "audio-keyboard-controls",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com base em apps/web/src/components/audio/use-audio-keys.ts, apps/web/src/components/audio/audio-player.tsx e apps/web/src/components/audio/audio-player.test.tsx. O comportamento do teclado em produção não foi testado novamente.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "controles de teclado para áudio",
    "reprodução avançada de áudio",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "196dd68c30b2038e337251464d09381ebec05d69407811513e59fdcaa5e3a5c6"
}
---
O visualizador de áudio do dosya no navegador ativa atalhos enquanto o player está aberto. Ignora teclas vindas de campos de texto, seletores e controles editáveis, para que digitar não mude a reprodução.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" alt="Fluxo pelo teclado: autorizar a reprodução, tirar o foco de controles editáveis, testar saltos e silenciamento compatíveis e conferir se cada tecla gera uma única resposta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo pelo teclado: autorize a reprodução, tire o foco de controles editáveis, teste saltos e silenciamento compatíveis e confira se cada tecla gera uma única resposta. <a class="workflow-map-full" href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

### Referência de atalhos

- Espaço ou K alterna entre reproduzir e pausar.
- J recua 15 segundos. L avança 15 segundos.
- Seta para a esquerda ou direita recua ou avança 5 segundos.
- Shift+Seta para a esquerda escolhe a faixa anterior da fila. Shift+Seta para a direita escolhe a próxima.
- M alterna o silenciamento.

## Etapas

1. Abra um áudio reproduzível no visualizador web e selecione **Tocar** uma vez para que o navegador autorize a reprodução.
2. Tire o foco de campos de texto, seletores ou campos editáveis de comentário.
3. Pressione Espaço ou K e confira se o ícone de reprodução ou pausa e o tempo decorrido respondem juntos.
4. Pressione J e L para testar saltos de 15 segundos. Perto do início ou do fim, o salto fica limitado ao intervalo entre 0 e a duração conhecida.
5. Teste as setas sem teclas modificadoras para avançar ou voltar 5 segundos. O dosya impede que essas setas naveguem pelo visualizador externo de arquivos.
6. Se **A seguir** tiver outras faixas, use Shift+Esquerda e Shift+Direita. Shift+Esquerda sempre seleciona a linha anterior. Diferentemente do botão **Faixa anterior**, não reinicia primeiro uma faixa que já toca há mais de 3 segundos.
7. Pressione M e confira se o ícone de volume mostra áudio silenciado ou restaurado.


### Se um atalho não fizer nada

Teclas com Meta, Control ou Alt são ignoradas. O comando também é ignorado quando o foco está em input, textarea, select ou em um elemento editável. Clique no fundo do player e tente de novo. As ações de faixa anterior e próxima param nas extremidades da lista.

Se aparecer **Este navegador não consegue decodificar este formato de áudio. Baixe o arquivo para reproduzir em outro app.**, atalhos não farão o navegador decodificar o original. Baixar cria uma cópia local, sem reparar o arquivo na nuvem.

## Resultado esperado

Cada atalho compatível altera exatamente uma vez o tempo decorrido, a reprodução, o silenciamento ou a linha ativa da fila. O arquivo e a ordem da fila ficam intactos.

## Guias relacionados

- [Gerencie a fila de reprodução de áudio](/files/audio-queue)
- [Navegue pelo áudio na forma de onda](/files/audio-waveform-seek)
