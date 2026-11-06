---
{
  "articleId": "hc-contacts-permission-troubleshoot",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolver problemas de permissão dos contatos no celular",
  "summary": "Recupere o acesso do dosya aos contatos, entenda quando a solicitação aparece e reative o backup ou a restauração sem expor a agenda de surpresa.",
  "category": "files",
  "articleSlug": "contacts-permission-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/mobile/app/contacts.tsx, apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/contacts/contactsSource.ts, restoreContacts.ts e seus testes em 2026-10-14. As solicitações de permissão em aparelhos de produção não foram testadas.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "resolver permissão dos contatos",
    "backup de contatos no celular",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "5fde51e8320955319727c5ed9d93b06e55ae2bce3b4b9c7970da6a081b0def15"
}
---
O dosya pode pedir acesso à agenda pela tela **Contatos** no celular ou ao restaurar no aparelho os contatos de um vCard aberto. A permissão do celular e as regras do espaço de trabalho na nuvem são verificações separadas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" alt="Recuperação da permissão dos contatos, da explicação no dosya às configurações do aparelho e aos controles de backup ativos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Acompanhe o estado da permissão desde o dosya até a decisão do sistema operacional. Depois, volte e confirme que as duas ações de contatos estão ativas. <a class="workflow-map-full" href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Como a permissão funciona

Antes de o acesso ser concedido, a tela **Contatos** explica que a agenda vira um .vcf no espaço de trabalho e informa: **O acesso só ocorre quando você toca em Permitir**. Abrir essa tela confere o estado sem pedir permissão. **Fazer backup dos contatos** e **Restaurar do último backup** ficam desativados até que haja acesso aos contatos e um espaço de trabalho ativo.

Na tela **Contatos**, **Permitir acesso aos contatos** é o único controle que pode abrir a solicitação de permissão antes de ativar qualquer uma das ações. O rótulo passa a **Solicitando…**, e um segundo toque simultâneo é ignorado. Após a recusa, o botão desaparece e o dosya informa: **O acesso aos contatos foi recusado. Ative-o nas configurações do dispositivo e volte aqui.**

Há outro caminho para solicitar a permissão fora dessa tela: abra um arquivo `.vcf` em **Arquivos**, abra suas ações e escolha **Restaurar no celular**. A restauração pede permissão de contatos antes de adicionar qualquer registro. Se o acesso for recusado, o aviso mostra **A permissão para contatos foi negada**, e nenhum contato é adicionado.

## Passos

1. Abra **Ajustes** → **Contatos** no celular.
2. Selecione **Permitir acesso aos contatos** uma vez e aceite a solicitação do sistema.
3. Se já houve recusa, ative o acesso aos contatos para o dosya nas configurações do aparelho.
4. Volte ao dosya. A tela confere a permissão de novo sempre que você volta a ela.
5. Confirme que há um espaço de trabalho ativo e inicie o backup ou a restauração. As duas ações da tela **Contatos** exigem esse espaço e a permissão de contatos concedida. Uma recusa de permissão em uma etapa interna mostra **A permissão para contatos foi negada**.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Cartões de disponibilidade do dosya no celular confirmam que a permissão dos contatos pertence ao app instalado no aparelho." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>O app instalado e as configurações de privacidade do celular cuidam do acesso aos contatos, em vez do site de ajuda no navegador. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A explicação desaparece quando o sistema informa que o acesso foi concedido. Com um espaço de trabalho ativo, as duas ações da tela **Contatos** ficam ativas. A operação na nuvem ainda pode ser recusada nas verificações de função, bloqueio, pasta, cota e rede.

Revogar a permissão depois impede novas leituras da agenda e restaurações. Isso não exclui vCards já na nuvem, contatos já adicionados ao celular nem cópias compartilhadas por Arquivos.

## Solução de problemas

- **A solicitação não reaparece.** Ative o acesso nas configurações do aparelho e reabra Contatos.
- **Os botões continuam desativados.** Selecione um espaço de trabalho ativo. Saia da tela e volte para que a permissão seja verificada novamente.
- **O backup ainda falha.** Confirme as permissões para criar pastas e enviar arquivos e confira o armazenamento.
- **A restauração do último backup falha.** Verifique se ele está acessível e se há acesso para baixar.

## Guias relacionados

- [Permissões no celular](/account/mobile-permissions)
- [Configurações de backup no celular](/files/mobile-backup-settings)
