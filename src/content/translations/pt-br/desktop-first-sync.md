---
{
  "articleId": "hc-desktop-first-sync",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira um plano de primeira sincronização",
  "summary": "Escolha pastas, direção e regras de conflitos e exclusão antes da primeira sincronização no computador. Confira a comparação imediata sem substituições silenciosas.",
  "category": "desktop",
  "articleSlug": "desktop-first-sync",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Assistente e primeira comparação de sincronização verificados em `apps/desktop/src/renderer/pages/SyncPage.tsx`, `main/sync/index.ts`, `first-sync.test.ts`, `planner.ts` e `deletion-guard.ts` em 2026-10-14. Não foram feitos testes em produção.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "computador primeira sincronização",
    "sincronização avançada no computador",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "cad48088c3b78f5f242ab7bc2114496e6008e96e33b24e2c4f72af26b0ea4c99"
}
---
O assistente no computador permite conferir pastas, direção, tratamento de conflitos e exclusões antes da primeira execução. Ele **não** exibe uma prévia das operações arquivo por arquivo. Selecionar **Iniciar sincronização** cria uma vinculação ativa e inicia a comparação imediatamente.

<figure class="help-screenshot">
  <a class="workflow-map-link" href="/screenshots/desktop-first-sync-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-first-sync-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-first-sync-workflow-map-2026-10-14-dark.webp">
    <picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-first-sync-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-first-sync-workflow-map-2026-10-14.webp" alt="Mapa do fluxo de trabalho da primeira sincronização: escolha de pastas locais e na nuvem, revisão do modo de sincronização e exclusões e início da comparação." width="1200" height="675" loading="lazy" decoding="async" /></picture>
  </a>
  <figcaption>Considere as escolhas do assistente como o plano da primeira sincronização. A operação começa assim que **Iniciar sincronização** é selecionado. <a class="workflow-map-full" href="/screenshots/desktop-first-sync-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-first-sync-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-first-sync-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Antes de começar

- Mantenha uma cópia independente dos arquivos importantes e teste primeiro com pastas pequenas.
- Compare o conteúdo existente no computador e na nuvem. Nomes iguais com bytes diferentes podem gerar conflitos. Nome e tamanho iguais podem ser adotados como o mesmo item na construção do estado inicial.
- Confira se o membro conectado do espaço de trabalho pode acessar o destino na nuvem e realizar os envios, downloads ou exclusões exigidos pelo modo escolhido.
- Decida como as exclusões devem funcionar. **Completa** as aplica nos dois sentidos. **Enviar para a nuvem** aplica a exclusão local na nuvem. **Receber da nuvem** aplica a exclusão da nuvem localmente. **Proteger e enviar** mantém cópias na nuvem, e **Salvar no aparelho** mantém cópias locais.

## Etapas

1. Abra **Sincronização → Adicionar pasta para sincronizar**. Em **Pastas**, escolha uma **Pasta na nuvem** ou **Raiz (espaço de trabalho inteiro)** e defina **Pasta local** com **Procurar**. **Área de Trabalho**, **Documentos**, **Imagens** e **Downloads** podem aparecer como escolhas rápidas quando o sistema operacional as fornece.
2. Selecione **Continuar** e escolha um dos cinco modos. A seleção inicial é **Proteger e enviar**, que envia alterações locais e nunca exclui uma cópia na nuvem porque a origem local desapareceu.
3. Se escolher **Completa**, selecione **Manter as duas cópias** ou **Última gravação prevalece** em **Resolução de conflitos**. Manter as duas é o padrão e preserva conteúdos concorrentes em cópias separadas. A opção da última gravação pode substituir a versão do outro lado.
4. Vá a **Avançado** e confira os padrões de exclusão. Os sistemas de arquivos virtuais `/proc`, `/sys`, `/dev` e `/run` são sempre ignorados, mesmo que você mude a lista visível.
5. Leia a estimativa de tamanho. A partir de **50.000 arquivos** ou com contagem truncada, o assistente avisa **This folder contains about … files.** ou **This folder contains more than … files.** Também informa que pastas grandes podem levar muitas horas e usar bastante memória e largura de banda. Selecione **Sincronizar mesmo** para liberar o botão final.
6. Confira os dois destinos e o modo novamente e selecione **Iniciar sincronização** uma vez. O sucesso mostra **Pasta adicionada à sincronização**. Um erro de criação mostra sua mensagem ou a alternativa **Falha ao adicionar par de sincronização**.
7. Acompanhe **Visão geral** e **Atividade**. A primeira sincronização **Completa** pode passar por **Conectando ao servidor...**, **Comparando com o servidor...**, **Verificando arquivos locais...** e **Verificando alterações...** antes do progresso visível de transferência. Não interprete o tempo de comparação como travamento, salvo se **Atividade** relatar ausência de progresso.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Sync Activity no computador mostra mensagens das operações usadas para acompanhar a comparação inicial de pastas." width="1100" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>**Atividade** registra as fases de comparação inicial e transferência. Confira o destino depois que a vinculação ficar ociosa. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

Na primeira comparação com estado vazio, conteúdo só na nuvem é baixado nos modos com download, e conteúdo só local é enviado nos modos com envio. Os testes garantem que conteúdo preexistente em apenas um lado não seja excluído silenciosamente e que conteúdos diferentes no mesmo caminho gerem conflito em vez de substituição automática.

## Resultado esperado

A nova linha mostra a pasta na nuvem escolhida, o caminho local e o **Modo**. Arquivos elegíveis chegam aos destinos permitidos pelo modo, com exclusões e conflitos visíveis para conferência. O intervalo inicial de consulta é de 30 segundos, mas a primeira comparação começa na criação, sem esperar esse intervalo.

Nos modos de envio que permitem exclusão, uma proteção pausa as exclusões na nuvem diante de um desaparecimento local suspeito, quando seriam removidos mais de 5 arquivos e mais da metade de uma vinculação com mais de 10 arquivos monitorados. Escolha **Manter as cópias na nuvem** para manter o servidor como está ou autorize a exclusão exibida na nuvem, que leva os itens à lixeira da nuvem. A exclusão local originada na nuvem tenta primeiro a lixeira do sistema operacional e pode excluir permanentemente se ela não estiver disponível.

## Solução de problemas

**Iniciar sincronização está desativado.** Escolha as duas pastas e um modo, conclua as etapas anteriores do assistente e confirme **Sincronizar mesmo** quando aparecer o aviso de pasta grande.

**A linha continua na comparação.** Confira a contagem atual em **Atividade**. A inatividade deve passar de 30 segundos, e o mecanismo avalia isso no próximo ciclo de recuperação de 30 segundos. Por isso, a primeira entrada **Still working:** costuma aparecer cerca de 30–60 segundos após o último progresso. Mantenha o app ativo e conectado. Estruturas grandes de pastas podem levar horas mesmo sem problemas.

**Apareceu uma colisão.** Compare as duas cópias antes de resolver. Manter as duas preserva o conteúdo para conferência manual. A regra da última gravação pode não selecionar a versão desejada.

**O destino está errado.** Pause a vinculação imediatamente. **Remover** interrompe a vinculação sem excluir arquivos existentes no computador ou na nuvem. Recriá-la inicia uma nova comparação e não desfaz transferências já concluídas.

## Guias relacionados

- [Diagnostique a sincronização](/desktop/sync-issues)
- [Modos de sincronização](/desktop/sync-modes)
