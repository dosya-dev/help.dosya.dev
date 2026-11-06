---
{
  "articleId": "hc-workspace-activity",
  "locale": "pt-br",
  "revision": 1,
  "title": "Consulte as atividades e os detalhes de auditoria do espaço de trabalho",
  "summary": "Filtre as atividades do espaço de trabalho, expanda eventos para investigar os detalhes e entenda quais registros e nomes sua função permite ver.",
  "category": "workspaces",
  "articleSlug": "activity",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em 2026-10-12 com base na página Atividade, nos filtros, na paginação, nos detalhes expandidos e nos limites de visibilidade do app web local atual, da API e dos testes de visibilidade de atividades. Os eventos das capturas de tela usam dados representativos isolados.",
  "related": [
    "hc-link-activity",
    "hc-workspace-folder-access",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "atividades",
    "registro de auditoria",
    "histórico do espaço de trabalho",
    "filtros",
    "IP de origem",
    "identificador da requisição"
  ],
  "sourceRevision": 1,
  "sourceHash": "5cbf58bad2efdb4d9a5d54eb847740113e9aeb77527a6708d5581f794ed80ca5"
}
---
As atividades do espaço de trabalho ajudam membros autorizados a saber quem realizou uma ação, qual recurso ela afetou, quando ocorreu e, se disponível, de onde veio a requisição. Use o registro para investigar alterações inesperadas, confirmar tarefas administrativas ou delimitar um relato ao suporte.

O painel compacto **Atividade recente** em Equipe mostra alguns eventos. Abra **Atividade** para usar filtros, paginação e detalhes expansíveis.

## Antes de começar

- Selecione o espaço de trabalho que deseja investigar.
- Sua função precisa de **Ver atividades** e acesso à página Atividade.
- Membros restritos a uma pasta não podem abrir as atividades de todo o espaço de trabalho.
- Anote a hora aproximada, o membro, o nome do recurso ou a ação que procura.
- Os registros de atividades são evidências de requisições registradas. Consulte também o estado atual do arquivo, membro ou link.

## Etapas: encontre um evento

1. Abra **Atividade** pela navegação do espaço de trabalho ou pelo link **Tudo** ao lado de um painel de atividades no painel inicial.
2. Confira o total de atividades abaixo de **Atividades**.
3. Abra **Categoria** e selecione uma ou mais áreas, como arquivos, compartilhamento, equipe ou autenticação.
4. Abra **Membro** para filtrar por um ou mais autores de ações.
5. Abra **Ação** para selecionar tipos exatos de eventos. Escolher uma categoria limita as ações disponíveis.
6. Consulte as linhas encontradas. Cada linha mostra autor da ação, ação, recurso e tempo decorrido, quando disponíveis.
7. Use os controles no fim da página para consultar eventos mais antigos.
8. Selecione **Limpar filtros** para voltar à visão completa.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-activity-log-2026-10-12.webp">
    <img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Atividades da dosya com filtros Category, Member e Action, vários eventos do espaço de trabalho e controles de paginação." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Combine os filtros Category, Member e Action e use a paginação para consultar registros mais antigos. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Etapas: consulte os detalhes de um evento

1. Selecione uma linha de atividade para expandi-la.
2. Consulte **Quando** para ver a data e hora exatas e o tempo decorrido.
3. Consulte **Onde** quando houver IP de origem e localização aproximada.
4. Consulte **Aparelho** para ver o navegador e o sistema operacional identificados.
5. Confira **Origem** para distinguir atividades da web e de integrações ou protocolos compatíveis.
6. Confira **Resultado** para saber se houve sucesso, falha ou recusa.
7. Consulte os identificadores **Recurso**, **Request** e **Sessão**, quando exibidos. Eles ajudam o suporte privado a localizar registros relacionados.
8. Selecione a linha de novo para recolhê-la.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-activity-details-2026-10-12.webp">
    <img src="/screenshots/workspace-activity-details-2026-10-12.webp" alt="Evento expandido do espaço de trabalho da dosya com data e hora, IP e local de origem, aparelho, origem, resultado, recurso e sessão." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Expanda uma linha para ver o contexto registrado. Inclua os identificadores de requisição ou sessão em um chamado privado ao suporte, quando aparecerem. <a href="/screenshots/workspace-activity-details-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

O registro mostra as atividades que sua função permite consultar, com os eventos mais recentes primeiro. Os filtros atualizam a contagem de resultados, e a paginação dá acesso às linhas mais antigas. Expandir uma linha revela os dados de contexto registrados para o evento.

Um indicador de recusa ou falha informa que a requisição não foi concluída com sucesso. Compare o evento com o estado atual do recurso antes de concluir o que mudou.

## Limites e privacidade

- Nem todo evento contém todos os detalhes. IP de origem, localização, aparelho, identificador de requisição ou de sessão podem estar ausentes.
- A localização aproximada é deduzida de outros dados e pode refletir uma VPN, um proxy, um gateway corporativo ou uma operadora de celular.
- Os nomes de recursos são ocultados quando você não pode abrir o arquivo ou a pasta correspondente.
- Membros sem permissão completa de atividades podem ver apenas resumos mais limitados em outras páginas.
- Membros restritos a uma pasta não podem usar a página de atividades de todo o espaço de trabalho.
- O registro inclui ações compatíveis do produto. Não é um rastreamento de rede ao vivo nem um histórico do conteúdo dos arquivos.
- O tempo decorrido muda enquanto a página fica aberta. Em uma investigação, use a data e hora exatas dos detalhes expandidos.

## Solução de problemas

**As atividades estão indisponíveis.** Sua função não tem **Ver atividades**, as regras de acesso bloqueiam a página ou você está restrito a uma pasta. Peça a um proprietário que revise a função e os limites de acesso.

**Nenhum evento corresponde aos filtros.** Limpe os filtros, consulte páginas mais antigas para ampliar o período e confira se a ação pertence à categoria selecionada.

**Falta o nome de um recurso.** O recurso pode ter sido excluído, ou seu acesso atual não permite exibir o nome. Use o tipo de evento, a data e hora e o identificador sem tentar contornar esse limite.

**A localização parece incorreta.** Os locais de origem são aproximados e costumam indicar o ponto de saída da rede. Compare IP, aparelho e sessão com os padrões de acesso conhecidos.

**Um evento precisa ser investigado.** Guarde a data e hora, o autor da ação, a ação, o resultado, o recurso e os identificadores de requisição e sessão. Envie pelo [suporte privado](https://app.dosya.dev/support). Não publique dados sensíveis de IP ou sessão.

## Perguntas frequentes

### Posso filtrar por mais de um membro ou categoria?

Sim. Os menus de filtros permitem várias seleções. A combinação ativa determina o conjunto de resultados.

### Uma falha de login significa que a conta foi acessada?

Não. Um resultado de falha ou recusa indica que aquela tentativa registrada não teve sucesso. Se não reconhecer a tentativa, consulte os eventos próximos e as sessões ativas.

### As atividades podem restaurar um arquivo ou membro excluído?

Não. Elas registram o contexto. Use o fluxo de trabalho de recuperação ou administração adequado para o recurso atual.

## Guias relacionados

- [Confira quem abriu ou baixou um link de compartilhamento](/sharing/link-activity)
- [Restrinja um membro do espaço de trabalho a uma pasta](/workspaces/folder-access)
- [Remova um membro, saia de um espaço de trabalho ou exclua-o](/workspaces/member-removal)
