---
{
  "articleId": "hc-mobile-backup-live-media",
  "locale": "pt-br",
  "revision": 1,
  "title": "Fazer backup de Live Photos e fotos com movimento",
  "summary": "Copie Live Photos e fotos com movimento, diferencie falha de detecção de falha no envio do vídeo associado e entenda o limite de 25 itens na complementação de backups anteriores.",
  "category": "files",
  "articleSlug": "mobile-backup-live-media",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/mobile/src/backup/livePhoto.ts, apps/mobile/src/backup/motionPhoto.ts, apps/mobile/src/backup/orchestrator.ts, apps/mobile/src/backup/ledger.ts e apps/mobile/src/backup/transport/backgroundTransport.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "backup de mídias com movimento no celular",
    "controles de backup no celular",
    "ajuda do dosya",
    "transferência de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "39c70667f3816e475c61d31507e9e83800b1d6a52fa72a1aebdcb943fdf60789"
}
---
O dosya detecta mídias em par compatíveis durante o backup no celular. Não há opção para Live Photo ou foto com movimento: mantenha o backup normal de fotos ativo e diferencie um par nunca detectado de um vídeo associado detectado cujo envio falhou.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho de backup de mídias com movimento: mantenha Photos ativo, sem opção para pares. O dosya detecta automaticamente o vídeo associado. Confira a imagem e o vídeo e escolha a recuperação conforme o estado do registro do vídeo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho de backup de mídias com movimento: mantenha Photos ativo, sem opção para pares. O dosya detecta automaticamente o vídeo associado. Confira a imagem e o vídeo e escolha a recuperação conforme o estado do registro do vídeo. <a class="workflow-map-full" href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Como os pares funcionam**

No iOS, o componente nativo de mídia usa o identificador do item no Fotos para obter o vídeo do par. No Android, o dosya lê os primeiros 256 KiB de uma foto com movimento em busca de deslocamento XMP ou metadados de item de contêiner compatíveis. Depois, copia o vídeo que fica no final do arquivo. Se não detectar um par, o formato for incompatível ou a extração falhar, a imagem estática segue no backup e é marcada como verificada quanto ao par. Não há registro `#video` para tentar de novo. Já um limite de preparação temporária em segundo plano ou a falta de espaço deixa o resultado inconclusivo, permitindo uma sondagem posterior da imagem.

## Passos

1. Em **Ajustes do backup**, ative **Fotos** e escolha as pastas do aparelho e o destino desejados. Permita ao sistema acessar os originais e mantenha as permissões de envio e da pasta de destino.
2. Inicie um backup com uma Live Photo ou foto com movimento compatível. Não deve aparecer uma opção separada para mídias em par.
3. Em **Arquivos** na nuvem, procure a imagem estática e, se a detecção e a preparação temporária tiverem dado certo, o vídeo associado na mesma pasta. Eles têm o mesmo nome sem extensão. O fluxo dentro do processo no iOS cria um nome `.MOV`. A preparação temporária nativa em segundo plano no iOS mantém o nome do vídeo exportado. O Android cria `.MP4`.
4. Abra os dois arquivos quando o vídeo existir. A parte em movimento detectada e preparada recebe um registro próprio, com o ID da imagem mais `#video`. Só esse registro pode evitar duplicações, ter falha de envio e tentar de novo de forma independente.
5. Se imagens antigas foram enviadas antes da verificação do par, execute o backup de novo. A complementação de backups anteriores sonda no máximo 25 imagens já enviadas sem par por execução. As demais aguardam execuções posteriores.


**Contagens e recuperação**

A cobertura da biblioteca protegida no painel conta a mídia de origem, sem contar o vídeo associado como um segundo item da biblioteca. Após a preparação temporária bem-sucedida, o vídeo tem um registro `#video`. Falhas posteriores podem deixar esse registro em estados diferentes:

- Uma falha no trabalho nativo em segundo plano ou no seu registro normalmente devolve a linha a `pending` e aumenta as tentativas. O planejador em segundo plano pode tentar de novo enquanto a contagem for menor que cinco. A linha não aparece em **Itens com falha** enquanto está pendente.
- Uma falha de envio dentro do processo marca a linha como `error` e soma uma tentativa. Uma varredura posterior dentro do processo pode tentar de novo enquanto houver menos de cinco tentativas. A linha também pode aparecer em **Itens com falha**.
- Uma recusa na inicialização do envio direto registra `error` na hora. Corrija a causa e use a ação em lote **Retry all**. Não há nova tentativa por linha.

Um registro `#video` existente é agendado independentemente da imagem. Se não for possível ler o arquivo na nova preparação temporária nativa, ele fica pendente e a contagem de tentativas aumenta. Uma parada por limite de preparação temporária ou falta de espaço no aparelho deixa a sondagem inconclusiva, sem contar essa tentativa.

Se a detecção ou extração não encontrar um vídeo associado antes de existir um registro, o dosya marca a imagem como verificada quanto ao par e não cria item com falha para redefinir. Só a imagem fica no destino. Não exclua o original do aparelho até que os dois arquivos esperados abram corretamente. A imagem e o vídeo são arquivos separados na nuvem. Excluir ou mover um não altera o outro automaticamente.

## Resultado esperado

Um par detectado e enviado com sucesso gera uma imagem legível e um vídeo associado MOV ou MP4. Um par rejeitado antes da criação do registro do vídeo deixa só a imagem, sem registro para nova tentativa. Depois que existir um registro `#video`, uma falha nativa em segundo plano pode deixá-lo como `pending`, permitindo tentar de novo. Falha dentro do processo ou recusa na inicialização direta pode deixá-lo como `error`.

## Guias relacionados

- [Configurar o backup no celular](/files/mobile-photo-backup)
- [Alterar as configurações de backup](/files/mobile-backup-settings)
