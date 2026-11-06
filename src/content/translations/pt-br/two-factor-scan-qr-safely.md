---
{
  "articleId": "hc-two-factor-scan-qr-safely",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escanear o código QR do app de autenticação com segurança",
  "summary": "Escaneie localmente o código QR de autenticação do dosya. Proteja o segredo compartilhado que ele contém e confirme os seis dígitos da configuração sem expor credenciais.",
  "category": "account",
  "articleSlug": "two-factor-scan-qr-safely",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente no código de apps/web/src/pages/profile/password.tsx e apps/api/src/lib/totp.ts. Não foram feitas alterações de 2FA em produção.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "escanear QR de verificação em duas etapas com segurança",
    "operações de verificação em duas etapas",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "835ec83b5f986ff9e276672a69f87ebb3f6e2fd13d184c51f5a0585d4ea4e166"
}
---
O código QR de autenticação contém o mesmo segredo compartilhado exibido como texto em claro abaixo dele. Quem copiar qualquer um dos dois poderá gerar seus códigos futuros. Trate a tela de configuração como uma senha.

<figure class="help-screenshot"><a href="/screenshots/two-factor-scan-qr-safely-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-scan-qr-safely-help-workflow-2026-10-14.webp" alt="Mapa de configuração segura do QR: Enable authenticator, geração local, leitura controlada, Verify and enable e armazenamento separado dos códigos." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O fluxo de configuração mantém o segredo reutilizável do QR em dispositivos controlados e exige um código novo de seis dígitos antes da ativação. <a href="/screenshots/two-factor-scan-qr-safely-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Use um dispositivo privado e abra **Perfil → Senha e 2FA → Ativar app de autenticação**.
2. O dosya gera o código QR no navegador a partir da URI otpauth. Ele não é enviado a um serviço externo de imagens de códigos QR.
3. Escaneie-o com um app de autenticação sob seu controle. Se não conseguir, digite o segredo exibido manualmente.
4. Confira se o registro no app identifica **dosya.dev** e o e-mail da sua conta. A URI especifica SHA-1, seis dígitos e um período de 30 segundos.
5. Não envie o código QR nem o segredo por conversas, e-mail, chamados ou capturas de tela. A imagem do código QR é uma credencial reutilizável, não um código de login de uso único.
6. Digite um código novo em **Código de 6 dígitos** e selecione **Verificar e ativar**. Para compensar diferenças no relógio, o dosya aceita também o intervalo adjacente de 30 segundos anterior ou posterior.
7. Quando os códigos de recuperação aparecerem, guarde-os separadamente e feche a janela com **Fechar**.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Configurações de verificação em duas etapas antes do QR, com Authenticator como Not enabled e Enable authenticator destacado em verde." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>A tela selecionada Password and 2FA mostra Authenticator como Not enabled acima do botão verde de configuração. <a href="/screenshots/two-factor-start-2026-10-10.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

Se expôs o QR antes de confirmar, cancele e reabra a configuração para preparar outro segredo. Se a exposição ocorreu após a ativação, troque o fator desativando-o e ativando-o novamente de forma controlada.

## Resultado esperado

O app de autenticação gera códigos que o dosya verifica, o código QR não sai dos dispositivos controlados usados na configuração e as configurações mostram o indicador **App de autenticação**. Só escanear, sem concluir **Verificar e ativar**, não ativa a verificação em duas etapas.

## Guias relacionados

- [Configurar a verificação em duas etapas](/account/two-factor)
- [Usar a recuperação da verificação em duas etapas](/account/two-factor-recovery)
