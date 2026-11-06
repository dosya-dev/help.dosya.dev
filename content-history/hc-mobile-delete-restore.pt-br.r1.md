---
{
  "articleId": "hc-mobile-delete-restore",
  "locale": "pt-br",
  "revision": 1,
  "title": "Excluir e restaurar um arquivo na nuvem pelo celular",
  "summary": "Mova um arquivo para a lixeira no app dosya para celular, restaure-o com segurança e entenda quando a exclusão permanente o remove do armazenamento na nuvem.",
  "category": "files",
  "articleSlug": "mobile-delete-restore",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado no código-fonte local atual das ações de arquivo no celular, da tela Lixeira, da restauração, da confirmação de exclusão permanente e do comportamento do espaço de trabalho ativo em 2026-10-14.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "restaurar arquivo excluído no celular",
    "lixeira do armazenamento na nuvem",
    "excluir arquivo na nuvem",
    "recuperar arquivo no celular",
    "restaurar arquivo no dosya"
  ],
  "sourceRevision": 2,
  "sourceHash": "c3f5f76243ef0328a47d5b5c3f8dfd7327a510c53c03f7c8ab7a7327fc44a959"
}
---
Excluir um arquivo no dosya primeiro o move para a **Lixeira** do espaço de trabalho ativo. Você pode restaurá-lo pelo app no celular enquanto estiver lá. A ação separada de exclusão permanente remove o arquivo do armazenamento na nuvem e não pode ser desfeita.

<figure class="help-screenshot"><a href="/screenshots/mobile-trash-restore-map-2026-10-14.webp"><img src="/screenshots/mobile-trash-restore-map-2026-10-14.webp" alt="Mapa da interface que distingue a seta Restore no celular da exclusão permanente." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mapa da interface: na tela Trash do celular, use a seta Restore para recuperar. Use o ícone vermelho de lixeira apenas para exclusão permanente. <a href="/screenshots/mobile-trash-restore-map-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Confirme o espaço de trabalho ativo, o nome exato do arquivo e a permissão para excluir e restaurar arquivos. Use um item descartável no primeiro teste.

## Passos: mover um arquivo para a lixeira

1. Abra a aba **Arquivos** e confira o espaço de trabalho exibido no cabeçalho.
2. Navegue até o arquivo e confira nome, tamanho e pasta.
3. Abra o menu de ações do arquivo e escolha **Excluir**.
4. Confirme se for solicitado. O dosya informa **Na lixeira** após o sucesso da requisição.
5. Volte à lista de arquivos e confirme que o arquivo saiu da pasta original.

Para uma Live Photo, o app pode perguntar se você quer manter o vídeo vinculado ou excluir as duas partes. Leia as opções com atenção, pois a imagem estática e o vídeo com movimento podem ser arquivos armazenados separados.

## Restaurar o arquivo no celular

1. Abra **Ajustes** e depois **Lixeira**.
2. Confirme que você ainda está no espaço de trabalho onde o arquivo foi excluído. A lixeira pertence ao espaço ativo.
3. Localize o item pelo nome do arquivo, tamanho e data.
4. Toque na seta **Restaurar** na cor de destaque ao lado do arquivo. O ícone de lixeira destrutivo ao lado é o controle de exclusão permanente.
5. Aguarde a mensagem **Restaurado**. Depois, volte a **Arquivos** e atualize a pasta original.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Tela Deleted do dosya com arquivos e pastas que permanecem no armazenamento na nuvem até a exclusão permanente." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A tela Deleted no tamanho de computador mostra o mesmo estado da lixeira do espaço de trabalho. Os itens na lixeira usam armazenamento na nuvem até a exclusão permanente. <a href="/screenshots/deleted-items-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

O arquivo restaurado normalmente volta ao local original. Se a pasta pai original não existir mais, o servidor pode restaurar o conteúdo na raiz do espaço de trabalho. Busque pelo nome exato do arquivo se ele não reaparecer onde você espera.

## Excluir um arquivo permanentemente

Na tela **Lixeira** no celular, toque no ícone vermelho de lixeira ao lado de um arquivo para abrir **Excluir permanentemente?**. A caixa de diálogo informa que o arquivo será removido do armazenamento e que a ação não pode ser desfeita. A ação **Limpar**, no topo, remove todos os itens listados na lixeira desse espaço de trabalho após uma confirmação separada.

A exclusão permanente pode liberar armazenamento do espaço de trabalho. Restaurar não cria uma segunda cópia do arquivo nem soma seus bytes de novo ao contador de armazenamento. A restauração apenas devolve o item armazenado ao estado ativo.

## Resultado esperado

O arquivo restaurado reaparece como item ativo na pasta original ou, se ela não existir mais, na raiz do espaço de trabalho.

## Solução de problemas

**O arquivo não está na lixeira.** Confira o espaço de trabalho ativo e confirme o sucesso da requisição de exclusão. Se alguém já excluiu o item permanentemente, não será possível restaurá-lo pelo dosya.

**A restauração foi recusada.** Sua função no espaço de trabalho pode não permitir excluir e restaurar arquivos, ou um bloqueio de backup pode impedir mudanças no momento. Peça a um proprietário do espaço que confirme suas permissões e tente de novo após a liberação do bloqueio.

**O arquivo foi restaurado, mas é difícil encontrá-lo.** Busque no espaço de trabalho pelo nome exato e confira tanto a raiz quanto a pasta original.

## Limites e detalhes importantes

Cada espaço de trabalho tem sua lixeira. A exclusão permanente não pode ser revertida. Os itens na lixeira continuam usando o armazenamento do espaço até serem excluídos permanentemente.

## Guias relacionados

- [Navegar pelos arquivos no celular](/files/mobile-browse-files)
- [Gerenciar permissões no celular](/account/mobile-permissions)
