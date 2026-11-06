---
{
  "articleId": "hc-sessions",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conferir sessões ativas",
  "summary": "Encontre os dispositivos conectados em Perfil, identifique sua sessão atual e revogue as outras quando não precisar mais delas.",
  "category": "account",
  "articleSlug": "sessions",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado com o app web local atual isolado e a API em 2026-10-10: outro login real foi revogado e retornou 401, enquanto a sessão atual continuou autenticada. Capturas de tela reais de antes e depois revisadas. Os demais tipos de sessão foram conferidos no código-fonte. A produção não foi verificada. O visual e os textos repetidos foram revisados conforme as instruções existentes e o tema das capturas deste guia. Migração: apps/help/scripts/rewrite-task-copy.mjs. Nenhum comportamento do produto ou imagem foi alterado. Correção pontual do código-fonte conferida em 2026-10-23 em apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts e apps/api/src/lib/kv-cache.ts. Foram esclarecidas a propagação do cache e a verificação com nova requisição, preservando credenciais vinculadas à sessão que faz o pedido. A data de revisão do artigo completo e as capturas existentes mantêm o escopo original. Nenhuma ação foi feita em conta de produção.",
  "related": [
    "hc-two-factor",
    "hc-api-key"
  ],
  "keywords": [
    "sessões",
    "dispositivos",
    "sair",
    "revogar",
    "login",
    "conta"
  ],
  "sourceRevision": 3,
  "sourceHash": "a0baa4197f9ec613202f04b0729bb91bb949202bec6b9f30e9cbba47bdb19dec"
}
---
Abra **Perfil → Sessões** para conferir os dispositivos conectados à sua conta. O indicador **Atual** marca a sessão que você está usando. Selecione **Encerrar todas as outras sessões** para encerrar as outras e manter esta disponível.

## Antes de começar

- Entre em um dispositivo que pretende continuar usando. A revogação preserva a sessão de quem faz o pedido.
- Avise quem usa sua conta em outro dispositivo que talvez precise entrar de novo. Apps para computador ou celular afetados podem precisar de um novo login para continuar tarefas autenticadas.
- Conclua o trabalho necessário em outro dispositivo conectado antes de revogar a sessão dele.
- Se a preocupação for um script ou integração conectada, confira também **Perfil → Chaves de API**. As chaves de API são gerenciadas separadamente das sessões de login.

## Passos: conferir seus dispositivos

