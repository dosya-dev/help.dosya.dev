---
{
  "articleId": "hc-two-factor",
  "locale": "pt-br",
  "revision": 1,
  "title": "Ativar 2FA",
  "summary": "Abra Senha e 2FA, conecte um app de autenticação, salve os códigos de recuperação e gerencie a segunda etapa do login.",
  "category": "account",
  "articleSlug": "two-factor",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Configuração do app de autenticação, confirmação TOTP e status de ativação verificados no app web local atual isolado e na API em 2026-10-10. As capturas de tela reais foram revisadas. Os segredos de configuração e os códigos de recuperação não foram capturados. Os demais controles foram conferidos no código-fonte atual. A produção e a ativação por e-mail não foram verificadas.",
  "related": [
    "hc-sessions"
  ],
  "keywords": [
    "2FA",
    "verificação em duas etapas",
    "app de autenticação",
    "códigos de recuperação",
    "login",
    "senha"
  ],
  "sourceRevision": 2,
  "sourceHash": "0ae60e1f075cf753c285cc6c9df640fbbc23cdc9514bed8f6d2d7587977ebd8b"
}
---
Abra **Perfil → Senha e 2FA** para adicionar um app de autenticação à sua conta. A configuração só termina após informar um código gerado pelo app e selecionar **Verificar e ativar**. Salve os códigos de recuperação antes de fechar a janela.

## Antes de começar

- Entre na conta que quer proteger. Estas configurações valem para sua conta, não apenas para o espaço de trabalho selecionado.
- Tenha no dispositivo um app de autenticação compatível com códigos de seis dígitos baseados em tempo.
- Tenha um local privado para salvar os códigos de recuperação, como um gerenciador de senhas que possa acessar se perder o dispositivo de autenticação.
- Sua conta precisa de senha para essa configuração na web. Se entrou primeiro com Google, GitHub ou Apple e vê **Vazio** ao lado de **Senha**, selecione **Definir senha**, preencha **Nova senha** e **Confirmar nova senha** e conclua o processo na janela. A senha precisa ter pelo menos oito caracteres. Recarregue a página se os controles de configuração não aparecerem após salvar.

## Passos: conectar um app de autenticação

