---
{
  "articleId": "hc-license-redeem",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resgate uma licença de armazenamento ou um cupom",
  "summary": "Resgate com segurança uma licença do Gumroad ou cupom do dosya, confirme o pacote e a duração e confira sua contribuição no registro de armazenamento da conta.",
  "category": "account",
  "articleSlug": "redeem-license",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com apps/web/src/pages/redeem.tsx, apps/api/src/pages/api/licenses/redemption-intents.ts, apps/api/src/pages/api/licenses/redemption-claims/[claim].ts e apps/api/src/pages/api/licenses/redemption-claims/[claim]/activate.ts em 2026-10-14. Não houve tentativa de resgate em produção.",
  "related": [
    "hc-license-manage",
    "hc-checkout-verify",
    "hc-storage-usage",
    "hc-contact-support"
  ],
  "keywords": [
    "resgatar licença",
    "licença do Gumroad",
    "código de cupom",
    "pacote de armazenamento",
    "resgatar código",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "9d60b77eae70f48d9c7414a801c7fea75b4a5540917693df4bda5f2a4e1b34ea"
}
---
A página aceita **Licença do Gumroad** ou **Código de cupom** e troca o segredo por uma autorização de resgate opaca de uso único. Só essa autorização acompanha o login.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-light-href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/redeem-license-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/redeem-license-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/redeem-license-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho de resgate: Gumroad license ou Coupon code, autorização protegida, confirmação da conta e Storage live." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Informe o segredo uma vez, continue com a autorização opaca, ative o pacote conferido e verifique Storage live na conta desejada. <a class="workflow-map-full" href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-light-href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/redeem-license-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra `/redeem`, escolha a origem correta e informe o código. O campo do Gumroad aceita até 128 caracteres e o de cupom, até 64. Ambos rejeitam caracteres de controle. Cupons seguem o formato `DOSYA-…`.
2. Passe por **Protegendo seu código de licença**. A página informa que o código é trocado por uma autorização de resgate e não fica salvo no navegador.
3. Entre ou crie a conta desejada do dosya e verifique seu e-mail. O resgate recusa endereços não verificados com **Verify your dosya.dev email before redeeming a license.**
4. Confira nome do pacote, contribuição de armazenamento, provedor, período ou data de término e total atual acumulado. Confirme a ativação uma vez.
5. Confira **Armazenamento ativo**. Abra **Cobrança** → **Pacotes resgatados** e compare a contribuição com **Limite total**.

A autorização de resgate opaca dura 15 minutos. Cinco tentativas de cupom desconhecido causam bloqueio por 15 minutos. A criação de autorizações tem limite de 10 tentativas por IP por hora. Falhas do provedor retornam **We could not verify this license right now. Please try again.** e mantêm a autorização para outra tentativa. A API permite tentar de novo após um conflito passageiro de reserva ou **This redemption is already in progress. Please try again shortly.** Uma autorização reservada a outra conta ou um código usado, vencido, inválido ou indisponível exige a conta titular ou outra autorização válida.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Registro de armazenamento com a contribuição do pacote resgatado e seu efeito em Total limit, em negrito." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Compare o valor Adds do pacote com o registro para não confundir um resgate duplicado ou desatualizado com nova capacidade. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O pacote adiciona os bytes informados uma vez. O código original não fica no estado de continuação do navegador. **Cobrança** registra o ciclo de vida da concessão de licença.

Para **This coupon code was already used** ou **Este link de resgate expirou**, obtenha um novo código válido. Use **Resgatar outro** só para outro pacote.

## Guias relacionados

- [Gerencie os pacotes resgatados](/account/manage-license-storage)
- [Confira o armazenamento após uma ampliação](/account/plan-verify-storage-upgrade)
