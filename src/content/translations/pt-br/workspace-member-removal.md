---
{
  "articleId": "hc-workspace-member-removal",
  "locale": "pt-br",
  "revision": 1,
  "title": "Remover um membro, sair ou excluir um espaço de trabalho",
  "summary": "Escolha a saída correta do espaço de trabalho: remova outro membro, saia como membro, mude o proprietário ou conclua o processo protegido de exclusão.",
  "category": "workspaces",
  "articleSlug": "member-removal",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisados o diálogo atual de remover membro de Equipe, a área de risco das configurações e o componente protegido de exclusão com base no app web local e na API em 2026-10-12. As capturas usam dados isolados. Ações destrutivas não foram enviadas à produção.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "remover membro",
    "sair do espaço de trabalho",
    "excluir espaço de trabalho",
    "mudar proprietário",
    "exclusão do espaço de trabalho"
  ],
  "sourceRevision": 1,
  "sourceHash": "bc47a65ca7c82ee87c1b625557873d381b24ffbb949342392358dc8246f35220"
}
---
Escolha a ação conforme quem deve sair e se o espaço de trabalho deve continuar existindo. Remover um membro mantém o espaço. Sair remove seu próprio acesso. Excluir o espaço remove definitivamente arquivos e dados relacionados após uma confirmação protegida.

Se você é o proprietário e só quer sair, mude o proprietário para outro membro antes.

## Antes de começar

- Selecione o espaço de trabalho correto e confira o nome.
- Revise envios ativos, integrações, links compartilhados e solicitações de arquivos pertencentes à pessoa que sai ou operados por ela.
- Decida se outro membro precisa de nova função, propriedade ou acesso à pasta antes da saída.
- Exporte ou mova o que deve continuar disponível antes de excluir o espaço de trabalho.
- Use as atividades para registrar o contexto atual se a mudança fizer parte de uma revisão de acesso.

## Etapas: remova outro membro

1. Abra **Equipe** e encontre a pessoa em **Membros**.
2. Confira e-mail, função e escopo de pasta.
3. Selecione o controle de remover à direita da linha.
4. Em **Remover membro**, confira nome e aviso de perda imediata de acesso.
5. Selecione **Remover**.
6. Confira se a pessoa deixou de aparecer em **Membros**.
7. Revise integrações, chaves de API, solicitações de arquivos pendentes ou responsabilidades de propriedade que possam precisar de limpeza separada.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-remove-member-dialog-2026-10-12.webp">
    <img src="/screenshots/workspace-remove-member-dialog-2026-10-12.webp" alt="Confirmação Remove member do dosya para Maya Chen, com aviso de perda imediata de acesso ao espaço de trabalho." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Confira o membro indicado antes de selecionar Remove. A pessoa perde o acesso ao espaço de trabalho na hora. <a href="/screenshots/workspace-remove-member-dialog-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

É preciso **Gerenciar funções** para remover outro membro não proprietário. O proprietário não pode ser removido por Equipe.

## Etapas: saia de um espaço de trabalho

1. Abra **Configurações** do espaço de trabalho.
2. Na navegação, selecione **Área de risco**.
3. Encontre **Sair do espaço** e selecione **Sair**.
4. Leia a confirmação de perda imediata de acesso a todos os arquivos do espaço.
5. Selecione **Sair** de novo para confirmar.

O proprietário deve mudar o proprietário antes de sair. Se pretende encerrar o espaço, siga o processo de exclusão só após revisar seu efeito permanente.

## Etapas: mude o proprietário

1. Como proprietário atual, abra **Configurações → Área de risco**.
2. Selecione **Mudar proprietário** ao lado de **Mudar proprietário**.
3. Escolha um membro existente que não seja proprietário.
4. Confirme a mudança.
5. Recarregue as configurações e confira se a pessoa escolhida é proprietária e sua conta recebeu a função de membro comum.
6. Saia só depois de confirmar a mudança de proprietário.

## Etapas: exclua um espaço de trabalho

