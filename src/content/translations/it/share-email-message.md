---
{
  "articleId": "hc-share-email-message",
  "locale": "it",
  "revision": 1,
  "title": "Inviare un link di condivisione via email con un messaggio",
  "summary": "Invia un URL di condivisione dosya e una nota di 500 caratteri a un massimo di 50 persone, poi interpreta i dettagli web e il messaggio più semplice su mobile.",
  "category": "sharing",
  "articleSlug": "share-email-message",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/web/src/components/share-modal.tsx, apps/mobile/src/share/CreateShareSheet.tsx, apps/mobile/src/share/hooks.ts, apps/api/src/lib/share/email.ts, apps/api/src/pages/api/files/[id]/share-email.ts e apps/api/src/pages/api/files/share-message-cap.unit.test.ts. Stato in produzione: nessuna email inviata.",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "email link condivisione messaggio",
    "inviare file cloud via email",
    "destinatari condivisione file",
    "condivisione email dosya"
  ],
  "sourceRevision": 6,
  "sourceHash": "874a252ad81f323f577bf9272123dddf4765654a136a06f9adaa54ac3b2e1f01"
}
---
dosya può creare un solo URL di condivisione, inviarlo a una lista di destinatari e inserire una nota personale facoltativa nello stesso messaggio personalizzato. La nota dà contesto; scadenza, password, sola visualizzazione, limiti di download e verifica dei destinatari nominativi restano i controlli effettivi di accesso.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-email-message-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-email-message-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-email-message-workflow-map-2026-10-14.webp" alt="Procedura di condivisione via email con inserimento dei destinatari, nota personale limitata, controllo delle regole del link e risultato dell’invio." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Scrivi il contesto per i destinatari nella nota, mantieni i segreti sensibili su un canale separato e applica l’accesso tramite le impostazioni del link. <a class="workflow-map-full" href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-email-message-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Limiti e comportamento della consegna

Un link accetta al massimo 50 indirizzi email normalizzati e univoci. Il messaggio facoltativo può contenere al massimo 500 caratteri dopo la rimozione degli spazi iniziali e finali. L’API rifiuta una nota più lunga con **Message is too long (max 500 characters)** prima di creare la condivisione. Non inserire password del link, codice di verifica o materiale riservato nella nota perché ogni destinatario scelto la riceve.

L’invio richiede **Crea link di condivisione** e accesso alla destinazione. Continuano a valere le regole di condivisione dello spazio di lavoro e i limiti del piano gratuito. I destinatari registrati possono ricevere una voce nella posta dell’app e una notifica push oltre all’email; i destinatari esterni ricevono l’email contenente l’URL.

## Passaggi

1. Apri il comando **Condividi** del file o della cartella. Sul web puoi prima scegliere più file per inviare un solo link all’insieme.
2. Scegli **Via email** nella finestra web o **Invia per email** nel pannello mobile.
3. Aggiungi gli indirizzi desiderati in **Destinatari** o **A**. Rimuovi ogni etichetta che non appartiene al gruppo finale.
4. Inserisci una nota concisa in **Messaggio**, ad esempio azione richiesta e scadenza. Non superare 500 caratteri.
5. Decidi se attivare **Solo queste persone possono aprirlo**. Se attivo, ogni destinatario deve verificare l’indirizzo invitato; se disattivo, chiunque riceva l’URL inoltrato può usare il link.
6. Controlla **Scade tra** o **Scade**, poi configura eventuali password e restrizioni di download.
7. Premi **Invia** sul web o **Invia a N persone** su mobile.
8. Leggi il risultato prima di uscire. Sul web, se tutti gli invii riescono compare **Condiviso con N destinatari.**; se il risultato è misto vengono indicati gli indirizzi che dosya non ha raggiunto. Su mobile compare invece **Email inviata** dopo ogni risposta HTTP riuscita.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Schermata delle statistiche del link usata dopo una condivisione via email per controllare verifica dei destinatari, aperture e download, non il trasporto della posta." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Le statistiche iniziano con la verifica del destinatario e l’accesso al link; non sono una ricevuta di consegna dell’email contenente la nota. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Interpretare il risultato dell’invio

Il client web mostra **Condivisione privata inviata** per una consegna riservata e **Condivisione inviata** per una pubblica. Se solo alcuni messaggi falliscono, indica **Inviato a X su N. Impossibile raggiungere: indirizzo...**. Gli errori non annullano la posta già inviata né rimuovono il link creato.

Il client mobile scarta il numero di invii e l’elenco degli indirizzi falliti nella risposta. Mostra **Email inviata** per una risposta HTTP riuscita anche quando solo alcuni destinatari sono stati raggiunti: usa quindi la procedura web se devi sapere quali indirizzi hanno avuto errori. Se tutti gli invii falliscono, il server restituisce **Could not send email** a entrambi i client; controlla **Condivisi** prima di inviare di nuovo perché il link viene creato prima della posta in uscita.

Gli **Accessi** del proprietario registrano aperture e download, non la consegna SMTP. Per un link riservato, il pannello **Invitato** passa da **Non aperto** a **Verificato** dopo che un destinatario supera la verifica del codice. Una condivisione pubblica via email non può dimostrare quale titolare di casella abbia usato un indirizzo inoltrato.

## Risultato previsto

Ogni indirizzo raggiunto riceve lo stesso URL di condivisione regolato e la nota scritta. Il web riporta dettagli di consegna completi o parziali; mobile conferma solo che la richiesta è riuscita. Le statistiche successive iniziano quando i destinatari verificano, aprono o scaricano.

## Guide correlate

- [Creare un link](/sharing/create-link)
- [Leggere l’attività del link](/sharing/link-activity)
