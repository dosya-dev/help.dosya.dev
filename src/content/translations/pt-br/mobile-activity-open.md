---
{
  "articleId": "hc-mobile-activity-open",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abrir atividades do espaço de trabalho no celular",
  "summary": "Abra o registro de auditoria permitido do espaço de trabalho no celular, confira detalhes dos eventos, percorra páginas de 30 linhas e entenda os filtros de privacidade.",
  "category": "account",
  "articleSlug": "mobile-activity-open",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em 2026-10-14 com apps/mobile/app/activity.tsx, apps/mobile/src/activity/ActivityEntry.tsx, apps/mobile/src/activity/api.ts, apps/api/src/pages/api/activity.ts e apps/api/src/lib/paging.ts. Nenhum espaço de trabalho ou registro de auditoria em produção foi acessado.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "abrir atividades no celular",
    "atividades e notificações no celular",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "d3d0b094fd3d8630494108b20aeda258e889a232ffe9d2fc786e1f2e412bd302"
}
---
Use **Atividade** para saber quem fez uma ação no espaço de trabalho, qual recurso foi envolvido e quando ocorreu. A lista cobre todo o espaço e exige `view_activity`. Não é um registro pessoal do dispositivo.

<figure class="help-screenshot"><a href="/screenshots/mobile-activity-open-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-activity-open-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho de Activity: espaço de trabalho escolhido, páginas de eventos e dados de auditoria expandidos no celular." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Abra um evento na própria lista para conferir os campos que a função atual pode receber. <a href="/screenshots/mobile-activity-open-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Confira o nome do espaço de trabalho no cabeçalho do app. Se estiver errado, abra o seletor e escolha o espaço desejado antes de continuar.
2. Abra **Configurações → Atividade**. O cabeçalho começa com **Carregando…** e depois mostra **1 atividade** ou **N atividades**.
3. Leia a linha para ver autor, ação, recurso, horário relativo e selos: resultado sem sucesso, origem mobile/CLI, nome antes e depois de renomear, e-mail, quantidade de arquivos ou identidade “em nome de”.
4. Toque na linha para expandi-la ali. Os detalhes disponíveis são **Quando**, **Local**, **Aparelho**, **Origem**, **Resultado**, **Recurso**, **Conta** e **Sessão**. **Quando** mostra a data e a hora locais exatas, além do horário relativo.
5. Escolha **Mais antigas** para buscar a próxima página. O app pede **30 linhas de auditoria por página**. O servidor aceita 10–100, mas esta tela usa o padrão.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Referência de disponibilidade do dosya para celular, cujo app expande linhas de auditoria do espaço de trabalho." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O app para celular lançado oferece Activity em Settings para membros com permissão. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Proprietários e administradores podem receber detalhes de investigação de outros membros. Outras funções com acesso às atividades veem seus próprios campos completos, mas a API remove dos registros de outros membros os seguintes dados: IP de origem, dispositivo/agente de usuário, local, sessão, ID da requisição e metadados não aprovados. Nomes de arquivos ou pastas que você não pode abrir também são removidos. Essas regras de privacidade atuam no servidor, não só na interface do celular.

## Resultado esperado

O evento permitido mais recente aparece primeiro. Expandir uma linha revela só os detalhes que a conta pode receber. Um espaço de trabalho sem uso mostra **Nada aconteceu aqui ainda.**

## Solução de problemas

**Aparece “Not a member.”** O espaço de trabalho pode ter sido removido, sua participação pode ter terminado ou sua conta pode estar restrita a uma pasta. Selecione outro espaço válido ou peça ao proprietário que revise sua participação.

**Falta um nome de recurso ou campo de investigação.** Isso pode ser intencional. Os nomes de recursos ocultos, bloqueados ou inacessíveis são removidos. Quem não é proprietário nem administrador não recebe o contexto sensível da requisição de outro membro.

**A paginação parou com erro.** A lista mantém as páginas carregadas. Restabeleça a conexão e toque em **Repetir** abaixo de **Não foi possível carregar mais. Tente.**

## Guias relacionados

- [Conferir o acesso no celular antes de ler auditorias](/account/mobile-permissions)
- [Investigar lacunas nas notificações de atividades](/troubleshooting/notifications)
