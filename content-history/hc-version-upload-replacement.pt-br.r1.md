---
{
  "articleId": "hc-version-upload-replacement",
  "locale": "pt-br",
  "revision": 1,
  "title": "Enviar um arquivo substituto como nova versão",
  "summary": "Use Enviar nova versão, acompanhe o painel de envios, confira o mesmo ID de arquivo com um número de versão maior e entenda os limites atuais para envios simultâneos.",
  "category": "files",
  "articleSlug": "version-upload-replacement",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/web/src/pages/files.tsx, apps/web/src/lib/upload-runner.ts, apps/api/src/pages/api/upload/init.ts e apps/web/src/components/file-viewer.tsx em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "enviar versão substituta",
    "operações no histórico de versões",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "3181fad4f180153dc2db600034121cc973d0347c0e570af2b5da87da300c45ee"
}
---
**Enviar nova versão** envia o arquivo local escolhido pelo mecanismo de envios compartilhado, com o ID do arquivo existente na nuvem. O nome local não cria um segundo registro na nuvem neste fluxo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-upload-replacement-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" alt="Mapa de quatro passos adaptado ao tema: escolher Upload new version, selecionar um arquivo local, acompanhar o painel de envios e conferir a nova linha Latest." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O fluxo de trabalho de substituição preserva o registro na nuvem ao acrescentar os novos bytes. <a class="workflow-map-full" href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Em **Arquivos**, confira o arquivo alvo na nuvem pelo nome, caminho, detalhes e versão atual. É preciso ter `upload_files` para a ação aparecer no menu de contexto.
2. Abra o menu do alvo e escolha **Enviar nova versão**. O seletor oculto aceita um arquivo local para esse alvo.
3. Selecione o arquivo substituto. O dosya informa imediatamente **Enviando versão — Envio de [nome local] em andamento. Acompanhe no painel de envios.**
4. Mantenha o app aberto e use o painel de envios para acompanhar, cancelar ou retomar. O mecanismo compartilhado usa transporte em várias partes acima do limite configurado e aplica limites de plano, armazenamento, extensão, membro e simultaneidade.
5. Após a conclusão, reabra o alvo e escolha **Versões**. A nova linha de maior número deve ser **Atual**. O arquivo na nuvem mantém o ID original e sua identidade na lista.
6. Veja a prévia da nova linha e compare o tamanho, o comportamento do MIME e o conteúdo. Se o envio falhar, confira o painel antes de selecionar o arquivo local de novo para evitar uma tentativa duplicada desnecessária.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Detalhes de versões de um arquivo na nuvem, com v3 Latest e duas linhas anteriores preservadas." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>Uma substituição concluída acrescenta outra linha numerada ao histórico desse mesmo arquivo. <a href="/screenshots/file-versions-2026-10-10.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Limite para envios concorrentes.** A API de envio aceita `expected_version` e pode rejeitar clientes desatualizados, mas esta ação de Arquivos só coloca na fila o ID do espaço de trabalho, o ID do arquivo alvo e o arquivo selecionado. Ela não fixa a versão atual vista antes de abrir o seletor. Confira a versão Atual de novo após a conclusão se colaboradores puderem estar enviando ao mesmo tempo.

## Resultado esperado

O registro existente na nuvem ganha uma nova revisão Atual, mantém as versões anteriores e continua acessível pelo mesmo ID de arquivo. A operação não acrescenta outra linha de arquivo com o mesmo nome.

## Guias relacionados

- [Revisar todas as versões do alvo](/files/version-history)
- [Confirmar a identidade do registro nos detalhes do arquivo](/files/file-details)
