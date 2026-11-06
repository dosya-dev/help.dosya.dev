---
{
  "articleId": "hc-desktop-sync-exclusions",
  "locale": "pt-br",
  "revision": 1,
  "title": "Exclua arquivos e pastas da sincronização no computador",
  "summary": "Revise as exclusões padrão visíveis, adicione nomes exatos ou padrões com curingas aceitos antes de vincular e confira se uma amostra correspondente é ignorada.",
  "category": "desktop",
  "articleSlug": "sync-exclusions",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Assistente atual, regras compartilhadas da varredura e do monitor de arquivos, validação IPC e lista padrão conferidos em 2026-10-12. A captura de tela atual de Advanced veio do app macOS local. Nomes exatos, curingas de sufixo e prefixo e caminhos absolutos ancorados na raiz foram conferidos no código e em testes unitários. Não foi feita nova transferência de teste de exclusão de ponta a ponta em produção. Visual e texto repetido conferidos com as instruções existentes e tema da captura deste guia. Migração: apps/help/scripts/rewrite-task-copy.mjs. Sem mudanças no comportamento do produto ou imagens.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-desktop-sync-modes",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "exclusões da sincronização no computador",
    "padrão para ignorar",
    "excluir pasta da sincronização",
    "node_modules",
    "curinga",
    "arquivos de cache"
  ],
  "sourceRevision": 2,
  "sourceHash": "5bb5f72af2aacbc080b990b13f03433ba56528121ed351363775d645d920c30a"
}
---
Configure as exclusões na etapa **Avançado** ao adicionar uma pasta de sincronização. A lista é salva na vinculação de pastas e vale para a varredura inicial e o monitoramento posterior de arquivos. Um item correspondente é ignorado: a vinculação não envia, não baixa nem exclui o item.

## Antes de começar

- Decida se é seguro omitir o item dos dois lados. As exclusões valem para a vinculação, em qualquer direção em que um modo aceito faria a transferência.
- Use primeiro uma pasta de teste descartável. Coloque um arquivo correspondente e outro parecido que não corresponda para conferir o limite da regra.
- Revise os padrões visíveis. O assistente começa com nomes comuns de desenvolvimento, sistema e temporários, mas todo padrão visível pode ser removido.
- Se já houver uma cópia no dosya, preserve-a ou gerencie-a separadamente. Adicionar uma exclusão não remove um arquivo existente na nuvem.

## Etapas: adicione exclusões ao criar uma vinculação

1. Abra **Sincronização** e selecione **Adicionar pasta para sincronizar**.
2. Escolha a pasta na nuvem e a local e selecione **Continuar**.
3. Escolha o modo de sincronização e o comportamento em conflitos e avance até **Avançado**.
4. Revise cada entrada em **Arquivos e pastas excluídos**.
5. Digite um padrão aceito no campo e selecione **Adicionar**. Repita para os demais padrões.
6. Use o controle de remoção ao lado de um padrão se quiser incluir esses itens. **Restaurar padrões** restaura a lista inicial.
7. Selecione **Iniciar sincronização** e confira **Atividade** e as duas pastas com a amostra que corresponde à regra e a amostra parecida.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-advanced-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-advanced-2026-10-10.webp" alt="Etapa Advanced do assistente de sincronização com padrões de arquivos e pastas excluídos, campo de padrão, Reset to defaults e Start syncing." width="512" height="630" loading="lazy" decoding="async" />
  </a>
  <figcaption>A lista de exclusões aparece antes de iniciar o par. Adicione um padrão por vez ou remova uma entrada só se quiser incluir os arquivos correspondentes. <a href="/screenshots/desktop-sync-advanced-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Formas de padrão aceitas

| Padrão | O que corresponde |
| --- | --- |
| `node_modules` | Arquivo ou pasta com esse nome exato em qualquer profundidade. Ignorar uma pasta inclui sua subárvore |
| `.env` | Arquivo com nome iniciado por ponto, ou pasta, com nome exato em qualquer profundidade |
| `*.log` | Nomes terminados em `.log` |
| `test_*` | Nomes iniciados por `test_` |
| `/bin` | Só esse caminho absoluto exato do sistema de arquivos, não uma pasta de projeto chamada `bin` |

