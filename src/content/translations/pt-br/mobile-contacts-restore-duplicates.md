---
{
  "articleId": "hc-mobile-contacts-restore-duplicates",
  "locale": "pt-br",
  "revision": 1,
  "title": "Evitar contatos duplicados na restauração",
  "summary": "Confira o VCF e o celular antes de restaurar para evitar duplicatas acidentais. O dosya adiciona todos os cartões, sem prévia, mesclagem nem eliminação de duplicatas.",
  "category": "files",
  "articleSlug": "mobile-contacts-restore-duplicates",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/restoreContacts.ts, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "contatos duplicados na restauração no celular",
    "fluxos de trabalho avançados de contatos no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "14b61fe210632caad131cb846197a3d37d406e2a60cf03192d973392bbc24c7f"
}
---
A restauração de contatos do dosya não tem prévia de duplicatas, regra de correspondência, opção de mesclar nem controle para ignorar os existentes. Ela lê cada cartão do VCF e chama a API do sistema para adicionar cada contato.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho para evitar duplicatas: inspeção antes de restaurar, aviso de que contatos existentes não são mesclados, uma ação de restauração, contagens do resultado e limpeza no celular." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho para evitar duplicatas: confira o VCF e a agenda atual primeiro, restaure uma vez, leia as contagens exatas e faça a limpeza no app de contatos, pois o dosya não elimina duplicatas. <a class="workflow-map-full" href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Restaurar o mesmo arquivo duas vezes pode criar uma segunda cópia de cada contato. Numa restauração parcial, alguns contatos podem ser adicionados e outros falhar. Repetir o arquivo inteiro de imediato pode duplicar os que foram adicionados com sucesso.

## Passos

1. Abra o VCF no dosya e use **Ver _N_ contatos** para conferir a contagem, os nomes, telefones e e-mails.
2. Antes de começar, compare vários registros fáceis de distinguir com os do app de contatos do celular.
3. Confirme o espaço de trabalho ativo e o VCF desejado. Caso contrário, a tela Contatos escolhe o backup mais recente automaticamente.
4. Toque em **Restaurar do último backup** ou **Mais** → **Restaurar no celular** uma só vez.
5. Anote o resultado exato **_N_ contatos adicionados, _M_ falharam** antes de decidir se é seguro fazer algo mais.
6. Use as ferramentas de duplicatas do app de contatos do celular para conferir e mesclar as adições. O dosya não pode desfazer nem mesclar o lote.

### O que acontece numa falha parcial

Os contatos são processados em sequência. Cada adição bem-sucedida permanece no celular. Uma falha de adição aumenta a contagem de falhas, e o processamento segue para o próximo cartão. Não há transação nem reversão automática.

Antes de repetir, identifique quais registros apareceram no app de contatos e quais não. Se a causa foi uma permissão recusada, ative o acesso aos contatos primeiro. Repetir a restauração sem conferir os registros já adicionados pode multiplicá-los.

### Limites da comparação

O caminho de backup armazena nomes, telefones, e-mails e rótulos. Ele não inclui um ID duradouro de contato do dosya que prove que dois cartões são da mesma pessoa. Por isso, não é seguro mesclar automaticamente nomes semelhantes com telefones diferentes.

## Resultado esperado

Cada cartão legível que o dosya consegue adicionar vira um novo contato no celular, e o aviso informa sucessos e falhas. Os contatos existentes ficam intactos, mas pode haver duplicatas. Confira ou mescle essas duplicatas com as ferramentas de contatos do celular.

## Guias relacionados

- [Fazer backup dos contatos](/files/contacts-backup)
- [Restaurar contatos](/files/contacts-restore)
