---
{
  "articleId": "hc-mobile-duplicates-review",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conferir duplicatas exatas no celular",
  "summary": "Confira arquivos de conteúdo idêntico no celular, mantenha a cópia mais recente, entenda o limite de 100 grupos exibidos e mova as duplicatas escolhidas à lixeira com segurança.",
  "category": "files",
  "articleSlug": "mobile-duplicates-review",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/mobile/app/duplicates.tsx, apps/mobile/src/duplicates/api.ts, apps/mobile/src/duplicates/select.ts, apps/api/src/pages/api/duplicates.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "conferir duplicatas no celular",
    "ferramentas de arquivos no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "78c5c53291850bc667ebb501650193dfe524d3e53b542e54593bbeb6f2111771"
}
---
A tela **Duplicatas** agrupa arquivos pelo hash do conteúdo. Nomes iguais, por si só, não criam um grupo. Ela atua só no espaço de trabalho ativo e pode mostrar uma lista parcial enquanto o cálculo de hash dos arquivos continua.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho de duplicatas por hash de conteúdo, selos newest e caminhos de pastas, seleção All but newest, aviso de que nenhuma cópia ficará e Move to trash." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho de duplicatas: aguarde o cálculo de hash, confira cada grupo de conteúdo idêntico, mantenha a cópia mais recente ou selecione manualmente, confira os bytes recuperáveis e mova a seleção à lixeira. <a class="workflow-map-full" href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Em cada grupo, os arquivos são exibidos do mais recente ao mais antigo. O primeiro recebe o selo **Mais recente**, e cada linha mostra o caminho da pasta ou **Raiz do espaço de trabalho**.

## Passos

1. Confirme o espaço de trabalho no cabeçalho e abra **Ajustes** → **Duplicatas**.
2. Se aparecer **Ainda verificando _N_ arquivos. A lista será preenchida.**, aguarde o ciclo de consulta de 15 segundos e deixe o cálculo de hash continuar.
3. Abra cada grupo visível e compare o nome do arquivo, o número de cópias, os bytes recuperáveis, os caminhos das pastas e o selo **Mais recente**.
4. Selecione cópias individuais ou use **Exceto o mais novo** para selecionar as cópias antigas de todos os grupos visíveis.
5. Confira a contagem e os bytes selecionados. Se todas as cópias de algum grupo estiverem selecionadas, leia o aviso de que nenhuma ficará.
6. Escolha **Lixeira**, confirme **Mover à lixeira** e confira o aviso e a lista de arquivos atualizada.

### Limites de exibição e exclusão

O servidor retorna os 100 maiores grupos e informa o total real de grupos. Quando há mais, a tela diz **Mostrando os 100 maiores grupos de _N_. Limpe-os e os demais subirão.**

A exclusão é enviada em blocos de 500 IDs de arquivo. Os arquivos selecionados vão para a lixeira, sem exclusão imediata. **_N_ movidos para a lixeira** só aparece após todos os blocos terminarem. O fluxo atual da requisição não informa uma contagem de sucesso parcial.

Se um bloco posterior falhar, o dosya mostra o erro da requisição ou **Não foi possível mover para a lixeira** se não houver mensagem específica. Também atualiza a consulta de duplicatas, pois blocos anteriores podem já ter movido arquivos. Não repita toda a seleção anterior sem conferir o que resta. **Não foi possível verificar se há duplicatas.** oferece **Repetir** e difere de **Nenhuma duplicata / Nada neste espaço de trabalho está duplicado**. A API também retorna `scan_enabled: false` se a verificação de duplicatas estiver desativada, mas o mapeamento da versão lançada para celular descarta esse campo. Assim, o celular mostra o mesmo estado **Nenhuma duplicata** para uma verificação ativa sem duplicatas e para um espaço nunca verificado. Confirme a configuração de verificação de duplicatas do espaço fora dessa tela antes de tratar o estado vazio como prova de que não há duplicatas.

## Resultado esperado

Só os arquivos com IDs confirmados são movidos à lixeira. Os bytes selecionados passam a ser recuperáveis, e a lista de duplicatas é atualizada. Pelo menos uma cópia permanece ao usar **Exceto o mais novo**. Selecionar todas as cópias manualmente só é permitido após um aviso explícito.

## Guias relacionados

- [Navegar pelos arquivos no celular](/files/mobile-browse-files)
- [Conferir duplicatas](/files/review-duplicates)
