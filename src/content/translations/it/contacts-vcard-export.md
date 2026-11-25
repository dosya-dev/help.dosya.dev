---
{
  "articleId": "hc-contacts-vcard-export",
  "locale": "it",
  "revision": 1,
  "title": "Esportare i contatti come vCard",
  "summary": "Crea la vCard con l’app mobile dosya, scopri i campi supportati e la destinazione cloud, poi scarica o condividi con attenzione il file verificato.",
  "category": "files",
  "articleSlug": "contacts-vcard-export",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/mobile/src/contacts/backupContacts.ts, apps/mobile/src/contacts/vcard.ts, apps/mobile/app/contacts.tsx e apps/mobile/app/(tabs)/(files)/file/[id].tsx il 2026-10-14; non sono state create esportazioni o condivisioni in produzione.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "esportazione contatti vCard",
    "copia di sicurezza contatti telefono",
    "assistenza dosya",
    "spazio di archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "d5d31d5e5de145f571c55fcc3bc498866eb539b85ed4780ccd65456f84960b6f"
}
---
L’esportazione dei contatti dosya è **Esegui backup dei contatti**. Crea una vCard nel cloud; la schermata Contatti non ha un selettore separato per esportare, un salvataggio locale o un pannello di condivisione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-vcard-export-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" alt="Esportazione vCard dai contatti leggibili del telefono a un file dosya con data e condivisione facoltativa da Files." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Crea e verifica prima la vCard nel cloud, poi scaricala o condividila intenzionalmente quando un’altra destinazione richiede i dati. <a class="workflow-map-full" href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Formato e privacy

Il file è contacts-YYYY-MM-DD.vcf con data locale, caricato come text/vcard. Le schede vCard 3.0 usano N, FN, TEL ed EMAIL. Sono inclusi i nomi e i numeri e indirizzi email non vuoti; sono esclusi foto, account, note, organizzazioni, indirizzi, date di nascita e identificativi.

## Procedura

1. Scegli lo spazio di lavoro e controlla tutta la rubrica; non esiste un selettore per un sottoinsieme.
2. Apri **Impostazioni** → **Contatti**, concedi l’accesso e scegli **Esegui backup dei contatti**.
3. Dopo **Backup di N contatti**, attendi il completamento del caricamento.
4. Apri **File** → **Mobile Backup** → nome del dispositivo → **Contatti**.
5. Confronta il conteggio e alcuni nomi. L’anteprima strutturata mobile è disponibile fino a 5 MiB.
6. Usa il normale download o **Condividi con…** solo se ruolo e regole di blocco lo consentono.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Schede del client dosya per telefono che mostrano dove viene creata la vCard della rubrica prima della condivisione esterna." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Il telefono crea la vCard nel cloud; la distribuzione usa le azioni del file salvato. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Una vCard compatibile che contiene i campi supportati compare nella cartella Contatti del dispositivo. L’esportazione non modifica le voci di origine.

Scaricare o condividere crea una copia in chiaro fuori dai controlli dello spazio di lavoro. Revocare un link dosya non elimina la copia salvata dal destinatario.

## Risoluzione dei problemi

- **Non esiste un pulsante Esporta.** L’azione di copia di sicurezza produce l’esportazione.
- **Manca una proprietà.** Verifica che sia un nome, un numero o un’email supportati.
- **Il nome di oggi esiste già.** Controlla la cronologia delle versioni: un altro caricamento con lo stesso nome può aggiornarlo.
- **Condividi con… non compare.** Il file deve essere scaricabile per questo ruolo e questa modalità di blocco.
- **L’importazione altrove non riesce.** Verifica l’integrità del caricamento e usa un’app compatibile con vCard 3.0.

## Guide correlate

- [Permessi su mobile](/account/mobile-permissions)
- [Impostazioni della copia di sicurezza mobile](/files/mobile-backup-settings)
