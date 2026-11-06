---
{
  "articleId": "hc-unlock-file",
  "locale": "pt-br",
  "revision": 1,
  "title": "Desbloquear um arquivo protegido",
  "summary": "Abra um arquivo na nuvem bloqueado por senha com o segredo atual, lide com o bloqueio após cinco tentativas incorretas e entenda a autorização pessoal de acesso por uma hora.",
  "category": "files",
  "articleSlug": "unlock-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado em 2026-10-14 em apps/web/src/pages/files.tsx, apps/web/src/components/file-detail-panel.tsx, apps/api/src/pages/api/files/[id]/unlock.ts, apps/api/src/lib/rate-limit.ts, apps/api/src/lib/unlock-throttle.ts, apps/api/src/lib/repo/repo-d1/files.ts, apps/api/src/lib/download-guard.ts e apps/api/src/pages/api/files/[id]/lock.ts. Verificados pedido de senha e erros exatos, limite por instância de cinco requisições em 900 segundos, bloqueio persistente de 900 segundos no quinto erro, token por usuário de 3.600 segundos, substituição de tokens anteriores, verificações de ocultação e alcance de pasta e distinção entre acesso temporário e remoção do bloqueio. Só revisão de código local. Nenhuma credencial de produção foi digitada.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "desbloquear arquivo",
    "proteção de arquivos e pastas",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "b51f124f9ded1a9261e0b30cde5ddf78a0913bfe639e9dcd7cdcb49796fee5cf"
}
---
Abrir um arquivo protegido por senha cria acesso temporário para sua conta. Não remove nem enfraquece o bloqueio salvo. O arquivo também precisa estar visível, dentro do alcance de pasta atribuído a você e permitido pela sua participação no espaço de trabalho.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unlock-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/unlock-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/unlock-file-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho para desbloquear arquivo: abrir a linha bloqueada, digitar senha, estados de erro e token pessoal de acesso de uma hora." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abra o arquivo desejado, envie a senha atual uma vez e confirme se o visualizador ou painel de detalhes aparece com sua autorização temporária. <a class="workflow-map-full" href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unlock-file-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Encontre o arquivo em **Arquivos** e clique na linha, no nome ou na ação do visualizador. A proteção **Senha** abre o diálogo **Arquivo bloqueado** em vez de mostrar a prévia ou os detalhes.
2. Confirme o nome em **Digite a senha para acessar _filename_**. Isso evita enviar um segredo válido para um arquivo de nome parecido em outra pasta.
3. Digite a credencial atual em **Digite a senha** e escolha **Destravar**. Uma senha vazia ou só com espaços é recusada pela API como `Password is required`.
4. Após o sucesso, siga para a visualização que pediu originalmente. O dosya emite um token por usuário e arquivo, válido por 3.600 segundos, e substitui qualquer token anterior da mesma conta e arquivo.
5. Confira de novo as operações sensíveis antes de executá-las. O desbloqueio temporário atende à verificação de senha, mas baixar, editar, compartilhar, mover e excluir ainda aplicam suas próprias regras de função, modo de bloqueio e pastas ancestrais.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Diálogo de proteção do dosya distinguindo acesso por Password dos modos de arquivo Unlocked e View only." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>O acesso temporário por senha mantém o arquivo no modo **Password**. Só a ação separada de configurações de bloqueio pode selecionar **Unlocked** e remover a proteção. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

O app web guarda o token emitido na sessão atual da página Arquivos. Recarregar ou iniciar outra sessão do navegador pode pedir a senha de novo antes de expirar o prazo de uma hora no servidor, pois o app já não tem o valor do token. A expiração também faz a próxima requisição protegida exigir a senha de novo. Outro membro nunca recebe sua autorização.

Uma entrada errada retorna `Incorrect password` e limpa o campo. Antes de verificar o estado armazenado do arquivo, uma instância isolada do worker admite no máximo cinco requisições para o mesmo arquivo e IP em 900 segundos. Esse limite local responde `Too many requests` com HTTP 429 e cabeçalho `Retry-After`, mas não compartilha o contador com outras instâncias.

Senhas erradas também aumentam um contador persistente por arquivo, independentemente do IP ou tempo decorrido. A quinta senha errada define um bloqueio de 900 segundos e ainda retorna `Incorrect password`. Requisições posteriores que chegam a essa verificação recebem `Too many attempts, try again later.` Uma senha correta, troca de senha ou remoção do bloqueio zera o contador armazenado.

`This file is not locked with a password` significa que o modo atual mudou antes do envio. `File not found` também pode proteger um arquivo oculto ou item fora da pasta restrita ao membro. `Access denied` indica falta de participação no espaço de trabalho. Um erro de conexão mostra **Não foi possível acessar o servidor. Confira sua conexão e tente novamente.** e mantém o valor digitado para você tentar de novo quando a conexão voltar.

Não confunda **Destravar** no menu da linha com esse pedido de acesso. Para quem tem **Lock files**, o menu abre configurações de bloqueio e permite escolher **Remover bloqueio** sem pedir a senha existente. Remover o modo afeta todos os membros e faz reavaliar verificações de compartilhamento e sincronização. Digitar a senha afeta só a sessão temporária do membro solicitante.

## Resultado esperado

A visualização do arquivo pedida abre para sua conta, o modo permanece **Senha** e os demais membros continuam vendo o bloqueio. O acesso termina quando expira o prazo de uma hora ou quando o app perde o token, o que ocorrer primeiro. A próxima requisição protegida fica sem autenticação.

## Guias relacionados

- [Bloquear e ocultar arquivos](/files/lock-and-hide)
- [Políticas do espaço de trabalho](/workspaces/policies)
