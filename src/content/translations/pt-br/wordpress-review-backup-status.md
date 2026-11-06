---
{
  "articleId": "hc-wordpress-review-backup-status",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conferir o status de backups do WordPress",
  "summary": "Confira o último backup, os bytes salvos, os avisos e o prazo de proteção de cada site conectado sem confundir envio com verificação concluída.",
  "category": "integrations",
  "articleSlug": "wordpress-review-backup-status",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado em 2026-10-14. Nenhum backup de produção foi iniciado ou alterado. Afirmações conferidas em apps/web/src/pages/integrations/wordpress.tsx, apps/web/src/pages/integrations/wordpress.test.tsx, apps/api/src/pages/api/wp/sites/index.ts, apps/api/src/pages/api/wp/sites/[id]/backups.ts, apps/api/src/lib/wp/types.ts e apps/api/src/lib/plans.ts. Os diagramas são ilustrações explicativas, não capturas de contas reais.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "conferir status de backup do WordPress",
    "operações de backup do WordPress",
    "status de backup do WordPress",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "576a8656618e9be311ec194b3883f5de457837aaa12a7e71d35a06d4c40e1a06"
}
---
A página da integração WordPress do dosya dá à conta que conectou um site uma visão do status de vários sites. Use-a para achar backups antigos, com falha, não verificados ou protegidos antes de abrir o wp-admin para recuperação.

<figure class="help-screenshot"><a href="/screenshots/wordpress-review-backup-status-help-workflow-2026-10-14.webp"><img src="/screenshots/wordpress-review-backup-status-help-workflow-2026-10-14.webp" alt="Conferência de status pelas colunas Site, Last backup, Stored e Status na página da integração WordPress do dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Leia a linha inteira do site: tempo desde o backup, contagem de bytes e estado de proteção respondem a questões diferentes e devem ser conferidos juntos. <a href="/screenshots/wordpress-review-backup-status-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Entre no dosya com a conta que autorizou a conexão WordPress e abra **Integrações → WordPress**.
2. Em **Seus sites WordPress**, identifique a linha pelo nome de **Site** e pelo host. A página carrega até 20 sites. Se houver mais, mostra **Exibindo 20 de _total_ sites.**
3. Leia **Último backup**. **Nenhum ainda** indica que nenhum backup foi retornado. **Enviando…** indica que a tarefa mais recente está em execução. **Erro** informa quando a falha ocorreu. Uma linha bem-sucedida mostra o tempo relativo e `full, <size>` ou `incremental, <size> new`.
4. Compare o valor de **Armazenado**. O dosya mostra os bytes totais do primeiro backup enviado ou verificado no histórico retornado. **Nenhum** indica que não encontrou essa cópia. **Desconhecido** indica falha na requisição do histórico de backups desse site.
5. Leia **Status** independentemente do tamanho. Os rótulos possíveis são **Ainda não há backup**, **O último backup falhou**, **Cópia detectada, confira o site**, **Protegido até _data e hora_**, **Conectado** ou **Desconhecido**.
6. Confira a linha do plano acima da tabela: **_count_ de _limit_ no seu plano · retenção de _days_ dias · proteção por _hours_ h**. Os tamanhos usam formatação binária de bytes. Os prazos de proteção usam data e hora locais exatas.
7. Se precisar investigar a linha, abra a tela **dosya Backup → Backups** no wp-admin desse site. A visão geral web não inicia, restaura, baixa nem exclui backups.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Visão geral da integração WordPress do dosya para localizar a tabela de status dos sites conectados." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A visão geral da integração leva à tabela de sites da conta. As operações de backup continuam na administração WordPress de cada site. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

Você identifica o estado do backup mais recente do site, os bytes informados de uma cópia salva e se algum backup mantido ainda está protegido. O status verde **Conectado**, sozinho, não afirma que o envio mais recente foi verificado.

## Interpretar estados incomuns

- **Desconhecido** em **Último backup**, **Armazenado** ou **Status** indica que o dosya listou o site, mas não carregou seus backups. Atualize uma vez. Se persistir, confira o wp-admin e o registro da extensão.
- **Cópia detectada, confira o site** tem prioridade sobre o estado do backup. Confira o aviso de clone antes de permitir que a instalação copiada faça envios sob a identidade original.
- **Protegido até _data_** usa o fim de bloqueio mais tardio entre os backups retornados. Nesse período, a chave restrita do site não pode alterar nem excluir a cópia remota protegida.
- **O último backup falhou** não apaga um backup anterior concluído. Abra o registro do WordPress para achar a falha e confira a linha antiga antes de tentar de novo.

## Guias relacionados

- [Conectar o WordPress](/integrations/wordpress-connect)
- [Gerenciar backups do WordPress](/integrations/wordpress-backups)