1. **Abra Perfil.** Selecione o **Menu da conta** pela foto de perfil na barra superior e depois **Perfil**.
2. **Localize Sessões.** Selecione **Sessões** na navegação do perfil ou abra a [página de Sessões](https://app.dosya.dev/profile/sessions). Procure o título **Sessões ativas**.
3. **Identifique esta sessão.** Localize a linha com o indicador **Atual**. Use-a como referência antes de encerrar outras sessões.
4. **Confira as outras linhas.** Veja os nomes dos dispositivos e os detalhes abaixo. Os detalhes de sessões do navegador podem incluir navegador, localização, endereço IP e tempo decorrido, quando essas informações estiverem disponíveis. As linhas do app para celular identificam o app do dosya.
5. **Decida se quer manter as outras sessões.** Logins separados no navegador podem criar linhas separadas para o mesmo dispositivo físico. Use nomes desconhecidos como motivo para investigar, não como prova da identidade de uma pessoa.

<figure class="help-screenshot">
  <a href="/screenshots/sessions-review-2026-10-10.webp">
    <img src="/screenshots/sessions-review-2026-10-10.webp" alt="Sessões ativas com dois logins. A marcação 1 indica “Current” e a 2, “Revoke all other sessions”." width="1160" height="730" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Identifique a sessão que quer manter pelo indicador Current. <strong>2.</strong> Selecione Revoke all other sessions para encerrar os outros logins. <a href="/screenshots/sessions-review-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Passos: encerrar outras sessões

1. **Fique no dispositivo que quer manter.** Confira se **Atual** aparece ao lado da linha dele.
2. **Selecione Encerrar todas as outras sessões.** O botão aparece abaixo da lista quando há mais de uma sessão. Na interface web atual, ele inicia a revogação diretamente, sem outra janela de confirmação.
3. **Aguarde o resultado.** Uma requisição bem-sucedida mostra **Sessões revogadas** e **Todas as outras sessões foram encerradas.** A lista é recarregada.
4. **Confira o acesso restante.** Sua sessão atual continua disponível. Após a propagação da invalidação do cache, os dispositivos com sessões revogadas precisam se autenticar de novo ao fazer uma nova requisição. Uma extensão de sistema vinculada ao dispositivo atual também pode ser preservada.

Para sair do navegador atual, abra **Menu da conta** e selecione **Sair**.

<figure class="help-screenshot">
  <a href="/screenshots/sessions-revoked-2026-10-10.webp">
    <img src="/screenshots/sessions-revoked-2026-10-10.webp" alt="Sessões ativas após a revogação, com uma linha restante. A marcação 1 indica “Current”." width="1160" height="730" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> A sessão atual continua disponível após revogar o outro login de teste. <a href="/screenshots/sessions-revoked-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

Você conferiu a lista de sessões ativas e, se solicitado, encerrou os outros logins. A revogação afeta outras sessões de navegador e credenciais de apps para celular abrangidas por essa ação da conta. Ela não exclui sua conta nem os arquivos armazenados.

## Limitações

- A página web atual oferece **Encerrar todas as outras sessões**. Não há um controle individual **Revogar** ao lado de cada dispositivo.
- Os nomes dos dispositivos são inferidos das informações do cliente. Uma linha pode mostrar **Unknown device** ou **Mobile app** quando os dados disponíveis não permitem identificar melhor o dispositivo.
- A lista não é um histórico completo de logins nem de atividades. Nas linhas de navegador, o tempo decorrido de uma sessão que não é a atual se baseia na criação da sessão. Não o interprete como prova da ação mais recente do dispositivo.
- A ação preserva a sessão atual e pode preservar suas extensões vinculadas. Isso não significa que exatamente uma linha deva permanecer.
- A invalidação do cache começa com a revogação, mas outra instância isolada de worker já em execução ou um cache de borda pode manter a autorização brevemente. Confirme a recusa de acesso com uma nova requisição autenticada em um dispositivo que você controla cuja sessão está sendo revogada.
- Revogar uma sessão não apaga arquivos já baixados nesse dispositivo. Chaves de API e links de compartilhamento têm controles de acesso próprios.

## Solução de problemas

Se o botão de revogação não aparecer, confira se há apenas uma sessão na lista. Isso é esperado: não há outras sessões listadas para revogar.

Se aparecer **Erro ao revogar.**, leia a mensagem e confira sua conexão. Se o login atual expirou, entre de novo, volte a **Sessões** e confira a lista antes de tentar novamente.

Se a página mostrar **Nenhuma sessão** sem que isso seja esperado, confira a conexão e recarregue. Uma tela vazia, sozinha, não prova que todos os outros dispositivos saíram da conta. Confirme o resultado depois que a página carregar com sucesso.

Use o [suporte privado](https://app.dosya.dev/support) se não conseguir identificar um dispositivo ou se a revogação falhar repetidamente. Compartilhe o nome do dispositivo e o erro por esse canal privado. Oculte endereços IP e outros dados pessoais das capturas de tela que publicar.

## Perguntas frequentes

### Encerrar todas as outras sessões também encerra esta?

A ação foi projetada para manter a sessão de quem faz o pedido. Use **Sair** no **Menu da conta** para encerrar o login do navegador atual.

### Por que vejo várias linhas do mesmo tipo de dispositivo?

As linhas representam sessões ou credenciais de apps, não uma lista de dispositivos físicos sem repetições. Vários logins em um Mac, por exemplo, podem gerar várias linhas **Mac**.

### Isso também interrompe uma ferramenta que usa chave de API?

As chaves de API têm uma página de gerenciamento separada. Vá a **Perfil → Chaves de API**, encontre a chave e use a ação **Revogar** se essa credencial precisar deixar de funcionar. Veja [Gerenciar chaves de API](/developers/api-key).

## Guias relacionados

- [Ativar a verificação em duas etapas](/account/two-factor)
- [Gerenciar chaves de API](/developers/api-key)
- [Assistir ao tutorial de sessões disponível](https://dosya.dev/tutorials/review-your-sessions/)