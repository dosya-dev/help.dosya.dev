---
{
  "articleId": "hc-duplicates-run-scan",
  "locale": "pt-br",
  "revision": 3,
  "title": "Executar uma verificação de duplicatas exatas",
  "summary": "Entenda quando a verificação de duplicatas exatas do dosya pode funcionar, a limitação ao armazenamento D1, o teto de 256 MiB, o progresso, a visibilidade e o sentido de resultados vazios.",
  "category": "files",
  "articleSlug": "duplicates-run-scan",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado no código-fonte em 2026-10-14 em apps/web/src/pages/duplicates.tsx, apps/web/src/lib/duplicates.ts, apps/api/src/pages/api/duplicates.ts, apps/api/src/pages/api/internal/duplicate-hash-scan.ts, apps/api/src/lib/duplicates/plan.ts, apps/api/src/lib/duplicates/group.ts, apps/api/src/pages/api/workspaces/[id]/settings.ts, apps/cron/src/index.ts e apps/cron/wrangler.jsonc. Verificados ativação, limitação do scanner ao D1 para data_home=do, execução automática a cada dois minutos, consultas da página a cada 15 segundos, limites de 100 candidatos e 384 MiB por execução, teto de 256 MiB por arquivo, três tentativas, alcance de acesso e visibilidade, limite de grupos e rótulos exatos de erro e estado vazio. Apenas código e testes locais. O agendamento em produção e a leitura de objetos não foram exercitados.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "executar verificação de duplicatas",
    "limpeza de arquivos duplicados",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "4171217d0406f061c47534097cd47b6035fb19f1f42443ddac730e1c5ce46eea"
}
---
O dosya encontra duplicatas exatas em uma rotina em segundo plano. Abrir **Duplicatas** não inicia uma verificação sob demanda. A página web atual não tem botão **Run scan**. A opção precisa ser ativada pela API de configurações do espaço de trabalho por uma sessão cuja função tenha **Acessar configurações** e **Alterar busca de duplicatas**, ou por um operador. Os clientes disponíveis não exibem essa opção.

<figure class="help-screenshot"><a href="/screenshots/duplicates-run-scan-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-run-scan-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas da verificação de duplicatas: ativação por espaço de trabalho, cálculo de hash agendado, contador e grupos de arquivos com conteúdo idêntico no dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Após ativar a verificação de duplicatas, o dosya enfileira arquivos elegíveis, calcula o hash de arquivos candidatos a duplicatas exatas em lotes agendados e atualiza Duplicatas enquanto há trabalho pendente. <a href="/screenshots/duplicates-run-scan-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Confirme com o administrador que a verificação de duplicatas está ativada e abra **Duplicatas** no espaço de trabalho desejado. Sua função precisa de **Acessar arquivos**. Caso contrário, a API retorna `You don't have access to the files page`. A página atual não exibe a resposta `scan_enabled: false` e pode mostrar **Nenhuma duplicata encontrada** com a verificação desativada. Uma tela vazia, sozinha, não confirma a ativação.
2. Peça a um operador ou ao suporte que confirme onde o conteúdo do espaço de trabalho fica armazenado. O scanner agendado ainda lê registros de arquivo diretamente do D1. Quando `data_home` é `do`, ativar a opção reativa a fila no objeto, mas o scanner exclusivo do D1 não a consome. O cálculo automático de hash ainda não está disponível para esses arquivos.
3. Procure o indicador de progresso, como **24 arquivos ainda em verificação**. Enquanto a contagem pendente informada for maior que zero, a página web busca resultados novos a cada 15 segundos. Você pode sair da página: o scanner segue sua agenda de forma independente quando o espaço de trabalho usa armazenamento D1.
4. Com o agendamento funcionando, aguarde o processamento da fila. O cron de produção está configurado para cada dois minutos e pede no máximo 100 candidatos por execução. Cada execução lê até 384 MiB de conteúdo elegível. Muitos itens pendentes podem exigir vários ciclos.
5. Confira os grupos conforme aparecem. O dosya primeiro compara tamanhos e só lê todos os bytes de um arquivo se houver outro do mesmo tamanho. Hashes de conteúdo iguais formam um grupo exato. Nomes, extensões e pastas podem diferir.
6. Use o controle de pasta de cada linha para examinar o local do arquivo. Os arquivos são ordenados pela criação, do mais recente ao mais antigo, e a primeira cópia tem o rótulo **Mais recente**.
7. Leia o total da página antes da limpeza. A resposta contém no máximo os 100 grupos com maior total recuperável. Se houver mais, a página informa **Exibindo os 100 maiores grupos de um total de _N_. Ao limpar esses grupos, os demais aparecem na lista.** Os totais do cabeçalho ainda abrangem todos os grupos.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Página Duplicates do dosya com grupos de cópias exatas, marcadores newest, locais de pastas, tamanhos por grupo e totais de bytes recuperáveis." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Cada resultado agrupa arquivos iguais byte a byte e mantém o local da pasta e a ordem de criação visíveis para você escolher com cuidado a cópia que ficará. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

Arquivos maiores que 268.435.456 bytes (256 MiB) são marcados como grandes demais e não têm hash calculado por esta versão do scanner. Em caso de erro, o cálculo de hash é tentado no máximo três vezes. Assim, **Nenhuma duplicata encontrada** significa que não há grupos exatos conhecidos entre os arquivos elegíveis e visíveis. Não prova que arquivos grandes demais ou com erros repetidos sejam diferentes.

Em um espaço de trabalho `data_home = do`, um contador pendente que não cai é compatível com a limitação conhecida do scanner. Hashes existentes ainda podem gerar grupos, mas esperar mais ciclos do cron não calcula o hash dos registros na fila do objeto. Contate o suporte enquanto o produto não tiver um scanner que use o repositório adequado.

O resultado também respeita os limites de quem visualiza. Um membro restrito a uma pasta só vê essa subárvore. Arquivos ocultos para ele são removidos antes do agrupamento. Uma cópia oculta não aparece nem faz com que seja exibido um grupo enganoso com um único arquivo. Membros com **Ocultar arquivos e pastas** veem conteúdo oculto conforme a regra de visibilidade privilegiada do produto.

Se o carregamento der erro, a página mostra **Não foi possível carregar as duplicatas** com **Repetir**. **Verificando seus arquivos** indica que ainda há trabalho elegível. Quando o valor pendente chega a zero, o estado vazio final informa **Nenhuma duplicata encontrada** e **Todos os arquivos deste espaço de trabalho são únicos. Novos envios são verificados automaticamente.**

## Resultado esperado

Em um espaço de trabalho com D1 e verificação ativada, arquivos elegíveis são processados automaticamente, o contador pendente cai em execuções agendadas sucessivas e grupos de arquivos com conteúdo idêntico ficam disponíveis sem alterar o conteúdo dos arquivos. Um espaço de trabalho `data_home = do` não chega a esse resultado pelo scanner atual. O cálculo de hash só faz leitura. A exclusão só acontece se você escolher cópias separadamente e confirmar movê-las à lixeira.

## Guias relacionados

- [Conferir duplicatas exatas](/files/review-duplicates)
- [Restaurar arquivos excluídos](/files/restore-deleted)
