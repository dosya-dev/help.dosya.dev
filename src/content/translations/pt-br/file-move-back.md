---
{
  "articleId": "hc-file-move-back",
  "locale": "pt-br",
  "revision": 1,
  "title": "Corrigir um arquivo movido para a pasta errada",
  "summary": "Mova um arquivo de volta à pasta original se o destino ainda existir, atender às regras de acesso e não tiver conflito de nome. Depois, confira se há um único item.",
  "category": "files",
  "articleSlug": "file-move-back",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/pages/files.tsx, apps/web/src/components/folder-picker-dialog.tsx e apps/api/src/pages/api/files/[id]/move.ts em 2026-10-14. Nenhuma movimentação em produção foi feita.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "mover arquivo de volta",
    "cuidados ao mover e copiar arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "c70099ddaf7687a826631d6e416f8fa4be03e6d8829a9430f3449e801693ddf9"
}
---
O dosya não tem opção de desfazer automaticamente nem controle de histórico de movimentações. Você só pode mover um arquivo de volta se souber a pasta anterior e ela ainda for um destino válido.

<figure class="help-screenshot"><a href="/screenshots/file-move-back-help-workflow-2026-10-14.webp"><img src="/screenshots/file-move-back-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas: conferir o local atual do arquivo, escolher Move, selecionar a pasta original e confirmar que o arquivo voltou sem duplicação." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O mapa mostra o caminho de recuperação manual para reverter uma movimentação de arquivo. <a href="/screenshots/file-move-back-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**O que mover de volta preserva.** O arquivo mantém ID, bytes, versões e uso de armazenamento. Sua referência de pasta muda novamente. Comentários e links que usam o ID do arquivo continuam se referindo ao mesmo item.

## Etapas

1. Identifique a pasta original por um registro confiável ou com um colega. **Informações**, o caminho de navegação e os detalhes atuais mostram o local presente, não um caminho histórico.
2. Em **Arquivos**, abra o menu de contexto do item movido e escolha **Mover para...**.
3. Em **Mover para a pasta**, use **Buscar pastas…**, a árvore expansível ou **Raiz** para selecionar a pasta anterior. A busca de pastas aguarda cerca de 250 ms após a digitação.
4. Confira o nome da pasta e o caminho das pastas pai. Escolha **Mover**. O aviso de sucesso é **Movidos — O arquivo foi movido.**
5. Abra a pasta original e confirme que aparece exatamente um arquivo com o nome e o ID esperados. Volte à pasta intermediária e confira se ele não aparece ali.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Seletor Move to folder com opção Root, árvore de pastas, Search folders, New folder in Projects, Cancel e Move." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>A captura mostra os controles para selecionar a pasta anterior ao mover manualmente de volta. <a href="/screenshots/move-file-picker-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Quando mover de volta é recusado.** O destino deve ainda existir no mesmo espaço de trabalho, estar visível e sem bloqueio. Você precisa de `upload_files`. Um membro com acesso restrito a uma pasta deve ter a origem e o destino dentro da pasta de acesso restrito. Se houver um arquivo com o mesmo nome, o servidor retorna `A file with this name already exists in the target folder`. Selecionar a pasta atual retorna `File is already in this folder`. O cliente web resume essas falhas como **Erro ao mover. — Não foi possível mover o arquivo.**

**Conteúdo protegido.** Um bloqueio na origem ou em uma pasta que a contém impede a ação. Um backup ativo e protegido do WordPress não pode ser usado em nenhum dos lados de uma movimentação enquanto a proteção de backup se aplicar. Não substitua a ação por Copiar sem aviso, a menos que um segundo arquivo e o armazenamento adicional sejam aceitáveis.

## Resultado esperado

O arquivo com o ID existente aparece uma vez na pasta original, desaparece da pasta intermediária e mantém bytes, versões, comentários e espaço ocupado no armazenamento.

## Guias relacionados

- [Usar os controles gerais de mover e renomear](/files/move-and-rename)
- [Copiar se forem necessários dois itens independentes](/files/copy-file)
