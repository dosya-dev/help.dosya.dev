---
{
  "articleId": "hc-share-preflight-private-window",
  "locale": "it",
  "revision": 1,
  "title": "Verifica un link di condivisione in una finestra privata",
  "summary": "Prova un link di condivisione senza i cookie dell’account o delle autorizzazioni precedenti. Segui l’ordine delle verifiche e controlla scadenza, identità, anteprima e download prima di inviarlo.",
  "category": "sharing",
  "articleSlug": "share-preflight-private-window",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente rispetto al comportamento del codice corrente il 2026-10-14; la versione distribuita in produzione non è stata verificata. Fonti: src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/verify-code.ts, apps/api/src/lib/auth.ts.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "verificare link di condivisione finestra privata",
    "verifica invio link di condivisione",
    "assistenza dosya",
    "condivisione file"
  ],
  "sourceRevision": 5,
  "sourceHash": "6a6670e1b0790910d6f04a2268eec1556ee88907aaa5c2a62bf7fb8d681c178d"
}
---
Una finestra privata simula una nuova sessione del destinatario, senza il tuo accesso a dosya o i cookie di condivisione precedenti. Prova l’URL finale esatto dopo aver impostato tutti i controlli di accesso.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-preflight-private-window-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: copia dell’URL attivo, verifica dell’email e poi della password, controllo della sola visualizzazione o delle azioni di download e ripetizione in una sessione pulita." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prima di inviare l’URL esistente, prova il percorso esatto del destinatario in un browser pulito, inclusi l’ordine delle verifiche e le regole di download. <a class="workflow-map-full" href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Copia il link esatto dal risultato della creazione o dalla pagina **Condiviso**. Verifica che lo stato attuale sia attivo: un token revocato non può essere riutilizzato.
2. Apri una finestra privata o in incognito e incolla l’URL completo `/s/<token>`. Non accedere: la condivisione pubblica non richiede un account dosya.
3. Completa le verifiche nell’ordine del server. I link limitati richiedono prima l’indirizzo email invitato e il codice a sei cifre; quelli protetti da password mostrano poi **Sblocca**. Una richiesta di password con blocco completo nasconde i metadati del file.
4. Dopo l’accesso, controlla nella barra superiore che il nome del file o il titolo della raccolta o cartella, la dimensione se disponibile, il tipo, l’indicatore di scadenza e il contatore delle visualizzazioni corrispondano alla condivisione prevista.
5. Apri elementi rappresentativi e naviga nelle cartelle o nella griglia della raccolta. I link di sola visualizzazione mostrano **Solo lettura** e non offrono un’azione di download; gli elementi scaricabili mostrano **Download · size** o **Download all · size**.
6. Chiudi la finestra privata, apri un’altra sessione pulita e ripeti la verifica essenziale. Poi invia lo stesso URL provato e comunica l’eventuale password attraverso un canale separato.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Conferma di creazione della condivisione con link finale copiato per la prova in finestra privata." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Prova l’URL esatto mostrato dopo la creazione; un nuovo link duplicato ha controlli e statistiche indipendenti. <a href="/screenshots/share-created-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

L’URL finale esatto funziona in un browser pulito, mostra solo il contenuto previsto e rispetta le impostazioni relative a destinatario, password, scadenza e download.

**I cookie di autorizzazione del destinatario e di sblocco con password durano 30 minuti; una nuova sessione privata evita di riutilizzarli.**
**Qualsiasi contenuto visibile sullo schermo può comunque essere acquisito anche se i download sono disattivati.**

## Guide correlate

- [Creare un link](/sharing/create-link)
- [Verificare l’invio](/sharing/audit-delivery)
