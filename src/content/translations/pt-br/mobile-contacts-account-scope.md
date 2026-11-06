---
{
  "articleId": "hc-mobile-contacts-account-scope",
  "locale": "pt-br",
  "revision": 1,
  "title": "Fazer backup de uma só conta de contatos no celular",
  "summary": "Entenda quais contatos entram no backup do dosya no celular, por que não há seletor de contas e como conferir a contagem exportada antes de confiar no VCF.",
  "category": "files",
  "articleSlug": "mobile-contacts-account-scope",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/backupContacts.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "contas incluídas nos contatos do celular",
    "fluxos de trabalho avançados de contatos no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "8ad6494159c4558112e4850d98bf12cbfdab981a6353ef3c662c79b5050a5069"
}
---
O dosya não tem um seletor para escolher contas de origem do aparelho, do Google, do iCloud ou de outro tipo. **Fazer backup dos contatos** lê todos os contatos que a API de contatos do sistema operacional retorna ao dosya com a permissão concedida.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" alt="Fluxo dos contatos com a permissão Contacts, a ausência de seletor de contas, Back up contacts now, a contagem informada e o espaço de trabalho ativo de destino." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho dos contatos incluídos: conceda acesso aos contatos, confirme o espaço de trabalho ativo, observe que não há seletor de conta de origem, faça backup de cada contato retornado e confira a contagem. <a class="workflow-map-full" href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Se o app de contatos do celular reúne várias contas, o VCF pode conter registros de todas elas. Rótulos e identificadores das contas não entram no modelo normalizado de contatos do dosya.

## Passos

1. Abra **Ajustes**, escolha **Contatos** e leia a explicação da permissão antes de tocar em **Permitir acesso aos contatos**.
2. Se o acesso foi recusado, ative a permissão de contatos nas configurações do sistema do celular e volte ao dosya.
3. Use o seletor de espaço de trabalho antes do backup. A tela grava um VCF no espaço ativo.
4. Confira as origens de contatos visíveis no celular fora do dosya, pois essa tela não tem filtro por conta de origem.
5. Toque em **Fazer backup dos contatos** uma vez e aguarde **Fazendo backup de _N_ contatos**.
6. Abra a pasta de backup **Contacts** no espaço de trabalho ativo e confira o novo arquivo `contacts-YYYY-MM-DD.vcf` antes de tratá-lo como backup com o escopo desejado.

### O que exatamente é exportado

O dosya solicita contatos em páginas de 100 até o sistema informar que não há mais. De cada contato retornado, mantém o nome de exibição, nome e sobrenome quando fornecidos, telefones não vazios e e-mails não vazios. Rótulos de telefone ou e-mail ausentes viram `other`. Um contato sem nome utilizável recebe o nome **Unnamed**.

O arquivo é vCard 3.0. Esse backup não inclui campos fora desse conjunto normalizado, como a conta original à qual o contato pertence. A contagem de sucesso é o número de contatos lidos. Ela não prova que vieram de uma só conta.

### Se o backup precisar ser de uma só conta

Use as ferramentas de visibilidade ou exportação das contas de contatos do celular para formar o conjunto de origem desejado antes de iniciar o dosya. Depois, confira o VCF gerado. O dosya não permite selecionar nem salvar a escolha de uma conta da agenda. Evite desativar ou excluir contas de contatos só para alterar um backup, a menos que entenda a sincronização do celular.

## Resultado esperado

Um VCF datado entra na fila do espaço de trabalho ativo, e o aviso informa quantos contatos do sistema foram incluídos. O resultado é um backup de todos os contatos visíveis. Ele não se restringe a uma conta Google, iCloud, Exchange ou do aparelho.

## Guias relacionados

- [Fazer backup dos contatos](/files/contacts-backup)
- [Restaurar contatos](/files/contacts-restore)
