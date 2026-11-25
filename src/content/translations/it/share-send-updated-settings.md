---
{
  "articleId": "hc-share-send-updated-settings",
  "locale": "it",
  "revision": 1,
  "title": "Inviare un link di condivisione dopo aver modificato le impostazioni",
  "summary": "Modifica un link attivo nell'app mobile dosya mantenendo l'URL, verifica le nuove regole di accesso e comunica ai destinatari esistenti cosa è cambiato.",
  "category": "sharing",
  "articleSlug": "share-send-updated-settings",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Comportamento del codice sorgente corrente verificato localmente il 2026-10-14; la distribuzione in produzione non è stata verificata. Fonti: apps/mobile/src/share/EditShareSheet.tsx, apps/mobile/src/share/api.ts, apps/mobile/src/share/payload.ts, apps/api/src/pages/api/shares/[id].ts, apps/api/src/lib/share/apply-update.ts, apps/api/src/lib/share/update.ts, apps/api/src/lib/share/access.ts, apps/api/src/lib/auth.ts, apps/web/src/pages/shared.tsx.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "condivisione inviare impostazioni aggiornate",
    "ciclo di invio link di condivisione",
    "guida di dosya",
    "condivisione file"
  ],
  "sourceRevision": 5,
  "sourceHash": "1d67df3b7480a7774353743a499ffd0df80afcec24190b74099a26041e790ed7"
}
---
L'attuale app mobile può modificare una condivisione attiva; la pagina web Condivisi non può farlo. Il salvataggio mantiene lo stesso URL e sostituisce le impostazioni scelte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-send-updated-settings-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: aprire Edit this link, cambiare i controlli supportati su mobile, capire la cancellazione dei destinatari e testare l'URL invariato in una nuova sessione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Salva le modifiche supportate sul token esistente, considera i limiti dell'elenco destinatari su mobile e le autorizzazioni di 30 minuti, poi verifica le regole correnti in un browser senza autorizzazioni precedenti. <a class="workflow-map-full" href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Nell'app mobile dosya, apri **Condivisioni** → **Condivisi da me**, scegli il link attivo, scegli **Modifica** e apri **Modifica link**. Il pannello indica **L’indirizzo resta lo stesso. Le modifiche si applicano appena salvi.**
2. Modifica solo i controlli desiderati: **Scade**, **Password**, **Solo lettura, senza download**, **Chi può aprirlo** o **Limite di download**. Questo editor non può aggiungere o rimuovere indirizzi invitati.
3. Per una nuova password, inserisci almeno 8 caratteri; lascia il campo vuoto per mantenere quella esistente. La disattivazione della password viene rifiutata se le regole dello spazio di lavoro la richiedono o se è ancora attiva la modalità di blocco completo.
4. Per limitare l'accesso, l'elenco degli invitati esistente deve contenere almeno un indirizzo. Rendere pubblico un link limitato cancella tale elenco, quindi su mobile non è possibile limitarlo di nuovo; crea un nuovo link limitato per email quando serve di nuovo questa restrizione. Un limite di download deve essere almeno pari ai download già effettuati e non superiore a 10.000.
5. Scegli **Salva modifiche**. Lo stesso token di condivisione resta attivo; cambiare password reimposta la limitazione per tentativi di sblocco falliti, mentre il passaggio all'accesso pubblico cancella l'elenco precedente dei destinatari.
6. Apri l'URL esistente in una nuova finestra privata e verifica le nuove restrizioni e il comportamento dei download, poi comunica ai destinatari cosa è cambiato. Un browser con un'autorizzazione precedente per destinatario o password può conservare l'accesso fino a 30 minuti perché il token non cambia; usa una sessione pulita per verificare le regole attuali.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Conferma di creazione della condivisione con l'URL che resta invariato quando si modificano successivamente le impostazioni del link attivo su mobile." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Continua a usare lo stesso URL creato dopo **Save changes**; cambiano solo le impostazioni di accesso applicate. <a href="/screenshots/share-created-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

L'URL esistente applica le impostazioni salvate alle nuove sessioni e conserva le sue statistiche. I browser già autorizzati possono mantenere l'accesso legato al token tramite destinatario o password fino a 30 minuti.

**L'app web attuale consente di copiare, consultare le statistiche e revocare, ma non di modificare le impostazioni di condivisione.**
**I link revocati sono definitivi e non si possono riattivare modificandoli.**

## Guide correlate

- [Creare un link](/sharing/create-link)
- [Verificare l'invio](/sharing/audit-delivery)
