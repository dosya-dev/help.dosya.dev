---
{
  "articleId": "hc-workspace-invite-correct-email",
  "locale": "pt-br",
  "revision": 2,
  "title": "Corrija um convite de espaço de trabalho enviado ao e-mail errado",
  "summary": "Revogue o convite pendente incorreto, confira se o link antigo não funciona e crie outro com o endereço e a função desejados. O acesso às pastas é configurado separadamente após a pessoa se tornar membro do espaço de trabalho.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-correct-email",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em 2026-10-14 com base no código local e nos testes relevantes da página Equipe atual, controles de convites pendentes, API de revogação, criação de convites e permissões. A interface atual não altera o endereço de um convite pendente diretamente. As capturas usam dados isolados de espaço de trabalho.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-links",
    "hc-workspace-folder-access"
  ],
  "keywords": [
    "e-mail errado no convite do espaço de trabalho",
    "corrigir endereço do convite para a equipe",
    "revogar convite do dosya",
    "convite seguro para o espaço de trabalho",
    "convidar o membro correto"
  ],
  "sourceRevision": 2,
  "sourceHash": "6dcb7161213389184bde8904e83a1f5b6bb2ddbc3a2b2018acd5d016ac849083"
}
---
Não é possível editar diretamente o endereço do destinatário de um convite pendente no dosya. Se foi enviado ao e-mail errado, revogue-o primeiro e crie outro para o endereço confirmado. Isso impede que os dois endereços tenham links de acesso válidos.

## Antes de começar

- Confirme o espaço de trabalho ativo no topo da barra lateral.
- Obtenha o endereço desejado em uma conversa confiável com o destinatário.
- Anote a função e a restrição a pastas que a pessoa deve receber.
- Trate URLs de convite copiadas como credenciais de acesso até expirarem, serem aceitas ou revogadas.

## Etapas: revogue o convite incorreto

1. Abra **Equipe** no espaço de trabalho desejado.
2. Em **Convites pendentes**, encontre o e-mail incorreto. Compare quem convidou, a função e a validade para não revogar um convite parecido.
3. Selecione **Revogar** nessa linha.
4. Em **Revogar convite**, leia o endereço exibido e confirme a ação.
5. Aguarde **Convite revogado** e confirme se a linha desaparece de Convites pendentes.
6. Se o link antigo foi copiado ou enviado a outro lugar, abra-o em uma janela privativa. Ele não pode mais permitir a aceitação do convite.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Lista Pending invites em Team da dosya com e-mail do destinatário, função e controles do convite." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Confira o endereço incorreto e a função em <strong>Pending invites</strong> antes de revogar o convite. <a href="/screenshots/workspace-pending-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Crie o convite corrigido

1. Selecione **Convidar para o espaço de trabalho**.
2. Digite exatamente o endereço de e-mail confirmado.
3. Escolha a função desejada. O acesso às pastas é configurado separadamente após a pessoa se tornar membro do espaço de trabalho.
4. Envie o convite e confirme se aparece uma nova linha para o endereço correto.
5. Peça ao destinatário que confirme o nome do espaço de trabalho e a função antes de aceitar.

<figure class="help-screenshot"><a href="/screenshots/workspace-invite-2026-10-10.webp"><img src="/screenshots/workspace-invite-2026-10-10.webp" alt="Caixa Invite to workspace da dosya com controles de e-mail e função." width="454" height="508" loading="lazy" decoding="async" /></a><figcaption>Confira de novo o e-mail e a função do convite substituto antes de enviá-lo. <a href="/screenshots/workspace-invite-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O convite incorreto foi revogado, e a URL antiga não permite aceitar o convite. A seção Convites pendentes contém um convite substituto para o endereço desejado, com a função correta. O acesso às pastas é configurado separadamente após a pessoa se tornar membro do espaço de trabalho.

## Limites e detalhes importantes

- Revogar um convite não remove uma conta que já o aceitou. Confira **Membros** separadamente.
- Quem tem uma função personalizada só pode convidar ou revogar se ela tiver a permissão `invite_members`.
- Se o endereço incorreto pertencer a alguém que já usa o dosya, essa pessoa pode receber um aviso de revogação no produto.
- O fim da validade do convite não corrige o endereço. Revogue logo se a pessoa errada puder acessar a caixa de e-mail.

## Solução de problemas

**O endereço incorreto já é membro.** Confira a linha do membro, o acesso a pastas e as atividades. Se o acesso não era desejado, siga o fluxo de trabalho de remoção de membros.

**Revogar está indisponível ou é recusado.** Confirme o espaço de trabalho e sua permissão de convite. Peça a um proprietário ou administrador autorizado que revogue.

**O convite corrigido também parece errado.** Revogue-o antes da aceitação e confira o endereço fora do dosya.

## Guias relacionados

- [Confira convites pendentes](/workspaces/workspace-pending-invites)
- [Crie e controle links de convite](/workspaces/invite-links)
- [Defina o acesso de um membro a pastas](/workspaces/folder-access)
