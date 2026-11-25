---
{
  "articleId": "hc-folder-restriction-inheritance",
  "locale": "pt-br",
  "revision": 2,
  "title": "Entender restrições herdadas de pastas",
  "summary": "Siga as regras de senha, só visualização, ocultação e alcance de pastas dos ancestrais aos descendentes para explicar o acesso efetivo sem enfraquecê-lo.",
  "category": "files",
  "articleSlug": "folder-restriction-inheritance",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado em 2026-10-14 em apps/web/src/lib/lock-mode.ts, apps/web/src/components/lock-modal.tsx, apps/web/src/components/hide-modal.tsx, apps/api/src/lib/download-guard.ts, apps/api/src/lib/hidden/decide.ts, apps/api/src/lib/hidden/rest-gate.ts, apps/api/src/lib/sync/exclusions.ts, apps/api/src/lib/access/scope.ts, apps/api/src/lib/folder-lock-gate.unit.test.ts e apps/api/src/lib/folder-lock-write-gate.unit.test.ts. Verificados efeitos de senha e só visualização em ancestrais, herança de regras de ocultação, desbloqueios por usuário, comportamento de sincronização e compartilhamento e restrição de membros a pastas. Só código e testes locais. Não foram usadas identidades de produção.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "herança de restrições de pasta",
    "proteção de arquivos e pastas",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "995d13cda9d7e1d9bc55dfd3398725b60b8f3efd0d9bac4925ce6fbffe11a340"
}
---
O rótulo do próprio descendente só mostra parte do acesso efetivo. O dosya avalia o item, todas as pastas ancestrais, a função do membro solicitante e qualquer limite de pasta atribuído ao membro. Investigue o acesso do topo do caminho para baixo, em vez de mudar o descendente primeiro.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" alt="Mapa de herança de restrições: arquivo descendente, regras de ocultação, ancestrais só para visualização ou com senha, alcance do membro e acesso final." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Avalie toda a sequência de pastas e a identidade do usuário antes de tratar o estado **Unlocked** ou **Visible** do próprio descendente como acesso efetivo. <a class="workflow-map-full" href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Registre o membro afetado, o espaço de trabalho e o caminho completo da pasta. Teste com a conta dele: tokens de desbloqueio e regras de ocultação por usuário são específicos de cada identidade.
2. Confira a pasta raiz atribuída ao membro. Um membro restrito a uma pasta só pode usar essa pasta de acesso restrito e seus descendentes. A senha não autoriza caminhos acima ou ao lado dessa subárvore.
3. Inspecione cada pasta da raiz do espaço de trabalho até o descendente. O diálogo de bloqueio mostra **Desbloqueado**, **Só leitura** e **Senha** para cada pasta selecionada.
4. Para um ancestral em **Senha**, abra-o e digite a senha da pasta. O valor correto dá acesso àquele membro por uma hora. O token de um colega não vale, e um compartilhamento público nunca usa o token do membro.
5. Em **Só leitura**, confirme se pode navegar e visualizar o descendente, mas não baixar o anexo. Clientes de sincronização deixam de fora as subárvores só para visualização e com senha, embora a prévia web permita intencionalmente visualizar esse conteúdo.
6. Inspecione o estado oculto com uma conta que tenha **Ocultar arquivos e pastas**. A opção **Visível** do próprio item não anula uma pasta superior oculta. Regras para todos, usuários e funções selecionados valem por toda a sequência de descendentes.
7. Teste de novo a ação real: listar, visualizar, baixar, enviar, mover, excluir, compartilhar ou sincronizar. Essas áreas usam verificações diferentes de propósito. Uma prévia bem-sucedida não prova que o download ou a alteração devam funcionar.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Opções de bloqueio do dosya para conferir se a pasta superior está Unlocked, View only ou protegida por Password." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>O modo da pasta superior pode ser mais restrito que o da própria linha descendente. Use a hierarquia do caminho para localizar o limite que controla o acesso. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

Um ancestral com senha impede novos arquivos e subpastas na subárvore até aquele usuário desbloqueá-lo. Também bloqueia ações comuns de metadados, download, cópia, movimentação e exclusão dos descendentes. A criação e o acesso a links de compartilhamento avaliam bloqueios completos sem aceitar tokens pessoais de desbloqueio. Um membro temporariamente dentro da pasta protegida não pode publicar um caminho para contorná-la.

A herança de só visualização é mais limitada. Bloqueia o download dos bytes, mas mantém navegação e prévias compatíveis. Não usa um endpoint de senha. Mudar um descendente para **Desbloqueado** não restaura downloads enquanto um ancestral estiver em **Só leitura**.

Regras de ocultação são filtros de visibilidade, não solicitações de senha. Membros sem **Ocultar arquivos e pastas** recebem respostas de item não encontrado quando a regra por usuário, função ou para todos se aplica ao item ou a um ancestral. Quem tem **Ocultar arquivos e pastas** pode ver e configurar conteúdo oculto. Use uma conta de teste sem esse privilégio para conferir a experiência do público. Cada configuração por usuário ou função aceita até 200 alvos armazenados.

Remover ou mudar um bloqueio invalida os caches de estados de sincronização para a próxima reavaliação da subárvore pelos clientes. O cliente ainda pode precisar do ciclo normal de atualização. Remover uma regra de ocultação invalida o estado de visibilidade do espaço de trabalho, mas uma regra ancestral restante continua ocultando o descendente.

Não resolva uma recusa herdada movendo conteúdo sensível à raiz do espaço de trabalho, a menos que a mudança de local seja aprovada. Remova ou mude a regra superior que controla o acesso ou conceda a função ou o alcance correto. Depois teste de novo com a identidade afetada.

## Resultado esperado

O comportamento do descendente corresponde à regra mais restritiva aplicável entre as regras das pastas superiores e da identidade na área testada. Após uma mudança deliberada na pasta superior, só aquele controle desaparece. As demais permissões do espaço de trabalho, regras de ocultação e restrição a uma pasta continuam valendo.

## Guias relacionados

- [Bloquear e ocultar arquivos](/files/lock-and-hide)
- [Políticas do espaço de trabalho](/workspaces/policies)
