---
{
  "articleId": "hc-permanent-delete",
  "locale": "pt-br",
  "revision": 1,
  "title": "Excluir arquivos permanentemente e liberar armazenamento",
  "summary": "Confira os itens em Excluídos, remova permanentemente só os arquivos ou pastas desejados e entenda quando os bytes armazenados deixam de contar no armazenamento do espaço de trabalho.",
  "category": "files",
  "articleSlug": "permanently-delete-files",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificados a visualização Deleted atual em inglês, o código-fonte atual da web/API e testes específicos em 2026-10-12. As capturas usam um espaço de trabalho local isolado de proprietário, com dados de teste controlados da API atual e itens excluídos fictícios. A revisão confirmou o aviso de armazenamento da lixeira, ações de exclusão permanente por linha e em lote, confirmação irreversível, permissões de excluir os próprios arquivos ou qualquer arquivo, remoção da versão atual e do histórico, liberação de armazenamento após a remoção e remoções de pasta em etapas limitadas. Nenhum item em produção foi removido. A remoção de uma pasta ativa muito grande não foi executada de ponta a ponta.",
  "related": [
    "hc-restore-deleted",
    "hc-storage-usage",
    "hc-review-duplicates",
    "hc-version-history"
  ],
  "keywords": [
    "excluir arquivo permanentemente",
    "esvaziar lixeira",
    "visualização de excluídos",
    "liberar armazenamento",
    "remover arquivo permanentemente",
    "remover pasta permanentemente",
    "não pode ser desfeito",
    "cota de armazenamento"
  ],
  "sourceRevision": 1,
  "sourceHash": "2fa93f27d9e552da3e05490f84733fedec9544dcf6fca9abfe76dd75ced77b08"
}
---
A primeira ação **Excluir** move um arquivo ou pasta para **Excluídos**, onde ainda pode ser restaurado. Ali, ele continua contando no armazenamento do espaço de trabalho. **Excluir permanentemente** remove o item selecionado da lixeira, suas versões de arquivo armazenadas e os dados de prévia associados. Essa ação não pode ser desfeita.

## Antes de começar

- Use itens descartáveis ao aprender este fluxo de trabalho.
- Confirme o espaço de trabalho ativo. Cada um tem sua própria visualização de Excluídos e seu total de armazenamento.
- Restaure o que você possa precisar antes de começar. O histórico de versões não recupera um arquivo que já foi excluído permanentemente.
- Confira se sua função pode excluir o item. **Excluir os próprios arquivos** vale para itens enviados ou pastas criadas por você. **Excluir qualquer arquivo** abrange os itens de outros membros.
- Para uma pasta, confira com atenção o nome e a contagem de arquivos. A exclusão permanente inclui a raiz da pasta selecionada na lixeira e tudo que ainda está dentro dela.
- Considere baixar uma cópia independente quando houver exigências legais, de retenção ou de entrega a outra pessoa.

## Passos: examinar Excluídos antes de remover qualquer item

1. Abra **Arquivos** no espaço de trabalho correto.
2. Escolha **Excluídos** na barra lateral de Arquivos.
3. Leia o aviso acima da lista: itens na lixeira ainda contam no armazenamento.
4. Compare o nome, o tamanho, a data de criação, a data de exclusão e a origem do item.
5. Se houver dúvida sobre um item, abra seu menu e escolha **Restaurar** em vez de excluí-lo permanentemente.

<figure class="help-screenshot">
  <a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Tela Deleted do dosya com uma pasta fictícia de campanha encerrada e dois arquivos abaixo do aviso de que a lixeira ainda conta no armazenamento." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>A visualização Deleted mantém itens recuperáveis visíveis e informa a regra de armazenamento antes de qualquer ação irreversível. Os nomes e dados são exemplos fictícios locais. <a href="/screenshots/deleted-items-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Passos: excluir um arquivo ou pasta permanentemente

1. Abra o menu de três pontos do item desejado ou clique com o botão direito na linha dele.
2. Escolha **Excluir permanentemente**.
3. Leia a confirmação. Para uma pasta, ela também informa quantos arquivos há dentro, quando essa contagem está disponível.
4. Confirme se o nome corresponde ao item que você quer remover.
5. Escolha **Excluir permanentemente**.
6. Aguarde a mensagem de sucesso e a atualização da lista de Excluídos. Não envie a requisição de novo enquanto a primeira exclusão ainda estiver em andamento.

<figure class="help-screenshot">
  <a href="/screenshots/permanent-delete-confirmation-2026-10-12.webp"><img src="/screenshots/permanent-delete-confirmation-2026-10-12.webp" alt="Confirmação Delete permanently do dosya para o arquivo fictício Old campaign archive.zip, com aviso de que a ação não pode ser desfeita." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>A confirmação destrutiva repete o nome exato do item e informa que a exclusão não pode ser desfeita. <a href="/screenshots/permanent-delete-confirmation-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Passos: excluir vários itens selecionados permanentemente

