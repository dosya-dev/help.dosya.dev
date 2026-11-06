---
{
  "articleId": "hc-verify-downloaded-archive",
  "locale": "pt-br",
  "revision": 1,
  "title": "Verificar um arquivo compactado ZIP baixado do dosya",
  "summary": "Confirme a conclusão do ZIP do dosya, compare caminhos e contagens de arquivos com a seleção na nuvem e identifique nomes repetidos ou avisos de objetos ausentes antes de compartilhar.",
  "category": "uploading",
  "articleSlug": "verify-downloaded-archive",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Foram verificados nomes de arquivos compactados, tratamento de coincidência de caminhos e avisos de objetos ausentes em apps/api/src/lib/archive-entries.ts, apps/api/src/lib/archive-stream.ts e apps/web/src/lib/archive-download.ts. Apenas evidências do repositório local. Nenhuma requisição em produção foi feita.",
  "related": [
    "hc-download-selection-archive",
    "hc-download-folder-archive"
  ],
  "keywords": [
    "verificar download ZIP",
    "conferir arquivo compactado baixado",
    "arquivo ausente no arquivo compactado",
    "verificação de backup na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "1172ccfb95773e88392677f52eccc8dddf715be8e8a8518790572c65933b2b76"
}
---
Verifique o arquivo compactado antes de compartilhá-lo, excluir a origem na nuvem ou tratá-lo como backup. **Download iniciado** no navegador confirma que a preparação começou. Não comprova que todos os bytes chegaram ao armazenamento local.

O dosya fornece o nome `dosya-download.zip`. Se forem solicitados vários arquivos compactados, use a lista de downloads concluídos do navegador e sua lista de origem para identificar qual seleção cada cópia local contém.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" alt="ZIP concluído do dosya verificado quanto ao estado final no navegador, caminhos de pastas esperados, amostras legíveis e avisos de arquivos ausentes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Conclusão, estrutura, contagem e conteúdo legível são verificações separadas. Faça as quatro antes de confiar no arquivo compactado. <a class="workflow-map-full" href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Abra a lista de downloads do navegador e encontre o arquivo compactado iniciado no horário esperado.
2. Aguarde o navegador marcar esse download como concluído.
3. Confira se o item não está com falha, cancelado ou bloqueado. Se não terminou, corrija a causa indicada e inicie outro download do arquivo compactado no dosya.
4. Mova o ZIP concluído para uma pasta sob seu controle antes de extrair. Evite abrir uma cópia incompleta de um local temporário de download.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Seleção múltipla original do dosya usada para comparação com um arquivo compactado ZIP concluído." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Guarde um registro da seleção de origem até o arquivo compactado local passar por todas as comparações. <a href="/screenshots/download-multi-select-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Comparar a estrutura e as entradas

Abra o ZIP no visualizador de arquivos compactados do sistema operacional ou em outra ferramenta confiável, sem executar nada do seu conteúdo. Arquivos selecionados diretamente devem ter nomes na raiz do ZIP. Uma pasta baixada deve começar com seu nome e manter os caminhos descendentes.

Compare estes detalhes com a origem:

- Cada arquivo selecionado diretamente aparece uma vez.
- Cada pasta escolhida tem as ramificações aninhadas esperadas.
- Os tamanhos de arquivos representativos são plausíveis e os documentos de amostra abrem.
- Todas as partes ZIP informadas pelo aviso de download em lote estão presentes.
- A ferramenta de arquivos compactados não indica diretório central truncado, erro de CRC nem fim de arquivo inesperado.

Duas entradas de origem que geram o mesmo caminho no arquivo compactado são mantidas. A entrada posterior recebe um sufixo como `name (2).ext`. Isso resolve a coincidência de caminhos. Depois, identifique ambos os arquivos pelo conteúdo ou tamanho.

## Ler avisos dentro do ZIP

Uma entrada de texto chamada `MISSING - <original filename>.txt` não é o arquivo original. O dosya ainda listava esse item, mas não conseguiu ler seu objeto armazenado durante o processamento do arquivo compactado. Tente a ação **Baixar** individual do arquivo citado. Se falhar, guarde o aviso e fale com o suporte, informando espaço de trabalho, caminho visível, horário aproximado e lote de arquivos compactados. Nunca envie senhas, chaves de API ou chaves de recuperação.

Um arquivo compactado de um link de compartilhamento com remoção de metadados de fotos pode conter **`NOT INCLUDED - filename.txt`**. O aviso diz que a configuração de privacidade do remetente impediu o envio do formato original. Peça um novo link sem remoção de metadados só se a política dele permitir o arquivo original.

Itens bloqueados ou ocultos do espaço de trabalho podem ser omitidos sem aviso se você não tiver permissão para acessá-los. Compare com a seleção visível e destravada disponível para sua função, em vez do inventário privado de um administrador.

## Resultado esperado

O navegador marca todos os ZIPs planejados como concluídos. Cada arquivo compactado abre sem erro de estrutura, os caminhos esperados que permitem download estão presentes e os arquivos representativos são legíveis. Sufixos por nomes repetidos e avisos de objetos ausentes foram conferidos com a origem na nuvem.

## Se a validação falhar

- Um ZIP que não abre ou indica fim inesperado está incompleto. Exclua essa cópia local e baixe novamente após estabilizar a rede.
- Se faltar uma entre várias partes, selecione só aquele lote de origem e use **Baixar ZIP** novamente.
- Se o navegador salvou um arquivo de zero bytes ou uma resposta de erro HTML/JSON, volte ao dosya e resolva a mensagem exibida sobre permissão, tamanho ou contagem de entradas.
- Se o mesmo arquivo individual e um novo arquivo compactado falharem, mantenha a entrada na nuvem sem alterações enquanto o suporte investiga.

Só renomeie o arquivo compactado verificado ou o passe a outra pessoa após essas conferências. Extrair e verificar não altera os arquivos originais na nuvem.

## Guias relacionados

- [Baixar um grupo selecionado](/uploading/download-selection-archive)
- [Baixar uma pasta da nuvem](/uploading/download-folder-archive)
