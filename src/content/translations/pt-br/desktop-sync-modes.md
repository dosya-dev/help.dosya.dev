---
{
  "articleId": "hc-desktop-sync-modes",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolha um modo de sincronização no computador",
  "summary": "Compare os cinco modos de sincronização, entenda quais exclusões se propagam e escolha a regra de conflitos antes de vincular as pastas.",
  "category": "desktop",
  "articleSlug": "sync-modes",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Definições dos cinco modos de sincronização, direção e regras de exclusão conferidas no código atual do app para computador em 2026-10-10. Capturados estados reais do assistente local, inclusive escolhas de conflitos de Completa. Proteger e enviar concluiu uma transferência de teste com bytes verificados em D1/R2 isolados. Os outros quatro modos, conflitos e exclusões não foram testados manualmente por completo nem em produção. Visual e textos repetidos conferidos pelas instruções existentes da tarefa deste guia e pelo tema da captura de tela. Migração: apps/help/scripts/rewrite-task-copy.mjs. Nenhum comportamento do produto ou imagem foi alterado.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-version-history",
    "hc-restore-deleted"
  ],
  "keywords": [
    "Completa",
    "Enviar para a nuvem",
    "Proteger e enviar",
    "Receber da nuvem",
    "Salvar no aparelho",
    "modo de sincronização",
    "conflito",
    "exclusão",
    "backup"
  ],
  "sourceRevision": 3,
  "sourceHash": "d040b6fccf59a6f494651cc993c455630e3707e005a10db26c91fdf30957645a"
}
---
Escolha o modo em **Sincronização → Adicionar pasta para sincronizar → Modo de sincronização**. Use **Completa** para alterações nos dois sentidos, **Proteger e enviar** para transferências do computador à nuvem que mantêm arquivos da nuvem após a exclusão local, ou **Salvar no aparelho** para transferências da nuvem ao computador que mantêm arquivos locais após a exclusão na nuvem. Os outros dois modos de sentido único também propagam exclusões do lado de origem.

## Antes de começar

- Decida de onde vêm as alterações: deste computador, da pasta na nuvem ou dos dois.
- Mantenha uma cópia separada dos arquivos importantes ao testar uma nova vinculação de pastas. Use uma pasta pequena descartável ao testar exclusões ou conflitos.
- Confira o espaço de trabalho e o destino na nuvem. Um destino errado pode afetar arquivos já armazenados ali.
- Leia a coluna de exclusões abaixo. Um modo que mantém arquivos no destino após uma exclusão ainda pode atualizá-los quando a origem muda.

## Compare os cinco modos

<div class="help-table" role="region" aria-label="Compare modos de sincronização no computador. Role na horizontal em telas estreitas." tabindex="0">
<table>
<thead><tr><th scope="col">Modo no app</th><th scope="col">Direção das alterações</th><th scope="col">Exclusões</th><th scope="col">Quando usar</th></tr></thead>
<tbody>
<tr><th scope="row">Completa</th><td>Computador ↔ nuvem</td><td>Aplicadas nos dois sentidos</td><td>Você edita nos dois lados e quer que um replique o outro.</td></tr>
<tr><th scope="row">Enviar para a nuvem</th><td>Computador → nuvem</td><td>Excluir localmente pode remover a cópia na nuvem</td><td>Este computador é a origem e a nuvem deve segui-lo.</td></tr>
<tr><th scope="row">Proteger e enviar</th><td>Computador → nuvem</td><td>Excluir localmente não exclui a cópia na nuvem</td><td>Você quer enviar alterações locais e manter cópias na nuvem dos arquivos removidos localmente.</td></tr>
<tr><th scope="row">Receber da nuvem</th><td>Nuvem → computador</td><td>Excluir na nuvem pode remover a cópia local</td><td>A nuvem é a origem e este computador deve segui-la.</td></tr>
<tr><th scope="row">Salvar no aparelho</th><td>Nuvem → computador</td><td>Excluir na nuvem não exclui a cópia local</td><td>Você quer baixar alterações da nuvem e manter cópias locais dos arquivos removidos da nuvem.</td></tr>
</tbody>
</table>
</div>

Nos modos de sentido único, alterações feitas só no destino não voltam à origem. Ainda podem ser afetadas por atualizações posteriores da origem. Por exemplo, editar um arquivo baixado em **Salvar no aparelho** não envia essa edição.

## Etapas: escolha o modo

