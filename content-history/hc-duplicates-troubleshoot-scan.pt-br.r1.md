---
{
  "articleId": "hc-duplicates-troubleshoot-scan",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolver problemas nos resultados da verificação de duplicatas",
  "summary": "Investigue resultados de duplicatas ausentes ou parados: confira o estado da verificação, a igualdade exata, os limites de tamanho de arquivo, as tentativas e a visibilidade atual no espaço de trabalho.",
  "category": "files",
  "articleSlug": "duplicates-troubleshoot-scan",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/api/src/pages/api/duplicates.ts, apps/api/src/pages/api/internal/duplicate-hash-scan.ts, apps/api/src/lib/duplicates/plan.ts, apps/web/src/pages/duplicates.tsx, apps/cron/src/index.ts e apps/cron/wrangler.jsonc em 2026-10-14. As filas de produção não foram inspecionadas.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "resolver problemas na verificação de duplicatas",
    "limpeza de arquivos duplicados",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "2c871c0a5dfeda73a717e19614bfc9fae9f513dc1480d4e752b07bed9cd9c911"
}
---
Os resultados de duplicatas só aparecem após os arquivos elegíveis receberem hashes de conteúdo. A página pode ficar vazia durante a verificação ou continuar vazia porque os arquivos suspeitos não são idênticos byte a byte.

<figure class="help-screenshot"><a href="/screenshots/duplicates-troubleshoot-scan-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-troubleshoot-scan-help-workflow-2026-10-14.webp" alt="Mapa em quatro passos: abrir Duplicates, aguardar o progresso, conferir a igualdade exata dos arquivos suspeitos e atualizar os resultados." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O mapa distingue a demora da verificação de um resultado válido em que arquivos parecidos não são duplicatas exatas. <a href="/screenshots/duplicates-troubleshoot-scan-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Identifique o estado da página.** Enquanto houver candidatos, o dosya mostra **Verificando seus arquivos** e informa que os resultados aparecem durante a verificação. A página web consulta os dados a cada 15 segundos. Um erro na requisição mostra **Não foi possível carregar as duplicatas** com **Repetir**. Não trate **Nenhuma duplicata encontrada** como prova por si só: a verificação precisa ser ativada em cada espaço de trabalho, e a página atual mostra a mesma mensagem quando a API informa `scan_enabled: false`.

## Passos

1. Confira o espaço de trabalho ativo e seu alcance. Você precisa ser membro e ter `access_files`. A restrição a uma pasta limita os resultados à sua subárvore, e arquivos ocultos ficam de fora.
2. Confirme se a verificação de duplicatas está ativa no espaço de trabalho. Ela começa desativada até alguém com a permissão `change_duplicate_scan` ativá-la. Se a página não oferecer uma configuração, peça ao proprietário ou ao suporte que inspecione a resposta de `/api/duplicates?workspace_id=...`: `scan_enabled: false` significa que ainda não há uma conclusão sobre duplicatas.
3. Se aparecer **Verificando seus arquivos**, deixe a página aberta por ao menos uma consulta de 15 segundos e depois atualize. O worker agendado está configurado para rodar a cada dois minutos. Arquivos recém-enfileirados podem não começar de imediato.
4. Compare os arquivos suspeitos sem se limitar à prévia visual. Um grupo exige tamanho em bytes e hash de conteúdo iguais. Imagens, exportações ou documentos parecidos com metadados diferentes não são cópias exatas.
5. Confira o tamanho. Uma execução aceita até 100 candidatos e um total de 384 MiB. Um arquivo acima de 256 MiB é marcado como grande demais para essa verificação. Candidatos com erro deixam de ser tentados após três tentativas.
6. Se houver mais de 100 grupos, a página exibe só os 100 maiores, mas os totais abrangem todos. Limpar grupos visíveis faz os de posições inferiores aparecerem.
7. Use **Repetir** só para erro ao carregar a página. Repetir no navegador não supera os limites por arquivo nem reinicia tentativas de hash esgotadas.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Página Duplicates com dois grupos de cópias exatas e resumo de 55 MB recuperáveis." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A captura mostra a página preenchida após os hashes formarem grupos. Esse estado difere da verificação em andamento e da página vazia. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Limitação atual de armazenamento.** A verificação agendada lê os registros de arquivos compatíveis armazenados no D1. O worker não processa espaços de trabalho cujos registros de arquivos ou filas de objetos estão só no caminho de armazenamento Durable Object. Um resultado vazio ali pode refletir a implementação atual, em vez de indicar conteúdo único.

**Dados para encaminhar o problema.** Registre o ID do espaço de trabalho, IDs dos arquivos afetados, tamanhos em bytes, horas dos envios, se **Verificando seus arquivos** persiste e o erro exato de carregamento. Não reenvie arquivos grandes repetidamente só para iniciar o cálculo de hash. Isso consome mais armazenamento sem mudar o limite por arquivo da verificação.

## Resultado esperado

Arquivos elegíveis com bytes idênticos acabam aparecendo juntos, ou a investigação identifica a causa: verificação desativada, alcance, visibilidade, tamanho, tentativas esgotadas, roteamento de armazenamento incompatível ou diferenças reais nos bytes.

## Guias relacionados

- [Interpretar resultados de duplicatas exatas após a verificação](/files/review-duplicates)
- [Recuperar arquivos após resolver problemas de duplicatas](/files/restore-deleted)
