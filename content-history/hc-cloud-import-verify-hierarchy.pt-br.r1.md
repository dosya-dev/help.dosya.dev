---
{
  "articleId": "hc-cloud-import-verify-hierarchy",
  "locale": "pt-br",
  "revision": 1,
  "title": "Verificar a hierarquia das pastas importadas",
  "summary": "Confirme que raízes e subpastas importadas mantêm a hierarquia do provedor, considerando itens renomeados, mesclados, exportados, ignorados ou com falha.",
  "category": "integrations",
  "articleSlug": "cloud-import-verify-hierarchy",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/api/src/pages/api/cloud/imports/index.ts, apps/api/src/lib/cloud-import/discover.ts, apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts e apps/web/src/components/file-detail-panel.tsx. Nenhuma conta de provedor em produção foi usada.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "verificar hierarquia da importação da nuvem",
    "preservar estrutura de pastas da nuvem",
    "importação de pastas do Google Drive",
    "migração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "f42b96f17f2ba06b20f71f8c9e33110a8bd25285189fc0cfd13b7912c1aa8269"
}
---
Selecionar uma pasta do provedor importa a própria pasta como uma raiz real sob o destino no dosya e percorre seus descendentes. Não é preciso expandir cada nível do provedor antes de marcar a pasta. Já um arquivo selecionado separadamente chega diretamente ao destino.

<figure class="help-screenshot"><a href="/screenshots/cloud-import-verify-hierarchy-help-workflow-2026-10-14.webp"><img src="/screenshots/cloud-import-verify-hierarchy-help-workflow-2026-10-14.webp" alt="Verificação da hierarquia comparando duas raízes selecionadas no provedor e suas subpastas com a árvore resultante em Files do dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Percorra cada raiz selecionada por pelo menos um ramo profundo e diferencie a hierarquia preservada das mudanças intencionais de nome ou formato. <a href="/screenshots/cloud-import-verify-hierarchy-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Antes de começar

Registre uma pequena lista de referência da origem com o nome de cada raiz selecionada, um caminho aninhado representativo e o nome de um arquivo no fim do caminho. Se possível, inclua duas raízes com uma subpasta de mesmo nome. Isso comprova que os ramos continuam separados pelas pastas pai.

Aguarde **Importação concluída** ou anote os totais de **failed** e **skipped**. Cancelar ou fechar após algum progresso não remove arquivos já entregues. Assim, uma tarefa parcialmente concluída não comprova a hierarquia completa.

## Etapas

1. Abra **Arquivos** no espaço de trabalho que estava ativo quando a importação começou. Os diálogos atuais de integração dos provedores enviam para a raiz desse espaço.
2. Encontre cada pasta marcada no provedor no nível superior do dosya. Uma pasta não excluída de mesmo nome pode ser reutilizada, então confirme o ramo importado pelos descendentes. Um arquivo marcado diretamente deve ficar ao lado dessas raízes, na raiz do espaço de trabalho.
3. Abra cada raiz importada e siga o caminho representativo da lista de referência da origem, nível a nível. Compare a pasta pai em cada etapa, em vez de buscar só o nome do arquivo no fim do caminho.
4. Em duas raízes com uma subpasta como `2026`, confirme que cada subpasta continua sob sua própria pasta pai importada. O importador mapeia pastas pela identidade no provedor e pela pasta pai local. As árvores irmãs não devem se fundir em uma única pasta que misture as raízes.
5. Abra o painel de detalhes de um arquivo entregue se houver dúvida sobre a origem dele. **Origem** e **Conta** identificam o provedor e a conta conectada usados na importação.
6. Compare os itens ausentes com as contagens de **failed** e **skipped** no aviso de conclusão antes de iniciar outra tarefa.

<figure class="help-screenshot"><a href="/screenshots/import-google-import-result-2026-10-11.webp"><img src="/screenshots/import-google-import-result-2026-10-11.webp" alt="Pastas importadas do Google Drive em Files do dosya para conferir caminhos entre pais e filhos e arquivos representativos no fim dos caminhos." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O destino no dosya deve conter cada raiz de pasta selecionada, seguida do caminho dos descendentes descobertos. <a href="/screenshots/import-google-import-result-2026-10-11.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Diferenças esperadas

O dosya normaliza os nomes das pastas importadas antes de criá-las. Barras e barras invertidas viram hífens. Pontos, hífens e espaços em branco iniciais são removidos. Um resultado vazio vira `Untitled`, e os nomes têm limite de **255 caracteres**. Confira o nome resultante com base nessas regras, em vez de tratar todo nome normalizado como perda de dados.

Se já existir uma pasta não excluída de mesmo nome sob a mesma pasta pai, o importador a reutiliza. O novo conteúdo pode se mesclar à pasta de destino existente. Isso não cria um novo diretório de cópia instantânea da migração. Confira o conteúdo existente antes de importar para um espaço de trabalho já preenchido.

Documentos nativos do provedor são exportados no formato mostrado ao lado do item no seletor, como PDF ou formatos do Microsoft Office. Descendentes sem suporte são ignorados. Se um arquivo de mesmo nome já ocupa a pasta de destino, o importador não o substitui. Após as tentativas falharem, o item entra na contagem de falhas.

## Solução de problemas

- Falta uma raiz, mas alguns itens estão na raiz do espaço de trabalho: confira se marcou arquivos individuais em vez da própria pasta.
- Um ramo termina cedo: confira os números finais de ignorados e com falha. Depois, veja se o item do provedor não tinha suporte ou se o nome do arquivo já existia no destino.
- O conteúdo aparece numa pasta mais antiga de mesmo nome: o comportamento de buscar ou criar reutiliza de propósito uma pasta não excluída correspondente sob aquela pasta pai.
- A pasta de origem mudou após a seleção: a tarefa percorre o estado do provedor durante a execução. Use a lista de referência da origem registrada e faça uma nova importação controlada para mudanças posteriores no provedor.

## Resultado esperado

Cada pasta selecionada corresponde a uma raiz identificada pelo nome no dosya, que pode ser uma pasta não excluída reutilizada. Descendentes compatíveis mantêm as relações entre pais e filhos. Cada exceção é explicada por normalização, reutilização, conversão, itens ignorados ou falha.

## Guias relacionados

- [Acompanhar o progresso da importação](/integrations/import-progress)
- [Verificar a estrutura das pastas](/integrations/cloud-import-verify-folders)
