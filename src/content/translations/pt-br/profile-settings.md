---
{
  "articleId": "hc-profile-settings",
  "locale": "pt-br",
  "revision": 1,
  "title": "Altere os dados do perfil e as configurações da conta",
  "summary": "Navegue pelas configurações do perfil do dosya, atualize seus dados, entenda contas só com OAuth e saiba quais mudanças de segurança desconectam dispositivos.",
  "category": "account",
  "articleSlug": "profile-settings",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente no código de apps/web/src/pages/profile/index.tsx, apps/web/src/pages/profile/identity.tsx, apps/web/src/pages/profile/password.tsx, apps/api/src/pages/api/me/name.ts, apps/api/src/pages/api/me/avatar.ts, apps/api/src/lib/access/rest-scope.ts e apps/api/src/lib/auth-guards.ts. Não houve gravações de perfil em produção. O parágrafo sobre idioma da interface foi conferido no código em 2026-10-22 com apps/web/src/pages/profile/appearance.tsx, apps/web/src/components/language-field.tsx e apps/web/src/components/language-menu.tsx.",
  "related": [
    "hc-two-factor",
    "hc-sessions",
    "hc-api-key"
  ],
  "keywords": [
    "perfil",
    "alterar nome",
    "alterar e-mail",
    "foto de perfil",
    "configurações da conta",
    "notificações",
    "armazenamento seguro na nuvem",
    "ajuda do dosya"
  ],
  "sourceRevision": 6,
  "sourceHash": "b68351af4c99698942c81002dd6e377b92bedd4a8acfb63d4dcb415019e91aee"
}
---
O dosya divide as configurações da conta em páginas de perfil. No computador, a barra lateral reúne **Identidade**, **Aparência**, **Senha e 2FA**, **Chaves de API**, **Sessões**, **Notificações**, **Integrações**, **Apps de IA conectados**, participação em espaços de trabalho, privacidade e exclusão da conta. Em um navegador com largura de celular, /profile lista os mesmos destinos. As telas de configurações da web usam a sessão conectada. Na API, chaves de escopo completo podem atualizar o nome de exibição com `PUT /api/me/name` e enviar uma foto de perfil com `POST /api/me/avatar`. Chaves restritas não podem gravar essas alterações. Os fluxos de e-mail, senha, verificação em duas etapas, sessões, privacidade e exclusão têm suas próprias verificações que exigem uma sessão.

<figure class="help-screenshot"><a href="/screenshots/profile-settings-help-workflow-2026-10-14.webp"><img src="/screenshots/profile-settings-help-workflow-2026-10-14.webp" alt="Mapa do perfil em quatro passos: menu Profile, foto de perfil com menos de 2 MB, controle Change email e pedido da senha atual." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Os cartões ilustrados mostram como abrir Profile, escolher uma foto de perfil pequena, mudar o e-mail e informar a senha atual. <a href="/screenshots/profile-settings-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Perfil → Identidade** para conferir nome, e-mail, foto de perfil, mês de entrada e quantidade de espaços de trabalho da conta conectada.
2. Edite o nome e selecione **Salvar**. Um nome vazio após remover os espaços nas pontas não é enviado. Se funcionar, aparece **Salvo — Seu nome foi atualizado.**
3. Para trocar a foto de perfil, selecione a foto. O seletor do navegador aceita PNG, JPEG, WebP ou GIF. O cliente recusa arquivos acima de 2 MB com **Arquivo muito grande — A imagem deve ter menos de 2 MB**.
4. Trate a mudança de e-mail como uma operação de segurança. Informe o novo endereço, confirme a senha atual e use o código de seis dígitos enviado ao novo e-mail. Ele vence em 10 minutos e permite 5 tentativas. Há um intervalo de espera de 30 segundos entre pedidos de código. O endereço antigo continua sendo usado para entrar até a confirmação. Contas só com OAuth precisam definir uma senha antes de mudar o e-mail.
5. Use **Senha e 2FA** para senhas e segundos fatores. Contas criadas só com Google, GitHub ou Apple mostram **Vazio** e **Definir senha**. Definir uma senha permite entrar também com e-mail e senha.
6. Confira **Sessões** após mudar uma senha. A atualização mantém a credencial de quem fez a alteração e revoga imediatamente as outras credenciais de navegador e celular.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Página Identity do dosya com Full name, Save, e-mail verificado, data de entrada e quantidade de espaços de trabalho." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>O cartão de identificação mostra o nome salvo acima do e-mail verificado, só de leitura, e dos dados de participação. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Escolha o idioma da interface em **Perfil → Aparência → Idioma**. A escolha fica salva neste navegador. A exclusão da conta tem uma página própria de ações de risco e não faz parte de uma edição comum do perfil.

## Resultado esperado

Cada alteração salva atualiza o perfil e mostra um aviso de sucesso. Os dados de identificação da conta mudam em todos os espaços de trabalho. Operações de segurança podem enviar e-mail ao titular e revogar sessões de outros dispositivos. Mudar a foto ou o nome de exibição não altera os arquivos armazenados nem as funções nos espaços.

## Guias relacionados

- [Configure a verificação em duas etapas](/account/two-factor)
- [Confira as sessões ativas](/account/sessions)
- [Crie uma chave de API](/developers/api-key)
