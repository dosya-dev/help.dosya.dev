---
{
  "articleId": "hc-folder-remove-protection-retest",
  "locale": "pt-br",
  "revision": 1,
  "title": "Remover a proteção de pasta e testar o acesso de novo",
  "summary": "Remova só o bloqueio desejado da pasta. Teste de novo acesso herdado, regras de ocultação, permissões da função, alcance da raiz atribuída, compartilhamentos e sincronização.",
  "category": "files",
  "articleSlug": "folder-remove-protection-retest",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14 em apps/web/src/components/lock-modal.tsx, apps/api/src/pages/api/folders/[id]/lock.ts e apps/api/src/lib/folder-lock-gate.unit.test.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "remover proteção de pasta e testar de novo",
    "proteção de pastas e detalhes de acesso",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "85ccd72b08b143ebf905179ed232240c073e65c10ba5739b7c10e0cb87bd1112"
}
---
Selecionar **Desbloqueado** remove o bloqueio da pasta. Não apaga outros controles de acesso. Confira cada caminho que a pessoa afetada realmente usa.

<figure class="help-screenshot"><a href="/screenshots/folder-remove-protection-retest-help-workflow-2026-10-14.webp"><img src="/screenshots/folder-remove-protection-retest-help-workflow-2026-10-14.webp" alt="Mapa do fluxo de trabalho em quatro passos para remover proteção da pasta: registrar, remover, testar de novo e atualizar." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>A imagem do fluxo de trabalho orienta a registrar o acesso atual, remover um controle, testar de novo com um membro afetado e reabrir a visualização. <a href="/screenshots/folder-remove-protection-retest-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**O que muda**

Remover **Só leitura** restaura downloads para membros cujas funções já permitem baixar. Remover **Senha** restaura a navegação e escrita normais para membros com as capacidades necessárias. Descendentes deixam de herdar esse bloqueio, a menos que outro ancestral protegido ainda se aplique. Regras de ocultação existentes, restrição à raiz atribuída, bloqueios dos arquivos e permissões da função no espaço de trabalho continuam valendo.

## Passos

1. Registre o caminho atual da pasta, o modo de bloqueio, o estado oculto, a função e a raiz atribuída de um membro representativo.
2. Abra o diálogo de bloqueio da pasta. Escolha **Desbloqueado** e aplique a mudança. O sucesso informa **Bloqueio removido** e identifica a pasta como aberta a todos no espaço de trabalho, sujeita às demais regras de acesso.
3. Atualize **Arquivos** e reabra a pasta. Teste se é possível visualizar, baixar, enviar e mover com o membro representativo, em vez da conta de proprietário.
4. Se a pasta tinha senha, abra um link de compartilhamento existente separadamente. Esse acesso nunca herdou o token pessoal de uma hora. Após remover o bloqueio, o link deve seguir suas próprias configurações de validade, revogação, destinatários e download.
5. Se um cliente de sincronização depender da subárvore, inicie uma sincronização controlada e confira um arquivo de teste inofensivo. Subárvores bloqueadas ficam fora da sincronização. A remoção pode tornar elegível conteúdo antes ausente.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Exemplo de bloqueio de arquivo no dosya com Unlocked, View only e Password para Launch review.pdf." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>O exemplo de arquivo mostra as mesmas opções de modo usadas para pastas. Selecione Unlocked no diálogo da pasta real para remover o bloqueio dela. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Se o acesso continuar bloqueado**

Procure acima no caminho outro ancestral em **Senha** ou **Só leitura**. Depois confira se o próprio item está bloqueado, oculto para o membro, fora da raiz atribuída ou proibido pela função dele no espaço de trabalho. Um alvo oculto pode aparecer como **Folder not found**, para evitar revelar que ele existe.

Remover a proteção amplia o acesso imediatamente e não é uma ação da lixeira. Não há uma entrada de restauração para a configuração antiga, mas um gestor autorizado pode aplicar um novo bloqueio. Reaplicar uma senha cria uma nova decisão de acesso. Não suponha que um segredo ou desbloqueio anterior do navegador continue adequado.

## Resultado esperado

O bloqueio removido já não impede a ação testada. Todas as demais restrições de função, itens ocultos, raiz atribuída, compartilhamentos e ancestrais continuam valendo.

## Guias relacionados

- [Bloquear uma pasta](/files/lock-folder)
- [Entender restrições herdadas de pastas](/files/folder-restriction-inheritance)
