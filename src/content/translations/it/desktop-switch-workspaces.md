---
{
  "articleId": "hc-desktop-switch-workspaces",
  "locale": "it",
  "revision": 1,
  "title": "Cambiare spazio di lavoro nell’app desktop",
  "summary": "Cambia spazio di lavoro nell’app desktop dosya, verifica la selezione salvata e le interrogazioni associate e interpreta gli indicatori di spazio e sincronizzazione.",
  "category": "desktop",
  "articleSlug": "desktop-switch-workspaces",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente con apps/desktop/src/renderer/components/layout/Sidebar.tsx, apps/desktop/src/renderer/lib/workspace-context.tsx, apps/desktop/src/renderer/pages/FileBrowserPage.tsx e apps/desktop/src/renderer/pages/SearchPage.tsx. Non è stato selezionato alcuno spazio di lavoro in produzione.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "cambiare spazio di lavoro desktop",
    "navigazione e notifiche desktop",
    "aiuto dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "7a12de128f1c4ceab28b06d44a6a77e580dcd7460a687ca7420fb9c8b6a2143d"
}
---
Il selettore degli spazi di lavoro cambia l’ID attivo usato dalle interrogazioni desktop di file, cartelle, ricerca e panoramica. Le righe possono mostrare lo spazio disponibile e un indicatore sintetico dello stato di sincronizzazione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano l’apertura del controllo dello spazio corrente, il confronto degli spazi autorizzati, l’attesa di Switching workspace e la verifica dei contenuti Files o Search dello spazio." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Scegli uno spazio di lavoro autorizzato, attendi la breve schermata sovrapposta e verifica una pagina la cui interrogazione usa il nuovo ID dello spazio. <a class="workflow-map-full" href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Prima di iniziare**

- Accedi a un account che appartiene ad almeno due spazi di lavoro.
- Completa i moduli con valori non salvati che vuoi mantenere associati allo spazio corrente prima di cambiare contesto.

## Procedura

1. Scegli il controllo dello spazio di lavoro corrente in cima alla barra laterale. Il menu elenca solo gli spazi restituiti per l’account connesso.
2. Controlla nome e icona di ogni riga. Se i dati di archiviazione sono disponibili, la riga mostra `_free_ free of _total_`; un punto o un indicatore di caricamento può segnalare coppie con errore, in sincronizzazione, in pausa o sincronizzate.
3. Scegli un altro spazio di lavoro. Un segno di spunta indica la riga attiva e dosya mostra **Cambio spazio di lavoro…** con l’icona e il nome scelti.
4. Attendi che la schermata sovrapposta si chiuda dopo due secondi. La selezione viene salvata come `dosya_active_workspace`, così un avvio successivo può richiedere lo stesso spazio se ne fai ancora parte.
5. Apri **File**, **Panoramica** o la ricerca e verifica che i contenuti appartengano allo spazio scelto. Le chiavi delle interrogazioni di file e ricerca includono l’ID dello spazio attivo e comportano un recupero separato dei dati.
6. Se lo spazio salvato non è disponibile, lascia che dosya passi al primo spazio autorizzato. Riapri il menu e verifica il segno di spunta prima di caricare, eliminare o condividere qualsiasi elemento.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Panoramica desktop di dosya dopo il cambio, per verificare il nome dello spazio di lavoro scelto e i relativi contenuti." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Verifica il nome dello spazio di lavoro e una pagina relativa a quello spazio prima di eseguire azioni sui file. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La barra laterale mostra il nuovo spazio di lavoro attivo e le pagine associate ne usano l’ID. L’elenco è considerato aggiornato per 10 secondi e si ricarica quando la finestra riceve il focus. Se il caricamento iniziale dopo l’accesso fallisce, si ripete tre volte a intervalli di 500 ms.

L’indicatore di sincronizzazione descrive le coppie assegnate allo spazio; non significa che ogni riga del registro globale Attività sia filtrata per spazio di lavoro. Controlla il nome della coppia prima di agire sui dati di Attività.

## Guide correlate

- [Usare l’area di notifica desktop](/desktop/desktop-system-tray)
- [Verificare gli aggiornamenti desktop](/desktop/desktop-check-updates)
