---
{
  "articleId": "hc-mobile-backup-progress",
  "locale": "it",
  "revision": 1,
  "title": "Monitorare l’avanzamento della copia di sicurezza mobile nel cloud",
  "summary": "Controlla gli stati di dosya: protetti, in attesa, non riusciti, in coda, in scansione, in caricamento e in pausa. Verifica una copia recente nel cloud prima di eliminare l’originale dal telefono.",
  "category": "files",
  "articleSlug": "mobile-backup-progress",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificati il 2026-10-14 nel codice locale corrente: il calcolo della copertura mobile, l’anello di avanzamento, gli stati del motore, le righe Attività in tempo reale, le attività in background, i conteggi degli errori, la cronologia e la verifica dello spazio di lavoro. Aspetto e testo ripetuto controllati rispetto alle istruzioni e al soggetto dello screenshot della guida; migrazione: apps/help/scripts/rewrite-task-copy.mjs. Nessuna modifica al comportamento del prodotto o alle immagini.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-background"
  ],
  "keywords": [
    "avanzamento copia di sicurezza mobile",
    "stato copia di sicurezza foto cloud",
    "avanzamento caricamento foto",
    "copia di sicurezza in attesa",
    "copia di sicurezza in pausa",
    "copia di sicurezza mobile dosya"
  ],
  "sourceRevision": 3,
  "sourceHash": "f24fdbe054b225ec83c52670ada8918b23ecaad407e7aa4f0c65f4960d64b6a6"
}
---
Una foto è protetta solo quando il caricamento è completato e la copia nel cloud si può aprire. La scheda **Copia di sicurezza** di dosya distingue la copertura della libreria dal trasferimento corrente: l’anello mostra quanto dell’ambito scelto è protetto, il riepilogo mostra i conteggi degli elementi ancora da gestire e **Attività** mostra cosa è accaduto durante l’esecuzione corrente o precedente.

<figure class="help-screenshot"><a href="/screenshots/mobile-backup-progress-map-2026-10-14.webp"><img src="/screenshots/mobile-backup-progress-map-2026-10-14.webp" alt="Procedura per monitorare la copia di sicurezza mobile: leggi X di Y protetti. Il totale comprende la libreria accessibile dopo i filtri di dosya, non necessariamente tutte le foto sul telefono; quando l’esecuzione diventa inattiva, apri File nello stesso spazio di lavoro e apri la foto di prova recente." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mappa dell’interfaccia: leggi l’anello di copertura, controlla i conteggi e Attività, poi apri una copia recente nel cloud. <a href="/screenshots/mobile-backup-progress-map-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Conferma lo spazio di lavoro indicato in cima alla scheda **Copia di sicurezza**.
- Controlla **Cosa includere** per sapere quali cartelle del dispositivo, tipi di contenuti, date e dimensioni rientrano nel totale di copertura.
- Tieni a disposizione una foto recente e non riservata per la verifica.
- Connettiti a una rete consentita e usa uno stato di alimentazione consentito da **Impostazioni della copia**.

## Passaggi: leggere l’avanzamento della copia di sicurezza

1. Apri **Copia di sicurezza**.
2. Leggi il centro dell’anello di copertura:
   - **Scansione…** indica che dosya sta individuando gli elementi idonei della libreria.
   - **Copia di sicurezza in corso** indica che uno o più caricamenti sono attivi.
   - **In pausa: in attesa del Wi-Fi**, **Pausa: attesa del caricabatterie** o **Offline** indicano una sospensione temporanea.
   - **In raffreddamento…** indica che la copia riprenderà automaticamente dopo il raffreddamento del dispositivo.
   - **In pausa** senza sospensione temporanea indica un errore salvato che richiede attenzione e un nuovo tentativo.
   - **Protetto** indica che la copia di sicurezza automatica è attiva e il motore è inattivo.
3. Leggi **X di Y protetti**. Il totale comprende la libreria accessibile dopo i filtri di dosya, non necessariamente tutte le foto sul telefono.
4. Confronta **Inclusi**, **In attesa** e **Operazione non riuscita.**. Tocca l’area degli errori se contiene elementi non riusciti o saltati perché troppo grandi.
5. Scorri fino a **Attività**. Durante un’esecuzione mostra scansione, numero in coda, percentuali di caricamento per file e fino a cinque errori correnti.
6. Controlla nella cronologia delle copie di sicurezza ora, spazio di lavoro, numero caricato, elementi già copiati ed errori delle esecuzioni precedenti.
7. Quando l’esecuzione diventa inattiva, apri **File** nello stesso spazio di lavoro e apri la foto di prova recente.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Pagina mobile dosya sulla copia automatica delle foto a piena risoluzione e sul suo avanzamento." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Usa la scheda Copia di sicurezza per lo stato dei trasferimenti in tempo reale e File per la verifica finale della copia nel cloud. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Gli elementi protetti aumentano con il completamento dei caricamenti, quelli in attesa diminuiscono e la cronologia **Attività** registra l’esecuzione completata nello spazio di lavoro scelto. La foto di prova si apre da dosya dopo un aggiornamento.

## Limiti e dettagli importanti

- Gli elementi esclusi dai filtri per data, cartella, tipo di contenuto o dimensione non rientrano nel totale degli elementi protetti.
- Gli elementi non riusciti e quelli saltati per il limite di dimensione vengono conteggiati separatamente: **In attesa** può arrivare a zero mentre **Operazione non riuscita.** o **troppo grandi** richiedono ancora un controllo.
- Un’attività iPhone in background messa in coda può continuare dopo che l’elenco di caricamento JavaScript è vuoto; la schermata segnala il caricamento in background.
- Non eliminare l’originale dal telefono solo perché una scansione è terminata. Apri prima la copia nel cloud.

## Risoluzione dei problemi

**Il totale è inferiore alla libreria del telefono.** Controlla l’accesso limitato alle foto e tutti i filtri della copia di sicurezza. L’anello descrive l’ambito scelto.

**L’avanzamento è in pausa.** Leggi il messaggio esatto di sospensione o attenzione. Per una pausa temporanea ripristina Wi-Fi o alimentazione; per una pausa fatale, correggi spazio, appartenenza o permesso di caricamento, poi tocca una volta per riprovare.

**Un file resta nello stato non riuscito.** Apri la vista degli elementi non riusciti, leggi l’errore e riprova dopo averne corretto la causa. I tentativi automatici si fermano al raggiungimento del limite.

**Il conteggio è cambiato dopo aver eliminato contenuti dal telefono.** La copertura viene ricalcolata sulla libreria accessibile corrente, mentre la cronologia dei caricamenti può conservare voci di elementi già rimossi dal dispositivo.

## Guide correlate

- [Configurare la copia di sicurezza mobile](/files/mobile-photo-backup)
- [Risolvere la copia in background](/troubleshooting/mobile-background-backup)