1. **Abra o assistente de vinculação.** Selecione **Sincronização → Adicionar pasta para sincronizar**, escolha as duas pastas em **Pastas** e selecione **Continuar**.
2. **Escolha a direção.** Selecione o modo que corresponde à origem desejada. O assistente atual começa com **Proteger e enviar**, não com **Completa**.
3. **Confira o comportamento de exclusão.** Leia a descrição selecionada. Se você espera que a cópia no destino permaneça após remover o arquivo da origem, use o modo de proteção correspondente e teste com arquivos descartáveis.
4. **Escolha a regra de conflitos de Completa.** Esse modo exibe **Resolução de conflitos**. Escolha **Manter as duas cópias** para manter as duas versões num conflito ou **Última gravação prevalece** para a alteração posterior substituir a outra versão. O padrão é **Manter as duas cópias**.
5. **Confira Avançado.** Selecione **Continuar**, confira exclusões e avisos de tamanho de pasta e selecione **Iniciar sincronização**.
6. **Confira a direção com uma amostra.** Acrescente uma amostra inofensiva na origem e confirme que chega ao destino. Em **Completa**, repita com outra amostra criada do outro lado. Confira **Problemas** além do status da linha.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Os cinco modos de sincronização no assistente de vinculação no computador, com Protect and Upload selecionado e descrição de cada modo visível." width="512" height="676" loading="lazy" decoding="async" />
  </a>
  <figcaption>Cada modo tem uma <strong>descrição de direção e exclusão</strong>. Escolha o comportamento necessário antes de selecionar Continue. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-conflicts-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-conflicts-2026-10-10.webp" alt="Full Sync selecionado no assistente para computador com Conflict resolution mostrando Last write wins e Keep both copies." width="512" height="752" loading="lazy" decoding="async" />
  </a>
  <figcaption>Selecionar <strong>Full Sync</strong> mostra as escolhas de conflito abaixo da lista de modos. <strong>Keep both copies</strong> é o padrão. Last write wins pode substituir uma versão. <a href="/screenshots/desktop-sync-conflicts-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

A coluna **Modo** da vinculação de pastas corresponde à seleção. Amostras criadas na origem chegam ao destino desejado. No modo de sentido único, a amostra criada só no destino não é enviada nem baixada de volta à origem.

Para confirmar uma regra de exclusão, use um arquivo descartável de teste com cópias já nos dois lados. Remova o arquivo da origem, aguarde a sincronização se estabilizar e confira as duas pastas. Não teste uma regra destrutiva com um arquivo que você precisa manter.

## Mude o modo de uma vinculação salva

O app atual mostra o modo salvo, mas a **Visão geral** não tem controle para editá-lo. Anote o caminho local e o destino na nuvem, pause a vinculação, use **Remover** no menu de três pontos e crie outra com o modo desejado. **Remover** interrompe a vinculação sem excluir arquivos existentes.

Confira os arquivos já presentes antes de reiniciar. Recriar uma vinculação faz uma nova comparação e não desfaz exclusões ou substituições anteriores. Use [Arquivos excluídos](/files/restore-deleted) ou [Histórico de versões](/files/version-history) quando essas opções de recuperação se aplicarem.

## Limitações

Os modos de proteção mantêm cópias no destino quando a origem é excluída. Ainda transmitem alterações, sem congelar cada versão histórica para sempre. A recuperação disponível e as versões retidas dependem dos limites aplicáveis ao arquivo e à conta.

As regras de conflito se aplicam quando **Completa** detecta alterações concorrentes. **Manter as duas cópias** evita escolher um vencedor automaticamente e pode deixar cópias extras para você conciliar. **Última gravação prevalece** não garante a escolha da versão que você queria manter. Confira **Problemas** para conflitos pendentes e arquivos ignorados.

## Solução de problemas

**Uma edição local não chegou à nuvem.** Confira se a vinculação usa **Receber da nuvem** ou **Salvar no aparelho**. Esses modos recebem alterações da nuvem. Edições locais não são enviadas por essa vinculação.

**Uma alteração na nuvem não chegou ao computador.** Confira se o modo é **Enviar para a nuvem** ou **Proteger e enviar**. Eles enviam alterações locais e não baixam edições da nuvem.

**A cópia no destino sumiu após excluir a origem.** Confira se usa **Completa**, **Enviar para a nuvem** ou **Receber da nuvem**, que propagam as exclusões correspondentes. Pause a vinculação antes de recuperar um arquivo e confira o modo para que a mesma vinculação não repita a remoção.

**Há cópias de conflito duplicadas.** Confira **Problemas** e a regra de conflitos. Com **Manter as duas cópias**, compare suas cópias, mantenha a versão desejada e resolva o conflito antes de continuar um trabalho importante.

**O modo parece certo, mas falta uma amostra.** Confira pausas, espaço de trabalho, exclusões, armazenamento e erros por arquivo. Siga a solução de problemas de configuração de pastas antes de recriar uma vinculação.

## Perguntas frequentes

### Qual é o modo padrão?

O padrão atual do assistente é **Proteger e enviar**.

### Sincronização de sentido único impede edições no destino?

Não. Ela descreve a direção das transferências, não permissões. Edições no destino não voltam à origem e podem ser afetadas por atualizações posteriores dela.

### Posso criar um backup imune a exclusões com um modo de proteção?

Ele impede a propagação de exclusões no sentido informado. Atualizações da origem ainda são transmitidas. Mantenha um backup independente se precisar de uma cópia recuperável separadamente.

## Guias relacionados

- [Configure a sincronização no computador](/desktop/sync-folder)
- [Restaure uma versão anterior](/files/version-history)
- [Restaure arquivos excluídos](/files/restore-deleted)
