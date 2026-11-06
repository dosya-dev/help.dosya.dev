---
{
  "articleId": "hc-lock-hide",
  "locale": "pt-br",
  "revision": 1,
  "title": "Bloquear ou ocultar um arquivo e entender o acesso",
  "summary": "Escolha só visualização, bloqueio por senha ou ocultação por função e veja como cada configuração muda o acesso no espaço de trabalho e por links de compartilhamento.",
  "category": "files",
  "articleSlug": "lock-and-hide",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificados a página Files atual em inglês, diálogos de bloqueio e ocultação, código-fonte web/API e testes específicos de controle de acesso em 2026-10-12. As capturas usam um espaço de trabalho local isolado de proprietário, com dados de teste controlados da API atual e membros fictícios. A revisão confirmou os modos desbloqueado, só visualização e senha, mínimo de oito caracteres e desbloqueio por uma hora, ocultação para todos, por usuário e função, comportamento da permissão de ocultar arquivos, restrições herdadas de pastas e exclusão de descendentes ocultos ou com bloqueio completo de compartilhamentos de pastas. Não foram usados arquivos de produção nem contas de destinatários reais. Conferência específica em 2026-10-23: verificados apps/api/src/pages/api/files/[id]/editor-config.ts e apps/api/src/lib/repo/file-rename.ts, file-move.ts e file-delete.ts. Uma autorização temporária de leitura por senha mantém o modo de bloqueio do arquivo e não autoriza essas alterações. Tabela comparativa esclarecida. Data da revisão integral original mantida. Nenhuma mudança de acesso em produção.",
  "related": [
    "hc-file-comments",
    "hc-folder-link",
    "hc-named-recipients",
    "hc-review-duplicates"
  ],
  "keywords": [
    "bloquear arquivo",
    "ocultar arquivo",
    "só visualização",
    "bloqueio por senha",
    "oculto para usuários",
    "oculto para funções",
    "exclusões de compartilhamento de pasta",
    "acesso a arquivos"
  ],
  "sourceRevision": 2,
  "sourceHash": "059013c560ba553e28a9b14c357dc8a8f52fdd3cbdc1d20125b1ac0f80d4f407"
}
---
Bloquear controla o que alguém pode fazer após encontrar um item. Ocultar controla se os membros selecionados do espaço de trabalho podem encontrá-lo ou abri-lo. Use **Só leitura** ou **Senha** para manter o item visível com acesso mais restrito. Use **Ocultar** para fazê-lo desaparecer para todos, usuários específicos ou funções específicas.

Esses controles reduzem o acesso comum. Tudo o que aparece na tela ainda pode ser fotografado ou capturado. O acesso só para visualização não impede capturas de tela.

## Antes de começar

- Selecione o espaço de trabalho correto e use um item de exemplo inofensivo ao comparar funções.
- Sua função precisa da permissão de bloqueio ou ocultação adequada. Se a ação não aparecer no menu do arquivo, peça ao proprietário ou administrador do espaço de trabalho que confira sua função.
- Decida se precisa impedir downloads, exigir senha ou retirar o item da visualização de membros selecionados. Esses resultados usam controles diferentes.
- Confira os links de compartilhamento existentes. Um bloqueio completo por senha interrompe os links para o item enquanto permanecer ativo. Só visualização e regras de itens ocultos têm efeitos diferentes.

## Passos: escolher um modo de bloqueio

1. Abra **Arquivos** e encontre o arquivo ou pasta.
2. Abra o menu do item e escolha **Bloquear**. Se já houver bloqueio, o menu pode dizer **Destravar** e ainda abrir o mesmo diálogo de acesso.
3. Escolha um dos três modos:
   - **Desbloqueado** permite que quem já tem acesso abra, baixe e trabalhe com o item.
   - **Só leitura** permite visualizar, mas bloqueia downloads e edição. Em pastas, membros podem navegar e visualizar o conteúdo, mas não baixá-lo.
   - **Senha** exige senha para abrir o item. Uma senha de pasta também impede adicionar conteúdo dentro dela enquanto estiver com bloqueio completo.
4. Em **Senha**, digite ao menos oito caracteres. Atualizar uma senha existente substitui a anterior.
5. Aplique a mudança e confirme se o ícone de cadeado aparece na linha.

<figure class="help-screenshot">
  <a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Diálogo Lock file do dosya para o PDF fictício Launch review, com Unlocked, View only e Password e a opção View only selecionada." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Escolha o acesso de que precisa. View only mantém o item visível, sem acesso a download ou edição. Password exige um segredo antes de abrir. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

Um desbloqueio por senha aceito dura uma hora para aquele membro e mantém o bloqueio armazenado. Em arquivos, essa autorização de leitura não autoriza todas as alterações: o editor atual recusa o modo **Senha** do próprio arquivo, e renomear, mover e excluir são recusados enquanto houver bloqueio próprio, até um gestor autorizado removê-lo. O bloqueio completo de uma pasta também vale para toda a árvore de descendentes. Remova o bloqueio para retomar o acesso comum do espaço de trabalho.

## Ocultar um item de membros do espaço de trabalho

