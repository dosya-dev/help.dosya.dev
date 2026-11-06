---
{
  "articleId": "hc-link-activity",
  "locale": "pt-br",
  "revision": 1,
  "title": "Entenda a atividade de acesso e download de links",
  "summary": "Use as estatísticas do link para conferir primeiros acessos, downloads, aparelhos, países e verificação de destinatários sem atribuir identidade além do que os dados mostram.",
  "category": "sharing",
  "articleSlug": "link-activity",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Página atual de estatísticas de Shared em inglês, código web/API e testes específicos verificados em 2026-10-12. Capturas usam dados locais isolados e destinatários e eventos fictícios. Confirmados: séries de 7/30/90 dias, deduplicação de primeiros acessos por hash de IP, downloads sem deduplicação, identificadores de visitante de oito caracteres, campos de país e identificação do cliente (user-agent), limite de 5.000 linhas de alcance, página de registro com 25 linhas, datas e horas de verificação de destinatários, ausência de atribuição de eventos por destinatário, controles de autoria do link/permissão de ver todos e de revogação. Nenhum tráfego de produção foi gerado.",
  "related": [
    "hc-create-link",
    "hc-named-recipients",
    "hc-link-expiry",
    "hc-revoke-link"
  ],
  "keywords": [
    "estatísticas de compartilhamento",
    "visualizações de link",
    "atividade de downloads",
    "registro de acessos",
    "primeiros acessos",
    "verificação de destinatários",
    "aparelho do visitante",
    "revogar link"
  ],
  "sourceRevision": 1,
  "sourceHash": "473d4d81e1b67c84d2f2b6bf55d5108fbd4759f72d4c35211d728b3b663d8fe2"
}
---
Abra **Compartilhado**, selecione um link e use as estatísticas para conferir primeiros acessos, downloads e eventos recentes. Trate os dados como evidência de entrega, não como registro completo de identidade. Visitantes públicos têm um identificador de hash irreversível do endereço. Mesmo em links privados, os eventos não se vinculam a um destinatário identificado.

## Antes de começar

- Selecione o espaço de trabalho onde o link foi criado.
- Sua função precisa de **Ver os próprios links de compartilhamento** para links que você criou ou **Ver todos os links de compartilhamento** para os dos colegas. Restrições de pastas e regras de itens ocultos continuam valendo.
- Faça um teste controlado em um navegador novo se precisar entender como uma ação conhecida aparece.
- Não compare esses contadores diretamente com visualizações da Central de Ajuda ou estatísticas do site. Eles medem eventos distintos em sistemas diferentes.

## Etapas: abra as estatísticas de um link

1. Abra **Compartilhado**.
2. Fique em **Meus** e encontre o link por nome, status ou validade.
3. Selecione a linha ou o nome de arquivo com link.
4. Confira o cabeçalho e a barra de URL para confirmar o link exato. URLs diferentes do mesmo arquivo têm históricos separados.
5. Confira a declaração de exposição, os controles do link e as configurações de acesso antes de interpretar o gráfico.

<figure class="help-screenshot">
  <a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Estatísticas dosya do PDF fictício Launch review: duas de três pessoas convidadas verificadas, gráfico de acessos ao longo do tempo e controles do link." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>A visão geral reúne alcance, primeiros acessos e downloads com as configurações atuais de segurança. A verificação de destinatários identificados aparece separada das linhas de eventos anônimos. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Limites de medição e interpretação do gráfico

- **Exposure** informa visitantes distintos no primeiro acesso a um link público ou quantos endereços convidados concluíram a verificação em um link restrito.
- **Acessos ao longo do tempo** separa **Primeiros acessos** e **Downloads** por dia. Escolha **7d**, **30d** ou **90d** para mudar o período de análise.
- O retorno de um visitante é deduplicado pelo hash de IP e não cria outro primeiro acesso. O sistema guarda o hash, não o endereço bruto, e não consegue recuperar o endereço a partir dele.
- Downloads são contados à parte e não comprovam que sejam pessoas únicas. Um visitante pode gerar vários eventos de download.
- Resumos de aparelho e navegador vêm da identificação do cliente (user-agent) da requisição. Podem ser incompletos ou enganosos se o software ocultar ou mudar esse valor.
- A distribuição de alcance lê até 5.000 linhas e sinaliza quando esse limite corta o resultado.

Em um link restrito, **Convidados** mostra cada endereço e se foi verificado. A data e a hora de verificação provam o controle daquela caixa de entrada naquele momento. Não registram cada acesso posterior.

