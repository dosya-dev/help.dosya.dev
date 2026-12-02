---
{
  "articleId": "hc-passkeys-remove-or-recover",
  "locale": "pt-br",
  "revision": 2,
  "title": "Remover uma chave de acesso ou recuperar o acesso após perder um dispositivo",
  "summary": "Renomeie ou remova uma chave de acesso do dosya e saiba o que fazer se o celular ou notebook em que ela está for perdido, roubado ou trocado, e como a redefinição de senha pode ajudar.",
  "category": "account",
  "articleSlug": "passkeys-remove-or-recover",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Conferido localmente com o código-fonte em 2026-11-27, em apps/web/src/pages/profile/passkeys.tsx, apps/web/src/i18n/messages/en.json, apps/api/src/pages/api/me/passkeys/[id].ts, apps/api/src/lib/passkeys/assertion.ts, apps/api/src/lib/passkeys/reset.ts, apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/auth/reset-password-code.ts, apps/api/src/lib/notifications/catalog.ts, apps/mobile/src/profile/PasskeysSection.tsx e apps/mobile/src/i18n/messages/en.json. Nenhuma chave de acesso foi renomeada, removida ou redefinida em produção, e o app para celular não foi executado em um dispositivo.",
  "related": [
    "hc-passkeys",
    "hc-sessions-lost-device-response",
    "hc-password-reset"
  ],
  "keywords": [
    "remover chave de acesso",
    "renomear chave de acesso",
    "chave de acesso de celular perdido",
    "dispositivo roubado",
    "chave de acesso removida após redefinição"
  ],
  "sourceRevision": 2,
  "sourceHash": "22126ca967ca5ed4b5520e1f83a8c8be307777ef22469063f6c47f32d2435b70"
}
---
Suas chaves de acesso ficam em **Perfil → Senha e 2FA**, na seção **Chaves de acesso**. Ali você pode dar a uma delas um nome mais claro ou removê-la da conta. Remover uma chave de acesso só impede que ela seja usada para entrar. Sua senha, o login com Google, GitHub ou Apple e as configurações de verificação em duas etapas continuam como estão.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-light-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" alt="Quatro painéis: encontrar uma chave de acesso em Senha e 2FA, renomeá-la, remover a chave de acesso de um dispositivo perdido e adicionar uma no novo dispositivo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Remova primeiro a chave de acesso do dispositivo perdido. Depois, encerre as sessões dele e adicione uma chave de acesso no novo dispositivo. <a class="workflow-map-full" href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-light-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas: renomear uma chave de acesso

1. Abra [Senha e 2FA](https://app.dosya.dev/profile/password) na web.
2. Encontre a chave de acesso na lista **Chaves de acesso** e selecione **Renomear**.
3. Em **Renomear chave de acesso**, digite o novo nome. Ele pode ter até 60 caracteres.
4. Selecione **Salvar** e aguarde a mensagem **Chave de acesso renomeada**.

Só é possível renomear na web. O app para celular mostra a lista, mas não tem o botão de renomear.

## Etapas: remover uma chave de acesso

1. Abra **Senha e 2FA** e encontre a chave de acesso em **Chaves de acesso**.
2. Selecione **Remover**. No celular, toque em **Remover** na linha da chave.
3. A caixa de diálogo **Tem certeza?** mostra o nome da chave e avisa que ela não poderá mais ser usada para entrar. Selecione **Remover** para confirmar.
4. Aguarde a mensagem **Chave de acesso removida**. A chave sai da lista.

Enviamos um aviso com o título **A passkey was removed from your account**. Se não foi você que removeu a chave de acesso, troque sua senha imediatamente.

Remover a chave no dosya não a apaga do seu dispositivo nem do gerenciador de senhas. Você mesmo pode apagar a entrada que sobrou ali. De qualquer forma, ela não permite mais entrar no dosya.

## Se você perder ou trocar um dispositivo

Confira primeiro a linha da chave de acesso. O selo **Sincronizada** indica que o gerenciador de senhas faz backup dela. Em geral, você ainda pode entrar com ela em outro dispositivo que use o mesmo gerenciador. Uma chave sem esse selo existia só no dispositivo perdido.

1. **Entre de outra forma.** Use seu e-mail e senha, **Continuar com Google**, **Continuar com GitHub** ou **Continuar com Apple**, ou uma chave de acesso sincronizada em outro dispositivo. Se a verificação em duas etapas estiver ativada, você ainda precisa do código ou de um código de recuperação para essas formas de entrar.
2. **Remova a chave perdida.** Abra **Senha e 2FA** e remova a chave com o nome do dispositivo que sumiu. A data ao lado de **Último uso:** pode ajudar a identificá-la.
3. **Encerre as sessões antigas.** O dispositivo perdido pode continuar conectado. Siga [Proteger o dosya após perder um dispositivo conectado](/account/sessions-lost-device-response) para desconectá-lo.
4. **Adicione uma chave de acesso no novo dispositivo.** Veja [Adicionar uma chave de acesso e entrar com ela](/account/passkeys).

## Se você não consegue entrar de jeito nenhum

Se o dispositivo perdido era sua única forma de entrar, redefina a senha na página de login. As etapas estão em [Entrar e redefinir uma senha esquecida](/account/reset-password).

A redefinição de senha remove todas as chaves de acesso da conta, não só a perdida. Fazemos isso para que uma chave adicionada por outra pessoa não continue valendo depois da redefinição. Enviamos um aviso com o título **Your passkeys were removed**. Quando voltar à conta, adicione novas chaves nos dispositivos que você ainda tem.

## Resultado esperado

A chave de acesso perdida ou indesejada não aparece mais em **Chaves de acesso** e não permite entrar. Suas outras chaves continuam funcionando, a menos que você redefina a senha.

## Solução de problemas

- **Não foi possível remover a chave de acesso.** ou **Não foi possível renomear a chave de acesso.** Recarregue a página e tente de novo.
- **Passkey not found** significa que a chave já foi removida, talvez em outro dispositivo. Recarregue a lista.
- Se uma chave de acesso removida ainda aparece no aviso de login do dispositivo, é a cópia guardada no gerenciador de senhas. Ao escolhê-la, aparece **We couldn't sign you in with that passkey. Try again or use another sign-in method.** Apague essa chave do gerenciador de senhas.

## Guias relacionados

- [Adicionar uma chave de acesso e entrar com ela](/account/passkeys)
- [Proteger o dosya após perder um dispositivo conectado](/account/sessions-lost-device-response)
- [Recuperar o acesso sem o segundo fator](/account/two-factor-recovery)