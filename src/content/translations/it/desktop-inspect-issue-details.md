---
{
  "articleId": "hc-desktop-inspect-issue-details",
  "locale": "it",
  "revision": 1,
  "title": "Esaminare in sicurezza un problema di sincronizzazione desktop",
  "summary": "Leggi gli errori di coppie di sincronizzazione desktop, le perdite di permessi macOS, gli avvisi di conflitto e i registri degli errori per file senza esporre contenuti o credenziali.",
  "category": "desktop",
  "articleSlug": "desktop-inspect-issue-details",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminati localmente apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/status-assembly.ts, apps/desktop/src/main/sync/status-assembly.test.ts e apps/desktop/src/renderer/lib/report-problem-store.ts. Nessuna coppia di sincronizzazione in produzione è stata riprovata o cancellata.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "esaminare dettagli problema desktop",
    "dettagli diagnostica e recupero desktop",
    "assistenza dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "db8ef50c9ffc811e28669ff85c6dc4fd48c6544229b2d9e5cbfc0c8f54d47f24"
}
---
La sincronizzazione desktop offre due punti per raccogliere informazioni. **Problemi** mostra errori della coppia, perdita di permessi, avvisi e conflitti irrisolti; **Panoramica** espande il registro degli errori per file dal badge `N files not synced`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" alt="Quattro riquadri: leggere una scheda di coppia in Issues, scegliere di nuovo una cartella macOS, espandere i file non sincronizzati e riprovare solo dopo aver corretto la causa indicata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa la schermata di errore e la dicitura di ripetizione appropriate: schede delle coppie, recupero dei permessi e registro dei file hanno comandi diversi. <a class="workflow-map-full" href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Prima di iniziare**

- Scegli lo spazio di lavoro a cui appartiene la coppia di sincronizzazione, poi apri **Sincronizzazione**.
- Evita di copiare contenuti dei file o credenziali. Anche percorsi e nomi possono essere privati: condividi solo ciò che serve all’assistenza.

## Procedura

1. Apri **Problemi** e individua la cartella remota interessata. Una scheda di errore della coppia mostra nome della cartella, messaggio esatto, percorso locale, **Riprova** e **Segnala**; non esiste un pannello separato dei dettagli.
2. Per `macOS needs permission to this folder again.`, scegli **Riseleziona cartella**. Questo stato del Mac App Store richiede una nuova autorizzazione sandbox e non offre intenzionalmente **Riprova**.
3. Leggi gli avvisi non fatali prima di agire. Un avviso di copia in conflitto offre **Mostra entrambe**; monitoraggio degradato, file saltati o eliminazioni sospese descrivono condizioni che un normale nuovo tentativo non può riparare.
4. Torna a **Panoramica** quando la riga mostra `N files not synced`, poi espandi il badge. Il conteggio effettivo rimane visibile anche quando il client elenca solo i 200 tentativi più recenti.
5. Per ogni file elencato, annota percorso, messaggio, ora mostrata al passaggio del mouse e dicitura **si riprova** o **won’t retry**. Distinguono i tentativi temporanei dalle voci per cui il motore ha smesso di riprovare automaticamente.
6. Dopo aver corretto la causa indicata, usa **Riprova** per reimpostare tutti i file con errori della coppia, inclusi quelli permanenti e non mostrati. **Pulisci** chiude solo il registro; scansioni successive possono riprovare quei file.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Area Sync activity e stato desktop usata con Issues per collegare un errore visibile all’ora in cui si è verificato." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Collega l’errore esatto della coppia scelta all’attività di sincronizzazione nello stesso periodo, senza includere dati privati dei file nella segnalazione. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Le informazioni identificano se il problema riguarda l’intera coppia, un permesso macOS perso, un conflitto o avviso oppure singoli file. **Segnala** apre il modulo con il messaggio di errore della coppia già compilato.

Un nuovo tentativo riuscito lascia le righe elencate finché i file non si sincronizzano. Se la coppia rimane in **Errore**, conserva il messaggio esatto e invia una segnalazione invece di ipotizzare cause generiche di permessi o spazio.

## Guide correlate

- [Risolvere i problemi di sincronizzazione desktop](/desktop/sync-issues)
- [Creare una segnalazione di problema desktop](/desktop/desktop-problem-report)
