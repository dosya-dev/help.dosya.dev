---
{
  "articleId": "hc-move-rename",
  "locale": "pt-br",
  "revision": 1,
  "title": "Mover e renomear arquivos ou pastas",
  "summary": "Renomeie um item na mesma pasta ou mova arquivos e pastas para outro local no espaço de trabalho ativo, com verificações de conflito e permissão.",
  "category": "files",
  "articleSlug": "move-and-rename",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificada a página Arquivos atual em inglês e o código atual da web e da API em 2026-10-12. As capturas locais usam um espaço de trabalho isolado de proprietário, com dados de teste controlados da API atual, e mostram as janelas reais de renomear e mover. O código e os testes confirmaram permissões de arquivos e pastas, recusas de mesma pasta e nome duplicado, proteção contra ciclos de pastas, validação de nomes de segmento único e movimentação de seleção múltipla. As janelas de teste foram revisadas antes do envio. Não foram testados a transferência entre espaços de trabalho nem o efeito sobre todas as configurações de links de compartilhamento existentes.",
  "related": [
    "hc-organize-files",
    "hc-search-files",
    "hc-create-link",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "mover arquivo",
    "mover pasta",
    "renomear arquivo",
    "renomear pasta",
    "mover para a pasta",
    "nome duplicado",
    "extensão de arquivo",
    "espaço de trabalho"
  ],
  "sourceRevision": 1,
  "sourceHash": "e84d3ead886f07af172144bc66b21b34cd78c704c0ed99692434555bc3ed7c88"
}
---
Use **Renomear** para manter o item na mesma pasta com outro nome. Use **Mover para...** para mudar seu local dentro do espaço de trabalho ativo. O seletor de destino contém pastas desse espaço de trabalho. Ele não é uma ferramenta de transferência entre espaços de trabalho.

## Antes de começar

- Confirme o espaço de trabalho ativo e a pasta atual. Um nome parecido em outro espaço de trabalho é outro item.
- Confira se você tem a permissão necessária. A função no espaço de trabalho pode controlar separadamente a renomeação de arquivos, a renomeação de pastas e a movimentação de arquivos.
- Quando possível, feche editores ou tarefas de sincronização que estejam alterando o item.
- Confira se o destino tem um item de mesmo nome. O dosya recusa um conflito em vez de substituir algo silenciosamente.
- Se o item tiver um link de compartilhamento ativo, cliente de protocolo ou vínculo de sincronização com o computador, teste esse fluxo de trabalho após reorganizá-lo. Esta revisão não presumiu que todos os caminhos externos se comportam da mesma forma.

## Etapas: renomear um arquivo ou uma pasta

1. Abra **Arquivos** e encontre o item.
2. Clique com o botão direito na linha ou abra o menu de três pontos.
3. Escolha **Renomear**.
4. Digite o novo nome. Para um arquivo, mantenha a extensão correta, a menos que queira mudar esse rótulo de propósito. Renomear não converte o conteúdo do arquivo.
5. Escolha **Renomear**.
6. Confira o nome atualizado na mesma pasta e abra o item uma vez para verificar se alterou a linha desejada.

<figure class="help-screenshot">
  <a href="/screenshots/rename-file-dialog-2026-10-12.webp"><img src="/screenshots/rename-file-dialog-2026-10-12.webp" alt="Janela Rename do dosya com FY27 budget forecast selecionado e a extensão xlsx do arquivo inalterada." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Edite o nome na mesma pasta e preserve a extensão quando o formato do arquivo não tiver mudado. <a href="/screenshots/rename-file-dialog-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Etapas: mover um item

1. Abra o menu do arquivo ou da pasta e escolha **Mover para...**.
2. Em **Mover para a pasta**, escolha **Raiz** ou selecione uma pasta de destino.
3. Expanda uma pasta para navegar pelas filhas, ou use **Buscar pastas…** se o espaço de trabalho tiver uma hierarquia grande.
4. Confira o destino selecionado mostrado na janela.
5. Escolha **Mover**.
6. Abra o destino e confirme que o item aparece ali. Volte à origem e confira se ele não aparece mais no local antigo.

<figure class="help-screenshot">
  <a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Janela Move to folder do dosya com Projects selecionada acima dos destinos Brand assets e Client contracts." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>O seletor mostra pastas do espaço de trabalho ativo. Aqui, <strong>Projects</strong> está selecionada como destino antes de escolher Move. <a href="/screenshots/move-file-picker-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Etapas: mover vários itens

