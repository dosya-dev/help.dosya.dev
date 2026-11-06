---
{
  "articleId": "hc-workspace-folder-access",
  "locale": "pt-br",
  "revision": 1,
  "title": "Restringir um membro do espaço de trabalho a uma pasta",
  "summary": "Limite um membro à pasta selecionada e ao seu conteúdo no app web, na sincronização do computador, no WebDAV e no gateway S3.",
  "category": "workspaces",
  "articleSlug": "folder-access",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado o diálogo atual de acesso à pasta de Equipe e o comportamento da pasta de acesso restrito no servidor com base no app web local, na API e nos testes de cobertura em 2026-10-12. Os dados das capturas são isolados. Nenhum membro em produção teve o acesso restrito.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-activity",
    "hc-organize-files"
  ],
  "keywords": [
    "acesso à pasta",
    "restringir membro",
    "limite da pasta",
    "acesso da equipe",
    "pasta WebDAV",
    "pasta S3"
  ],
  "sourceRevision": 1,
  "sourceHash": "4cbd2afa26302658b79c1bd03fa0c72f0feb90e1f4552e53783f43bb71f7d1a7"
}
---
Uma restrição de pasta limita o membro à pasta escolhida e a tudo que está abaixo dela. Use para um cliente, prestador ou equipe de projeto que deve trabalhar em um ramo do espaço de trabalho sem ver o resto da árvore de arquivos.

Essa configuração vale junto com a função do membro. A função define as ações permitidas. A restrição de pasta define o escopo visível.

## Antes de começar

- Selecione o espaço de trabalho correto e abra **Equipe**.
- Você precisa de **Gerenciar funções**.
- Escolha outro membro que não seja proprietário. Você não pode restringir a si mesmo nem o proprietário.
- Crie e organize a pasta de destino antes. Ela deve pertencer ao mesmo espaço de trabalho e não pode estar na lixeira.
- Revise a função do membro antes de limitar a pasta. A restrição não acrescenta permissões para enviar, baixar, compartilhar nem excluir.
- Avise o membro antes de aplicar a mudança: páginas fora do escopo restrito ficam indisponíveis.

## Etapas: limite um membro a uma pasta

1. Abra **Equipe** e encontre o membro em **Membros**.
2. Nos controles à direita da linha dele, selecione o botão de pasta com a dica de ferramenta **Definir acesso à pasta**.
3. Em **Acesso à pasta**, selecione **Escolher pasta…**.
4. Navegue pela árvore, escolha a pasta que será a raiz visível para o membro e confirme.
5. Leia **O que muda para essa pessoa**. Confira se o escopo corresponde ao projeto desejado.
6. Selecione **Salvar**.
7. Confira a coluna de função do membro. O nome da pasta escolhida aparece abaixo da função no lugar de **Espaço de trabalho inteiro**.
8. Peça ao membro para atualizar ou reconectar o cliente e conferir se chega aos arquivos desejados.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-folder-access-dialog-2026-10-12.webp">
    <img src="/screenshots/workspace-folder-access-dialog-2026-10-12.webp" alt="Janela Folder access do dosya para Maya Chen com controle Choose folder e explicação do escopo no app web, WebDAV e gateway S3." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Selecione Choose folder, escolha a raiz da árvore permitida, revise a explicação do escopo e salve. <a href="/screenshots/workspace-folder-access-dialog-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## O que muda para o membro

Após salvar, o membro vê a pasta e tudo que está abaixo dela no app web, na sincronização do computador, no WebDAV e no gateway S3. O painel, os resultados de busca e as telas de links compartilhados ficam limitados a essa árvore.

Configurações do espaço de trabalho, Equipe e o registro completo de atividades continuam indisponíveis para membros restritos a uma pasta. Isso impede que dados administrativos ou de auditoria fora dela revelem outras partes do espaço.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-team-overview-2026-10-12.webp">
    <img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Tabela de membros de Team do dosya: Whole workspace abaixo de duas funções e Client review abaixo de uma função personalizada restrita a uma pasta." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>O texto abaixo de cada função mostra Whole workspace ou a pasta que define o acesso do membro. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Etapas: mude ou remova a restrição

1. Volte a **Equipe** e abra **Acesso à pasta** para o mesmo membro.
2. Para mudar o limite do acesso, limpe a pasta atual, escolha outra e salve.
3. Para devolver ao membro a visão do espaço inteiro, selecione **Limpar**, deixe o campo de pasta vazio e selecione **Salvar**.
4. Confira se a linha do membro mostra o novo nome de pasta ou **Espaço de trabalho inteiro**.
5. Peça ao membro para atualizar ou reconectar antes de testar o novo escopo.

## Resultado esperado

O membro pode abrir a pasta escolhida e tudo que está abaixo dela, conforme sua função. Itens em outras partes do espaço de trabalho não aparecem nas telas web, no computador nem nos protocolos compatíveis.

A linha em Equipe registra o limite, e as atividades do espaço de trabalho registram a mudança de acesso à pasta para revisão posterior.

## Limites e comportamento

- Cada membro pode ter uma única pasta como raiz do acesso restrito. Escolher uma pasta inclui tudo que está abaixo dela.
- O proprietário do espaço de trabalho não pode ser restringido.
- Você não pode restringir a si mesmo: isso poderia remover o acesso necessário para reverter a mudança.
- A pasta escolhida deve estar ativa e pertencer ao mesmo espaço de trabalho.
- A restrição não copia nem move arquivos.
- Não concede ações ausentes na função do membro.
- Mover, excluir ou reorganizar a pasta escolhida pode afetar o acesso do membro. Revise-o após mudanças na estrutura.
- Chaves de API e integrações existentes continuam sujeitas às próprias credenciais e condições. Confira identidade e escopo em vez de presumir que essa configuração muda toda credencial sem relação com o membro.

## Solução de problemas

**O botão de pasta não aparece.** Falta **Gerenciar funções**, a linha é sua ou a pessoa é o proprietário.

**Não é possível escolher a pasta.** Confira se pertence ao espaço ativo e não está na lixeira. Restaure ou recrie a pasta antes de escolher.

**O membro vê uma área vazia.** Confira se a linha em Equipe mostra a pasta esperada, se ela ainda contém itens ativos e se a função permite acessar a página e os arquivos necessários.

**O membro ainda vê resultados antigos.** Peça para atualizar o app web e reconectar os clientes de computador ou de protocolo. Caches de permissões e participação podem demorar um pouco para serem atualizados nas conexões ativas.

**O membro não abre Equipe, Configurações nem Atividades.** É esperado para membros restritos a uma pasta. Um administrador com acesso ao espaço inteiro deve executar essas tarefas.

## Perguntas frequentes

### Posso escolher várias pastas sem relação entre si?

Não. Escolha uma pasta superior em comum ou reorganize o espaço de trabalho para deixar as pastas necessárias sob uma única raiz controlada.

### O membro restrito pode criar subpastas?

Só se a função conceder as permissões de pasta e envio necessárias. Todo item criado fica dentro da árvore restrita.

### Remover a restrição muda a função do membro?

Não. Volta a dar acesso ao espaço de trabalho inteiro, sem mudar a função atribuída.

## Guias relacionados

- [Escolha funções padrão e personalizadas](/workspaces/roles)
- [Leia atividades e dados de auditoria do espaço](/workspaces/activity)
- [Organize arquivos com pastas e grupos](/files/organize-files)
