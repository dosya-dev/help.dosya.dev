---
{
  "articleId": "hc-mobile-activity-filter",
  "locale": "pt-br",
  "revision": 1,
  "title": "Filtrar atividades do espaço de trabalho no celular",
  "summary": "Filtre atividades do espaço de trabalho no celular por categoria, membro e ação, entenda o limite de 50 membros e recupere a lista com segurança quando os filtros não retornarem eventos.",
  "category": "account",
  "articleSlug": "mobile-activity-filter",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14 em apps/mobile/app/activity.tsx, apps/mobile/src/activity/ActivityFilterSheet.tsx, apps/mobile/src/activity/api.ts, apps/api/src/pages/api/activity.ts e testes de permissões de atividade. Dados de atividade em produção não foram consultados e nenhuma ação em produção foi realizada.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "filtro de atividades no celular",
    "atividades e notificações no celular",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "4345e9c84163bc1afb5a524b63630355218100cd9ed2d82a9fe6ff6b352342b2"
}
---
A tela **Atividade** no celular filtra o registro de auditoria do espaço de trabalho ativo. Filtrar é uma operação somente de leitura: muda quais linhas são solicitadas, sem editar arquivos, membros ou eventos registrados.

<figure class="help-screenshot"><a href="/screenshots/mobile-activity-filter-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-activity-filter-help-workflow-2026-10-14.webp" alt="Filtro de atividades no celular com opções de categoria, membro e ação antes de aplicar a consulta à lista." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O painel mantém as alterações em rascunho até Show activity aplicá-las. <a href="/screenshots/mobile-activity-filter-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

O membro precisa da permissão `view_activity` no espaço de trabalho. O acesso de membros restritos a pastas é recusado, pois a lista cobre todo o espaço. A lista **Membro** também exige `view_team_members`. Sem ela, as atividades podem carregar, mas essa seção mostra **Não há membros para filtrar.**

## Passos

1. No app para celular, use o nome no topo para escolher o espaço de trabalho a inspecionar. Ao alternar, aparece **Trocando de espaço** por dois segundos enquanto as consultas do novo espaço são atualizadas.
2. Abra **Configurações** e escolha **Atividade** em **Espaço**.
3. Selecione **Filtrar**. O painel **Filtrar atividade** tem as seções **Categoria**, **Membro** e **Ação**.
4. Escolha um ou mais valores. As ações da última seção dependem das categorias selecionadas. Remover uma categoria também remove ações que deixam de aparecer.
5. Escolha **Mostrar atividade**. As alterações em rascunho só são enviadas ao usar esse botão. Tocar no fundo fecha o painel e descarta o rascunho.
6. Leia a contagem acima da lista. Um resultado filtrado mostra, por exemplo, **12 atividades (filtradas)**. O botão de filtro também mostra o número de seleções ativas.

O cliente envia listas de categorias e ações à API e limita a seleção de membros a **50 IDs de usuário**. Os resultados recomeçam na página 1 quando um filtro muda. Por padrão, a API retorna **30 linhas por página**.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Referência de disponibilidade do dosya para celular para identificar o app compatível antes de abrir filtros de Activity." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Use a versão atual do app para celular para que o filtro de Activity corresponda ao catálogo do servidor. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Só aparecem eventos que atendem a todos os filtros aplicados. Se nenhum atender, a tela mostra **Nada corresponde a estes filtros.** Use **Limpar filtros** ali ou reabra o painel e escolha **Limpar tudo** para restaurar a lista sem filtros.

## Solução de problemas

**A página Atividade retorna erro de permissão.** A mensagem do servidor é **You don't have permission to view the activity log**. Peça a um proprietário do espaço de trabalho que conceda `view_activity`. Alterar um filtro local não contorna essa exigência.

**A seção Membro está vazia.** O acesso às atividades e à lista de membros exige permissões separadas. Uma função com `view_activity`, mas sem `view_team_members`, não recebe opções de membros. Filtros de categoria e ação continuam funcionando.

**Linhas antigas não carregam.** As linhas existentes ficam na tela com **Não foi possível carregar mais. Tente.** Escolha **Repetir** quando a conexão voltar. **Mais antigas** aparece enquanto houver outra página.

## Guias relacionados

- [Revisar permissões do celular para acessar atividades](/account/mobile-permissions)
- [Investigar alertas após filtrar atividades](/troubleshooting/notifications)