1. Marque as caixas de seleção ao lado dos arquivos e pastas desejados.
2. Confira a contagem da seleção na barra de ações em lote.
3. Escolha **Mover**.
4. Selecione uma pasta de destino e confirme.
5. Leia a mensagem de conclusão. Se parte da seleção não puder ser movida, o dosya informa quantos itens foram movidos e quantos foram ignorados.
6. Confira o destino e a origem antes de tentar novamente um item ignorado por vez.

## Resultado esperado

Renomear muda o nome exibido e mantém o item na pasta atual. Mover remove o item da listagem de origem e o coloca na pasta escolhida no mesmo espaço de trabalho.

O dosya mantém um único item, sem criar outra cópia armazenada. Mover uma pasta leva sua hierarquia interna junto e depende das verificações de acesso, bloqueio e ciclos.

## Limites e comportamento das permissões

- Nomes de arquivo aceitam até 255 caracteres. Nomes de pasta aceitam até 100. Cada nome deve ser um único segmento seguro de caminho. Por isso, `/`, `\`, caracteres de controle, `.` e `..` são recusados.
- Um arquivo não pode ser movido para um destino que já tenha outro arquivo de mesmo nome. Uma pasta também não pode ser movida para um destino com outra pasta de mesmo nome.
- Mover um item para onde ele já está é recusado, pois não mudaria nada.
- Uma pasta não pode ser movida para dentro dela mesma nem de uma de suas subpastas.
- Mover arquivos exige a capacidade de envio de arquivos da função para o destino. Mover pastas usa a capacidade de renomear pastas. As ações de renomear seguem a permissão correspondente de renomear arquivo ou pasta.
- Itens e destinos bloqueados, ocultos, com acesso restrito a uma pasta ou protegidos por bloqueio de backup podem ter outras restrições.
- O seletor web move dentro do espaço de trabalho ativo. Mover dados entre espaços de trabalho exige um fluxo de trabalho separado de cópia, download e envio ou integração compatível.

## Solução de problemas

**Renomear ou Mover para... não aparece.** Sua função pode não ter a permissão necessária de arquivo ou pasta, ou o item pode estar em uma visualização sem essa ação. Peça ao proprietário do espaço de trabalho que confira a função, em vez de mudar outra permissão ao acaso.

**Aparece uma mensagem de nome duplicado.** Procure o mesmo nome de arquivo ou pasta no destino. Renomeie um item antes ou escolha outra pasta. O dosya não substitui o item existente silenciosamente.

**Não é possível mover a pasta.** Confira se o destino não é a própria pasta nem uma pasta filha abaixo dela. Escolha uma pasta pai, irmã ou sem relação com ela.

**O destino não aparece no seletor.** Confirme o espaço de trabalho ativo e seu acesso à pasta. Use a busca de pastas do seletor. Destinos ocultos, inacessíveis ou fora do escopo permitido não são revelados.

**A extensão do arquivo mudou.** Renomeie o item novamente e restaure a extensão correta. Trocar `.xlsx` por `.pdf`, por exemplo, só muda o nome. Não converte os bytes da planilha em um PDF.

**Só parte da movimentação em lote foi concluída.** Leia as contagens de itens movidos e ignorados, confira o destino e tente cada item ignorado separadamente para identificar seu problema específico de conflito, permissão ou ciclo de pastas.

## Perguntas frequentes

### Posso mover um arquivo para outro espaço de trabalho?

O seletor atual de mover em Arquivos funciona no espaço de trabalho ativo. Para outro espaço de trabalho, use um fluxo de trabalho adequado de cópia, download e envio ou integração. Confira as duas cópias antes de excluir algo.

### O que acontece se o destino já tiver o mesmo nome?

O dosya recusa a movimentação com uma mensagem de nome duplicado. Ele não substitui esse arquivo ou pasta silenciosamente.

### Renomear converte o formato do arquivo?

Não. Renomear muda o rótulo. Use um aplicativo que permita a conversão se o conteúdo do arquivo precisar de outro formato.

## Guias relacionados

- [Organizar arquivos com pastas, favoritos e grupos](/files/organize-files)
- [Buscar arquivos no espaço de trabalho certo](/files/search-files)
- [Criar um link de compartilhamento](/sharing/create-link)
- [Entender e resolver conflitos de sincronização no computador](/desktop/sync-conflicts)
