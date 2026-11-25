---
{
  "articleId": "hc-share-confirm-first-access",
  "locale": "it",
  "revision": 1,
  "title": "Confermare il primo accesso del destinatario",
  "summary": "Conferma una prima apertura dalle statistiche di condivisione senza considerare visitatore con hash, verifica del destinatario o riga di download come prova di accesso nominativa.",
  "category": "sharing",
  "articleSlug": "share-confirm-first-access",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Esaminato localmente rispetto al comportamento del codice attuale il 2026-10-14; la distribuzione in produzione non è stata verificata. Fonti: apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/verify-code.ts.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "condivisione conferma primo accesso",
    "ciclo di vita link di condivisione",
    "assistenza dosya",
    "condivisione file"
  ],
  "sourceRevision": 5,
  "sourceHash": "bdb71f5f8a08bc827ec911c8dee7d7a4137d9d12745c5ab34ed6058bc78adf5c"
}
---
Le statistiche distinguono prime aperture, download e verifica dei destinatari. Usa il segnale corretto: le singole righe degli eventi non sono mai attribuibili a un indirizzo invitato nominativo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-confirm-first-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: apri le statistiche del proprietario, scegli un intervallo, verifica i destinatari con accesso limitato e non attribuire gli eventi anonimi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Conferma l’accesso con le informazioni disponibili in dosya, distinguendo la verifica dell’indirizzo invitato dalle righe anonime di apertura e download. <a class="workflow-map-full" href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Apri **Condivisi** → **Da me** e scegli il link. La pagina delle statistiche è riservata al proprietario; i destinatari non ricevono i suoi conteggi relativi all’intero spazio di lavoro.
2. Scegli **7d**, **30d** o **90d** in **Accessi nel tempo**. Una prima apertura pubblica dovrebbe apparire entro un minuto; un ritorno dallo stesso IP con hash non viene contato come un’altra prima apertura.
3. Per un link pubblico, esamina la riga **Aperto** più recente, ora, identificativo opaco del visitatore di otto caratteri, paese se noto ed etichetta del dispositivo. Nessuno di questi campi identifica una persona.
4. Per un link con accesso limitato, controlla **Invitato** per **Verificato**. L’ora dimostra che un indirizzo invitato ha completato il codice monouso, ma non indica l’ora di ogni apertura.
5. Non attribuire uno specifico evento **Aperto** o **Scaricato** a un indirizzo invitato. La tabella eventi non ha un campo destinatario e il cookie che concede l’accesso non identifica quale indirizzo sia stato verificato.
6. Confronta ora e canale previsti con il destinatario in una conversazione separata. Se l’attività è inspiegabile, conserva le righe mostrate e revoca il link.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Conferma di creazione della condivisione usata per copiare l’URL esatto inviato al destinatario previsto." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Conserva l’URL creato con il registro di invio, poi confronta le statistiche di quel preciso link dal lato del proprietario con la conferma del destinatario. <a href="/screenshots/share-created-2026-10-10.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Risultato previsto

Compare un segnale di prima apertura o verifica corrispondente, mantenendo la prova del destinatario nominativo separata dagli eventi di accesso anonimi e dai conteggi dei download.

L’interfaccia carica le 25 righe evento più recenti; **Visualizzati N eventi su totale** indica quando righe più vecchie sono fuori dalla tabella corrente.
Il paese si basa solo sugli eventi caricati e può essere **Sconosciuto**.

## Guide correlate

- [Creare un link](/sharing/create-link)
- [Verificare l’invio](/sharing/audit-delivery)
