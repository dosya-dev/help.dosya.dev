---
{
  "articleId": "hc-desktop-switch-workspaces",
  "locale": "pt-br",
  "revision": 1,
  "title": "Troque de espaço de trabalho no app para computador",
  "summary": "Troque de espaço de trabalho no dosya para computador, confira a seleção salva e as consultas por espaço de trabalho e entenda cada indicador de armazenamento e status da sincronização.",
  "category": "desktop",
  "articleSlug": "desktop-switch-workspaces",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/desktop/src/renderer/components/layout/Sidebar.tsx, apps/desktop/src/renderer/lib/workspace-context.tsx, apps/desktop/src/renderer/pages/FileBrowserPage.tsx e apps/desktop/src/renderer/pages/SearchPage.tsx. Nenhum espaço de trabalho em produção foi selecionado.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "computador trocar espaços de trabalho",
    "computador navegação e notificações",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "7a12de128f1c4ceab28b06d44a6a77e580dcd7460a687ca7420fb9c8b6a2143d"
}
---
O seletor de espaço de trabalho muda o ID ativo usado pelas consultas de arquivos, pastas, busca e painel no computador. Suas linhas também podem mostrar armazenamento disponível e um indicador compacto do estado da sincronização.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" alt="Quatro painéis mostram abrir o controle do espaço de trabalho atual, comparar linhas autorizadas, aguardar Switching workspace e conferir conteúdo de Files ou Search restrito ao espaço." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Selecione um espaço de trabalho autorizado, aguarde a breve sobreposição e confira uma página cuja consulta usa o novo ID do espaço. <a class="workflow-map-full" href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Antes de começar**

- Entre em uma conta que pertença a pelo menos dois espaços de trabalho.
- Antes de trocar de contexto, conclua qualquer formulário cujos valores não salvos devam continuar associados ao espaço de trabalho atual.

## Etapas

1. Selecione o controle do espaço de trabalho atual no alto da barra lateral. O menu lista só os espaços de trabalho retornados para a conta conectada.
2. Confira o nome e o ícone de cada linha. Com dados de armazenamento disponíveis, ela mostra `_free_ free of _total_`. Um ponto ou indicador giratório pode indicar vinculações de pastas com erro, em sincronização, pausados ou sincronizados.
3. Escolha outro espaço de trabalho. Uma marca de seleção indica a linha ativa, e o dosya mostra **Trocando de espaço** com o ícone e o nome selecionados.
4. Aguarde a sobreposição fechar após seus dois segundos de exibição. A seleção é salva como `dosya_active_workspace`, permitindo solicitar o mesmo espaço de trabalho numa abertura futura se você ainda for membro.
5. Abra **Arquivos**, **Painel** ou **Pesquisar…** e confirme que o conteúdo pertence ao espaço de trabalho selecionado. As chaves das consultas de arquivos e busca incluem o ID do espaço de trabalho ativo, obtendo os dados separadamente.
6. Se o espaço de trabalho salvo não estiver disponível, deixe o dosya usar o primeiro espaço de trabalho autorizado. Reabra o menu e confira a marca de seleção antes de enviar, excluir ou compartilhar qualquer coisa.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Visão geral do dosya no computador após a troca, para confirmar o nome do espaço de trabalho selecionado e o conteúdo restrito a ele." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Confira o nome do espaço de trabalho e uma página restrita a ele antes de executar uma ação em arquivos. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A barra lateral identifica o novo espaço de trabalho ativo, e as páginas restritas a ele usam seu ID. A lista de espaços de trabalho é considerada atual por 10 segundos e consultada de novo ao focar a janela. Após uma falha inicial depois do login, há três novas tentativas, a cada 500 ms.

O indicador de sincronização descreve vinculações daquele espaço de trabalho. Não presuma que **Atividade** filtre todas as linhas globais por espaço de trabalho. Confira o nome da vinculação antes de usar as evidências de **Atividade**.

## Guias relacionados

- [Use a bandeja do sistema no computador](/desktop/desktop-system-tray)
- [Verifique atualizações do app para computador](/desktop/desktop-check-updates)
