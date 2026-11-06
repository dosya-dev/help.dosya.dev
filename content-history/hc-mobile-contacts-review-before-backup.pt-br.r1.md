---
{
  "articleId": "hc-mobile-contacts-review-before-backup",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conferir os contatos antes do backup no celular",
  "summary": "Confira quais campos de contatos o dosya exporta, examine a agenda do celular primeiro e verifique o vCard na fila antes de tratá-lo como backup.",
  "category": "files",
  "articleSlug": "mobile-contacts-review-before-backup",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts e apps/mobile/src/viewer/stages/ContactsStage.tsx em 2026-10-14. Não foram acessados dados de contatos em produção.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "conferir contatos antes do backup no celular",
    "fluxos de trabalho avançados de contatos no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "7365dfaf745622db3f7c8a0457ef44ff0fd74b2d2afa9d68a1a76270922c727e"
}
---
O dosya não tem seletor de contatos nem lista para conferir contatos antes da exportação. **Fazer backup dos contatos** lê todos os contatos retornados pelo sistema. Confira a agenda do celular primeiro.

<figure class="help-screenshot"><a href="/screenshots/mobile-contacts-review-before-backup-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-contacts-review-before-backup-help-workflow-2026-10-14.webp" alt="Conferência antes do backup: campos aceitos, exportação de todos os contatos, contagem na fila e verificação do vCard na nuvem." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confira os registros do aparelho antes de ler todos os contatos. Depois, examine o vCard enviado em vez de tratar a contagem na fila como conclusão. <a href="/screenshots/mobile-contacts-review-before-backup-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Campos incluídos

O dosya solicita nome, primeiro nome, sobrenome, telefones e e-mails em páginas de 100 contatos. Se não houver nome de exibição, usa o nome e o sobrenome e, se eles faltarem, **Unnamed**. Números ou endereços vazios são ignorados. Rótulos em branco viram other.

O vCard não inclui conta de origem, identificadores, endereços, organizações, aniversários, notas, relações, fotos nem propriedades personalizadas. Não há seletor de contas nem caixa de seleção por contato.

## Passos

1. No app de contatos do celular, confira nomes representativos, telefones e e-mails necessários e duplicatas.
2. Corrija registros indesejados ou incompletos no aparelho antes de exportar todos os contatos que o app consegue ler.
3. Selecione o espaço de trabalho de destino no dosya, abra **Ajustes** → **Contatos** e conceda acesso.
4. Selecione **Fazer backup dos contatos**. **Fazendo backup de N contatos** informa quantos contatos foram serializados e colocados na fila, sem comprovar o envio.
5. Após a fila terminar, abra **Arquivos** → **Mobile Backup** → nome do aparelho → **Contacts**.
6. Abra o vCard datado. Para arquivos de até 5 MiB, o app no celular mostra até quatro nomes, **e mais N** e a contagem total.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="App dosya no celular usado para ler toda a agenda e depois conferir o vCard." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Use o app no celular tanto para ler a agenda quanto para conferir o arquivo de contatos resultante. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O vCard armazenado contém todos os contatos legíveis, limitados aos campos aceitos de nome, telefone e e-mail. A contagem na prévia e os contatos mostrados como exemplo correspondem à agenda desejada.

Só conferir não altera nada. Remover contatos de origem pode sincronizar essa remoção com o provedor. Use as ferramentas de recuperação dele quando necessário.

## Solução de problemas

- **Não aparece uma tela de seleção.** O fluxo de trabalho atual exporta toda a agenda legível.
- **A contagem está alta demais.** Confira as contas vinculadas e as duplicatas no celular.
- **Falta um campo.** Confirme que é um valor aceito de nome, telefone ou e-mail.
- **Nenhum arquivo chega.** Confira a permissão de envio, a cota, a pasta e os erros da fila.

## Guias relacionados

- [Fazer backup dos contatos](/files/contacts-backup)
- [Restaurar contatos](/files/contacts-restore)
