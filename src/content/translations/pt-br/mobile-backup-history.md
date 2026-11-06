---
{
  "articleId": "hc-mobile-backup-history",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conferir o histórico de backup no celular",
  "summary": "Leia a Atividade de backup salva no aparelho. Entenda as linhas de itens copiados, já copiados, com falha e sem novidades, além da retenção e da limpeza ao sair da conta.",
  "category": "files",
  "articleSlug": "mobile-backup-history",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/mobile/src/backup/history.ts, apps/mobile/src/backup/ui/ActivityFeed.tsx, apps/mobile/src/backup/orchestrator.ts e apps/mobile/app/(tabs)/backup.tsx. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "histórico de backup no celular",
    "estados e widgets de backup no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "a2f06799bb6da3ddd18ad2f94a64fe420446422b3d53e8c4a31a8cc73116536e"
}
---
A lista **Atividade** no celular resume as execuções recentes de backup neste aparelho. Use-a para localizar uma execução e confira os arquivos importantes em **Arquivos** na nuvem. A linha não comprova o recebimento de cada byte.

<figure class="help-screenshot"><a href="/screenshots/mobile-backup-history-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-backup-history-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho escuro em quatro passos com Activity do backup, contagens da última execução, conferência do resultado e atualização." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Os cartões abrem o backup no celular, conferem a última execução, comparam itens transferidos, ignorados e com falha e reabrem a tela de atividade. <a href="/screenshots/mobile-backup-history-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**O que uma linha do histórico mostra**

Cada linha começa pelo horário formatado da execução e o nome do espaço de trabalho. A segunda linha começa com **_N_ com backup** e acrescenta **_N_ already backed up** e **_N_ failed** se essas contagens não forem zero. Uma execução com zero nos três campos mostra **Nada novo**. A contagem salva de itens ignorados por tamanho não aparece nessa linha.

## Passos

1. Abra a aba **Backup** e role até **Atividade**. O trabalho em curso pode mostrar **Verificando sua biblioteca…**, porcentagens de envio por arquivo, contagem na fila e até cinco linhas de erros atuais, seguidas de **_N_ falhas adicionais**.
2. Encontre a linha mais recente do espaço de trabalho desejado. O histórico começa pelas mais recentes e mostra seis execuções por página.
3. Compare as contagens com o estado atual e a tela **Itens com falha**. Uma execução pode indicar falhas. Itens grandes demais ficam numa categoria separada de limite de tamanho.
4. Abra **Arquivos** e confira vários arquivos esperados na nuvem: pasta de destino, tamanho e conteúdo legível.
5. Se aparecer **Sem backups ainda.**, confirme que uma execução realmente fez algum trabalho. Uma execução manual sem trabalho pode atualizar o estado da última execução sem criar um registro vazio no histórico.


**Retenção e privacidade**

A tabela SQLite local mantém as 100 execuções mais recentes e remove as anteriores. A lista fica neste aparelho, sem sincronização como histórico da conta. Sair da conta limpa toda a tabela, pois suas linhas não estão separadas para uso seguro por outra conta na mesma instalação.

Remover uma linha do histórico por retenção ou ao sair da conta não exclui os arquivos enviados à nuvem. Uma contagem no histórico também não prova que renomeações, movimentações, bloqueios ou exclusões posteriores não alteraram o arquivo desde a execução.

## Resultado esperado

A lista **Atividade** explica a execução recente com contagens locais. A paginação mostra execuções anteriores ainda retidas. **Arquivos** na nuvem confirma os resultados importantes de forma independente.

## Guias relacionados

- [Acompanhar o backup no celular](/files/mobile-backup-progress)
- [Corrigir o backup em segundo plano pausado](/troubleshooting/mobile-background-backup)
