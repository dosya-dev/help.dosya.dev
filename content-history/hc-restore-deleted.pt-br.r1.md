---
{
  "articleId": "hc-restore-deleted",
  "locale": "pt-br",
  "revision": 1,
  "title": "Restaurar arquivos e pastas excluídos",
  "summary": "Encontre um item em Excluídos, restaure-o no espaço de trabalho e entenda a recuperação de pastas e os limites de retenção.",
  "category": "files",
  "articleSlug": "restore-deleted",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Recuperação de arquivo verificada no app web real com uma API local isolada em 2026-10-10. As capturas de tela mostram o menu Deleted e o arquivo restaurado. Recuperação de pastas e retenção conferidas no comportamento atual do produto. Fluxo de trabalho em produção não testado.",
  "related": [
    "hc-version-history",
    "hc-upload-files"
  ],
  "keywords": [
    "restaurar",
    "excluídos",
    "lixeira",
    "recuperar",
    "pasta",
    "retenção"
  ],
  "sourceRevision": 1,
  "sourceHash": "c71323d5dd5e2ce960e38228fd2829066e9a296027e0037d26aa1e88030389a2"
}
---
Abra **Arquivos**, selecione **Excluídos** na barra lateral de arquivos, abra o menu de três pontos do item excluído e escolha **Restaurar**. Restaure primeiro a pasta excluída se o arquivo necessário estava dentro dela.

## Antes de começar

