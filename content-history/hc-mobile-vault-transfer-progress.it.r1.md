---
{
  "articleId": "hc-mobile-vault-transfer-progress",
  "locale": "it",
  "revision": 1,
  "title": "Controllare l’avanzamento dei trasferimenti Vault su mobile",
  "summary": "Controlla i byte caricati e scaricati in Vault, riprova in sicurezza i caricamenti falliti, gestisci gli errori di download e comprendi il blocco dopo cinque minuti.",
  "category": "files",
  "articleSlug": "mobile-vault-transfer-progress",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/mobile/src/vault/ui/TransferBar.tsx, apps/mobile/src/vault/store.ts, apps/mobile/app/(tabs)/vault/space/[id]/[folderId].tsx, apps/mobile/app/(tabs)/vault/file.tsx. Il comportamento in produzione non è stato provato; questa revisione attende la pubblicazione.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "avanzamento trasferimento Vault mobile",
    "Vault nell’app mobile",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "4117b0decf4475559dc66893d1112ef22783d8bec9d4d7f2f3a53d177d514f62"
}
---
I trasferimenti Vault esistono solo nella sessione sbloccata. Ogni riga mostra nome del file e byte scritti come `_done_ of _total_`; le righe completate scompaiono automaticamente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" alt="Flusso di trasferimento Vault mobile: mantenere lo spazio sbloccato, riprovare un caricamento fallito nella stessa riga, verificare la voce cifrata a destinazione e finire prima del blocco in background dopo cinque minuti." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso di trasferimento Vault mobile: mantieni lo spazio sbloccato, riprova un caricamento fallito nella stessa riga, verifica la voce cifrata a destinazione e termina prima del blocco in background dopo cinque minuti. <a class="workflow-map-full" href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Un caricamento fallito mostra **Couldn’t upload _name_.** e mantiene le azioni **Riprova** e **Chiudi**. Il nuovo tentativo usa la stessa riga e la stessa origine, evitando una seconda riga fallita che potrebbe caricare un duplicato. Un download fallito mostra **Couldn’t download _name_.**, ma non dispone dei dati per riprovare: chiudilo, torna alla cartella e riapri il file.

## Passaggi

1. Mantieni Vault sbloccato e resta nello spazio interessato mentre il trasferimento è attivo.
2. Leggi nome del file e contatore dei byte nella riga; se il totale è sconosciuto compaiono solo i byte completati.
3. Per **Couldn’t upload _name_.**, correggi connessione o associazione dello spazio di lavoro e tocca **Riprova** sulla stessa riga.
4. Per **Couldn’t download _name_.**, tocca **Chiudi**, torna alla cartella dello spazio e riapri il file per avviare un nuovo download.
5. Dopo che Vault rimuove una riga di caricamento completato, aggiorna o controlla la cartella di destinazione e apri la nuova voce cifrata.
6. Completa o abbandona intenzionalmente i trasferimenti prima di lasciare Vault in background per cinque minuti: il blocco automatico interrompe i download e cancella la cache decifrata.

Dopo una risposta 412, il caricamento può riprovare una volta ad associare lo spazio di lavoro. **Chiudi** rimuove solo la riga di stato; premerlo durante un caricamento attivo non lo interrompe. Chiudere un caricamento fallito elimina anche la copia in chiaro nella cache del selettore, quindi l’opzione **Riprova** non è più disponibile. Il blocco cancella tutte le righe, interrompe i download nella cache e rimuove i file decifrati della sessione dalla cache.

## Risultato previsto

Una riga completata scompare e la voce caricata è presente oppure il file scaricato si apre dalla cache della sessione. Puoi riprovare esplicitamente un caricamento fallito; per riavviare un download fallito, chiudi la riga e riapri il file.

## Guide correlate

- [Configurare Vault](/files/vault-setup)
- [Gestire i membri Vault](/files/vault-member-access)