1. Como proprietário, abra **Configurações → Área de risco**.
2. Selecione **Excluir** ao lado de **Excluir espaço**.
3. Revise a prévia: nome do espaço, volume de armazenamento e contagens de arquivos, pastas e membros afetados.
4. Resolva todos os impedimentos. Se houver outros membros, remova-os ou resolva a propriedade. A conta deve manter ao menos um espaço de trabalho.
5. Continue para pedir o código de seis dígitos por e-mail.
6. Insira o código enviado ao e-mail do proprietário. Ele expira após 15 minutos.
7. Digite o nome exato do espaço de trabalho de novo.
8. Envie a exclusão final e aguarde a conclusão ou a confirmação de limpeza pendente.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-danger-zone-2026-10-12.webp">
    <img src="/screenshots/workspace-danger-zone-2026-10-12.webp" alt="Danger zone nas configurações do espaço de trabalho do dosya, com ações Transfer ownership, Leave workspace e Delete workspace." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Escolha Transfer, Leave ou Delete conforme o resultado desejado. Excluir o espaço acrescenta um processo separado de revisão, verificação por e-mail e confirmação do nome exato. <a href="/screenshots/workspace-danger-zone-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

Após a remoção ou saída, a conta que saiu não consegue mais abrir o espaço de trabalho. O espaço e os membros restantes continuam existindo.

Após mudar o proprietário, o membro escolhido passa a ser proprietário. O anterior fica com a função de membro comum até sair ou ser removido.

Após a solicitação de exclusão ser aceita, o espaço fica indisponível e a limpeza física pode continuar em segundo plano. Arquivos, pastas, membros, links de compartilhamento, solicitações de arquivos, comentários e histórico de versões são removidos definitivamente.

## Limites e efeitos irreversíveis

- Remover um membro não exclui o espaço de trabalho.
- O proprietário não pode ser removido nem rebaixado pelos controles de membros de Equipe.
- O proprietário deve mudar o proprietário antes de sair.
- Excluir o espaço é permanente. O suporte não pode restaurar os arquivos excluídos.
- Se houver outros membros, a exclusão fica impedida até removê-los ou mudar o proprietário conforme necessário.
- Uma conta não pode excluir seu único espaço. Crie outro antes.
- O código de exclusão vai ao proprietário e expira após 15 minutos.
- A confirmação final diferencia maiúsculas e minúsculas no nome exato do espaço.
- Revogar um convite é diferente de remover um membro que já aceitou.

## Solução de problemas

**O controle de remover não aparece.** Sua função não tem **Gerenciar funções**, a linha é sua ou a pessoa é proprietária.

**Sou proprietário e não consigo sair.** Mude o proprietário para outro membro atual antes. Se não houver membro adequado e os dados devem ser destruídos, revise os requisitos de exclusão.

**Há membros impedindo a exclusão.** Volte a Equipe e remova os outros membros. Se outra pessoa deve manter o espaço, mude o proprietário.

**Não posso excluir meu único espaço.** Crie outro espaço de trabalho antes. A conta deve sempre ter pelo menos um.

**O e-mail de exclusão não chegou.** Confira o e-mail da conta do proprietário, as pastas de mensagens filtradas e peça um código novo após a tentativa atual. Nunca peça que alguém compartilhe o próprio código em canal público.

**O nome final não corresponde.** Copie o nome da prévia e insira exatamente, incluindo maiúsculas, minúsculas e espaços.

## Perguntas frequentes

### Remover um membro exclui os arquivos que ele enviou?

Remover um membro muda o acesso, não exclui o espaço de trabalho. Revise as necessidades de propriedade e retenção de arquivos e integrações antes de remover a pessoa.

### Posso desfazer minha saída de um espaço de trabalho?

Não há como desfazer por conta própria. Um membro com permissão de convidar deve convidar você de novo, conforme as políticas e os limites do espaço de trabalho.

### O suporte pode restaurar um espaço de trabalho excluído?

Não. O processo de exclusão informa que nem o usuário nem o suporte do dosya podem recuperar os arquivos.

## Guias relacionados

- [Leia atividades e dados de auditoria do espaço](/workspaces/activity)
- [Escolha funções padrão e personalizadas](/workspaces/roles)
- [Convide pessoas para um espaço de trabalho](/workspaces/invite-team)
