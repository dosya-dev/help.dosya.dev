---
{
  "articleId": "hc-folder-set-password-safely",
  "locale": "pt-br",
  "revision": 1,
  "title": "Definir uma senha de pasta com segurança",
  "summary": "Defina uma senha de pasta pela regra do mínimo de oito caracteres, entenda o desbloqueio pessoal de uma hora e teste descendentes, compartilhamento, sincronização e novas tentativas.",
  "category": "files",
  "articleSlug": "folder-set-password-safely",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14 em apps/web/src/components/lock-modal.tsx, apps/api/src/pages/api/folders/[id]/lock.ts, apps/api/src/pages/api/folders/[id]/unlock.ts e apps/api/src/lib/folder-lock-gate.unit.test.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação. Conferência específica em 2026-10-23: verificadas autorizações de pasta ativas por usuário em apps/api/src/lib/download-guard.ts, filesBlockedByFolderLock/folderBlocksNewContent, e apps/api/src/lib/workspace-do/repo/gates.ts, incluindo folder-lock-write-gate.unit.test.ts. Esclarecido o teste de escrita após desbloquear: a autorização atende à verificação daquele ancestral, mas outros bloqueios e permissões ainda se aplicam. Compartilhamentos públicos e sincronização não herdam a autorização pessoal. Data da revisão integral original mantida. Nenhuma mudança de bloqueio em produção.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "definir senha de pasta com segurança",
    "proteção de pastas e detalhes de acesso",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "ae18c83a81e124f78067bf663d6c21457fe1a508dcc5a997b6d0466c29ed1ca2"
}
---
O bloqueio por senha fecha a pasta e seus descendentes até um usuário autorizado digitar o segredo. Trate a senha como uma credencial de acesso compartilhada e distribua-a fora do dosya.

<figure class="help-screenshot"><a href="/screenshots/folder-set-password-safely-help-workflow-2026-10-14.webp"><img src="/screenshots/folder-set-password-safely-help-workflow-2026-10-14.webp" alt="Mapa em quatro passos do fluxo de trabalho seguro de senha de pasta: abrir configurações, escolher uma senha forte, testar e atualizar." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>A imagem mostra a sequência para escolher uma senha aprovada, salvar, testar com outra conta e reabrir a pasta. <a href="/screenshots/folder-set-password-safely-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Regras que você precisa conhecer**

Você precisa da capacidade **Lock files** no espaço de trabalho para definir ou substituir uma senha de pasta. Ela deve ter ao menos oito caracteres após remover espaços do início e do fim. Espaços internos contam. O formulário web diz **Use pelo menos 8 caracteres.**, e a API pode retornar **Password must be at least 8 characters**.

## Passos

1. Abra a pasta desejada e confira o caminho completo. Verifique se nenhum envio, movimentação, entrega de compartilhamento ou tarefa de sincronização depende da subárvore agora.
2. Abra o diálogo de bloqueio, selecione **Senha** e digite um segredo único de oito ou mais caracteres após remover espaços externos. Guarde-o no gerenciador de senhas aprovado, em vez de comentário, nome de arquivo, captura de tela ou mensagem de compartilhamento.
3. Aplique o bloqueio. Um novo bloqueio informa **Bloqueado com senha**. A troca de uma senha existente informa **Senha atualizada**. A nova senha passa a controlar as próximas tentativas de desbloqueio imediatamente.
4. Atualize a tela e abra a pasta como membro comum. Digite a nova senha e confirme se a pasta abre. Esse desbloqueio bem-sucedido é vinculado ao usuário e dura 3.600 segundos.
5. Teste um arquivo descendente e uma operação de escrita permitida após desbloquear. Sua autorização pessoal para a pasta pode atender à verificação de navegação e de novo conteúdo daquele ancestral. O bloqueio do próprio item, outros ancestrais e as permissões da operação ainda se aplicam. Um membro sem autorização válida continua impedido de navegar e escrever na subárvore bloqueada. Teste compartilhamentos e sincronização separadamente: links existentes não herdam sua autorização pessoal, e subárvores bloqueadas continuam fora da sincronização.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Exemplo de bloqueio de arquivo no dosya com Password ao lado de Unlocked e View only para Launch review.pdf." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>O diálogo de arquivo da imagem distingue Password dos demais modos. O diálogo de pasta usa a mesma opção para proteger toda a subárvore. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Limites para senhas erradas**

Cinco senhas erradas bloqueiam novas tentativas de forma persistente por 15 minutos. A quinta entrada errada ainda retorna **Incorrect password**. Tentativas posteriores retornam **Too many attempts, try again later.** Um limite separado por instância isolada também permite cinco requisições para a mesma pasta e IP em 900 segundos e depois responde **Too many requests** com cabeçalho `Retry-After`. Aguarde o intervalo informado em vez de testar repetidamente.

Mudar a senha não exclui arquivos, mas pode interromper todas as formas de entrar na subárvore. Mantenha um proprietário disponível para recuperar o acesso. Um gestor autorizado pode selecionar **Desbloqueado** sem saber a senha antiga. A atribuição de funções continua fazendo parte do limite de segurança.

## Resultado esperado

A pasta e os descendentes exigem a nova senha. Digitar a senha correta dá àquele usuário uma hora de acesso pelo navegador. Compartilhamentos, operações de escrita, downloads e acesso pela sincronização sem autorização continuam bloqueados.

## Guias relacionados

- [Bloquear uma pasta](/files/lock-folder)
- [Entender restrições herdadas de pastas](/files/folder-restriction-inheritance)