## Leia o registro de acessos

1. Role até **Registro de acessos**.
2. Use **Tudo**, **Aberturas** ou **Downloads** para filtrar os eventos carregados no momento.
3. Leia **Quando**, **Evento**, **Visitante**, **País** e **Aparelho** em conjunto.
4. Trate o valor de oito caracteres como um identificador opaco de agrupamento. É um hash curto, não um ID de conta nem um IP recuperável.
5. Um traço em País indica que a infraestrutura de borda não localizou o evento ou que a linha é anterior à coleta de país.
6. A resposta atual carrega até as 25 linhas mais recentes do registro e informa o total de eventos.

<figure class="help-screenshot">
  <a href="/screenshots/share-access-log-2026-10-12.webp"><img src="/screenshots/share-access-log-2026-10-12.webp" alt="Estatísticas dosya no registro de acessos com eventos fictícios de abertura e download, identificadores de visitante por hash, códigos de país e rótulos de aparelho." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Use o registro para confirmar acessos e downloads e o contexto geral do dispositivo e navegador. As linhas não identificam uma pessoa pelo nome. <a href="/screenshots/share-access-log-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Faça um teste controlado

1. Anote os totais atuais de primeiros acessos e downloads.
2. Abra a URL exata em um navegador novo em modo privativo ou em outra rede sob seu controle.
3. Conclua qualquer verificação por e-mail ou senha.
4. Abra o arquivo e baixe-o uma vez se downloads forem permitidos.
5. Volte às estatísticas e atualize. O primeiro acesso pode aparecer em cerca de um minuto. O download deve ser outro evento.
6. Compare o identificador do visitante, o horário, o país e o aparelho com o teste, considerando diferenças de proxy, VPN e identificação do cliente (user-agent).

Acessos repetidos do mesmo hash de endereço não aumentam a contagem de primeiros acessos. Por isso, três atualizações manuais podem gerar um único primeiro acesso.

## Revogue se a atividade for inesperada

Se o link aparecer onde não deveria ou o padrão de atividade causar preocupação, escolha **Revogar** no cabeçalho, leia a confirmação e revogue. A URL para de funcionar. O registro de estatísticas permanece para consultar a atividade anterior. Revogar não remove cópias já baixadas.

## Resultado esperado

As estatísticas mostram o status, os controles de segurança, a série de primeiros acessos, os downloads, o contexto geral de acesso e, em links restritos, o estado de verificação dos destinatários. Também explicam as lacunas da medição para que os dados não sejam confundidos com prova da ação de uma pessoa específica.

## Solução de problemas

**Um acesso conhecido não aumenta a contagem.** O mesmo hash de endereço pode já ter aberto o link, a gravação do contador ainda pode estar terminando ou uma migração temporária do espaço de trabalho pode ter omitido uma gravação estatística para não bloquear o destinatário.

**O total de downloads supera o de visitantes.** Downloads não são deduplicados para contar pessoas únicas. Um visitante pode baixar várias vezes.

**O país falta ou surpreende.** O país vem da infraestrutura de borda no momento do evento. VPNs, gateways corporativos ou falta de dados de borda podem mudá-lo ou removê-lo.

**Um link privado mostra destinatários verificados, mas eventos anônimos.** É esperado. A lista registra quem concluiu a verificação do código. Eventos de acesso não têm coluna de destinatário e não podem ser atribuídos a um endereço convidado.

**As contagens diferem das visualizações da Central de Ajuda.** Estatísticas de compartilhamento registram acesso a uma URL de entrega. A Central mede visitas a páginas de documentação em outro sistema. As definições e a deduplicação não têm relação.

## Perguntas frequentes

### Contagens de acesso e download identificam uma pessoa?

Não. Um visitante público tem um identificador por hash do endereço. Eventos de links restritos não são vinculados a um destinatário identificado. A verificação de destinatários aparece à parte.

### Por que atualizar o link não adiciona outra visualização?

A métrica conta primeiros acessos por hash de endereço. Retornos do mesmo endereço são deduplicados.

### Posso manter o histórico após revogar o link?

Sim. O registro continua disponível a membros com permissão no espaço de trabalho, enquanto a URL pública retorna uma resposta de revogação.

## Guias relacionados

- [Crie um link de compartilhamento](/sharing/create-link)
- [Compartilhe com destinatários de e-mail definidos](/sharing/named-recipients)
- [Defina a validade e confira a expiração real](/sharing/link-expiry)
- [Revogue um link de compartilhamento](/sharing/revoke-link)