1. Abra o menu do item e escolha **Ocultar**.
2. Selecione a regra de visibilidade:
   - **Visível** remove o estado oculto.
   - **Oculto para todos** oculta o item de membros comuns que não podem gerenciar itens ocultos.
   - **Oculto para pessoas específicas** permite escolher membros individuais do espaço de trabalho.
   - **Oculto para funções específicas** aplica a regra a todo membro com uma das funções selecionadas.
3. Se escolher usuários ou funções, selecione ao menos um alvo. Você não pode selecionar a si mesmo nem sua própria função no diálogo.
4. Escolha **Aplicar**.
5. Abra **Arquivos → Oculto** para conferir itens que pode gerenciar. Depois compare o resultado ao entrar como um membro de teste afetado.

<figure class="help-screenshot">
  <a href="/screenshots/file-hide-by-role-2026-10-12.webp"><img src="/screenshots/file-hide-by-role-2026-10-12.webp" alt="Diálogo Hide file do dosya com Hidden from specific roles selecionado e a função fictícia Contractor escolhida." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>A ocultação por função retira o item dos membros com a função selecionada. Membros cuja função tem permissão para gerenciar arquivos ocultos ainda podem vê-los. <a href="/screenshots/file-hide-by-role-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Limites de acesso e comparação

| Configuração | Aparece em Arquivos | Pode visualizar | Pode baixar ou editar | Links de compartilhamento existentes |
| --- | --- | --- | --- | --- |
| Desbloqueado | Sim, se o acesso normal permitir | Sim | Sim, se as permissões da função permitirem | Seguem suas próprias configurações |
| Só leitura | Sim | Sim | Sem download ou edição pelo item protegido | Só visualização. Ainda é possível capturar a tela |
| Senha | Sim, com indicador de bloqueio | Só após desbloquear | Download após desbloquear, com as demais permissões. Edição e alterações ainda podem exigir remover o bloqueio | Param de funcionar enquanto o alvo tiver bloqueio completo |
| Oculto | Não para o usuário afetado | Não | Não | Descendentes ocultos ou bloqueados ficam fora de compartilhamentos de pastas. O acesso direto também é verificado |

Permissões da função, restrição a uma pasta e regras das pastas superiores continuam valendo em todas as linhas. Bloquear ou ocultar não concede acesso que a pessoa não tinha.

## Compartilhamentos de pastas e descendentes ocultos

Ao criar um link de compartilhamento de pasta, o diálogo Compartilhar informa quantos itens ocultos ou bloqueados da árvore ficarão de fora. Você ainda pode criar o link para o conteúdo restante. Um arquivo oculto não deve aparecer só porque uma de suas pastas superiores foi compartilhada.

O mesmo vale se um item ficar oculto ou com bloqueio completo após a criação do link: o acesso ao compartilhamento público é verificado de novo. O link original não vira uma forma permanente de contornar a proteção.

## Resultado esperado

O modo de bloqueio escolhido muda a ação permitida sem ampliar a participação no espaço de trabalho. Uma regra de ocultação direcionada retira o item e seus descendentes protegidos da visualização dos membros afetados e das áreas de compartilhamento. Membros com permissão para gerenciar arquivos ocultos ainda podem vê-los para mudar ou remover a regra.

## Solução de problemas

**Bloquear ou Ocultar não aparece.** Sua função pode não ter a permissão necessária, o item pode estar em Excluídos ou a visualização atual pode não permitir essa alteração. Volte à visualização de arquivos ativos em Arquivos e peça ao proprietário que confira sua função.

**Um membro ainda vê um item oculto.** Confirme se escolheu a função atual do membro ou a conta exata dele. Quem tem permissão para gerenciar arquivos ocultos vê o conteúdo oculto de propósito. Regras de pastas superiores e inferiores também podem diferir. Inspecione toda a sequência de pastas.

**Um link de pasta contém menos arquivos que o esperado.** Reabra Compartilhar e leia a contagem de itens excluídos do link. Descendentes ocultos e com bloqueio completo ficam de fora. Remova só a proteção que pretende retirar e depois crie ou teste o link de novo.

**Uma senha parou de funcionar.** Confira se outro gestor atualizou ou removeu o bloqueio. As senhas são substituídas, não mantidas em lista. Digite a senha atual e lembre que o desbloqueio expira após uma hora.

**Só leitura ainda permite captura de tela.** Isso é esperado. Só leitura remove as formas de download e edição previstas no app. Não controla ferramentas de captura do sistema operacional ou a câmera de outro dispositivo.

## Perguntas frequentes

### Um arquivo oculto pode aparecer em um compartilhamento de pasta?

Ele deve ficar de fora para quem não tem permissão de vê-lo. O diálogo Compartilhar da pasta informa os descendentes ocultos e bloqueados que não serão incluídos.

### Só visualização impede fazer uma captura de tela?

Não. Bloqueia as ações de download e edição previstas no app e mantém o acesso à prévia. Tudo o que aparece na tela ainda pode ser capturado.

### Ocultar é o mesmo que excluir?

Não. O item fica ativo no espaço de trabalho. Oculto controla quem o vê. Excluídos é um estado recuperável na lixeira.

## Guias relacionados

- [Comentar em um arquivo e gerenciar respostas](/files/comments-and-replies)
- [Compartilhar uma pasta por link](/sharing/folder-link)
- [Compartilhar com destinatários de e-mail específicos](/sharing/named-recipients)
- [Conferir arquivos exatamente duplicados antes de remover cópias](/files/review-duplicates)
