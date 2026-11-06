---
{
  "articleId": "hc-contacts-vcard-export",
  "locale": "pt-br",
  "revision": 1,
  "title": "Exportar contatos como vCard",
  "summary": "Crie a exportação vCard no dosya para celular, entenda os campos compatíveis e o destino na nuvem e baixe ou compartilhe o arquivo verificado com cuidado.",
  "category": "files",
  "articleSlug": "contacts-vcard-export",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/mobile/src/contacts/backupContacts.ts, apps/mobile/src/contacts/vcard.ts, apps/mobile/app/contacts.tsx e apps/mobile/app/(tabs)/(files)/file/[id].tsx em 2026-10-14. Não foram criadas exportações nem compartilhamentos em produção.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "exportar contatos vCard",
    "backup de contatos no celular",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "d5d31d5e5de145f571c55fcc3bc498866eb539b85ed4780ccd65456f84960b6f"
}
---
No dosya, use a ação **Fazer backup dos contatos**. Ela cria um vCard na nuvem. A tela Contatos não tem seletor de exportação separado, comando para salvar localmente nem painel de compartilhamento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-vcard-export-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" alt="Exportação dos contatos legíveis do celular para um arquivo vCard datado no dosya, com compartilhamento opcional por Files." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Crie e confira o vCard na nuvem primeiro. Depois, baixe ou compartilhe de forma consciente quando outro destino precisar dos dados. <a class="workflow-map-full" href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Formato e privacidade

O arquivo gerado é contacts-YYYY-MM-DD.vcf, com a data local, e é enviado com o tipo text/vcard. Os registros vCard 3.0 usam N, FN, TEL e EMAIL. Incluem nomes, além de números e e-mails não vazios. Fotos, contas, notas, organizações, endereços, aniversários e identificadores ficam de fora.

## Passos

1. Selecione o espaço de trabalho e confira toda a agenda. Não há seletor de subconjunto.
2. Abra **Ajustes** → **Contatos**, conceda acesso e escolha **Fazer backup dos contatos**.
3. Após o aviso **Fazendo backup de N contatos**, aguarde até que o envio seja concluído.
4. Abra **Arquivos** → **Mobile Backup** → nome do aparelho → **Contacts**.
5. Compare a contagem e alguns nomes. A prévia estruturada no celular atende arquivos de até 5 MiB.
6. Use o download normal ou **Compartilhar…** só quando as regras de função e bloqueio permitirem.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Cartões do app dosya no celular mostram onde o vCard da agenda é criado antes do compartilhamento externo." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>O celular cria o vCard no armazenamento na nuvem. A distribuição usa as ações do próprio arquivo armazenado. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Um vCard compatível com os campos aceitos aparece na pasta **Contacts** do aparelho. A exportação não altera os registros de origem.

Baixar ou compartilhar cria uma cópia em texto em claro fora dos controles do espaço de trabalho. Revogar um link do dosya não apaga a cópia salva pelo destinatário.

## Solução de problemas

- **Não há botão Export.** A ação de backup produz a exportação.
- **Falta uma propriedade.** Confirme que ela é um nome, telefone ou e-mail compatível.
- **O nome de hoje já existe.** Confira o histórico de versões, pois outro envio com o mesmo nome pode atualizá-lo.
- **Compartilhar… não aparece.** Sua função e o modo de bloqueio precisam permitir o download do arquivo.
- **A importação falha em outro app.** Confira a integridade do envio e use um app compatível com vCard 3.0.

## Guias relacionados

- [Permissões no celular](/account/mobile-permissions)
- [Configurações de backup no celular](/files/mobile-backup-settings)
