---
{
  "articleId": "hc-mobile-contacts-export-vcard",
  "locale": "pt-br",
  "revision": 1,
  "title": "Exportar o backup de contatos como vCard no celular",
  "summary": "Crie o VCF de backup dos contatos no celular, identifique o nome e o conteúdo exatos e confira a cópia na fila para a nuvem antes de usar em transferências ou restaurações.",
  "category": "files",
  "articleSlug": "mobile-contacts-export-vcard",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/backupContacts.ts, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts, apps/mobile/src/backup/folders.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "exportar contatos vCard no celular",
    "fluxos de trabalho avançados de contatos no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "c0bd8f413992a8771dd5f91012dee80f6c6982fb29d9afd1246b07795f2b7bc3"
}
---
A tela Contatos exporta a agenda do celular num só arquivo vCard 3.0 e o coloca na fila de envios. Não há botão **Export vCard** separado nem seletor de destino local nessa tela.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" alt="Fluxo vCard no celular com a permissão Contacts, Back up contacts now, criação de contacts-YYYY-MM-DD.vcf, envio na fila e conferência na nuvem no espaço de trabalho ativo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho vCard no celular: conceda acesso aos contatos, confirme o espaço de trabalho ativo, crie o VCF datado com **Back up contacts now**, aguarde o envio e confira o arquivo na nuvem. <a class="workflow-map-full" href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

O nome gerado é `contacts-YYYY-MM-DD.vcf`, com a data do calendário local do celular. Repetir a ação no mesmo dia cria outro item de envio com o mesmo nome de arquivo. O serviço de envio cuida do versionamento na nuvem ou do comportamento em caso de colisão.

## Passos

1. Abra **Ajustes** e selecione **Contatos** no espaço de trabalho ativo.
2. Toque em **Permitir acesso aos contatos** se a explicação aparecer. Após uma recusa, conceda a permissão nas configurações do sistema e volte.
3. Confira o nome do espaço de trabalho antes de exportar, pois o destino do backup é o espaço ativo.
4. Toque em **Fazer backup dos contatos** e observe a mensagem **Fazendo backup de _N_ contatos**.
5. Acompanhe o painel de envios até o envio do VCF terminar. Não trate o aviso de entrada na fila como conclusão do envio.
6. Em **Arquivos** na nuvem, abra a pasta de backup **Contacts** e confirme que o VCF datado existe e mostra os cartões de contato esperados.

### Dados e momento do registro

O dosya lê a agenda em páginas de 100 contatos. Serializa nomes, telefones, e-mails e seus rótulos com finais de linha CRLF e os escapes do vCard 3.0. O VCF temporário é gravado no cache do app e colocado na fila com o tipo MIME `text/vcard`.

A data e hora de **Last backup** são salvas ao colocar o envio na fila, sem que a transferência remota tenha necessariamente terminado. Confirme o resultado pelo painel de envios e pelo arquivo na nuvem. Se a permissão falhar, a tela informa **A permissão para contatos foi negada**. Em outras falhas, aparece o erro de origem ou **Falha no backup de contatos**.

Esse caminho de backup produz um arquivo no espaço de trabalho. Para colocar uma cópia em Files, Drive, Mail ou outro app, abra o VCF concluído no dosya e use os controles de salvar ou compartilhar do visualizador, conforme o modo de bloqueio.

## Resultado esperado

Um único VCF datado com os contatos retornados pelo celular entra na fila para a pasta **Contacts** do espaço de trabalho ativo. Ele só está pronto para transferência ou restauração após a conclusão do envio e a abertura bem-sucedida da cópia na nuvem.

## Guias relacionados

- [Fazer backup dos contatos](/files/contacts-backup)
- [Restaurar contatos](/files/contacts-restore)
