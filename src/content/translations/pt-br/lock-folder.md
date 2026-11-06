---
{
  "articleId": "hc-lock-folder",
  "locale": "pt-br",
  "revision": 1,
  "title": "Bloquear uma pasta com senha",
  "summary": "Defina uma senha de pasta com ao menos oito caracteres, entenda bloqueios de acesso herdados e teste o desbloqueio pessoal de uma hora sem compartilhar o segredo.",
  "category": "files",
  "articleSlug": "lock-folder",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado em 2026-10-14 em apps/web/src/components/lock-modal.tsx, apps/web/src/lib/lock-mode.ts, apps/web/src/pages/files.tsx, apps/web/src/components/folder-locked-panel.tsx, apps/api/src/pages/api/folders/[id]/lock.ts, apps/api/src/pages/api/folders/[id]/unlock.ts, apps/api/src/lib/rate-limit.ts, apps/api/src/lib/unlock-throttle.ts, apps/api/src/lib/repo/repo-d1/folders.ts, apps/api/src/lib/download-guard.ts, apps/api/src/lib/folder-lock-gate.unit.test.ts e apps/api/src/lib/folder-lock-write-gate.unit.test.ts. Verificados rótulos, mínimo de oito caracteres após retirar espaços externos, permissão lock_files, limites separados por instância e persistente, comportamento herdado do bloqueio completo, token pessoal de uma hora e efeitos em compartilhamento e sincronização. Só código local e testes específicos. Nenhuma pasta de produção foi bloqueada.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "bloquear pasta",
    "proteção de arquivos e pastas",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "2ddf1a0899ca82d02e91934f0d25ea591ad780cc07c2b95cfaf63cc53fabccb6"
}
---
A senha protege a pasta e seus descendentes dos membros que não desbloquearam aquele ancestral. Ela atua junto com a participação no espaço de trabalho, as permissões da função, a restrição a uma pasta e as regras de ocultação. Saber a senha não torna alguém membro nem acrescenta uma capacidade ausente da função.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/lock-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lock-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lock-folder-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho de senha de pasta no dosya com menu Lock, modo Password, mínimo de oito caracteres e desbloqueio de uma hora para o membro." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Aplique **Password** a uma pasta conhecida. Depois teste o estado bloqueado e o desbloqueio de uma hora específico do membro antes de confiar nesse limite. <a class="workflow-map-full" href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/lock-folder-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Em **Arquivos**, clique com o botão direito na pasta desejada e escolha **Bloquear**. O menu só aparece quando a listagem informa que sua função pode bloquear itens. A API exige **Lock files** ou retorna `You don't have permission to lock folders`.
2. Confira o resumo da pasta em **Bloquear pasta**. Ele identifica nome, contagem de arquivos e tamanho total conhecido. Se já houver bloqueio, o estado pode mostrar **Bloqueado com senha** ou o membro que o definiu e há quanto tempo.
3. Selecione **Senha**. A descrição diz que a pasta só abre com senha, não permite adicionar nada enquanto bloqueada, interrompe links de compartilhamento do conteúdo e permite desbloqueio por uma hora.
4. Digite uma senha com ao menos oito caracteres após remover espaços do início e do fim. Espaços internos contam para o mínimo. O app diz **Use pelo menos 8 caracteres.**, e o servidor recusa um valor menor após essa remoção com `Password must be at least 8 characters`.
5. Guarde o segredo em um gerenciador de senhas aprovado e escolha **Bloquear com senha**. O sucesso aparece como **Bloqueado com senha** e informa que a pasta agora precisa de senha para abrir.
6. Saia da pasta e abra-a de novo. A página exibe **“_Pasta_” está bloqueada** ou **Esta pasta está bloqueada**, o campo **Senha da pasta**, **Destravar** e **Voltar**.
7. Digite a senha correta. Aquele membro recebe um token de acesso pessoal de 3.600 segundos. Teste um segundo membro separadamente: o token de outra pessoa não abre a pasta para ele.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Diálogo Lock folder do dosya com Unlocked, View only e Password e controles para digitar senha." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>O mesmo diálogo oferece **View only**, que permite navegar e visualizar, mas bloqueia downloads, e **Unlocked**, que remove o bloqueio. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

O bloqueio completo da pasta se propaga por todas as subpastas. Até o usuário desbloquear o ancestral bloqueado, leituras comuns de arquivos, operações de metadados, movimentações, exclusão e novo conteúdo na subárvore passam por essa verificação. Os estados atuais de sincronização omitem subárvores com senha ou só visualização. A criação de compartilhamentos públicos e o acesso aos existentes não usam o token pessoal de um membro. Links para descendentes protegidos continuam bloqueados enquanto o ancestral tiver bloqueio por senha.

Um membro que já tenha **Lock files** não precisa da senha para mudar a proteção da pasta no diálogo de bloqueio. Escolher **Senha** de novo em um bloqueio por senha existente exige **Nova senha** e **Atualizar senha**. O novo valor substitui o anterior. **Remover bloqueio** muda o modo armazenado para **Desbloqueado**. Isso difere de digitar a senha para acesso temporário.

O endpoint de desbloqueio aplica primeiro um limite por instância isolada de cinco requisições para a mesma pasta e IP em 900 segundos. Essa camada de baixo custo pode responder `Too many requests` com HTTP 429 e cabeçalho `Retry-After`. Seus contadores não são compartilhados entre instâncias isoladas do worker. Ela é separada do bloqueio persistente abaixo.

Cada senha errada também aumenta a contagem de erros armazenada na pasta, independentemente do intervalo entre tentativas ou do IP. A quinta senha errada define um bloqueio de 900 segundos, mas essa resposta ainda é `Incorrect password`. Requisições posteriores que chegam à verificação armazenada retornam `Too many attempts, try again later.` Uma senha correta, troca de senha ou remoção do bloqueio zera a contagem persistente. `Folder not found` também pode indicar que a pasta está fora da sua subárvore atribuída ou oculta para você.

## Resultado esperado

A pasta mantém o modo **Senha**. Membros não verificados não entram na árvore, e uma credencial correta permite abri-la por uma hora apenas para o membro que pediu o desbloqueio. Remover ou substituir o bloqueio continua sendo uma ação explícita e separada.

## Guias relacionados

- [Bloquear e ocultar arquivos](/files/lock-and-hide)
- [Políticas do espaço de trabalho](/workspaces/policies)
