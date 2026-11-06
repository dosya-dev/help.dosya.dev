---
{
  "articleId": "hc-workspace-roles",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolher funções padrão e personalizadas no espaço de trabalho",
  "summary": "Compare o acesso de Proprietário, Administrador, Membro e Leitor. Crie uma função personalizada e atribua funções sem conceder mais acesso que o desejado.",
  "category": "workspaces",
  "articleSlug": "roles",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisados os controles de função de Equipe, o guia, o editor de funções personalizadas e o limite de permissões com base no app web local e na API em 2026-10-12. As capturas usam dados isolados e representativos. Nenhuma função em produção foi alterada.",
  "related": [
    "hc-invite-team",
    "hc-workspace-invite-links",
    "hc-workspace-folder-access"
  ],
  "keywords": [
    "função do espaço de trabalho",
    "função personalizada",
    "permissões",
    "proprietário",
    "administrador",
    "membro",
    "leitor"
  ],
  "sourceRevision": 1,
  "sourceHash": "5b036554159ae6229d88797de5ce33bbc73c4514078043a9d594b6e1c9f6caae"
}
---
A função do espaço de trabalho define quais páginas e ações um membro pode usar. Comece pela função padrão com menos permissões que atenda à necessidade. Crie uma função personalizada se as opções padrão incluem permissões desnecessárias ou deixam de fora alguma necessária.

O acesso à pasta é um limite separado. A função define o que a pessoa pode fazer. A restrição de pasta define que parte do espaço de trabalho ela pode ver.

## Antes de começar

- Selecione o espaço de trabalho correto e abra **Equipe**.
- Você precisa de **Gerenciar funções** para criar funções personalizadas, mudar a função de outro membro ou definir acesso à pasta.
- Você só pode conceder permissões que possui. Isso também vale para funções personalizadas e links de convite.
- Você não pode mudar a própria função nem atribuir **Proprietário** no seletor de função do membro. Se necessário, mude o proprietário pelas configurações do espaço.
- Revise o que a pessoa precisa em arquivos, pastas, compartilhamento, Equipe, configurações e protocolos.

## Funções padrão

O **Guia de funções** em Equipe resume as funções padrão:

- **Proprietário** tem controle total, responsabilidade pela cobrança e pode excluir o espaço de trabalho. Cada espaço tem um proprietário.
- **Administrador** pode gerenciar membros e arquivos do espaço. É uma função operacional com amplas permissões.
- **Membro** pode enviar, compartilhar e gerenciar o próprio trabalho conforme as políticas do espaço.
- **Leitor** serve para visualizar e baixar, sem acesso de gravação.

A matriz de permissões em **Configurações → Funções e permissões** é a referência para o espaço de trabalho atual. Confira quando a decisão depender de uma ação específica.

## Etapas: mude a função de um membro

1. Abra **Equipe** e encontre a pessoa em **Membros**.
2. Abra o seletor de função na linha dela.
3. Escolha a nova função padrão ou personalizada.
4. Aguarde a confirmação **Função atualizada**.
5. Confira se a linha do membro mostra a nova função.
6. Peça ao membro para atualizar ou reabrir a página. Caches de permissões podem demorar um pouco para serem atualizados nas sessões ativas.

Uma função com permissões além das suas fica indisponível. A linha do proprietário mostra um indicador, pois a mudança de proprietário usa um processo separado.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-team-overview-2026-10-12.webp">
    <img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Página Team do dosya com funções padrão e personalizadas nas linhas dos membros e guia de Owner, Admin, Member e Viewer." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Use o seletor na linha de outro membro. À direita, Role guide resume as opções padrão e leva ao editor de funções personalizadas. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Etapas: crie uma função personalizada

1. Em **Equipe**, selecione **Criar função personalizada** no guia de funções. Você também pode abrir **Configurações → Funções e permissões** e selecionar **Adicionar função**.
2. Insira um **Nome da função** claro, como “Revisor externo” ou “Coordenador de envios”. Nomeie a responsabilidade, não a pessoa.
3. Revise cada grupo de permissões e ative só as ações necessárias.
4. Inclua as permissões de **Acesso às páginas** necessárias. Por exemplo, uma permissão de arquivo sozinha não libera automaticamente a página Arquivos.
5. Revise o acesso por WebDAV, S3 e SFTP. Deixe cada protocolo desativado se a função não precisar dele.
6. Se necessário, defina condições de acesso, como IPs permitidos ou horários de atividade.
7. Se necessário, defina limites de uso, como requisições por minuto, saída diária de dados, tamanho máximo de arquivo ou transferências simultâneas.
8. Selecione **Criar função**.
9. Volte a **Equipe** e atribua a nova função a um membro, convite por e-mail ou link de convite.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">
    <img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Página Create custom role do dosya com o nome External reviewer e opções de permissões agrupadas para arquivos e pastas." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Nomeie a responsabilidade e ative as permissões grupo a grupo. Percorra o formulário inteiro antes de criar a função. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

A linha do membro alterado mostra a função atribuída. Uma nova função personalizada aparece na matriz do espaço de trabalho e nos seletores de atribuição e convite elegíveis.

O acesso do membro é a interseção das permissões da função, políticas do espaço de trabalho, restrições de pasta e condições de acesso. A função não contorna esses limites adicionais.

## Limites e regras de permissão

- **Proprietário** é definido pela mudança de proprietário, não por seletor de função nem convite.
- Você não pode mudar a própria função em Equipe.
- Uma função personalizada pertence ao espaço de trabalho onde foi criada.
- Você não pode conceder uma permissão que não possui.
- Funções padrão podem ser consultadas, mas não editadas como as personalizadas.
- Excluir uma função personalizada pode ser recusado enquanto membros ou convites a usam. Atribua outra função a esses membros ou convites antes.
- Remover uma permissão pode interromper o trabalho na hora. Revise transferências e integrações ativas antes de uma mudança ampla.

## Solução de problemas

**Os controles de gerenciar funções não aparecem.** Sua função não tem **Gerenciar funções**, ou a página está restrita. Peça ao proprietário para mudar.

**Uma opção de permissão está desativada.** Você não tem essa permissão e não pode concedê-la. Um proprietário ou administrador com permissões suficientes deve criar a função.

**A função é salva, mas uma página continua indisponível.** Confira **Acesso às páginas** junto com a permissão da ação. Confira também acesso à pasta, políticas do espaço e condições da função.

**O membro ainda parece ter o acesso antigo.** Confira se a linha mostra a nova função. Peça à pessoa para atualizar o app ou reconectar o cliente. Se persistir, anote página, ação e recusa exata para o suporte privado.

**Não é possível excluir a função.** Reatribua os membros, convites pendentes e links de convite ativos que a usam. Depois tente de novo.

## Perguntas frequentes

### Uma função personalizada pode ter mais permissões que seu criador?

Não. O servidor confere as permissões de quem cria ou atribui a função e recusa concessões além desse limite.

### Um Leitor vê todos os arquivos automaticamente?

A função sozinha não define a árvore visível. Itens ocultos, bloqueios, políticas do espaço e uma restrição de pasta opcional podem limitar mais o acesso.

### Posso usar a mesma função personalizada em outro espaço de trabalho?

Não. Crie e revise a função separadamente em cada espaço de trabalho.

## Guias relacionados

- [Convide pessoas para um espaço de trabalho](/workspaces/invite-team)
- [Use links de convite com segurança](/workspaces/invite-links)
- [Restrinja um membro a uma pasta](/workspaces/folder-access)
