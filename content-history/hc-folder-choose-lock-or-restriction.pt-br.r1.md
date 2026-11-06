---
{
  "articleId": "hc-folder-choose-lock-or-restriction",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolher entre bloqueio e restrição por função",
  "summary": "Escolha senha de pasta, bloqueio só para visualização, função no espaço de trabalho ou raiz atribuída conforme quem precisa de acesso e o que pode fazer.",
  "category": "files",
  "articleSlug": "folder-choose-lock-or-restriction",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14 em apps/web/src/components/lock-modal.tsx, apps/web/src/pages/teams.tsx, apps/web/src/pages/role-create.tsx e apps/api/src/lib/folder-lock-gate.unit.test.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação. Conferência específica em 2026-10-23: verificados filesBlockedByFolderLock e blockedDownloadFileIds de apps/api/src/lib/workspace-do/repo/gates.ts, além de apps/api/src/lib/download-guard.ts. As buscas por ancestrais avaliam todos os ancestrais bloqueados aplicáveis, não só o mais próximo. Data da revisão integral original mantida. Nenhuma mudança de acesso em produção.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "escolher bloqueio ou restrição de pasta",
    "proteção de pastas e detalhes de acesso",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "637f103cdab2bbcda2b9a15f3e194d8a49a1e2d6adc84a50f10522d1e8afd834"
}
---
Bloqueio de pasta, função no espaço de trabalho e raiz atribuída resolvem problemas de acesso diferentes. Decida qual limite de acesso precisa aplicar antes de mudar uma pasta ativa.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" alt="Mapa de decisão no tema claro: identificar a pasta, escolher o limite de acesso, testar com um membro e confirmar a regra salva." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa separa caminho da pasta, controle de acesso, teste com membro e conferência da regra salva, sem esconder instruções em cartões cortados. <a class="workflow-map-full" href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Escolha o limite correto**

- **Só leitura** é um modo de bloqueio de pasta. Membros autorizados podem navegar e visualizar a árvore de pastas, mas os downloads ficam bloqueados. Não exige senha.
- **Senha** bloqueia completamente a árvore de pastas. Membros não podem navegar no conteúdo, adicionar itens nem usar links de compartilhamento existentes até desbloquear a pasta. Um desbloqueio bem-sucedido dura uma hora para aquele usuário.
- Uma **função no espaço de trabalho** concede capacidades como enviar, baixar, mover, ocultar ou bloquear arquivos em todo o espaço de trabalho. A função, por si só, não desbloqueia uma pasta protegida por senha.
- Uma **pasta raiz atribuída** restringe o membro a uma subárvore. Controla a parte do espaço de trabalho que ele pode alcançar. Os bloqueios dentro dessa subárvore continuam valendo.

Você pode combinar esses controles. Por exemplo, um colaborador pode ficar restrito a Cliente A, não ter permissão de download pela função e ainda encontrar um bloqueio por senha em Cliente A/Jurídico.

## Passos

1. Identifique as pessoas afetadas e a menor subárvore de pastas envolvida. Não teste com o proprietário do espaço de trabalho: permissões elevadas podem mascarar a experiência do membro.
2. Se todos que alcançam a pasta devem visualizar, mas não baixar, abra o menu da pasta, escolha a ação de bloqueio, selecione **Só leitura** e aplique.
3. Se a subárvore deve ficar fechada até digitar um segredo, selecione **Senha**, digite ao menos oito caracteres após remover os espaços do início e do fim e salve. Espaços internos contam para o mínimo.
4. Se a regra envolver capacidades ou um limite permanente para o membro, mude a função ou raiz atribuída dele nas configurações do espaço de trabalho. Só administradores que podem gerenciar membros e funções devem fazer essa mudança.
5. Entre como um membro representativo. Teste se consegue listar a pasta, visualizar um arquivo, baixá-lo, enviar para a pasta e abrir qualquer link de compartilhamento existente relevante.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Exemplo de bloqueio de arquivo no dosya com Unlocked, View only e Password para Launch review.pdf." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>O exemplo de arquivo mostra os três modos de bloqueio também disponíveis para pastas. As descrições de pasta aplicam o modo selecionado à subárvore dela. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Interações importantes**

Um descendente marcado **Desbloqueado** não anula um ancestral bloqueado. Todo ancestral protegido aplicável no caminho continua controlando a ação. Desbloquear ou remover um bloqueio mais próximo não contorna uma restrição superior restante. Remover o bloqueio também não retira regras de itens ocultos, permissões da função ou o limite da raiz atribuída. O acesso por compartilhamento não reutiliza o token de desbloqueio de uma hora do usuário. Subárvores com bloqueio completo ou só visualização ficam fora da sincronização.

Mudar o acesso pode expor ou bloquear uma subárvore inteira imediatamente. Registre a configuração original e teste com arquivos sem dados sensíveis antes de aplicar a decisão a uma pasta de produção.

## Resultado esperado

O controle escolhido corresponde ao alcance desejado: um bloqueio protege uma subárvore, a função define ações no espaço de trabalho e a raiz atribuída limita a subárvore acessível ao membro. O membro de teste vê o mesmo limite ao atualizar a tela e após entrar de novo.

## Guias relacionados

- [Bloquear uma pasta](/files/lock-folder)
- [Entender restrições herdadas de pastas](/files/folder-restriction-inheritance)
