---
{
  "articleId": "hc-mobile-signout",
  "locale": "pt-br",
  "revision": 1,
  "title": "Saia da conta e limpe seus dados no celular",
  "summary": "Saia do dosya no celular, entenda a tentativa de revogação no servidor por até quatro segundos e a limpeza local e confira se a próxima conta começa sem dados da anterior.",
  "category": "account",
  "articleSlug": "mobile-signout",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14 com apps/mobile/app/(tabs)/settings.tsx, apps/mobile/src/auth/authStore.ts, apps/mobile/src/auth/api.ts, apps/mobile/src/auth/purge.ts, apps/mobile/app/_layout.tsx e testes de saída e limpeza. Nenhuma sessão em produção foi revogada.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions"
  ],
  "keywords": [
    "sair da conta no celular",
    "segurança da conta no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "a8b3b45a543ccea4b226d9bb104eb82c8ee7a6be9b4308ca0e2f82b76e9476b0"
}
---
**Sair** inicia uma sequência com prazo limitado antes de mostrar a tela sem conta conectada. Depois, agenda uma limpeza local ampla para que outra conta não herde dados em cache.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-signout-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-signout-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" alt="Sequência para sair no celular: cancelar push, tentar revogar no servidor com prazo máximo, remover tokens e limpar dados locais da conta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>A saída é concluída localmente mesmo se a rede não confirmar a revogação no servidor. <a class="workflow-map-full" href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-signout-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Conclua ou pare deliberadamente os envios ativos e anote as configurações de backup que precisará depois. Sair limpa os dados das transferências na fila e os que ficam salvos neste aparelho.
2. Abra **Ajustes** e confira o e-mail no cartão da conta.
3. Role até **Sair** e toque. A interface atual para celular não tem janela de confirmação.
4. Primeiro, o dosya dá até **3 segundos** para que as rotinas registradas para executar antes da saída cancelem o registro de push, enquanto o token de acesso ainda funciona.
5. Depois, envia o token de renovação mais recente salvo para `/api/auth/mobile/logout` e aguarda no máximo **4 segundos** pela revogação no servidor. Falta de conexão, tempo limite ou falha do servidor não mantêm a conta conectada no celular.
6. Confira se o app volta a **Você está de volta**, ou às boas-vindas exibidas uma vez por aparelho em uma instalação nova.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Tela de identidade do perfil do dosya para conferir a conta antes de encerrar sua sessão no celular." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Confira o e-mail da conta antes de Sign out iniciar uma limpeza local irreversível. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Tokens locais e respostas da API em cache são limpos antes de aparecer a tela sem conta conectada. Depois, a limpeza tenta parar áudio e backup, cancelar envios em segundo plano e limpar filas de envio, espaço de trabalho ativo, registro, histórico e configurações de backup, estado dos contatos, histórico CarPlay, sessão e cache descriptografado do Vault, dados de arquivos, caches de imagens, configuração inicial da conta e local vinculado no app Arquivos do iOS. Permanecem o tema, a preferência biométrica, os ajustes de apresentação do leitor e a dica **Anterior** do login, todos do aparelho.

Quando o servidor está acessível, sair revoga esta sessão no celular e a sessão derivada vinculada ao provedor do app Arquivos. Isso não exclui a conta dosya, espaços de trabalho, arquivos na nuvem, compartilhamentos ou sessões independentes de outros aparelhos.

## Resultado esperado

A tela de autenticação sem conta conectada substitui a interface da conta. O aparelho deixa de ter tokens locais utilizáveis da conta. Outra conta que entrar depois começa sem os dados do espaço de trabalho da conta anterior em cache.

## Solução de problemas

**O celular estava sem conexão.** A saída local ainda é concluída. A tentativa de revogação no servidor pode ter falhado. Quando estiver online, use a página web de gerenciamento de sessões se precisar revogá-las de forma centralizada.

**As preferências de backup sumiram após entrar de novo.** Essa é a limpeza local documentada. Escolha de novo destinos, pastas, regras de rede e permissão de fotos conforme necessário. Os backups já enviados à nuvem permanecem armazenados.

**O app parece desconectado após abrir com o armazenamento seguro bloqueado.** Uma inicialização em segundo plano pode falhar temporariamente ao ler o armazenamento seguro. Esse caminho não registra uma saída explícita nem limpa dados da conta. Desbloqueie ou reinicie o aparelho antes de presumir que a sessão foi revogada.

## Guias relacionados

- [Entre de novo após a limpeza local](/account/mobile-sign-in)
- [Confira as sessões ativas](/account/sessions)
