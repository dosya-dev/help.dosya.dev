---
{
  "articleId": "hc-quick-send",
  "locale": "it",
  "revision": 1,
  "title": "Inviare un file senza account con Quick Send",
  "summary": "Usa Quick Send su dosya.dev/send per caricare un file fino a 1 GB, copia un link valido per sei ore e scopri quando conviene un link di condivisione dal tuo account.",
  "category": "sharing",
  "articleSlug": "quick-send",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Verificato localmente il 2026-12-18 sul codice sorgente, nei file src/pages/send/index.astro, src/pages/send/[code].astro, src/components/send/{SendWidget,SendLimitsTable}.astro, src/lib/send/{limits,faq}.ts, apps/api/src/lib/send/{limits,ids}.ts, apps/api/src/pages/api/send/init.ts, apps/api/src/pages/api/send/[code]/{complete,download,meta}.ts e apps/api/migrations/0563_quick_send.sql. I caricamenti, il controllo antibot e il limite giornaliero non sono stati provati in produzione.",
  "related": [
    "hc-quick-send-link",
    "hc-create-link",
    "hc-link-expiry",
    "hc-password-link",
    "hc-lan-transfer"
  ],
  "keywords": [
    "quick send",
    "inviare un file senza account",
    "inviare file grandi gratis",
    "caricamento anonimo di file",
    "link temporaneo per un file",
    "dosya.dev/send",
    "link per inviare file senza registrazione"
  ],
  "sourceRevision": 1,
  "sourceHash": "f02faf3215025afe047171a3d0470acbaaaa7f2d17be39aa241ecda3a14e07d2"
}
---
Quick Send è una pagina di dosya.dev che trasforma un file in un link per scaricarlo, senza account e senza indirizzo email né per chi invia né per chi riceve. Il link dura sei ore dalla fine del caricamento, poi eliminiamo il file. È adatto a una consegna una tantum, come un video da rivedere al volo o un programma di installazione per un amico.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/quick-send-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/quick-send-help-workflow-2026-12-18.webp" alt="Quattro riquadri mostrano la scelta di un file su dosya.dev/send, la percentuale di caricamento, il link pronto con Copy link e l’ora in cui il link smette di funzionare." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Un file, un link, sei ore. Tieni una tua copia, perché un file scaduto non si può recuperare. <a class="workflow-map-full" href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-help-workflow-2026-12-18-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## I limiti

- **Dimensione del file:** un file per link, fino a 1 GB. Per inviare una cartella o più file, comprimili prima in un file zip e invia quello.
- **Durata del link:** sei ore, contate dal momento in cui il caricamento finisce. La durata non si può cambiare.
- **Caricamenti:** cinque file al giorno per connessione. Una connessione condivisa, come la rete di un ufficio o l’uscita di una VPN, condivide anche questo conteggio.
- **Download:** quanti ne vuole il destinatario, finché il link è attivo.

Quick Send funziona allo stesso modo che tu abbia effettuato l’accesso a dosya o no. Il file non finisce in nessuno spazio di lavoro e non occupa il tuo spazio di archiviazione.

## Passaggi

1. Apri [dosya.dev/send](https://dosya.dev/send/) in qualsiasi browser, su un computer o su un telefono.
2. Seleziona **Choose a file** oppure trascina il file nel riquadro.
3. Attendi mentre compare **One moment…**. In questa fase viene eseguito un breve controllo antibot, di solito senza rompicapi da risolvere.
4. Segui la percentuale sotto **Sending your file…** e tieni aperta la scheda finché il caricamento non termina.
5. Quando compare **Your link is ready**, seleziona **Copy link** e incolla il link in una chat, un’email o un SMS.
6. Leggi la riga sotto il pulsante, che indica quando il link smette di funzionare, e comunicalo al destinatario.

Per inviare qualcos’altro, seleziona **Send another file**.

## Se il caricamento si interrompe

La pagina indica il problema. **That file is too big** significa che il file supera 1 GB. **You have sent 5 files today** mostra l’ora da cui puoi inviare di nuovo. **We could not check you are a person** ti chiede di ricaricare la pagina e riprovare. **The upload stopped** di solito indica una connessione caduta: seleziona **Try again**. Se chiudi la scheda durante il caricamento, non è possibile riprenderlo, quindi ricomincia da capo.

## Quando conviene un link di condivisione dal tuo account

Quick Send ha una sola impostazione, ed è una scelta voluta. Se ti servono una password, una scadenza decisa da te, un limite di download, un registro di chi ha aperto il file o un file più grande di 1 GB, caricalo nel tuo spazio di lavoro dosya e crea lì un link di condivisione. Un account gratuito include 5 GB di spazio di archiviazione. Consulta [Crea un link sicuro per condividere file](/sharing/create-link).

## Risultato previsto

Hai un link nella forma dosya.dev/send/ seguito da un codice di 12 caratteri. Aprendolo si vedono il nome del file, la sua dimensione, il tempo rimasto e un pulsante **Download**. Dopo sei ore lo stesso link mostra **This link no longer works**.

## Guide correlate

- [Aprire un link di Quick Send o risolvere un link che non funziona](/sharing/quick-send-link)
- [Crea un link sicuro per condividere file](/sharing/create-link)
- [Imposta la scadenza del link e controlla quella effettiva](/sharing/link-expiry)
- [Proteggi con password un link per condividere file](/sharing/password-link)
- [Inviare file tra dispositivi sulla stessa rete](/sharing/lan-transfer)