- Entre no [app do dosya](https://app.dosya.dev) e selecione o espaço de trabalho em que o item foi excluído.
- Sua função precisa permitir restaurar o item. O dosya também usa nesta ação a permissão de excluir seus próprios arquivos ou os de outras pessoas. **Excluídos** pode não aparecer se sua função não tiver nenhuma dessas permissões.
- O item ainda precisa estar em Excluídos. Este fluxo de trabalho não permite acessar arquivos já removidos permanentemente.
- Restaure logo. A retenção na lixeira segue o plano do proprietário do espaço de trabalho: 7 dias no Grátis e 30 dias em planos pagos.

## Passos: restaurar um arquivo

1. Abra **Arquivos** na navegação do app.
2. Escolha **Excluídos** na barra lateral de arquivos. Se ela estiver recolhida, use **Expandir** para exibir os rótulos. Você também pode acessar [Arquivos → Excluídos](https://app.dosya.dev/files?filter=deleted).
3. Encontre o arquivo pelo nome. Se ele foi excluído com uma pasta, encontre essa pasta primeiro. Você pode abrir uma pasta excluída para ver os itens excluídos que restam nela.
4. Abra o menu de três pontos do arquivo e selecione **Restaurar**. Em dispositivos com menu de contexto, você também pode clicar com o botão direito e escolher **Restaurar**. Clicar apenas no arquivo excluído o seleciona, sem restaurá-lo.
5. Aguarde a mensagem **Restaurado**. O arquivo sai de Excluídos quando a lista é atualizada.
6. Volte a **Tudo**, abra a pasta original do arquivo e confira se ele está disponível. Abra ou baixe o arquivo para confirmar que é o item que você queria recuperar.

<figure class="help-screenshot">
  <a href="/screenshots/deleted-restore-2026-10-10.webp">
    <img src="/screenshots/deleted-restore-2026-10-10.webp" alt="Tela Deleted com o menu de um arquivo excluído aberto. A marcação 1 indica Deleted na barra lateral e a marcação 2 indica Restore acima de Delete permanently." width="1440" height="650" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Abra Deleted na barra lateral de arquivos. <strong>2.</strong> Escolha Restore no menu do item. <a href="/screenshots/deleted-restore-2026-10-10.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/restored-file-2026-10-10.webp">
    <img src="/screenshots/restored-file-2026-10-10.webp" alt="Files após a recuperação. A marcação 1 destaca restore-example.txt entre os outros arquivos disponíveis." width="1140" height="570" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> O arquivo restaurado está disponível novamente em Files. <a href="/screenshots/restored-file-2026-10-10.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Restaurar uma pasta ou vários itens

Para recuperar uma pasta, encontre a que foi excluída como um todo, abra seu menu de três pontos e escolha **Restaurar**. A ação recupera a pasta e os arquivos e subpastas restantes que foram para Excluídos junto com ela. Uma subpasta excluída junto com a pasta superior não tem sua própria ação **Restaurar**. Restaure a pasta superior.

Se a pasta superior original estiver indisponível, a pasta volta ao nível principal do espaço de trabalho. A mensagem **Restaurado** informa quando isso acontece. Se uma pasta ativa já usar o nome original no destino, o dosya escolhe um nome disponível, por exemplo, com um sufixo numérico. Confira na mensagem o nome restaurado.

Para restaurar vários itens, marque suas caixas em Excluídos, confira a contagem da seleção e use **Restaurar** na barra de ferramentas da seleção. Leia a mensagem de resultado: a operação em lote pode restaurar alguns itens e informar erros em outros. Restaure a pasta superior antes de tentar de novo um arquivo cuja pasta ainda está excluída.

## Resultado esperado

Um arquivo restaurado fica disponível novamente na pasta original, com o mesmo nome. Uma pasta restaurada volta com os itens restantes associados à exclusão dela, no destino e com o nome descritos acima. Os arquivos que você excluiu separadamente antes de excluir a pasta continuam em Excluídos até que você os restaure separadamente.

## Limitações

- **Excluir permanentemente** é irreversível. Arquivos removidos permanentemente não podem ser recuperados por Excluídos.
- Arquivos excluídos ainda contam no armazenamento até a remoção permanente. Restaurá-los não acrescenta uma segunda cópia ao total.
- Uma pasta excluída pode continuar visível após alguns arquivos dela ultrapassarem o prazo de retenção. Restaurá-la não recupera arquivos já removidos permanentemente.

## Solução de problemas

**O app pede para restaurar a pasta primeiro.** A pasta que contém o arquivo ainda está em Excluídos. Encontre e restaure essa pasta. Depois, confira se o arquivo voltou com ela. Se ele havia sido excluído separadamente, restaure-o em seguida.

**Restaurar não aparece no menu de uma subpasta.** Volte à pasta que foi originalmente excluída como um todo. Uma pasta excluída com a pasta superior precisa ser restaurada por meio dela. Se Restaurar também não aparecer ali, peça ao proprietário do espaço de trabalho que confira suas permissões.

**O arquivo não aparece em Excluídos.** Confira o espaço de trabalho selecionado, limpe a pesquisa e procure dentro da pasta superior excluída. A retenção ou a exclusão permanente pode já tê-lo removido. Não use **Excluir permanentemente** ao tentar recuperar um item.

Se a mensagem **Erro ao restaurar.** persistir, entre em contato com o [suporte privado](https://app.dosya.dev/support) e informe o nome do espaço de trabalho, a hora aproximada da exclusão e o erro exato. Não inclua arquivos privados nem dados da conta em perguntas públicas.

## Perguntas frequentes

### Posso restaurar um arquivo após o prazo de retenção na lixeira?

A restauração só fica disponível enquanto o arquivo excluído ainda existir na lixeira. A remoção automática se aplica após o prazo de retenção do plano. Não conte com a recuperação além dele. Consulte os prazos publicados na [política de uso justo e retenção](https://dosya.dev/fair-use/).

### Restaurar uma pasta recupera tudo o que ela já conteve?

A ação restaura os itens restantes excluídos junto com a pasta. Itens excluídos anteriormente e arquivos já removidos permanentemente não voltam automaticamente.

### Como recuperar uma cópia antiga de um arquivo que ainda está em Arquivos?

Use o [histórico de versões](/files/version-history). Excluídos restaura um item excluído. O histórico de versões permite selecionar uma versão anterior salva de um arquivo ativo.

## Guias relacionados

- [Usar o histórico de versões e restaurar uma versão anterior](/files/version-history)
- [Enviar arquivos e pastas](/uploading/files-and-folders)
- [Assistir ao tutorial existente de restauração de arquivo excluído](https://dosya.dev/tutorials/restore-a-deleted-file/)