Padrões são regras simples de nomes, não uma linguagem completa de expressões regulares. Um curinga no meio, como `foo*bar`, é passado ao monitor de arquivos, mas a varredura inicial só aceita nomes exatos, `*.suffix`, `prefix*` e caminhos absolutos exatos. Use as formas documentadas para manter a consistência entre a varredura inicial e o monitoramento posterior.

## Confira se um padrão está correto

Para `*.log`, crie `excluded.log` e `included.log.txt` na pasta local de teste. Após o primeiro ciclo, o arquivo `.log` deve estar ausente do destino na nuvem, enquanto o parecido aparece. Confira **Atividade** para ver o motivo, se o app registrar por que ignorou o arquivo.

Para uma regra de nome de pasta como `cache`, coloque um arquivo inofensivo em `cache/` e outro em `cache-copy/`. O diretório exato `cache` é ignorado com sua subárvore. `cache-copy` deve continuar elegível.

## Limites e arquivos existentes

Uma exclusão controla o que esta vinculação considera para transferência. Não exclui uma cópia já existente na nuvem nem a oculta retroativamente de Arquivos. Gerencie o item existente na nuvem separadamente após confirmar que não precisa mais dele.

A Visão geral atual não edita a lista salva de exclusões. Para mudá-la, pause a vinculação, registre o modo e os destinos, remova-a e crie-a novamente com a lista desejada. Arquivos locais e na nuvem permanecem ao remover a vinculação, mas a nova vinculação faz outra comparação.

## Itens técnicos sempre ignorados

O mecanismo sempre ignora seus marcadores temporários de sincronização, arquivos transitórios de bloqueio do Office ou de editores, backups de editores terminados em `~`, arquivos auxiliares AppleDouble do macOS e as raízes reais dos sistemas de arquivos virtuais `/proc`, `/sys`, `/dev` e `/run`. Proteções técnicas não aparecem como opções removíveis.

## Resultado esperado

O item de teste correspondente fica fora das transferências da vinculação e o item parecido que não corresponde à regra é transferido normalmente. O ciclo termina sem tratar a exclusão como arquivo com falha.

## Solução de problemas

**Um padrão ignorou itens demais.** Compare com as formas aceitas e teste um nome parecido que não corresponda. Preserve cópias importantes antes de remover a vinculação e recriá-la com um padrão mais restrito.

**Um arquivo correspondente já existe na nuvem.** A exclusão não o apagou. Foi enviado antes da regra, por outro caminho de envio ou pertence a outra vinculação. Confira Atividade e gerencie essa cópia separadamente.

**Um arquivo não foi ignorado.** Confirme que o padrão estava presente antes de selecionar **Iniciar sincronização** e que o arquivo está na pasta local desta vinculação. Confira maiúsculas e minúsculas e use uma forma de padrão documentada.

**Removi um padrão, mas o item ainda é ignorado.** Alguns itens transitórios e de sistemas virtuais são sempre ignorados para segurança. Para outros nomes, confira se outro padrão da lista também corresponde.

**Preciso mudar uma lista salva.** Registre a pasta na nuvem, o caminho local e o modo da vinculação. Pause e remova a vinculação e depois recrie-a com as exclusões corrigidas.

## Perguntas frequentes

### Uma exclusão apaga arquivos já existentes no dosya?

Não. Mantém itens correspondentes fora das futuras transferências desta vinculação. Arquivos na nuvem ficam até alguém gerenciá-los separadamente.

### Posso excluir um caminho absoluto do sistema sem excluir pastas de projeto com o mesmo nome?

Sim. A barra inicial limita a correspondência ao caminho absoluto exato. `/bin` não corresponde à pasta `bin` de um projeto.

### Exclusões são uma política de backup?

Não. Definem o conjunto de transferências desta vinculação. Guarde um backup separado dos arquivos importantes, inclusive os que excluir da sincronização de propósito.

## Guias relacionados

- [Configure a sincronização no computador](/desktop/sync-folder)
- [Escolha o modo de sincronização](/desktop/sync-modes)
- [Diagnostique com Problemas e Atividade](/desktop/sync-issues)
