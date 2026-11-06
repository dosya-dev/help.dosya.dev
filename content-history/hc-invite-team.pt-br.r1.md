---
{
  "articleId": "hc-invite-team",
  "locale": "pt-br",
  "revision": 1,
  "title": "Convidar pessoas para um espaço de trabalho",
  "summary": "Abra Equipe, escolha um convite por e-mail ou link de convite, atribua uma função e confira se o convite foi aceito.",
  "category": "workspaces",
  "articleSlug": "invite-team",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisados o diálogo atual de convites de Equipe e um convite pendente no app local isolado e na API em 2026-10-10. Capturas reais revisadas. O convite pendente foi criado pela API local com adaptador de e-mail de teste. Entrega na caixa de entrada, aceitação, entradas por link e produção não foram verificadas no navegador.",
  "related": [
    "hc-create-link"
  ],
  "keywords": [
    "equipe",
    "espaço de trabalho",
    "convite",
    "membros",
    "funções",
    "e-mail"
  ],
  "sourceRevision": 1,
  "sourceHash": "3224f23eb498449c179fdfe0deb61e1084da17e8d4077a430efb643f0b58c5cf"
}
---
Selecione o espaço de trabalho que quer compartilhar, abra **Equipe** e selecione **Convidar para o espaço de trabalho**. Use **Convidar por e-mail** para vincular o convite a um e-mail específico ou **Link de convite** para permitir entradas com a função e os limites que escolher.

O convite adiciona alguém ao espaço de trabalho depois da aceitação. É diferente de enviar um link para um arquivo.

## Antes de começar

- Entre na conta e escolha o espaço de trabalho correto no seletor do app. Confira o nome na página **Equipe** antes de enviar qualquer coisa.
- Você precisa da permissão de convidar membros. Se **Convidar para o espaço de trabalho** estiver indisponível, pergunte ao proprietário sobre sua função.
- Escolha o acesso necessário ao destinatário. O seletor só oferece funções que você pode conceder. Você não pode dar permissões além das suas nem convidar como **Proprietário**.
- Limites de membros e políticas de domínios de e-mail permitidos podem restringir convites ou entradas. Leia a recusa antes de tentar de novo.

## Etapas: convidar pessoas por e-mail

