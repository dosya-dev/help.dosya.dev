---
{
  "articleId": "hc-folder-test-inherited-restriction",
  "locale": "pt-br",
  "revision": 1,
  "title": "Testar uma restrição herdada de pasta",
  "summary": "Teste um item descendente como o membro afetado para comprovar qual bloqueio ancestral, regra de ocultação, função no espaço de trabalho ou limite de raiz atribuída controla o acesso.",
  "category": "files",
  "articleSlug": "folder-test-inherited-restriction",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14 em apps/api/src/lib/folder-lock-gate.unit.test.ts, apps/api/src/lib/folder-lock-write-gate.unit.test.ts, apps/api/src/lib/hidden/rest-gate.ts e apps/api/src/lib/download-guard.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação. Conferência específica em 2026-10-23: verificado o desbloqueio de pasta por usuário em apps/api/src/lib/workspace-do/repo/gates.ts, folderBlocksNewContent/filesBlockedByFolderLock, e apps/api/src/lib/repo/file-move.ts. O teste de recusa de escrita foi limitado ao estado anterior ao desbloqueio do ancestral por aquele usuário. Data da revisão integral original mantida. Nenhuma mudança de acesso em produção.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "testar restrição herdada de pasta",
    "proteção de pastas e detalhes de acesso",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "8ae7eafcc6ff71003cb18efc1024a9da3e68e21237c66afbb57a9974e77c0c4c"
}
---
Um item descendente pode parecer desprotegido no próprio menu enquanto um ancestral ainda o controla. Use outra conta de membro para testar a regra efetiva, além da configuração armazenada no descendente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" alt="Mapa de teste no tema claro: conferir ancestrais, acesso por senha, só visualização e escrita e verificar compartilhamento e sincronização separadamente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa mantém cada teste de acesso herdado visível: mapear ancestrais, testar senhas, conferir só visualização e escrita e verificar caminhos de compartilhamento e sincronização separadamente. <a class="workflow-map-full" href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Prepare um teste seguro**

Escolha um arquivo descendente sem dados sensíveis e registre todas as pastas do caminho. Anote a função do membro no espaço de trabalho, a raiz atribuída e se algum ancestral está oculto, em **Só leitura** ou protegido por **Senha**. Proprietários e membros com capacidades elevadas sobre itens ocultos veem mais que usuários comuns e não são adequados para esse teste.

## Passos

1. Entre como o membro afetado em uma janela privativa do navegador ou um perfil separado. Navegue da raiz visível ao membro até o descendente, sem usar o estado em cache de um proprietário.
2. Para um ancestral em **Senha**, confirme que o descendente está indisponível antes de desbloquear. Digite a senha correta no ancestral e tente de novo. O desbloqueio dura uma hora para aquele membro.
3. Para um ancestral em **Só leitura**, confirme se navegar e visualizar funcionam, mas o download é recusado. Um descendente marcado **Desbloqueado** não deve contornar o ancestral.
4. Teste uma operação de escrita, como enviar ou mover, antes de desbloquear o ancestral com bloqueio completo por senha. O bloqueio recusa a operação mesmo se a função do membro normalmente a permitir. Após digitar a senha da pasta, repita a operação: a autorização pessoal pode atender à verificação daquele ancestral. O bloqueio do próprio item, o estado do destino, os outros ancestrais e as permissões da função ainda se aplicam.
5. Teste o link de compartilhamento e o cliente de sincronização relevantes de forma independente. O acesso por compartilhamento não usa o token pessoal de desbloqueio, e subárvores com bloqueio completo ou só visualização ficam fora da sincronização.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Exemplo de bloqueio de arquivo no dosya com Unlocked, View only e Password para Launch review.pdf." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>O exemplo de arquivo mostra os três modos armazenados também usados em pastas. Os testes de herança ainda precisam conferir ancestrais: Unlocked no descendente não os anula. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Interprete um item ausente**

A ausência de um descendente não prova que o bloqueio seja a única causa. Regras de ocultação são herdadas separadamente e podem retornar **Folder not found** ou omitir linhas. A restrição à raiz atribuída pode tornar um caminho inacessível. O membro também pode não ter uma capacidade necessária do espaço de trabalho, como acesso à página de arquivos ou downloads. Mude um controle por vez, atualize e repita o mesmo teste.

Se uma senha correta parar de funcionar, confira se o desbloqueio de uma hora expirou ou um gestor mudou a senha. Não tente adivinhar repetidamente: cinco entradas erradas podem causar um bloqueio persistente de 15 minutos. Um limite de requisições separado por instância isolada pode retornar **Too many requests** com `Retry-After`.

## Resultado esperado

O teste identifica o ancestral ou limite do espaço de trabalho que controla o acesso. O descendente segue a regra de forma consistente para navegar, visualizar, baixar, escrever, compartilhar e sincronizar.

## Guias relacionados

- [Bloquear uma pasta](/files/lock-folder)
- [Entender restrições herdadas de pastas](/files/folder-restriction-inheritance)