1. **Localize as configurações de segurança.** Abra o **Menu da conta** pela foto de perfil na barra superior do app. Selecione **Perfil** e depois **Senha e 2FA** na navegação do perfil. Você também pode abrir [Senha e 2FA](https://app.dosya.dev/profile/password) diretamente. O título da página é **Senha e 2FA**.
2. **Inicie a configuração.** Na linha **Verificação em duas etapas**, selecione **Ativar app de autenticação**. A janela **Configurar app de autenticação** mostra um código QR e um segredo de configuração.
3. **Adicione a conta ao app de autenticação.** Use o controle de adicionar conta do app para ler o código QR exibido. Se não conseguir, use a configuração manual do app com o segredo mostrado abaixo do código QR. Mantenha o código QR e o segredo privados.
4. **Confirme a conexão.** Digite o código atual do app de autenticação em **Código de 6 dígitos** e selecione **Verificar e ativar**. Só abrir a janela do código QR não ativa a verificação em duas etapas.
5. **Salve seus códigos de recuperação.** Quando a janela mudar para **Códigos de recuperação**, use **Copiar tudo** ou **Baixar** para guardá-los em um lugar privado. **Baixar** cria um arquivo .txt chamado `dosya-recovery-codes.txt`. Cada código pode ser usado uma vez se você perder o acesso ao app de autenticação.
6. **Conclua e confira o status.** Selecione **Fechar**. As configurações da conta devem mostrar **App de autenticação**, **Ativada por app de autenticação.** e uma linha de **Códigos de recuperação** com os códigos restantes.

<figure class="help-screenshot">
  <a href="/screenshots/two-factor-start-2026-10-10.webp">
    <img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Configurações de segurança do perfil antes da ativação. A marcação 1 indica “Password & 2FA” na navegação e a 2, “Enable authenticator”." width="1440" height="820" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Abra Password &amp; 2FA em Profile. <strong>2.</strong> Selecione Enable authenticator na linha Two-factor authentication. <a href="/screenshots/two-factor-start-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

A verificação em duas etapas com app de autenticação fica ativada. Quando o login pedir a segunda etapa, informe o código atual de seis dígitos do app na página **Verificação em duas etapas** e selecione **Verificar**.

Se não puder usar o app de autenticação nesse momento, selecione **Usar um código de recuperação**, digite um código ainda não usado em **Código de recuperação** e selecione **Usar código de recuperação**. Marque esse código como usado na cópia que você salvou.

<figure class="help-screenshot">
  <a href="/screenshots/two-factor-enabled-2026-10-10.webp">
    <img src="/screenshots/two-factor-enabled-2026-10-10.webp" alt="Configurações de segurança do perfil após ativação. A marcação 1 indica “Password & 2FA”, a 2, “Authenticator”, e a 3, “Recovery codes”, com 10 de 10 restantes." width="1440" height="820" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Volte a Password &amp; 2FA para conferir a configuração. <strong>2.</strong> Authenticator é o método ativado. <strong>3.</strong> Confira a quantidade de códigos de recuperação restantes. Os códigos em si continuam privados. <a href="/screenshots/two-factor-enabled-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Substituir códigos de recuperação ou desativar 2FA

Para substituir o conjunto de códigos de recuperação, volte a **Senha e 2FA**, selecione **Gerar códigos novamente**, informe sua senha em **Senha atual** e selecione **Gerar novamente**. Isso invalida os códigos anteriores. Salve o novo conjunto com **Copiar tudo** ou **Baixar** e selecione **Fechar**.

Para desativar a segunda etapa, selecione **Desativar** na linha **Verificação em duas etapas**, informe sua senha em **Senha atual** e selecione **Desativar 2FA**. Confira a mensagem **Desativada** e o status atualizado na linha das configurações.

## Limitações

- A verificação em duas etapas da conta e a criptografia do Vault são recursos separados. Ativar a verificação em duas etapas não move arquivos para o Vault nem altera o fluxo de trabalho de criptografia deles.
- Os códigos de recuperação se destinam à verificação em duas etapas com app de autenticação. Eles não são uma senha da conta nem uma credencial de recuperação do Vault.
- A página também oferece **Ativar 2FA por e-mail**. Se a ativação por e-mail falhar, use o fluxo com app de autenticação ou contate o suporte privado.
- Ativar a verificação em duas etapas não substitui a revisão dos dispositivos já conectados. Veja [Conferir sessões ativas](/account/sessions).

## Solução de problemas

Se **Verificar e ativar** continuar indisponível, digite os seis dígitos. Se a verificação falhar, use um código novo da entrada correta no app de autenticação e confira o horário do dispositivo. Se o app pedir que inicie a configuração primeiro, feche a janela e recomece em **Ativar app de autenticação**.

Se não conseguir desativar a verificação em duas etapas ou gerar novos códigos, use a senha atual da sua conta dosya. A senha de uma conta Google, GitHub ou Apple vinculada é uma credencial separada.

Se estiver conectado, use o [suporte privado](https://app.dosya.dev/support). Se não conseguir entrar, use o [formulário público de contato](https://dosya.dev/contact/). Descreva a etapa com falha e a mensagem de erro. Nunca envie sua senha, código QR de configuração, segredo de configuração, código de verificação atual ou códigos de recuperação.

## Perguntas frequentes

### Ler o código QR basta para ativar a 2FA?

Não. Digite o código do app de autenticação e selecione **Verificar e ativar**. A tela de códigos de recuperação e o status atualizado de **App de autenticação** confirmam que a configuração avançou além da leitura do código QR.

### Posso ver meus códigos de recuperação originais depois?

A página de configurações mostra quantos restam, mas não revela o conjunto original. Se estiver conectado e tiver a senha da conta, use **Gerar códigos novamente** para substituí-los. Salve o novo conjunto, pois os códigos antigos deixam de funcionar.

### E se eu perder o dispositivo de autenticação?

Use um código de recuperação salvo e ainda não usado na etapa de verificação do login. Se continuar conectado em outro dispositivo, mantenha essa sessão disponível enquanto confere as opções de recuperação. O suporte privado pode ajudar a investigar problemas de acesso. Este guia não garante acesso sem a verificação da conta.

## Guias relacionados

- [Conferir sessões ativas](/account/sessions)
- [Assistir ao tutorial de verificação em duas etapas disponível](https://dosya.dev/tutorials/turn-on-two-factor-login/)
- [Conhecer o fluxo de trabalho separado do Vault](https://dosya.dev/vault/)