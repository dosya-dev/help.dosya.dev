---
{
  "articleId": "hc-report-content",
  "locale": "it",
  "revision": 1,
  "title": "Segnalare un file, un commento o un link condiviso",
  "summary": "Segnala nell’app dosya per telefono o nell’app desktop qualcosa che un’altra persona ti ha messo davanti, scegli un motivo e spiegaci cosa non va.",
  "category": "account",
  "articleSlug": "report-content",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Verificato localmente il 2026-12-18 sul codice sorgente, nei file apps/mobile/app/report.tsx, apps/mobile/src/moderation/{api,openReport}.ts, apps/mobile/src/files/{FileActionsSheet,FolderActionsSheet}.tsx, apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/app/comments.tsx, apps/mobile/app/shares/index.tsx, apps/desktop/src/renderer/lib/safety-api.ts, apps/desktop/src/renderer/components/safety/ReportDialog.tsx, apps/desktop/src/renderer/components/files/{FileContextMenu,FileDetailPanel}.tsx, apps/desktop/src/renderer/pages/{FileBrowserPage,SharedLinksPage}.tsx, apps/api/src/pages/api/reports.ts e i cataloghi en.json dell’app mobile e dell’app desktop. L’app web non ha un’azione Segnala per i contenuti (il suo pulsante Segnala nelle pagine di errore invia una segnalazione di errore). Non provato in produzione; i tempi di revisione e le risposte non sono definiti nel codice.",
  "related": [
    "hc-block-people",
    "hc-share-recipient-report-problem",
    "hc-report-security-issue",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "segnalare un file",
    "segnalare un abuso",
    "segnalare un commento",
    "segnalare un link condiviso",
    "segnalare contenuti",
    "segnalare molestie",
    "segnalare spam",
    "contenuti inappropriati"
  ],
  "sourceRevision": 1,
  "sourceHash": "7c001920aee1a99f59ae4c9588e149237e1ff5518c7f43260924e340c2a019b5"
}
---
Se qualcuno in uno spazio di lavoro carica un file dannoso, scrive un commento offensivo o ti invia un link indesiderato, puoi segnalarlo dall’app dosya per telefono o dall’app desktop. La segnalazione arriva al nostro team con il motivo che scegli. Segnalare non nasconde l’elemento: se non vuoi più avere a che fare con quella persona, bloccala.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/report-content-help-workflow-2026-12-18.webp" data-light-href="/screenshots/report-content-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/report-content-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/report-content-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/report-content-help-workflow-2026-12-18.webp" alt="Quattro riquadri mostrano l’apertura del menu sul file di un’altra persona, la scelta di un motivo, l’aggiunta di dettagli e il messaggio di ringraziamento dopo l’invio." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La segnalazione arriva al nostro team, ma il file, il commento o il link resta dov’è finché non interveniamo. <a class="workflow-map-full" href="/screenshots/report-content-help-workflow-2026-12-18.webp" data-light-href="/screenshots/report-content-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/report-content-help-workflow-2026-12-18-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Cosa puoi segnalare

- **App per telefono:** un file o una cartella aggiunti da un’altra persona (apri il menu delle azioni, oppure apri il file e usa il suo menu), il commento di un’altra persona (il pulsante **Altre azioni** accanto) e un link in **Condivisi con me** nella schermata **Condivisioni**.
- **App desktop:** un file (fai clic destro su di esso in File), il commento di un’altra persona nel pannello dei dettagli del file (l’icona della bandierina) e un link nella scheda **Con me** della pagina **Condivisi**.

Segnali l’elemento, non l’account. La segnalazione registra chi l’ha creato, così il nostro team vede la persona che c’è dietro. L’app nel browser su app.dosya.dev non ha ancora questa azione. Se hai ricevuto un link di condivisione pubblico, usa invece **Segnala un abuso** in fondo alla pagina della condivisione.

## Motivi che puoi scegliere

L’app per telefono elenca: Contenuti illegali, Abusi sessuali su minori, Malware o virus, Phishing o truffa, Molestie o bullismo, Discorsi d’odio, Contenuti sessuali, Informazioni private, Violazione del copyright, Spam e Altro motivo.

L’app desktop formula alcuni motivi in modo diverso, per esempio **Materiale pedopornografico**, **Molestie o minacce**, **Odio o violenza**, **Violazione della privacy** e **Altro**. Corrispondono alle stesse scelte.

## Passaggi

1. Trova il file, la cartella, il commento o il link condiviso da segnalare, nei punti indicati sopra.
2. Seleziona **Segnala**. La schermata indica l’elemento e spiega che il nostro team esamina ogni segnalazione.
3. In **Perché lo segnali?** (nell’app desktop **Perché lo stai segnalando?**), scegli il motivo più adatto.
4. In **Dettagli (facoltativo)**, aggiungi ciò che ci aiuta a valutarlo, per esempio dove l’hai visto o perché è dannoso. Puoi scrivere fino a 5.000 caratteri.
5. Seleziona **Invia segnalazione**.
6. Verifica che compaia il messaggio **Grazie per la segnalazione. Il nostro team la esaminerà.** Se invece vedi un errore, riprova poco più tardi.

## Cosa succede dopo

La tua segnalazione entra nella stessa coda delle segnalazioni inviate dal modulo pubblico per gli abusi, insieme al tuo nome e all’email del tuo account. La persona segnalata non viene informata. L’app non mostra lo stato della segnalazione, ma possiamo risponderti all’email del tuo account se ci servono altri dettagli. Puoi inviare fino a 20 segnalazioni all’ora.

Per una vulnerabilità di sicurezza di dosya stesso, segui invece [Segnalare una vulnerabilità di sicurezza in modo sicuro](/troubleshooting/report-security-issue).

## Risultato previsto

Vedi il messaggio di ringraziamento e torni dov’eri. L’elemento resta visibile finché il nostro team non interviene. Per smettere subito di vedere i commenti, le condivisioni e gli inviti di quella persona, [bloccala](/account/block-people).

## Guide correlate

- [Bloccare o sbloccare una persona](/account/block-people)
- [Segnalare un problema di accesso a un link di condivisione](/sharing/share-recipient-report-problem)
- [Aprire la discussione dei commenti di un file](/files/comments-open-file-thread)
