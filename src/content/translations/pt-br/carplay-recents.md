---
{
  "articleId": "hc-carplay-recents",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abra áudios do dosya tocados recentemente",
  "summary": "Use o histórico na raiz do CarPlay no iPhone, distinga áudio retomado de reiniciado e resolva uma faixa salva na nuvem que deixou de estar acessível.",
  "category": "files",
  "articleSlug": "carplay-recents",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com base em apps/mobile/src/incar/browseScreen.ts, apps/mobile/src/incar/recents.ts, apps/mobile/src/incar/historyHooks.ts e apps/mobile/src/incar/browseScreen.test.ts em 2026-10-14. Nenhum hardware CarPlay em produção foi conectado.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "áudios recentes no CarPlay",
    "áudio no carro",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "0bfb68d082dacc89681340c55c2e42ab9cfbf88ecbc6dfd41ce4db08af505448"
}
---
O dosya põe o histórico de reprodução no topo da lista raiz do CarPlay. Não há tela ou botão **Recents** separado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-recents-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-recents-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" alt="Histórico CarPlay: Continue Listening na posição salva e faixas recentes que reiniciam em zero." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Escolha entre uma linha com retomada e faixas recentes filtradas pelo espaço de trabalho. Um item recente comum começa do início. <a class="workflow-map-full" href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-recents-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Como funciona o histórico

O CarPlay só funciona no iPhone e exige a autorização CarPlay da Apple, uma sessão conectada que possa ser restaurada e um espaço de trabalho ativo.

Quando o áudio fica ativo, o dosya guarda a identidade e a origem localmente. A posição salva é atualizada a cada 2 segundos. O dispositivo guarda até 20 IDs de arquivos recentes entre todos os espaços de trabalho e mostra só as entradas do ativo.

**Continuar ouvindo** retoma o único item atual na posição salva positiva. Outras linhas começam em 0:00. Ambas as opções buscam o arquivo escolhido e o reproduzem sozinho. Nenhuma reconstrói a fila anterior da pasta.

## Etapas

1. Com o carro estacionado, conecte o iPhone e abra **dosya** no CarPlay.
2. Confira o espaço de trabalho ativo no iPhone. Sem sessão, aparece **Abra o dosya no iPhone para entrar**.
3. Escolha **Continuar ouvindo** para usar a posição salva.
4. Selecione uma linha seguinte do histórico para reiniciar essa faixa.
5. Confira o título no Now Playing antes de dirigir.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Prévia no iPhone para conferir um áudio na nuvem quando a linha salva no CarPlay não o reproduz." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Confira no iPhone se o arquivo salvo continua acessível quando selecionar a linha do histórico CarPlay não faz nada. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

**Continuar ouvindo** abre o arquivo e vai à posição salva. Uma linha recente comum começa em zero. Nenhuma muda dados na nuvem. Sair da conta limpa as duas tabelas de histórico para que outra conta não as veja.

Faixas salvas excluídas, sem acesso ou offline não geram diálogo no CarPlay. O toque não faz nada. Uma linha desatualizada pode permanecer até novas reproduções passarem do limite de 20 entradas ou os dados da conta serem apagados.

## Solução de problemas

- **Não aparece histórico.** Reproduza um áudio desbloqueado no iPhone, confira o espaço de trabalho e reconecte.
- **A retomada fica um pouco atrás.** A posição salva segue o intervalo de 2 segundos.
- **Uma linha não faz nada.** Confira a conexão e o acesso ao arquivo no iPhone.
- **Aparece a linha para entrar.** Restaure a sessão no iPhone.

## Guias relacionados

- [Controles de prévia de mídia](/files/media-preview-controls)
- [Navegue pelos arquivos no celular](/files/mobile-browse-files)
