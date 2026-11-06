---
{
  "articleId": "hc-ai-app-disconnect",
  "locale": "pt-br",
  "revision": 1,
  "title": "Desconecte um app de IA",
  "summary": "Revogue uma autorização salva de IA, verifique a recusa após o prazo de um minuto do cache de tokens e proteja chaves, sessões ou cópias retidas separadamente.",
  "category": "integrations",
  "articleSlug": "disconnect-ai-app",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14 com base em apps/web/src/pages/profile/shared.tsx, apps/web/src/pages/profile/index.tsx, apps/web/src/pages/profile/ai-apps.tsx, apps/web/src/pages/profile/ai-apps.test.tsx, apps/api/src/pages/api/me/ai-connections/index.ts, apps/api/src/pages/api/me/ai-connections/[id].ts, apps/api/src/lib/oauth/connections.ts, apps/api/src/lib/oauth/connections.unit.test.ts, apps/api/src/lib/oauth/token-cache.ts, apps/api/src/lib/oauth/token-cache.unit.test.ts e apps/api/src/lib/oauth/server.ts. Listagem, revogação e cache de um minuto dos tokens validados conferidos no código e nos testes do repositório. Nenhuma autorização em produção foi revogada.",
  "related": [
    "hc-ai-app-connect",
    "hc-sessions"
  ],
  "keywords": [
    "desconectar app de IA",
    "revogar acesso de app",
    "apps conectados",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "c54272846e7b04050cf6454deb2edd928e551d4909e424a1b55a048be2ecd0fd"
}
---
Desconectar exclui uma autorização OAuth. Um token já validado numa instância ativa do servidor pode funcionar por até 60 segundos. Após esse prazo do cache, uma nova validação falha. Desconectar não encerra sessões do navegador, não revoga chaves de API, não afeta outras linhas de IA nem apaga material já copiado para fora do dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/disconnect-ai-app-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" alt="Fluxo de revogação de IA: identificar a linha do cliente e espaço de trabalho, desconectar a autorização e testar a conexão antiga." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira o app e o espaço de trabalho antes de selecionar **Disconnect**. Aguarde expirar o cache de tokens validados antes do teste final de acesso. <a class="workflow-map-full" href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de revogar o acesso

- Peça ao cliente para parar o trabalho ativo se uma leitura incompleta causar confusão. Um token já validado por esta instância do servidor pode continuar aceito por até 60 segundos após a revogação.
- Registre qual linha vai remover. A lista mostra nome do app, espaço de trabalho, tempo decorrido desde a conexão e escopos, com a conexão mais recente primeiro.
- Guarde o que precisar do próprio cliente. O dosya controla a autorização, sem controlar histórico de conversa, cache local, exportações nem cópias retidas pelo app.
- Esta configuração exige sessão interativa com login. Chave de API ou token de app conectado não podem listar nem administrar as outras autorizações.

## Etapas

1. Abra o menu da conta e selecione **Perfil**.
2. Na navegação do perfil, escolha **Apps de IA conectados**. A rota direta é `/profile/ai-apps`.
3. Localize a linha cujo app e espaço de trabalho correspondem à conexão a revogar. Se houver nomes parecidos, confira os selos **Ler arquivos** e **Plano e armazenamento**, quando houver.
4. Selecione **Desconectar** nessa linha. Esta tela não tem segundo diálogo de confirmação. O clique já revoga o acesso.
5. Aguarde **App desconectado**. A mensagem cita o cliente e confirma que ele não pode mais ler o espaço de trabalho. A página recarrega a lista de conexões.
6. Aguarde pelo menos 60 segundos, volte ao cliente de IA e repita uma leitura inofensiva. Ele deve exigir nova autorização ou informar acesso indisponível.
7. Se o cliente também usa chave de API do dosya, abra **Perfil → Chaves de API** e cuide dela separadamente. Confira **Sessões** como controle separado da conta se também suspeitar de login não autorizado.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Tela de restrições de chave de API para distinguir chaves reutilizáveis de uma autorização OAuth de IA desconectada." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Desconectar OAuth não revoga credenciais criadas nesta área de chaves de API. Remova uma chave separada só se o mesmo cliente também a usava. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A linha escolhida some após atualizar a lista. Clientes e espaços de trabalho não relacionados permanecem. O servidor removeu a autorização. Quando a validação bem-sucedida em cache expira, em até 60 segundos, os tokens já emitidos falham na validação. O dosya também registra um evento de auditoria `mcp_grant_revoked` bem-sucedido nesse espaço de trabalho.

Não é possível desfazer a revogação da mesma autorização. Para restaurar o acesso, inicie um novo pedido de conexão no cliente de IA e confira a nova tela de consentimento. Na nova aprovação, você pode escolher outro acesso opcional, mas não recupera nem restringe dados já recebidos pela conexão antiga.

## Se a desconexão não for concluída

- **Disconnect failed · Not found** indica que a autorização não estava na lista do usuário atual. Ela pode ter sido removida ou a página estar desatualizada. Recarregue antes de agir em outra linha.
- **Could not disconnect right now. Try again in a moment.** aparece se a listagem ou revogação pelo provedor falhar. Trate a linha como ativa até uma nova tentativa funcionar e ela sumir.
- **Connected apps could not be loaded. Try again in a moment.** indica que o dosya não obteve a lista. Nesse caso, a mensagem de lista vazia fica oculta intencionalmente.
- **No AI apps are connected** só aparece após carregamento bem-sucedido sem autorizações. Também mostra o endereço MCP para conexão futura.
- Se o cliente antigo ainda ler logo após o aviso de sucesso, aguarde mais de 60 segundos e teste uma nova leitura. Acesso depois disso indica outra linha de conexão, chave de API separada, conteúdo de arquivo já em cache ou outra conta do dosya.

## Guias relacionados

- [Conecte um app de IA](/integrations/ai-app-connect)
- [Confira as sessões](/account/sessions)
