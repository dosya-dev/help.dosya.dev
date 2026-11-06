---
{
  "articleId": "hc-lightroom-connection-browser-not-open",
  "locale": "pt-br",
  "revision": 1,
  "title": "Corrija a página de conexão do Lightroom que não abre",
  "summary": "Se o Lightroom não abrir o navegador de aprovação, monte a URL oficial com o código, conclua a aprovação e mantenha a janela de consulta periódica aberta.",
  "category": "integrations",
  "articleSlug": "lightroom-connection-browser-not-open",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua, apps/lightroom/dosya.lrdevplugin/DosyaHttp.lua, apps/api/src/lib/lightroom/connect.ts e apps/web/src/pages/connect/lightroom.tsx em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "navegador de conexão do Lightroom não abre",
    "resolver problemas de conexão e publicação no Lightroom",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "96c1700a94fcbed6450973fe3cd5ccc67410a57633f5a3f6363029773ba5e5ca"
}
---
O Lightroom pede ao sistema operacional que abra a URL de aprovação, mas a extensão não mostra a URL nem oferece um botão de cópia se a abertura falhar. A janela mostra o código de usuário, então você pode reconstruir a rota oficial sem cancelar a requisição ainda ativa.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" alt="Mapa do fluxo de trabalho em quatro passos para corrigir a página de conexão do Lightroom que não abre: mantenha a janela de conexão aberta e copie à mão o código XXXX-XXXX. Entre pela rota oficial e preserve o valor do parâmetro code. Volte à consulta periódica e aguarde Connected to dosya. Substitua a requisição expirada após dez minutos, sem reutilizar o código antigo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Mantenha a janela de conexão aberta e copie à mão o código XXXX-XXXX.” e termina com “Substitua a requisição expirada após dez minutos, sem reutilizar o código antigo.” <a class="workflow-map-full" href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14-dark.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Deixe **Connect to dosya** aberto e copie à mão o código `XXXX-XXXX` exibido. Cancelar encerra a consulta local, mesmo que a requisição no servidor continue pendente.
2. Abra um navegador atualizado e digite `https://app.dosya.dev/connect/lightroom?code=XXXX-XXXX`, trocando o marcador pelo código exato do Lightroom.
3. Entre com uma sessão normal do titular da conta. Se a página disser que a requisição está incompleta, confira o valor do parâmetro `code=` e mantenha o hífen ou digite os mesmos oito caracteres.
4. Compare o código grande no navegador com o do Lightroom, escolha o espaço de trabalho necessário e selecione **Permitir** só se o nome do dispositivo for o do seu computador com Lightroom Classic.
5. Volte ao Lightroom sem fechar a janela de progresso. Ele consulta a cada 3 segundos e deve mostrar **Connected to dosya** após receber a chave de uso único.
6. Se a requisição chegar a 10 minutos, inicie outra autorização com **Connect...**. Uma URL expirada não pode ser reativada, e seu código não deve ser reutilizado.

**Por que o navegador pode não abrir.** A extensão delega a abertura diretamente a `LrHttp.openUrlInBrowser` do Lightroom. Ela não tem navegador interno nem retorno para o Lightroom. Problemas no navegador padrão ou no tratamento de URLs pelo sistema operacional ficam fora do serviço de aprovação.

**Não compartilhe a URL.** A página avisa que quem recebeu o link de outra pessoa deve escolher **Negar**. Comparar o código nas duas interfaces vincula sua ação local intencional à aprovação no navegador.

## Resultado esperado

A página de aprovação aberta manualmente aceita o código ainda ativo, o Lightroom recebe a aprovação antes do fim da validade e a seção de conta mostra o espaço de trabalho escolhido.

## Guias relacionados

- [Conecte o Lightroom](/integrations/lightroom-connect-catalog)
- [Publique uma galeria do Lightroom](/integrations/lightroom-publish-gallery)