1. Em **Excluídos**, marque as caixas ao lado dos arquivos e pastas desejados.
2. Confira a contagem da seleção na barra de ações em lote.
3. Escolha **Excluir permanentemente**.
4. Leia as contagens de arquivos e pastas na confirmação. Tudo dentro de uma pasta selecionada é incluído.
5. Confirme a exclusão e mantenha a página aberta durante a operação.
6. Leia o resultado final. Se o dosya informar itens com erro, cancelados ou ainda sendo esvaziados, considere removidos permanentemente apenas os itens informados como concluídos.

## Resultado esperado

Um arquivo removido permanentemente com sucesso ou uma pasta com a remoção concluída sai de **Excluídos**. Os bytes do item e de suas versões armazenadas deixam de contar no armazenamento medido do espaço de trabalho. Atualize o resumo de armazenamento se outra tela aberta ainda mostrar um total em cache.

Uma pasta muito grande pode ser esvaziada em várias etapas limitadas. O dosya mostra o progresso e mantém a pasta em Excluídos até concluir o esvaziamento, permitindo continuar a remoção com segurança.

## Limites da exclusão permanente e permissões

- A exclusão permanente não pode ser desfeita. O suporte não pode prometer recuperação após a remoção dar certo.
- A ação comum Excluir não libera cota. Ela só move o item para Excluídos. O armazenamento é liberado quando a remoção permanente elimina os registros de arquivo e versões armazenadas.
- Bloqueios de arquivo ou pasta, regras de itens ocultos, função restrita a uma pasta ou permissão de propriedade podem impedir a remoção.
- Só uma raiz de pasta na lixeira pode ser excluída permanentemente de forma direta. Um descendente excluído com a pasta superior precisa ser tratado pela raiz dela na lixeira.
- A remoção de pasta verifica os arquivos e pastas contidos antes de qualquer ação irreversível. Um descendente bloqueado ou um item que o membro não pode excluir pode impedir a operação.
- A remoção de pastas grandes é feita em etapas de propósito. Cancelar impede as próximas etapas, sem restaurar arquivos já removidos nas etapas concluídas.
- Uma ação em lote pode terminar parcialmente. Use a mensagem de conclusão e a lista atualizada como registro do que resta.

## Solução de problemas

**Excluídos não aparece na barra lateral.** Sua função pode não ter **Excluir os próprios arquivos** nem **Excluir qualquer arquivo**. Peça a um proprietário do espaço de trabalho que revise a função.

**Excluir permanentemente não aparece para um item.** Com apenas **Excluir os próprios arquivos**, ele precisa ser um item enviado ou uma pasta criada por você. Bloqueios e regras da raiz na lixeira também podem restringir a ação.

**A pasta informa que ainda está sendo esvaziada.** Mantenha-a em Excluídos e continue a remoção depois. Pastas muito grandes têm limites por etapa para que uma requisição não dure indefinidamente.

**A operação parou após remover alguns arquivos.** Leia a contagem de progresso e o erro. As remoções concluídas já são permanentes. Resolva o problema de bloqueio, permissão ou serviço informado antes de tentar de novo a remoção do restante da pasta.

**O armazenamento ainda parece igual.** Confirme se o item saiu de Excluídos e atualize o seletor de espaço de trabalho ou a página de armazenamento. Um item na lixeira ainda usa armazenamento. Uma pasta cujo esvaziamento não terminou ainda contém bytes não removidos permanentemente.

**Excluí o item errado permanentemente.** Pare o que resta da operação em lote ou de pasta se ela ainda estiver em andamento. Preserve outras cópias e contate o suporte com o espaço de trabalho, o nome do item e a hora aproximada. Não espere recuperação após uma remoção permanente bem-sucedida.

## Perguntas frequentes

### Excluir libera armazenamento imediatamente?

Não. A ação comum Excluir move o item para Excluídos e mantém seus bytes na contagem. Uma operação **Excluir permanentemente** bem-sucedida libera o espaço ocupado pelos bytes removidos.

### É possível desfazer a exclusão permanente?

Não. Restaure o item antes de confirmar se houver qualquer dúvida.

### O que acontece com as versões anteriores?

A exclusão permanente remove as versões armazenadas junto com o arquivo atual. O histórico de versões só fica disponível enquanto o arquivo ainda existe.

## Guias relacionados

- [Restaurar um arquivo ou pasta excluído](/files/restore-deleted)
- [Entender o uso de armazenamento e recusas por cota](/uploading/storage-usage)
- [Conferir arquivos exatamente duplicados antes de remover cópias](/files/review-duplicates)
- [Restaurar uma versão anterior de um arquivo](/files/version-history)
