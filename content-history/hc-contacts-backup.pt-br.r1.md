---
{
  "articleId": "hc-contacts-backup",
  "locale": "pt-br",
  "revision": 1,
  "title": "Fazer backup dos contatos do celular",
  "summary": "Exporte todos os contatos que o celular permite ler para um vCard datado, acompanhe o envio na fila e confira o arquivo na nuvem em vez de confiar na contagem inicial.",
  "category": "files",
  "articleSlug": "contacts-backup",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/backupContacts.ts, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts e apps/mobile/src/backup/folders.ts em 2026-10-14. Não foram iniciados envios em produção.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "backup de contatos",
    "backup de contatos no celular",
    "ajuda do dosya",
    "transferência de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "dd63a614a6c971224154459beb02c19e81acf191213404b53ad967847941aafd"
}
---
O backup de contatos no celular cria um vCard na nuvem com toda a agenda que o app consegue ler. É uma cópia instantânea manual, sem sincronização contínua.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-backup-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-backup-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" alt="Backup de contatos do celular: permissão, leitura paginada, criação do vCard, entrada na fila e conferência na nuvem." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Acompanhe a leitura da agenda até um vCard datado e diferencie a entrada na fila da gravação concluída no armazenamento na nuvem. <a class="workflow-map-full" href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-backup-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes do backup

Selecione o espaço de trabalho primeiro. Sua função precisa permitir a criação de pastas ausentes e o envio de arquivos. O destino é **Mobile Backup** → nome do aparelho → **Contacts**. O dosya reutiliza pastas com o nome exato.

São lidos 100 contatos por página, mantendo nomes, telefones e e-mails não vazios. A saída é vCard 3.0, com tipo MIME text/vcard. Fotos e outros campos são omitidos.

## Passos

1. Confira a agenda, pois não há seleção por contato.
2. Abra **Ajustes** → **Contatos** e conceda acesso.
3. Selecione **Fazer backup dos contatos** uma vez. O rótulo muda para **Fazendo backup…**.
4. Observe **Fazendo backup de N contatos**. O nome é contacts-YYYY-MM-DD.vcf, com a data local.
5. Acompanhe a fila de envios. **Last backup** é registrado logo após a entrada na fila, antes do sucesso no servidor.
6. Confira o arquivo na pasta **Contacts** do aparelho. Outro backup no mesmo dia usa o mesmo nome e pode criar mais uma versão de um arquivo existente, visível e desbloqueado.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Cartões do dosya para celular que identificam o app instalado que lê contatos e coloca seu vCard na fila para a nuvem." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>O app no celular lê os contatos. Arquivos e o estado do envio confirmam que a exportação chegou ao armazenamento na nuvem. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Um vCard entra na fila do espaço de trabalho ativo e aparece na pasta desse aparelho após a conclusão. A agenda de origem permanece intacta.

A exportação contém dados pessoais legíveis. A lixeira retém os bytes armazenados até a exclusão permanente, conforme as regras do espaço de trabalho.

## Solução de problemas

- **As ações estão desativadas.** Conceda a permissão de contatos do sistema.
- **A criação da pasta falha.** Confira a função e a visibilidade de **Mobile Backup**.
- **Erros no envio.** Resolva o problema de política, cota, bloqueio, colisão ou rede indicado na mensagem.
- **O último backup mudou, mas não há arquivo.** Essa data e hora só provam a entrada na fila. Confira o estado da fila e o histórico do arquivo.

## Guias relacionados

- [Permissões no celular](/account/mobile-permissions)
- [Configurações de backup no celular](/files/mobile-backup-settings)
