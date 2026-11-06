---
{
  "articleId": "hc-share-access-event",
  "locale": "pt-br",
  "revision": 1,
  "title": "Inspecione os detalhes de um evento de acesso ao compartilhamento",
  "summary": "Leia o horário, o evento, o identificador opaco do visitante, o país e o aparelho de uma linha do registro de acessos, sem confundir dados anônimos com a identidade do destinatário.",
  "category": "sharing",
  "articleSlug": "share-access-event",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado na tabela de eventos local, nos comentários da resposta de análises, na ordenação do repositório e nos testes da página: apps/web/src/pages/share-analytics.tsx, apps/web/src/pages/share-analytics.test.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/lib/repo/repo-d1/shares.ts. Nenhum evento em produção foi aberto ou gerado.",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "evento de acesso ao compartilhamento",
    "registro de acessos ao compartilhamento",
    "detalhes do aparelho do visitante",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "6d45f49fcc9e396812fff557dbd1fca3e5c229bbcca2393ccff1f143a02d526b"
}
---
Um evento de acesso é uma linha do **Registro de acessos** do link. As linhas não são clicáveis e o dosya não oferece painel de detalhes do evento. Todos os detalhes disponíveis já estão na tabela.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-access-event-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-access-event-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-access-event-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-access-event-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-access-event-workflow-map-2026-10-14.webp" alt="Fluxo de leitura de evento com foco nas colunas Quando, Evento, Visitante, País e Aparelho e nos limites de privacidade." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Inspecione uma linha visível no contexto. Não há painel oculto com endereço bruto, email do destinatário nem outros dados da requisição. <a class="workflow-map-full" href="/screenshots/share-access-event-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-access-event-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-access-event-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. No app web, abra **Compartilhado → Meus** e selecione o link. Você precisa ser membro e poder ver o item. **view_own_shares** permite ver seu link. O de um colega exige **view_all_shares**.
2. Role até **Registro de acessos — Cada acesso e download, dos mais recentes aos mais antigos**. O dosya retorna os 25 eventos mais recentes. Se **Exibindo X de Y eventos** tiver `Y` maior, há linhas antigas, mas esta tela não tem paginação nem botão para carregar mais.
3. Escolha **Tudo**, **Aberturas** ou **Downloads**. A escolha filtra as linhas já carregadas no navegador. Não busca entradas antigas correspondentes nem altera os contadores de toda a vida do link.
4. Leia **Quando** como horário registrado do evento. A tabela ordena dos mais recentes aos mais antigos. Compare esse valor, além da posição da linha, com um teste controlado ou a sequência de um incidente.
5. Leia **Evento** como **Aberto** ou **Baixado**. Acessos são registros de primeiro acesso para a contagem, pois visitas repetidas pelo mesmo hash salvo são deduplicadas. Downloads são registrados sem essa deduplicação.
6. Trate **Visitante** como rótulo opaco para correlação. São os oito primeiros caracteres de um hash irreversível do IP, ou `unknown` quando ausente. Nem o IP bruto nem o hash completo chegam à página. O valor curto não identifica uma pessoa.
7. Leia **País** como código de localização de duas letras informado pela borda no momento do evento. Passe o cursor num valor indisponível para ver **Dado desconhecido neste evento**. Localização ausente é esperada em tráfego antigo ou não localizável. Não adivinhe um país.
8. Leia **Aparelho** como um nome fácil de reconhecer, obtido da identificação do cliente (user-agent) salva. Descreve o software do navegador e o aparelho, pode ser impreciso ou compartilhado e não autentica o operador.
9. Em um link com destinatários nomeados, compare com **Convidados** só como contexto. **Verificado** comprova a verificação de um email por código, mas o cookie de acesso e o evento não contêm esse email. A página não permite atribuir um acesso ou download a um destinatário.
10. Se o evento for inesperado, confira a URL, o modo de acesso, a senha, a validade e a política de download antes de decidir revogar. Ler ou filtrar não muda dados nem envia notificação.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Referência da tabela de atividade destacando os cinco dados disponíveis em cada linha anônima de acesso ou download." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A tabela de acessos oferece contexto operacional de um link, dentro dos limites de 25 eventos mais recentes e visitantes anônimos. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Linhas ausentes ou erros da página

Espera-se que um primeiro acesso controlado apareça no gráfico em até um minuto. Atualize depois disso e confirme que abriu o mesmo link. Ao chegar a 25 linhas visíveis, um evento novo pode tirar um antigo da tela, mas o total de toda a vida do link continua incluindo-o.

Se a rota mostrar **Este link de compartilhamento não está disponível**, volte por **Voltar a Compartilhados** e confira o escopo e quem criou o link. Mensagens exatas da API podem ser **Share link not found**, **Associated resource not found**, **You don't have permission to view share links** ou **You don't have permission to view this share link**.

## Resultado esperado

Você descreve o horário registrado, a ação, o identificador curto do visitante, os dados de país disponíveis e as informações interpretadas do aparelho, respeitando os limites de completude e atribuição. Selecionar a linha não oferece outros detalhes.

## Guias relacionados

- [Leia as análises do link de compartilhamento](/sharing/analytics)
- [Leia as contagens de visitantes](/sharing/share-read-visitors)
- [Confira eventos de download de arquivos](/sharing/share-review-download-events)
- [Audite uma entrega sensível](/sharing/audit-delivery)
