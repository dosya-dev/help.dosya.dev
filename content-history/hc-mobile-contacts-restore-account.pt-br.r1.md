---
{
  "articleId": "hc-mobile-contacts-restore-account",
  "locale": "pt-br",
  "revision": 1,
  "title": "Restaurar contatos na conta certa do celular",
  "summary": "Restaure o VCF mais recente do espaço de trabalho no celular, entenda a ausência de seletor de contas e confira adições e falhas no app de contatos do aparelho.",
  "category": "files",
  "articleSlug": "mobile-contacts-restore-account",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/restoreContacts.ts, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "conta de restauração dos contatos no celular",
    "fluxos de trabalho avançados de contatos no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "1f3df700e3063232aa4d957d46a39f72e432f56c429287a3f8df9be699866050"
}
---
**Restaurar do último backup** adiciona contatos pela API de contatos do sistema operacional. O dosya não mostra seletor de conta de destino nem fornece um identificador de conta Google, iCloud, Exchange ou do aparelho ao criar cada registro de contato.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" alt="Fluxo de restauração com o espaço de trabalho ativo, Restore from latest backup, ausência de seletor de conta de destino, contagens de adições e falhas e conferência em Contacts." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho da restauração de contatos: confirme o espaço de trabalho, restaure o VCF mais recente, reconheça que o dosya não escolhe a conta, leia as contagens do resultado e confira no app do celular. <a class="workflow-map-full" href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

O celular decide onde criar os novos contatos conforme as configurações de contatos e o comportamento da plataforma. Defina a conta de contatos preferida ou padrão no sistema antes de restaurar, se a conta de destino for importante.

## Passos

1. Nas configurações de contatos do celular, confira a conta padrão usada para criar contatos.
2. Abra **Ajustes** no dosya, selecione **Contatos** e conceda a permissão de contatos.
3. Confirme o espaço de trabalho ativo. **Restaurar do último backup** busca na pasta **Contacts** desse espaço.
4. Toque em **Restaurar do último backup** uma vez e mantenha o app ativo enquanto os contatos são adicionados em sequência.
5. Leia **_N_ contatos adicionados** ou **_N_ contatos adicionados, _M_ falharam**. A falha num cartão não interrompe os seguintes.
6. Abra o app de contatos do celular e confira a conta de destino e vários nomes, telefones e e-mails restaurados.

### Qual backup é escolhido

O dosya lista até 500 arquivos na pasta **Contacts**, filtra nomes terminados em `.vcf` e escolhe o arquivo com o valor `created_at` mais recente. Esse botão não mostra prévia nem permite escolher um arquivo anterior. Para restaurar um VCF específico, abra-o no dosya e use **Mais** → **Restaurar no celular**.

### O que a restauração cria

O leitor simples de backup restaura o nome de exibição, o nome e o sobrenome, os telefones, os e-mails e seus rótulos. Cada registro é adicionado como contato do tipo pessoa. O processo só adiciona registros e não tem reversão. Para remover um resultado indesejado, use o app de contatos.

Se a permissão for recusada, o dosya informa **A permissão para contatos foi negada**. Se faltar a pasta **Contacts** ou o VCF, informa **Sem backup de contatos**. Uma execução parcial conta as falhas de adição, sem desfazer os contatos já adicionados.

## Resultado esperado

Os contatos que podem ser lidos do VCF selecionado são adicionados ao celular, com contagens exatas de adições e falhas. A conta de destino segue o comportamento de criação de contatos do sistema operacional, pois o dosya não tem seletor de conta para restauração.

## Guias relacionados

- [Fazer backup dos contatos](/files/contacts-backup)
- [Restaurar contatos](/files/contacts-restore)
