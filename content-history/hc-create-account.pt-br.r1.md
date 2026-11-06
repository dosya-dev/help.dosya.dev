---
{
  "articleId": "hc-create-account",
  "locale": "pt-br",
  "revision": 1,
  "title": "Criar uma conta e verificar seu e-mail",
  "summary": "Crie uma conta dosya com um provedor de identidade ou e-mail e senha, informe o código de verificação de seis dígitos e saiba o que fazer se a mensagem não chegar.",
  "category": "account",
  "articleSlug": "create-and-verify-account",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Telas atuais de criação de conta e verificação de e-mail em inglês verificadas em 2026-10-12 com uma conta de exemplo isolada. A captura confirmou as opções Google, GitHub e Apple. Também confirmou os campos de nome, e-mail e senha, os termos, o campo de código de seis dígitos e os caminhos de reenvio, suporte, troca de e-mail e login. Testes de integração da API no código-fonte atual cobrem validação da criação de conta, contas duplicadas, persistência do consentimento, verificação bem-sucedida, códigos inválidos ou expirados, limites de tentativas e intervalos de reenvio. A entrega de e-mails em produção e as telas de consentimento OAuth de terceiros não foram testadas.",
  "related": [
    "hc-two-factor",
    "hc-sessions",
    "hc-upload-files"
  ],
  "keywords": [
    "criar conta",
    "criar uma conta",
    "verificar e-mail",
    "código de verificação",
    "reenviar código",
    "criação de conta",
    "nova conta"
  ],
  "sourceRevision": 1,
  "sourceHash": "a24028bc1ce09f2c9f40a291bfac092856a0d2c6c2b412294d0c486f49eca1f1"
}
---
Crie uma conta dosya em [app.dosya.dev/sign-up](https://app.dosya.dev/sign-up). Você pode continuar com Google, GitHub ou Apple, ou criar a conta com e-mail e senha. Para usar uma conta criada com e-mail e senha, é preciso informar um código de seis dígitos.

O formulário de criação de conta não pede dados de cartão. Seu primeiro espaço de trabalho pessoal é criado automaticamente. Por isso, após a verificação bem-sucedida, você vê a tela de boas-vindas, sem precisar criar um espaço de trabalho antes.

## Antes de começar

- Use um e-mail que você consiga acessar agora. Confira o endereço antes de criar a conta. A tela de verificação mostra o endereço que receberá o código.
- Se escolher e-mail e senha, use pelo menos 8 caracteres. Uma frase-senha longa e exclusiva é mais fácil de lembrar e mais segura do que reutilizar a senha de outro serviço.
- Mantenha a aba de criação de conta aberta enquanto confere sua caixa de entrada. Você pode voltar à tela de verificação sem começar a criar outra conta.
- Se recebeu um convite para um espaço de trabalho, abra o convite original depois de entrar, caso o app não volte a ele automaticamente.

## Passos: criar a conta

1. Abra a página de [criação de conta dosya](https://app.dosya.dev/sign-up).
2. Escolha como criar a conta:
   - Selecione **Continuar com Google**, **Continuar com GitHub** ou **Continuar com Apple** e conclua a etapa de consentimento no próprio provedor.
   - Para usar e-mail e senha, preencha **Nome**, **E-mail** e **Senha**.
3. Leia os Termos de serviço e a Política de privacidade nos links. Para criar a conta com e-mail e senha, marque a caixa de concordância.
4. Selecione **Criar conta**. Se o formulário indicar senha fraca, endereço inválido ou conta existente, corrija o problema antes de tentar de novo.

<figure class="help-screenshot">
  <a href="/screenshots/account-sign-up-2026-10-12.webp"><img src="/screenshots/account-sign-up-2026-10-12.webp" alt="Formulário de criação de conta dosya com Google, GitHub e Apple e campos de nome, e-mail, senha e termos preenchidos." width="448" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Escolha um provedor de identidade ou preencha o formulário de e-mail. O endereço e o nome de exemplo pertencem a uma conta isolada usada para verificar este guia. <a href="/screenshots/account-sign-up-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

Os botões dos provedores permitem criar uma conta sem preencher o formulário de e-mail. Siga as instruções do provedor e confira se você voltou a `app.dosya.dev` antes de informar dados do dosya. Se queria usar uma conta existente, selecione **Entrar** no rodapé, em vez de criar outra.

## Verificar uma conta com e-mail e senha

1. Abra a mensagem de verificação mais recente do dosya na caixa de entrada do endereço mostrado na tela. Se não estiver lá, confira spam, lixo eletrônico, promoções e regras de e-mail.
2. Digite o código completo de seis dígitos. O campo aceita apenas dígitos e limita a entrada a seis caracteres.
3. Selecione **Verificar e-mail**. Com um código atual e válido, você entra na conta e vê a tela de boas-vindas.
4. Conclua ou pule a apresentação inicial. Seu espaço de trabalho pessoal, criado automaticamente, está pronto para o primeiro envio.

<figure class="help-screenshot">
  <a href="/screenshots/account-email-verification-2026-10-12.webp"><img src="/screenshots/account-email-verification-2026-10-12.webp" alt="Tela “Verify your email” do dosya com campo de seis dígitos, botão “Verify email” e links de recuperação." width="448" height="468" loading="lazy" decoding="async" /></a>
  <figcaption>Use o código enviado ao endereço exibido acima do campo. <strong>Resend code</strong> pede uma nova mensagem. <strong>Use a different email</strong> volta à criação de conta. <a href="/screenshots/account-email-verification-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

Após pedir o reenvio, use o código mais recente. Os códigos expiram e têm limite de tentativas. Não continue tentando adivinhar depois que um código for recusado. Aguarde a última mensagem e copie os seis dígitos com atenção.

## Resultado esperado

O e-mail da conta é verificado e você entra na conta pelo navegador, que abre a tela de boas-vindas do espaço de trabalho pessoal criado automaticamente. Ao concluir ou pular as boas-vindas, você chega ao painel inicial do espaço de trabalho.

## Se o e-mail de verificação não chegar

Faça estas verificações na ordem:

1. Confira o endereço na tela de verificação. Um erro de digitação faz a mensagem ir para o endereço errado. Selecione **Usar outro e-mail** e crie a conta com o endereço correto.
2. Pesquise por `dosya` na caixa de e-mail e confira spam, lixo eletrônico, promoções, quarentena e regras de remetentes bloqueados.
3. Aguarde alguns minutos para o provedor processar a primeira mensagem. Clicar várias vezes não acelera a entrega.
4. Selecione **Reenviar código** uma vez. O app pode recusar temporariamente outro reenvio se houve um pedido recente. Aguarde o intervalo de espera exibido, sem clicar repetidamente.
5. Se nenhuma mensagem chegar, selecione **Falar com o suporte** na tela de verificação. Informe o endereço, o horário aproximado do pedido e o texto do erro. Não envie sua senha nem um código de verificação.

## Limites e verificações de segurança

Os códigos de verificação expiram, aceitam um número limitado de tentativas e só podem ser reenviados após um breve intervalo. Por isso, um e-mail antigo pode conter um código que não funciona mais. Use a mensagem mais recente e respeite o prazo indicado no app para tentar de novo.

A criação de contas também pode ter um limite de requisições quando muitos pedidos vêm de um mesmo endereço. Aguarde o período informado, sem alterar dados nem enviar o formulário repetidamente.

## Solução de problemas

**O formulário diz que a conta já existe.** Abra a página [Entrar](https://app.dosya.dev/login) e use esse endereço. Se não lembra a senha, use a redefinição de senha. Criar outra conta com uma grafia diferente ou um alias pode separar arquivos e participações em espaços de trabalho.

**O código é inválido.** Confira se os seis dígitos vieram da mensagem mais recente do dosya. Peça um novo código se o anterior expirou. Cada código está vinculado ao endereço da conta e não pode ser usado em outro processo de criação de conta.

**Muitas tentativas.** Pare de tentar códigos e aguarde o prazo informado. Peça um novo código quando a tela permitir. Esse limite protege a conta contra tentativas repetidas de adivinhar o código.

**A tela de verificação mostra o endereço errado.** Selecione **Usar outro e-mail**. Não verifique um endereço que você não controla.

**A página não consegue acessar o servidor.** Confira o [status do dosya](https://status.dosya.dev/), verifique sua conexão e tente de novo. Uma extensão de privacidade, um filtro corporativo ou o bloqueio de um desafio de verificação do navegador também podem impedir a conclusão de uma requisição de autenticação.

**Um botão de provedor de identidade retorna um erro.** Confira se selecionou a conta certa do Google, GitHub ou Apple e se você voltou a `app.dosya.dev`. Se já usou e-mail e senha com o mesmo endereço, tente entrar por esse método original.

## Perguntas frequentes

### Preciso de um cartão para criar uma conta?

O formulário de criação de conta não tem campo de cartão. A escolha de plano e as alterações de cobrança são feitas separadamente, após criar a conta.

### Posso mudar o e-mail antes da verificação?

Selecione **Usar outro e-mail** na tela de verificação e conclua a criação da conta com o endereço correto.

### Por que a verificação abriu a tela de boas-vindas em vez da criação de um espaço de trabalho?

Contas novas recebem um espaço de trabalho pessoal automaticamente. A tela de boas-vindas apresenta o primeiro envio e outras tarefas comuns.

### Devo compartilhar meu código de verificação com o suporte?

Não. O suporte não precisa da sua senha nem do código de verificação de seis dígitos. Use um canal de suporte privado para enviar apenas o endereço, o horário e a mensagem de erro exibida.

## Guias relacionados

- [Ativar a verificação em duas etapas](/account/two-factor)
- [Conferir sessões ativas](/account/sessions)
- [Enviar arquivos e pastas](/uploading/files-and-folders)

