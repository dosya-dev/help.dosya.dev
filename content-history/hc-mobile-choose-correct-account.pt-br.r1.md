---
{
  "articleId": "hc-mobile-choose-correct-account",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolha a conta correta no celular",
  "summary": "Confira o e-mail conectado e o espaço de trabalho ativo no celular. Troque de conta com segurança, sem levar arquivos em cache, estado do backup ou direcionamento de notificações push.",
  "category": "account",
  "articleSlug": "mobile-choose-correct-account",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com apps/mobile/app/(tabs)/settings.tsx, apps/mobile/app/profile.tsx, apps/mobile/src/files/WorkspaceSwitcher.tsx, apps/mobile/src/auth/authStore.ts, apps/mobile/src/auth/purge.ts e testes do armazenamento de espaços de trabalho. Nenhuma troca real de conta foi feita.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "escolher a conta correta no celular",
    "configuração e permissões no celular",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "6105c55d4f89082379e031b5d2d004571e12cfbaa7b72085b94f40d9203ea026"
}
---
O dosya para celular mantém uma conta conectada por vez. Confira o cartão da conta e o espaço de trabalho antes de enviar arquivos, abrir uma notificação privada ou configurar o backup.

<figure class="help-screenshot"><a href="/screenshots/mobile-choose-correct-account-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-choose-correct-account-help-workflow-2026-10-14.webp" alt="Conferência de conta pelo e-mail em Settings, seleção do espaço de trabalho e novo login quando a identidade está errada." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confira a identidade antes de escolher o espaço de trabalho que receberá os envios e a atividade de backup. <a href="/screenshots/mobile-choose-correct-account-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Ajustes**. O cartão no topo mostra o nome e o e-mail atuais. Toque nele para abrir **Perfil** da mesma identidade.
2. Em **Espaço**, escolha **Meus espaços**. A tela só permite consulta e lista cada espaço, a função de **Proprietário**, **Administrador**, **Membro** ou **Leitor** e quando a conta entrou.
3. Volte a uma aba e confira o nome do espaço de trabalho no cabeçalho. Toque nele para abrir **Seus espaços** e escolher o espaço desejado. A seleção fica armazenada com segurança para as próximas aberturas.
4. Se o e-mail estiver errado, volte a **Ajustes** e escolha **Sair**. Não há seletor que troque de identidade sem sair da sessão.
5. Em **Você está de volta**, escolha **Continuar com Google**, **Entrar com Apple**, **Continuar com GitHub** ou preencha **E-mail** e **Senha** com os dados corretos. A marca **Anterior** indica o método que funcionou antes neste aparelho. Ela não comprova qual conta do provedor será escolhida.
6. Após autenticar e concluir a verificação em duas etapas, se houver, confira de novo o cartão da conta e a lista de espaços antes de retomar o backup ou abrir arquivos.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Referência de disponibilidade do dosya para celular com conferência da conta e do espaço de trabalho." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Instale pela página oficial mantida do app para celular antes de conferir a identidade conectada. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Trocar de espaço de trabalho e trocar de conta têm efeitos diferentes. A troca de espaço mantém a sessão e mostra **Trocando de espaço** por dois segundos. Entrar em outra conta limpa imediatamente o cache de consultas da anterior. Depois, remove os seguintes dados e vínculos da conta anterior: espaço ativo, fila de envios, histórico e configurações de backup, estado dos contatos, histórico de áudio, sessão do Vault, dados em cache e vínculo com o provedor do app Arquivos do iOS.

## Resultado esperado

O e-mail em **Ajustes**, os itens de **Meus espaços** e o espaço de trabalho no cabeçalho pertencem à identidade desejada. Os novos envios e as notificações de toda a conta passam a usar essa sessão.

## Solução de problemas

**O provedor escolheu a identidade errada.** Saia, abra o mesmo provedor de novo e use o seletor de contas dele. O dosya não consegue mudar a seleção de Google, Apple ou GitHub pela própria interface.

**Falta um espaço de trabalho.** Confira primeiro o e-mail da conta conectada. Atualize **Meus espaços**. **Espaços não carregados.** com **Repetir** indica falha ao carregar. Já **Sem espaços** significa que a API não retornou nenhum espaço.

**Conteúdo antigo aparece brevemente após trocar de conta.** Pare de usar a tela e reinicie o app. A implementação limpa as respostas da memória antes de disponibilizar a nova sessão. Depois, tenta remover os dados persistentes da conta, mesmo que alguma etapa falhe.

## Guias relacionados

- [Instale o app para celular verificado](/account/mobile-install)
- [Confira as permissões após trocar de conta](/account/mobile-permissions)
