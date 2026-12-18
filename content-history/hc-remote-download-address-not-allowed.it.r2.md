---
{
  "articleId": "hc-remote-download-address-not-allowed",
  "locale": "it",
  "revision": 2,
  "title": "Capire l’errore di indirizzo non consentito nel download remoto",
  "summary": "Sostituisci un indirizzo locale, privato, non HTTPS o reindirizzato e bloccato con un URL pubblico HTTPS al file, poi verifica che dosya accetti il nuovo download.",
  "category": "integrations",
  "articleSlug": "remote-download-address-not-allowed",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisione locale per “Capire l’errore di indirizzo non consentito nel download remoto” rispetto all’implementazione rilasciata il 2026-10-14: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/lib/ssrf-guard.ts`, `apps/api/src/lib/remote-download/probe.ts`, `apps/api/src/pages/api/remote-downloads/index.ts`. La superficie di produzione resta gestita da `apps/web/src/router.tsx` e dai relativi handler API; non viene descritto comportamento non rilasciato. Revisione del 2026-12-18 per i limiti del download remoto basati sul piano, in apps/api/src/lib/remote-download/daily-cap.ts.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "download remoto indirizzo non consentito",
    "dettagli errore download remoto",
    "guida dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "6353497320193fd96ba56c6f91a1b8885fc28249782a2796204ab307bf00a845"
}
---
dosya accetta solo origini HTTPS pubbliche per i download sui server. Il controllo degli indirizzi rifiuta input non sicuri prima di creare una riga, quindi l’errore compare nella notifica **Impossibile avviare il download** come **This address isn’t allowed**, non come elemento non riuscito nella tabella.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: esamina URL rifiutato e reindirizzamenti, annotando schema, host, porta e indirizzo finale. Rimuovi destinazioni locali e private, richiedi HTTPS pubblico sulla porta 443. Invia una volta l’URL pubblico del file, scegli Fetch file e attendi la notifica. Verifica Download started e una nuova riga Queued." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa mostra come esaminare URL rifiutato e reindirizzamenti annotando schema, host, porta e indirizzo finale; rimuovere destinazioni locali e private richiedendo HTTPS pubblico sulla porta 443; inviare una volta l’URL pubblico del file, scegliere Fetch file e attendere la notifica; verificare Download started e una nuova riga Queued. <a class="workflow-map-full" href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Apri **Integrazioni → Download remoto** nello spazio di lavoro desiderato. Devi essere membro e avere il permesso del ruolo per aggiungere file. Ottieni un URL di origine che il proprietario autorizzi il server dosya a recuperare.

Il controllo rifiuta schemi diversi da HTTPS, porte esplicite diverse da `443` e host `localhost`, `.local` o `.internal`. Per IPv4 blocca loopback, indirizzi privati e link-local, NAT di classe operatore, origine dosya e intervallo multicast e riservato `224.0.0.0/3`. Per IPv6 blocca `::`, `::1`, `fc00::/7`, `fe80::/10` e le forme IPv4 mappate o compatibili il cui indirizzo IPv4 incorporato è bloccato. Controlla anche le risposte DNS e ogni reindirizzamento; sono consentiti cinque passaggi.

## Passaggi

1. Copia l’indirizzo rifiutato in una nota privata e individua schema, nome host, eventuale porta e destinazione del reindirizzamento senza esporre token incorporati.
2. Sostituisci `http://` con un vero URL di download `https://` fornito dal servizio; cambiare solo il testo non aiuta se quell’indirizzo HTTPS punta ancora a un indirizzo bloccato.
3. Rimuovi le porte diverse da 443 ed evita nomi di computer locali, indirizzi di router, endpoint cloud privati o URL che reindirizzano a una rete interna.
4. Prova l’indirizzo sostitutivo in una finestra privata del browser e verifica che restituisca un file pubblico senza VPN, DNS locale, cookie o accesso interattivo.
5. Incolla l’indirizzo nel campo Download remoto, mantieni selezionata la destinazione desiderata e scegli **Scarica il file** una volta.
6. Verifica la notifica **Download avviato** e una nuova riga **In coda**; se il rifiuto si ripete, controlla ogni reindirizzamento invece di inviare ripetutamente l’URL originale.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Riferimento per l’errore di indirizzo non consentito: pagina panoramica Download remoti di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per l’errore di indirizzo non consentito: pagina panoramica Download remoti di dosya. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

dosya accetta l’origine HTTPS pubblica e crea un’attività in coda. Puoi uscire dal browser dopo la notifica di conferma perché il trasferimento avviene sui server dosya.

Un errore di ricerca DNS viene segnalato come **Couldn’t reach that URL**, mentre un URL pubblico che reindirizza a una destinazione privata viene comunque rifiutato come non sicuro. Un tentativo bloccato non occupa un posto tra le attività attive né entra in alcun conteggio dei download remoti sulle 24 ore, perché non è stata inserita nessuna attività.

## Guide correlate

- [Risolvere i problemi dei download remoti](/integrations/remote-download-errors)
- [Avviare un download remoto](/integrations/remote-download-start)
