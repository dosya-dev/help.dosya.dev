---
{
  "articleId": "hc-appearance-theme",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolher a aparência clara ou escura",
  "summary": "Alterne entre Claro, Escuro e Sistema, escolha entre oito temas de cores, confira a sincronização da conta e resolva falhas ao salvar a aparência neste dispositivo.",
  "category": "account",
  "articleSlug": "appearance",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado em 2026-10-14: apps/web/src/pages/profile/appearance.tsx, apps/web/src/components/layout/profile-menu.tsx, apps/web/src/lib/theme.ts, apps/web/src/lib/themes.ts, apps/web/src/lib/boot.ts, apps/api/src/lib/appearance.ts e apps/api/src/pages/api/me/appearance.ts. Nenhum perfil de produção foi atualizado. A inspeção não aplicou tema persistente ao usuário.",
  "related": [
    "hc-profile-settings",
    "hc-navigate-web-app"
  ],
  "keywords": [
    "tema claro",
    "tema escuro",
    "aparência",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "02e9a1696c0575d9234a1a7d2e0e16301655c9377a75f127423468c4b909469a"
}
---
A aparência é uma preferência da conta com duas partes: **Tema** de cores e **Modo**. O modo pode ser **Claro**, **Escuro** ou **Sistema**. Sistema segue a configuração clara ou escura do dispositivo. A seleção muda a interface do dosya, nunca o conteúdo dos arquivos, o estilo dos links compartilhados ou a visualização do destinatário.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/appearance-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/appearance-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/appearance-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho de aparência com modo, tema de cores, prévia imediata, salvamento na conta e verificação após recarregar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Escolha o modo e a paleta separadamente. Depois, recarregue para distinguir a escolha salva na conta de uma prévia local. <a class="workflow-map-full" href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/appearance-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Opções disponíveis

A página completa de **Aparência** oferece oito temas: **Padrão**, **Mono**, **Claude**, **Âmbar**, **Oceano**, **Chiclete**, **Vercel** e **Neobrutalismo**. Todos funcionam nos três modos. Uma preferência nova ou inválida usa o tema **Padrão** e o modo **Sistema**.

O menu da foto de perfil tem uma linha compacta de **Aparência** com apenas as opções **Modo claro** e **Modo escuro**. Ao usá-las, o menu continua aberto e o tema de cores selecionado é preservado. Abra a página de Aparência pelo link para escolher **Sistema** ou outra paleta.

## Passos

1. Abra o menu da conta e escolha **Aparência**, ou acesse `/profile/appearance` diretamente.
2. Em **Modo**, selecione **Claro**, **Escuro** ou **Sistema**.
3. Em **Tema**, escolha uma das oito amostras de cor identificadas por nome.
4. Confira a navegação, a área de arquivos, um formulário de configurações, os indicadores de foco, as cores de status e as prévias de código ou documento que você usa.
5. Recarregue a página. O modo e o tema aplicados devem ser recuperados do perfil da conta.
6. Entre por outro navegador ou dispositivo compatível e confirme que a preferência da conta também é aplicada lá.

A página mostra cada mudança na hora, grava no armazenamento local e envia o par completo de tema e modo à API da conta. Não exige plano nem permissão no espaço de trabalho. Todas as escolhas são reversíveis e não alteram os arquivos armazenados.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Painel do perfil para confirmar quem receberá a preferência de aparência salva do dosya." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A paleta e o modo salvos acompanham a identidade deste usuário quando outra sessão carrega o perfil da conta. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Salvamento, animação e recuperação

Na página completa de Aparência, se o salvamento for recusado, o modo e a paleta anteriores voltam e aparece **Erro ao salvar**, seguido do erro do servidor ou de “Não foi possível salvar seu tema”. Conecte-se novamente, faça uma seleção e recarregue antes de testar outro dispositivo.

O controle claro/escuro do menu da foto de perfil aplica a mudança localmente na hora e inicia o salvamento na conta em segundo plano. Como o atalho não exibe o resultado, recarregar é a verificação decisiva de que a mudança foi salva.

Navegadores compatíveis animam a troca de tema iniciada por você com uma breve varredura visual. O dosya pula a transição se o dispositivo informar **prefers-reduced-motion: reduce** ou se o navegador não tiver a View Transitions API. O modo Sistema acompanha as mudanças do esquema de cores do sistema operacional com o app aberto.

Se uma paleta dificultar a leitura de um controle, mude para **Padrão** e para o modo mais legível no ambiente. Mudar a aparência não altera permissões, armazenamento, envios, links nem a entrega de notificações.

## Resultado esperado

A paleta e o modo escolhidos são aplicados na hora, permanecem após recarregar se o salvamento funcionar e são aplicados em outra sessão compatível da mesma conta. Sistema muda com o esquema de cores do dispositivo. Claro e Escuro, quando escolhidos explicitamente, ficam fixos.

## Guias relacionados

- [Atualizar configurações do perfil](/account/profile-settings)
- [Navegar pelo app web](/account/navigate-web-app)
