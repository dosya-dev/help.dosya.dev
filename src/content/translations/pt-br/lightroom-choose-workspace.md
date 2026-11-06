---
{
  "articleId": "hc-lightroom-choose-workspace",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolha um espaço de trabalho para publicar pelo Lightroom",
  "summary": "Vincule um catálogo do Lightroom Classic ao espaço de trabalho correto no dosya, confira o código de dispositivo e tenha as permissões de envio, pastas e compartilhamento.",
  "category": "integrations",
  "articleSlug": "lightroom-choose-workspace",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente no código-fonte em 2026-10-14 em apps/web/src/pages/connect/lightroom.tsx, apps/api/src/pages/api/lightroom/connect/decide.ts, apps/api/src/lib/lightroom/connect.ts, apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua e apps/lightroom/dosya.lrdevplugin/DosyaPluginInfoProvider.lua. O comportamento em produção de “Escolha um espaço de trabalho para publicar pelo Lightroom” não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "escolher espaço de trabalho no Lightroom",
    "configurar Lightroom Classic",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "19b67ae9dec57f9a8b809b2266de38f39a6f999cba0d89f707de01f8bd4b28dd"
}
---
Escolha o espaço de trabalho na aprovação do dosya no navegador, não nas configurações de publicação após conectar. A chave de API resultante do Lightroom fica fixada em todo esse espaço de trabalho e não pode ser editada. Reconecte para escolher outro espaço de trabalho.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" alt="Mapa do fluxo de trabalho em quatro passos para escolher um espaço de trabalho no Lightroom: escolha Connect e mantenha o código correspondente visível. Entre normalmente e compare os códigos do navegador e Lightroom. Escolha o valor exato de Publish galleries to workspace. Após Allow, volte ao Lightroom ou feche a aba enquanto a consulta periódica continua." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Escolha Connect no Lightroom e mantenha o código correspondente visível.” e termina com “Após Allow, volte ao Lightroom ou feche a aba enquanto a consulta periódica continua.” <a class="workflow-map-full" href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14-dark.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. No Lightroom Classic, escolha **Connect**, mantenha o código `XXXX-XXXX` visível e deixe a extensão abrir a página de aprovação do dosya.
2. Entre como titular da conta e compare o código do navegador com o do Lightroom. Negue a requisição se outra pessoa forneceu o link.
3. Em **Publicar galerias no espaço de trabalho**, escolha o espaço de trabalho exato. O espaço de trabalho ativo no dosya vem selecionado se estiver disponível. Caso contrário, é usado o espaço de trabalho da primeira participação.
4. Confirme que sua função sem restrição tem as permissões **upload_files**, **create_folders** e **create_share_links** e escolha **Permitir**.
5. Leia **Voltar ao Lightroom Classic**. Você pode voltar ao Lightroom ou fechar a aba após **Permitir**. A extensão faz uma consulta periódica independente a cada 3 segundos e salva a chave aprovada e o nome do espaço de trabalho.
6. Em File → Plug-in Manager, execute a verificação da conexão e confira os nomes do usuário e do espaço de trabalho conectados.

A requisição expira após 600 segundos e usa um código legível de 8 caracteres. Escolha **Connect** de novo para gerar outro. Se a lista estiver vazia, aparece **You have no workspace to publish to**. Contas Free podem ter 3 chaves de API, e todas as contas, 20. Em caso de recusa pelo limite, a orientação é revogar uma chave sem uso em **Settings → API keys**. Para trocar de espaço de trabalho depois, desconecte e reconecte.

## Resultado esperado

A extensão salva uma chave chamada `Lightroom Classic: <device>` e informa o espaço de trabalho selecionado. A publicação pode criar pastas, enviar arquivos e criar links de galeria apenas dentro das permissões desse espaço de trabalho.

## Guias relacionados

- [Crie e gerencie chaves de API](/developers/api-key)
- [Escolha um aplicativo do dosya](/account/choose-app)
