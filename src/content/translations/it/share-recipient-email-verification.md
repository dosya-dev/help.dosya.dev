---
{
  "articleId": "hc-share-recipient-email-verification",
  "locale": "it",
  "revision": 1,
  "title": "Completa la verifica del destinatario",
  "summary": "Usa l’indirizzo invitato, richiedi un codice a sei cifre e inseriscilo entro 15 minuti, con un massimo di cinque tentativi. Risolvi i problemi senza rivelare chi è invitato.",
  "category": "sharing",
  "articleSlug": "share-recipient-email-verification",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente rispetto al comportamento del codice corrente il 2026-10-14; la versione distribuita in produzione non è stata verificata. Fonti: src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/request-code.ts, apps/api/src/pages/api/share/[token]/verify-code.ts, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/auth.ts.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "verifica email destinatario condivisione",
    "accesso destinatario link di condivisione",
    "assistenza dosya",
    "condivisione file"
  ],
  "sourceRevision": 5,
  "sourceHash": "7e6fb91b394e963b827416aa80191b8e30214574a71901a977905d0bab3434f8"
}
---
Per accedere a una condivisione privata devi dimostrare di avere accesso alla casella email invitata. dosya risponde sempre allo stesso modo alle richieste di codice, senza rivelare se un indirizzo è tra i destinatari.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: indirizzo invitato, risposta generica, verifica entro 15 minuti e cinque tentativi, autorizzazione di 30 minuti." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa la casella email invitata e il messaggio più recente con il codice a sei cifre, poi lascia che Verify ricarichi la condivisione con l’autorizzazione temporanea del browser. <a class="workflow-map-full" href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. In **This file was shared privately**, inserisci l’indirizzo email esatto che ha ricevuto l’invito e scegli **Invia codice**.
2. Leggi la conferma: **If address was invited, a 6-digit code is on its way. It expires in 15 minutes.** La stessa risposta appare anche per un indirizzo non invitato, ma in quel caso non viene inviata alcuna email.
3. Apri il messaggio **Your dosya.dev access code** più recente e verifica che descriva il mittente o l’elemento condiviso previsto. Se richiedi un altro codice, quello precedente non sarà più valido.
4. Inserisci le sei cifre e scegli **Verifica** entro 15 minuti. Il codice consente cinque tentativi errati; dopo dovrai richiederne uno nuovo.
5. Per **That code has expired. Request a new one.**, scegli **Usa un’altra email**, reinserisci l’indirizzo e richiedi un nuovo codice. Per **That code is not correct**, svuota il campo e usa solo il messaggio più recente.
6. Se la verifica va a buon fine, lascia che la pagina ricarichi la condivisione. Il browser riceve un’autorizzazione valida per 30 minuti; il mittente può vedere che l’indirizzo è stato verificato, ma le singole voci relative ad aperture e download restano anonime.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Pagina destinatario con la verifica che precede una condivisione protetta." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Per un link privato, la prima verifica è **This file was shared privately**; usa la casella email invitata e il codice più recente a sei cifre prima dell’eventuale richiesta di password. <a href="/screenshots/password-recipient-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

Chi usa l’indirizzo invitato accede al contenuto condiviso con un’autorizzazione del browser valida per 30 minuti; né la risposta alla richiesta né il registro degli accessi rivelano chi è tra i destinatari.

**Le richieste di codice sono limitate a cinque per link e IP in 15 minuti; la verifica del codice è limitata a dieci richieste per link e IP nello stesso intervallo.**
**Il codice serve solo per questa verifica: non inviarlo mai a chi ha condiviso il contenuto o all’assistenza.**

## Guide correlate

- [Aprire un link non disponibile](/sharing/unavailable-link)
- [Usare la verifica del destinatario](/sharing/share-recipient-verification)
