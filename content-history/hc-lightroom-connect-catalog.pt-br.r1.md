---
{
  "articleId": "hc-lightroom-connect-catalog",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conecte um catálogo do Lightroom ao dosya",
  "summary": "Conecte o Lightroom Classic com aprovação no navegador em até dez minutos, confira o código de oito caracteres, escolha um espaço de trabalho e confirme a conta salva.",
  "category": "integrations",
  "articleSlug": "lightroom-connect-catalog",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua, apps/api/src/lib/lightroom/connect.ts, apps/web/src/pages/connect/lightroom.tsx e apps/api/src/pages/api/lightroom/connect/decide.ts em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "conectar catálogo do Lightroom",
    "configurar Lightroom Classic",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "72158d6b91ddce90cdd97338383e5c21bf679d00ca98be42aaaee5e340d15b9e"
}
---
A extensão usa autorização por código de dispositivo porque o Lightroom Classic não recebe redirecionamentos do navegador. A requisição dura 600 segundos, com consulta periódica a cada 3 segundos. A aprovação web cria uma chave de API separada de acesso total para o espaço de trabalho escolhido.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" alt="Mapa do fluxo de trabalho em quatro passos para conectar um catálogo do Lightroom ao dosya: escolha Connect no Plug-in Manager e inicie uma requisição de dez minutos. Entre como titular, sem sessão de representação ou chave. Mantenha a consulta periódica de aprovação no Lightroom, com três segundos entre consultas. Leia Connected as e o espaço de trabalho e execute Check connection uma vez." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Escolha Connect no Plug-in Manager e inicie uma requisição de dez minutos.” e termina com “Leia Connected as e o espaço de trabalho e execute Check connection uma vez.” <a class="workflow-map-full" href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14-dark.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. No Lightroom Classic, abra **File → Plug-in Manager**, selecione **dosya.dev** e escolha **Connect...** na seção **dosya account**.
2. Mantenha o progresso **Connect to dosya** aberto. Ele muda para `Waiting for approval in your browser, code XXXX-XXXX` depois que o dosya cria a requisição.
3. No navegador aberto, entre como titular da conta. Sessões de representação, autenticação por chave de API e participação restrita a uma pasta não podem aprovar esta conexão.
4. Confira se o código de oito caracteres no navegador é idêntico ao do Lightroom, escolha **Publicar galerias no espaço de trabalho** e selecione **Permitir**. Escolha **Negar** se a requisição não for sua.
5. Aguarde a consulta periódica do Lightroom. Erros temporários de rede ou servidor geram novas tentativas até o prazo de 10 minutos. Uma resposta de limite de requisições aumenta o intervalo em 2 segundos, até 30 segundos.
6. Confirme **Connected to dosya** e leia `Connected as <user>, workspace <name>`. Use **Check connection** uma vez se precisar de uma nova verificação do servidor e do status de armazenamento.

**Permissões necessárias.** A aprovação exige participação sem restrição no espaço de trabalho, com `upload_files`, `create_folders` e `create_share_links`. A página também recusa a aprovação se a conta atingiu o limite de chaves de API e orienta você a usar **Settings > API keys**.

**Comprovação de segurança.** A primeira consulta após a aprovação recebe a chave como texto em claro uma única vez, salva no repositório de senhas do Lightroom e consome a requisição. O dosya registra a criação da chave de API e envia o mesmo aviso obrigatório de integração usado para outras chaves novas.

## Resultado esperado

O Lightroom informa a identidade e o espaço de trabalho pretendidos como conectados, **Check connection** funciona, e o navegador orienta você a voltar ao Lightroom Classic e fechar a aba.

## Guias relacionados

- [Crie e gerencie chaves de API](/developers/api-key)
- [Escolha um aplicativo do dosya](/account/choose-app)
