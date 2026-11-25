---
{
  "articleId": "hc-contacts-restore",
  "locale": "it",
  "revision": 1,
  "title": "Ripristinare i contatti su un telefono",
  "summary": "Ripristina una vCard scelta o l’ultima copia aggiungendo contatti. Comprendi cosa accade con duplicati ed errori parziali e verifica in sicurezza i conteggi esatti sul telefono.",
  "category": "files",
  "articleSlug": "contacts-restore",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/restoreContacts.ts, apps/mobile/src/contacts/vcard.ts e apps/mobile/app/(tabs)/(files)/file/[id].tsx il 2026-10-14; le rubriche in produzione non sono state modificate. Nuova verifica circoscritta della ricerca della cartella di ripristino il 2026-10-22: apps/mobile/src/backup/folders.ts cerca questa installazione, il suo vecchio nome dispositivo e poi le altre cartelle dei dispositivi; apps/mobile/app/contacts.tsx sceglie la .vcf con created_at più recente solo nella prima cartella Contacts trovata.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "ripristino contatti",
    "copia di sicurezza contatti telefono",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "ab72c82e2b59b8b5a17782d506c7939524de3868655af3fe1f510a4fed755fbe"
}
---
Il ripristino aggiunge voci da una vCard dosya. Non le unisce mai alle persone esistenti, quindi ripristinare due volte la stessa copia può creare duplicati.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-restore-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-restore-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" alt="Ripristino aggiuntivo dei contatti: scelta dell’ultima copia, inserimenti in sequenza, errori parziali e rischio di duplicati." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Controlla la vCard prima di aggiungere le voci: i contatti già aggiunti non vengono rimossi se uno successivo presenta un errore. <a class="workflow-map-full" href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-restore-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Scegliere un’origine

**Ripristina dall'ultima copia di sicurezza** cerca nelle cartelle **Mobile Backup** dello spazio di lavoro attivo: prima questa installazione, poi il suo vecchio nome dispositivo, quindi le altre cartelle per nome. Usa la prima cartella del dispositivo contenente **Contatti**, richiede fino a 500 elementi, conserva i file .vcf e sceglie quello con created_at più recente nella cartella. Non confronta le date tra dispositivi. Se manca il contenuto, mostra **Nessuna copia di sicurezza dei contatti trovata**. Questo percorso richiede un URL scaricabile.

Per ripristinare una vCard specifica, aprila in File su mobile e scegli **Ripristina sul telefono**. L’azione compare per estensione .vcf o tipo MIME text/vcard. L’anteprima in sola visualizzazione consente il ripristino anche se salvare una copia è disabilitato; prima rimuovi l’eventuale blocco completo.

## Procedura

1. Controlla data, nomi di esempio e numero di contatti nel file.
2. Concedi il permesso dei contatti per inserire le voci.
3. Scegli il ripristino più recente o l’azione **Ripristina sul telefono** del file selezionato.
4. Tieni dosya attivo mentre le aggiunte avvengono in sequenza.
5. Leggi **N contatti aggiunti** o il risultato parziale **Contatti aggiunti: N. Non aggiunti: M.**
6. Verifica nomi, telefoni ed email nell’app Contatti del telefono.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Pagina mobile dosya che identifica l’app del telefono che inserisce nella rubrica le voci della vCard nel cloud." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Il ripristino avviene sul telefono perché ogni scheda letta viene affidata al fornitore dei contatti del dispositivo. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Ogni scheda supportata diventa una nuova persona con nome, telefono ed email letti. Le proprietà sconosciute vengono ignorate e un inserimento con errore non interrompe le schede successive.

Non esiste un annullamento atomico né una funzione di annullamento dosya. Le aggiunte precedenti restano sul telefono e l’origine cloud resta invariata. La rimozione in Contatti può sincronizzarsi con il suo fornitore.

## Risoluzione dei problemi

- **Permesso negato.** Abilita l’accesso nelle impostazioni del dispositivo.
- **Nessuna copia trovata.** Controlla lo spazio di lavoro attivo e la cartella del dispositivo o apri direttamente un file.
- **0 contatti aggiunti.** Verifica che i blocchi BEGIN:VCARD e END:VCARD siano completi.
- **Alcuni errori.** Non c’è un elenco degli errori per contatto; confronta manualmente.
- **Impossibile ripristinare.** Verifica raggiungibilità, blocco, rete e accesso al download prima di riprovare: potresti duplicare i contatti già aggiunti.

## Guide correlate

- [Permessi su mobile](/account/mobile-permissions)
- [Impostazioni della copia di sicurezza mobile](/files/mobile-backup-settings)
