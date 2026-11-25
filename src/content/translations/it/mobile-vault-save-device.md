---
{
  "articleId": "hc-mobile-vault-save-device",
  "locale": "it",
  "revision": 1,
  "title": "Salvare un file Vault sul dispositivo mobile",
  "summary": "Esporta un file Vault decifrato in una destinazione mobile affidabile, comprendi le regole per piattaforma e dimensione e rimuovi le copie in chiaro quando hai finito.",
  "category": "files",
  "articleSlug": "mobile-vault-save-device",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/mobile/app/(tabs)/vault/file.tsx, apps/mobile/app/(tabs)/vault/space/[id]/[folderId].tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/cache.ts e apps/mobile/src/files/saveToDevice.ts. Il comportamento in produzione non è stato provato durante questo aggiornamento.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "salvare Vault su dispositivo mobile",
    "Vault nell’app mobile",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "9ff6e189b46c31411257860ce790783ab7788ef79f0499e6ca99c091b32cc97f"
}
---
**Salva sul telefono** oltrepassa il limite di riservatezza di Vault: dosya decifra il file scelto nella cache della sessione, poi esporta i dati in chiaro in una posizione controllata dal telefono o da un’altra app. Bloccare Vault non può cancellare quella copia esportata.

<figure class="help-screenshot"><a href="/screenshots/mobile-vault-save-device-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-vault-save-device-help-workflow-2026-10-14.webp" alt="Esportazione Vault mobile da un file nello spazio cifrato a una destinazione affidabile sul dispositivo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Controlla la destinazione prima di permettere ai byte decifrati di Vault di lasciare la cache privata di dosya. <a href="/screenshots/mobile-vault-save-device-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Sblocca Vault e apri il file nel suo spazio. Ogni membro attuale dello spazio che può decifrare il file può usare l’esportazione mobile; per questa azione non viene consultata la normale tabella dei ruoli dello spazio di lavoro.
- Verifica che le regole consentano una copia non cifrata sul dispositivo. Foto, File, Download, fornitori terzi e copie di sicurezza del dispositivo possono conservarla indipendentemente.
- Riserva spazio libero sufficiente per il file decifrato nella cache Vault e per quello esportato.
- Considera la dimensione: Android scrive direttamente un file non multimediale solo se la dimensione dichiarata non supera 64 MiB. I documenti più grandi usano il pannello di condivisione in streaming.

## Passaggi

1. Nella cartella di uno spazio, apri il file e attendi che i blocchi cifrati vengano scaricati e decifrati correttamente.
2. Tocca **Salva sul telefono** nella barra delle azioni in basso. Per un documento senza anteprima, la vista offre anche **Salva** quando il file locale è pronto.
3. Completa la **scelta della destinazione** nativa:
   - Un’immagine o video richiede il permesso e viene salvato in Foto o Galleria.
   - Un documento Android fino a 64 MiB chiede di scegliere una cartella scrivibile.
   - Un documento iOS apre il pannello di condivisione del sistema, dove è disponibile **Save to Files**.
   - Un documento Android oltre 64 MiB apre il pannello di condivisione in streaming; scegli lì la destinazione finale.
4. Verifica il messaggio: **Salvato nella galleria**, **Salvato sul telefono**, **Scegli dove salvarlo** o **File troppo grande da salvare direttamente. Scegli dove salvarlo.**
5. Apri e verifica il file esportato, poi eliminalo dalla destinazione esterna quando non serve più in chiaro.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Panoramica Vault con l’azione Lock usata dopo aver esportato e verificato una copia mobile decifrata." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Blocca Vault dopo l’esportazione per cancellare la cache della sessione dosya; rimuovi separatamente ogni copia salvata fuori dall’app. <a href="/screenshots/vault-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La destinazione scelta riceve un file autonomo in chiaro. La voce cifrata Vault resta nel suo spazio, occupa lo stesso spazio di archiviazione e resta disponibile agli altri membri. Un blocco, una revoca dell’appartenenza o l’eliminazione di Vault successivi non possono ritirare una copia già esportata sul dispositivo.

## Risoluzione dei problemi

**Compare “Couldn't download filename.”** L’esportazione non può iniziare finché la decifratura locale non è completata. Ripristina connessione e spazio disponibile, poi riapri il file. Il client riprova tre volte gli errori di rete e 5xx dei blocchi, con attese di 500 ms, 1,5 secondi e 4 secondi.

**Il selettore si chiude senza salvare un file.** L’annullamento è trattato come una scelta e non mostra errori su questa schermata. Avvia di nuovo **Salva sul telefono** e completa la richiesta del sistema operativo.

**L’accesso alla libreria foto è bloccato.** La funzione di salvataggio crea il messaggio **dosya deve avere il permesso di aggiungere foto alla galleria.** Questa schermata Vault tratta il risultato `SaveCancelled` come un selettore chiuso e torna indietro senza messaggio. Se nulla viene salvato e non compare un errore, concedi a dosya il permesso di aggiungere alla libreria nelle impostazioni di sistema, poi esegui di nuovo **Salva sul telefono**.

**Compare il pannello di condivisione invece del selettore di cartelle Android.** L’elemento è un file non multimediale dichiarato oltre 64 MiB, quindi dosya evita di caricare nella memoria JavaScript una rappresentazione base64 più grande di circa un terzo.

**Il blocco non ha rimosso la copia esportata.** È previsto. Il blocco cancella `/vault` nella cache dell’app dosya e interrompe i trasferimenti Vault correnti; non controlla Foto, File, Download, schede SD o altri fornitori.

## Guide correlate

- [Configurare Vault](/files/vault-setup)
- [Gestire i membri Vault](/files/vault-member-access)
