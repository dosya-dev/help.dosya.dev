---
{
  "articleId": "hc-mobile-switch-account",
  "locale": "pt-br",
  "revision": 1,
  "title": "Troque de conta no app para celular",
  "summary": "Saia da conta atual do dosya, limpe os dados dela só neste aparelho, entre na segunda conta e confira os espaços de trabalho antes de retomar o backup.",
  "category": "account",
  "articleSlug": "mobile-switch-account",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado no código local em 2026-10-14 com apps/mobile/app/(tabs)/settings.tsx, apps/mobile/src/auth/authStore.ts, apps/mobile/src/auth/purge.ts, apps/mobile/src/auth/sessionDrop.ts, apps/mobile/app/_layout.tsx e testes de troca de conta. Não houve troca em aparelho físico, revogação de tokens em produção nem uso de conta real na nuvem.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions",
    "hc-mobile-backup-setup"
  ],
  "keywords": [
    "trocar conta do dosya no celular",
    "sair do app de armazenamento na nuvem",
    "mudar login no celular",
    "separar contas de backup",
    "cache da conta dosya"
  ],
  "sourceRevision": 6,
  "sourceHash": "cd26b96935b07efbd1e0067a7e2e35402d5c12e602e00b0b2dfa52a43f555042"
}
---
O app para celular não mantém uma lista visível de várias contas conectadas. Para trocar, use **Sair** na conta atual e autentique-se na outra. Essa separação impede que uma conta herde os arquivos em cache, o espaço de trabalho ativo ou o registro de backup de fotos da outra.

Aguarde os envios importantes antes de começar. Sair da conta apaga as tarefas pendentes no aparelho mesmo sem acesso ao endpoint de logout. Os arquivos já enviados à nuvem ficam na conta e no espaço de trabalho originais.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-switch-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-switch-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-switch-account-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-switch-account-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-switch-account-workflow-map-2026-10-14.webp" alt="Fluxo de troca de conta: concluir envios, sair da conta, entrar na segunda e confirmar o espaço de trabalho." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Conclua as tarefas locais, saia da conta e confirme a segunda conta antes de ativar o backup dela. <a class="workflow-map-full" href="/screenshots/mobile-switch-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-switch-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-switch-account-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Abra **Backup** e a fila de envios na primeira conta. Aguarde as transferências necessárias terminarem. A limpeza descarta os itens na fila e os preparados para envio.
- Confira os arquivos importantes da primeira conta em outro cliente do dosya se este celular tiver os únicos originais locais.
- Tenha a senha ou o acesso ao provedor da segunda conta e o método de verificação em duas etapas exigido.
- Anote os espaços de trabalho e destinos de backup de cada conta. Nomes parecidos não significam que esses locais usem o mesmo armazenamento.

## Passos

1. Selecione **Ajustes** e leia o nome e o e-mail no cartão da conta.
2. Confira se **Backup** está ocioso e se não há envio manual na fila ou em andamento.
3. Volte a **Ajustes** e toque em **Sair**.
4. O dosya tenta cancelar o registro deste celular no push e pede ao servidor que revogue a sessão de renovação atual e a sessão vinculada do app Arquivos do iOS. A requisição de logout espera até quatro segundos. A saída local continua sem internet ou se a requisição falhar.
5. Em **Você está de volta**, informe a segunda conta em **E-mail** e **Senha** ou escolha seu provedor Google, GitHub ou Apple. Conclua **Verificação em duas etapas** se aparecer.
6. Abra **Ajustes** e confira o nome e o e-mail da segunda conta antes de entrar em uma pasta ou iniciar backup.
7. Selecione **Arquivos**, escolha o espaço de trabalho desejado no cabeçalho e abra um item conhecido da segunda conta.
8. Acesse **Ajustes → Backup**. Configure de novo os destinos e as opções deste aparelho para a segunda conta. Sair restaura os padrões do backup de fotos.
9. Faça um pequeno backup de teste e confirme a cópia na nuvem no espaço de trabalho escolhido da segunda conta.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Perfil para conferir o e-mail após trocar a conta conectada no app do dosya para celular." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>O e-mail do perfil é a conferência mais clara antes de fazer envios ou compartilhamentos pela segunda conta. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O cartão da conta, a lista de espaços de trabalho e as telas de arquivos pertencem à segunda conta. A credencial da primeira conta no celular é revogada quando o servidor recebe o logout. Seus dados locais em cache somem do celular. Os arquivos já armazenados nas duas contas permanecem iguais.

## Dados removidos deste celular

Sair interrompe reprodução e backup, cancela tarefas compatíveis em segundo plano e limpa a fila de envios, registros e histórico do backup, configurações de backup, espaço de trabalho ativo, estado do backup de contatos, registro de notificações, respostas salvas da API, miniaturas em cache, dados dos arquivos baixados, itens recentes do CarPlay, desbloqueio do Vault e registro inicial da primeira conta. Cada etapa de limpeza é tentada separadamente: uma falha não pode manter a conta conectada.

As preferências do aparelho ficam: **Desbloquear com biometria**, a indicação do último método de login, o tema e a apresentação dos arquivos. Como o bloqueio biométrico permanece, pode proteger a próxima conta de imediato.

## Limites importantes

- Sair não exige função nem plano específico. O vínculo como membro e as permissões são avaliados novamente quando a segunda conta abre um espaço de trabalho.
- Sair não é excluir a conta. Não apaga arquivos no servidor, espaços de trabalho nem registros de cobrança.
- Se a revogação pela rede falhar, a credencial antiga pode continuar válida no servidor até ser revogada ou expirar por outro controle, mesmo sem os tokens locais. Use **Sessões** em outro cliente conectado se perdeu o aparelho ou saiu sem internet.
- Trocar só o espaço de trabalho ativo não muda o e-mail da conta. Use o cabeçalho de espaços de trabalho para trocar de projeto e este fluxo de saída para trocar de identidade.

## Solução de problemas

**A primeira conta ainda aparece após tocar em Sair.** Aguarde a mudança de tela e reabra o dosya. Se o processo foi interrompido, use **Ajustes → Sair** de novo e consulte **Sessões** em outro cliente.

**Arquivos está vazio na segunda conta.** Confira o e-mail da conta e mude o espaço de trabalho ativo. Uma conta válida pode não ser membro do espaço de trabalho esperado.

**As configurações anteriores de backup sumiram.** Essa restauração dos padrões serve para separar as contas. Reconfigure destinos, tipos de mídia, data, tamanho, Wi-Fi e regras de carregamento para a nova conta.

**O bloqueio biométrico continua ativado.** A preferência pertence à instalação, não a uma conta. Desative **Ajustes → Segurança → Desbloquear com biometria** se isso não for adequado para o novo usuário.

## Guias relacionados

- [Entre no dosya pelo celular](/account/mobile-sign-in)
- [Confira e revogue sessões](/account/sessions)
- [Configure o backup de fotos no celular](/files/mobile-photo-backup)