1. **Abra a página da equipe do espaço de trabalho.** Selecione **Equipe** na navegação ou abra [Equipe](https://app.dosya.dev/teams) após escolher o espaço. Confira o nome no indicador do espaço.
2. **Abra a janela de convite.** Selecione **Convidar para o espaço de trabalho** perto do título. Se só você for membro, a tela vazia também oferece **Convidar alguém**. Ambos abrem a mesma janela.
3. **Escolha o convite por e-mail.** Em **Convidar para o espaço de trabalho**, selecione **Convidar por e-mail**.
4. **Adicione destinatários.** Insira um endereço em **Endereços de e-mail** e pressione Enter para adicioná-lo. Repita para cada pessoa. Confira os endereços adicionados e remova os incorretos pelo pequeno controle de remover. Cada destinatário recebe um convite separado vinculado ao próprio e-mail.
5. **Escolha a função.** Selecione a função que todos deste lote devem receber. Se precisarem de funções diferentes, envie lotes separados. O **Guia de funções** explica as funções padrão. Funções personalizadas também podem aparecer.
6. **Envie os convites.** Selecione **Enviar convite**. Pedidos bem-sucedidos mostram **Convites enviados**. O convite por e-mail expira após sete dias. Se só alguns endereços falharem, a janela mantém esses endereços para corrigir ou tentar de novo.
7. **Confira os convites pendentes.** De volta a **Equipe**, encontre os destinatários em **Convites pendentes** e confira funções e validade. Enviar o convite não torna a pessoa membro na hora.
8. **Peça a cada destinatário para aceitar.** A pessoa abre o convite, confere espaço e função, entra ou cria uma conta com o e-mail convidado e seleciona **Aceitar convite**. Depois, recarregue **Equipe** e confira a entrada em **Membros**.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-invite-2026-10-10.webp">
    <img src="/screenshots/workspace-invite-2026-10-10.webp" alt="Janela Invite to workspace com e-mail de exemplo: a marcação 1 identifica Email invite, a 2 indica Role e a 3 indica Send invite." width="454" height="426" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Escolha Email invite. <strong>2.</strong> Revise Role para esses destinatários. <strong>3.</strong> Selecione Send invite. <a href="/screenshots/workspace-invite-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Etapas: crie um link de convite

1. **Abra a mesma janela.** Em **Equipe**, selecione **Convidar para o espaço de trabalho** e depois **Link de convite**.
2. **Defina a função.** Escolha **Função para novos membros**. Todos que entrarem por esse link receberão essa função.
3. **Defina os limites.** Escolha **Máximo de usos** e **Expira**. A validade inicial é **7 dias**. Você pode escolher outro prazo disponível. Há a opção **Ilimitado** para usos e **Nunca** para validade, então confira os dois campos com atenção.
4. **Crie e copie.** Selecione **Criar link de convite**. Em **Compartilhar este link**, use o botão de copiar ao lado da URL gerada. Envie em particular aos destinatários desejados.
5. **Confira entradas e usos restantes.** **Links de convite** lista o link, sua função e contagem de usos. As pessoas ainda precisam entrar na conta e aceitar. Políticas de domínios de e-mail e de membros podem impedir a entrada mesmo com o link existente.

Um link de convite não está vinculado ao e-mail de um destinatário. Quem o recebe pode encaminhá-lo. Escolha função, validade e máximo de usos adequados a essa possibilidade.

## Resultado esperado

No convite por e-mail, **Convites pendentes** mostra o convite até a aceitação ou até ficar indisponível. Após a aceitação bem-sucedida, **Membros** mostra a pessoa com a função atribuída.

O link aparece em **Links de convite**, e a contagem de usos aumenta conforme pessoas elegíveis entram. A função do membro define suas permissões no espaço de trabalho.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-pending-2026-10-10.webp">
    <img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Página Team com convite por e-mail pendente: a marcação 1 indica collaborator@example.com e a 2 indica o controle Revoke do convite." width="1440" height="820" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Confira o destinatário em Pending invites. <strong>2.</strong> Revoke impede a aceitação desse convite. Uma linha pendente não comprova entrega na caixa de entrada nem aceitação. <a href="/screenshots/workspace-pending-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Gerencie convites pendentes

Em **Convites pendentes**, use **Copiar link** para você mesmo enviar o convite vinculado ao e-mail, **Reenviar** para pedir outro e-mail de convite ou **Revogar** para invalidá-lo. A revogação por e-mail abre **Revogar convite**. Confira o destinatário e selecione **Revogar** para confirmar.

Em **Links de convite**, use **Revogar** para impedir novas entradas pelo link. Essa ação começa diretamente, sem a confirmação usada nos convites por e-mail. Revogar um convite não remove quem já virou membro.

## Limitações

- Um pedido de convite bem-sucedido não prova entrega na caixa de entrada. Confira a linha pendente e use os controles de copiar ou reenviar se necessário.
- Só o e-mail convidado pode aceitar um convite por e-mail. O link de convite usa outro processo de entrada.
- Os controles de convite não mudam o proprietário. **Proprietário** não é uma função de convite.
- A janela escolhe uma função, não uma restrição de pasta. Membros com permissão separada de gerenciar funções podem configurar o acesso à pasta depois. Não presuma que o convite restringe o acesso a uma pasta.
- Planos e políticas podem limitar membros. Um link não contorna essas restrições.

## Solução de problemas

Se aparecer **An invite is already pending for this email**, encontre a linha existente e use **Copiar link** ou **Reenviar**. Se a pessoa já for membro, revise a entrada dela em vez de convidá-la repetidamente.

Para um convite por e-mail expirado ou revogado, envie um novo após conferir destinatário e função. Se **Reenviar** informar um intervalo de espera, aguarde conforme a mensagem. Se houver limite de envio, tente depois em vez de repetir os mesmos endereços.

Se a pessoa não conseguir aceitar, confira se entrou com o e-mail convidado, se o link ainda vale e se as políticas de membros e domínios de e-mail permitem a entrada. Para um problema persistente, use o [suporte privado](https://app.dosya.dev/support). Inclua nome do espaço e mensagem de erro. Não publique URLs ativas de convite nos comentários.

## Perguntas frequentes

### Posso convidar alguém que não tem conta no dosya?

Sim. A pessoa pode criar uma conta antes de aceitar. No convite vinculado ao e-mail, o endereço da conta precisa corresponder ao do convite.

### Por que falta uma função no seletor do convite?

Você só pode conceder funções com permissões que você também tem. O proprietário pode revisar a função ou enviar o convite. A mudança de proprietário é um processo separado.

### Revogar um link remove quem o usou?

Não. A revogação impede aceitações ou entradas futuras. Quem já entrou é membro do espaço de trabalho. Revise o acesso desse membro separadamente.

## Guias relacionados

- [Crie um link de compartilhamento para um arquivo](/sharing/create-link)
- [Veja o tutorial existente sobre convidar a equipe](https://dosya.dev/tutorials/invite-your-team/)
- [Veja o tutorial existente sobre funções e permissões](https://dosya.dev/tutorials/set-roles-and-permissions/)
- [Veja o tutorial existente sobre políticas do espaço de trabalho](https://dosya.dev/tutorials/set-workspace-limits-and-policies/)
