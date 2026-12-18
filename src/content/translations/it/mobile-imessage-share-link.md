---
{
  "articleId": "hc-mobile-imessage-share-link",
  "locale": "it",
  "revision": 1,
  "title": "Inviare un link dosya dall’app Messaggi",
  "summary": "Usa l’app dosya nel cassetto di Messaggi su iPhone per scegliere un file dello spazio di lavoro e inserire nella conversazione un link di condivisione, con scadenza e password facoltativa.",
  "category": "sharing",
  "articleSlug": "mobile-imessage-share-link",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Verificato localmente il 2026-12-18 sul codice sorgente, nei file apps/mobile/targets/imessage/{MessagesViewController,MessagesRootView,ShareLinkService,expo-target.config}.swift/js, apps/mobile/targets/_ui/{BrowserView,BrowserModel}.swift, apps/mobile/targets/_core/{APIClient,AppLock}.swift, apps/mobile/app.config.ts e apps/api/src/lib/share/create.ts. Non provato su un iPhone reale: il nome e la posizione del pulsante delle app di Messaggi dipendono da iOS e cambiano tra le versioni, e l’anteprima della pagina di condivisione vista dai destinatari non è stata controllata.",
  "related": [
    "hc-mobile-share",
    "hc-revoke-link",
    "hc-link-expiry",
    "hc-password-link",
    "hc-mobile-biometric-lock"
  ],
  "keywords": [
    "dosya iMessage",
    "inviare link dosya in Messaggi",
    "app iMessage dosya",
    "condividere link file Messaggi iPhone",
    "dosya cassetto app Messaggi",
    "Sblocca dosya.dev Messaggi",
    "link iMessage scadenza password"
  ],
  "sourceRevision": 1,
  "sourceHash": "e6bba68d4e837a480d30a1824648ae37dde0334ff19874de81339f26e2cfbbe4"
}
---
L’app dosya per iPhone include una piccola app per Messaggi. Ti permette di sfogliare i tuoi spazi di lavoro dentro una conversazione, toccare un file e ritrovarti il suo link di condivisione già scritto nel campo del messaggio. Il file non viene allegato: chi lo riceve ottiene un link, quindi funziona allo stesso modo con iMessage, con gli SMS e con chi usa altri telefoni.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" alt="Quattro riquadri mostrano l’apertura di dosya dal cassetto delle app di Messaggi, la scelta di un file, l’impostazione delle opzioni del link e l’invio del link." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Toccando un file crei un nuovo link di condivisione, che viene inserito nel messaggio pronto per l’invio. <a class="workflow-map-full" href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Accedi all’app dosya sullo stesso iPhone. L’app per Messaggi usa quell’accesso. Se non hai effettuato l’accesso, mostra “Accedi a dosya per usarlo qui.” con il pulsante **Apri dosya**.

Il tuo ruolo nello spazio di lavoro deve permetterti di creare link di condivisione, e restano valide le regole sui link impostate da un amministratore. Gli spazi di lavoro Vault e le cartelle sotto un blocco della cartella non compaiono nell’elenco.

## Trova il file

Se fai parte di più spazi di lavoro, il nome dello spazio in alto è un menu. Al primo livello di uno spazio di lavoro vedi **Recenti**, con i file più recenti, seguito dalle cartelle e da **In questa cartella**. Trascina il cassetto verso l’alto fino all’altezza piena per avere il campo **Cerca**. Messaggi ricorda lo spazio di lavoro da cui hai inviato l’ultima volta.

## Impostazioni del link

La barra sotto l’elenco mostra cosa userà il prossimo link, per esempio “Scade · Base”. Tocca **Opzioni** per aprire **Impostazioni link**:

- **Scade:** **Base** (l’impostazione dello spazio di lavoro), **24 ore**, **7 giorni**, **30 giorni**, **90 giorni** o **Mai**. Con il piano gratuito i link durano al massimo 7 giorni, qualunque opzione tu scelga.
- **Password (facoltativa):** almeno 8 caratteri. Vale solo per il prossimo link e poi viene cancellata, mentre la scelta della scadenza resta.

Dopo l’invio, la barra mostra la data di scadenza effettivamente assegnata al link.

## Passaggi

1. Apri una conversazione in Messaggi e tocca il pulsante delle app accanto al campo del messaggio.
2. Scegli **dosya** dall’elenco delle app.
3. Scegli lo spazio di lavoro dal menu in alto, poi apri la cartella che contiene il file.
4. Tocca **Opzioni** se vuoi una scadenza diversa o una password, poi tocca **Fatto**.
5. Tocca il file. Mentre il link viene creato compare un indicatore di caricamento sulla sua riga, poi il link appare nel campo del messaggio.
6. Premi Invia in Messaggi e controlla che la barra mostri la scadenza prevista.

Ogni tocco crea un link separato. Per disattivarne uno in seguito, revocalo come qualsiasi altro link di condivisione.

## Con il blocco dell’app attivo

Se in dosya è impostato **Blocco app** e l’app è bloccata, il cassetto di Messaggi mostra un lucchetto e **Sblocca dosya.dev** al posto degli spazi di lavoro e dei nomi delle cartelle. Tocca **Apri dosya**, sblocca l’app e torna alla conversazione. Finché il blocco è attivo non viene creato alcun link.

## Risultato previsto

Il campo del messaggio contiene un link dosya, la persona lo riceve quando premi Invia e la barra sotto l’elenco mostra la scadenza reale del link.

## Guide correlate

- [Condividere un file dosya dal telefono](/sharing/mobile-share)
- [Revoca un link di condivisione](/sharing/revoke-link)
- [Imposta la scadenza del link e controlla quella effettiva](/sharing/link-expiry)
- [Proteggi con password un link per condividere file](/sharing/password-link)
- [Impostare un PIN per l’app mobile e attivare lo sblocco biometrico](/account/mobile-biometric-lock)
