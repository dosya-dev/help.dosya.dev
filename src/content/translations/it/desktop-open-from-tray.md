---
{
  "articleId": "hc-desktop-open-from-tray",
  "locale": "it",
  "revision": 1,
  "title": "Aprire dosya dall’area di notifica o dalla barra dei menu",
  "summary": "Apri o ricrea la finestra dosya dall’area di notifica Windows o Linux o dalla barra dei menu macOS mentre la sincronizzazione resta attiva nel processo residente in background.",
  "category": "desktop",
  "articleSlug": "desktop-open-from-tray",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminati localmente apps/desktop/src/main/tray.ts, apps/desktop/src/main/index.ts, apps/desktop/src/main/window-show.ts, apps/desktop/src/main/window-reclaim.ts e apps/desktop/src/main/window-reclaim.test.ts. Gli ambienti nativi delle aree di notifica in produzione non sono stati controllati.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "aprire desktop da area di notifica",
    "navigazione e notifiche desktop",
    "assistenza dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "55e7850db770091be3f89ba10ade9e5772cd91d5d258202b521c5150432502e5"
}
---
Chiudere la finestra dosya normalmente la nasconde senza terminare l’app. L’icona nell’area di notifica o nella barra dei menu può mostrarla di nuovo e continua a riflettere lo stato della sincronizzazione mentre il renderer è nascosto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" alt="Quattro riquadri: leggere il suggerimento dell’icona, scegliere Open dosya, ricreare la finestra dopo il rilascio del renderer a cinque minuti e usare Quit dosya solo per fermare il processo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Apri la finestra residente dall’area di notifica dopo una chiusura normale o il rilascio del renderer e usa Quit dosya solo per terminare il processo. <a class="workflow-map-full" href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Prima di iniziare**

- Cerca l’icona **dosya** nell’area di notifica Windows/Linux o nella barra dei menu macOS.
- Se un desktop Linux non mostra l’icona, avvia di nuovo dosya: verrà chiesto all’istanza già attiva di mostrare o ricreare la finestra nascosta.

## Procedura

1. Controlla il suggerimento dell’icona. Mostra **dosya** prima che lo stato sia disponibile o `dosya - _sync summary_` quando il motore di sincronizzazione ha comunicato lo stato corrente.
2. Fai un clic sull’icona o apri il suo menu e scegli **Apri dosya**. Windows accetta anche un doppio clic.
3. Attendi che la finestra principale appaia e riceva il focus. Se il renderer nascosto è stato rilasciato dopo i cinque minuti predefiniti, dosya crea una nuova finestra invece di ripristinare il vecchio renderer.
4. Dopo la ricreazione, verifica account e spazio di lavoro previsti. Posizione e dimensioni della finestra vengono conservate, così come l’autenticazione e il motore di sincronizzazione del processo principale quando la finestra viene nascosta o rilasciata.
5. Controlla i comandi di sincronizzazione nell’area di notifica se necessario: **Riprendi sincronizzazione** o **Sospendi la sincronizzazione**, **Sincronizza tutto ora** e **Apri la cartella di sincronizzazione** compaiono quando esistono coppie; **Carica file…** apre il percorso di caricamento.
6. Usa **Esci da dosya** solo se il processo deve terminare. Chiudere la finestra visibile riporta in background le versioni con area di notifica supportata senza eseguire la procedura di uscita.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Panoramica desktop dosya dopo la riapertura della finestra dall’area di notifica o dalla barra dei menu." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Verifica che la finestra ricreata o mostrata ritorni allo spazio di lavoro connesso desiderato. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

dosya diventa visibile e aggiorna lo stato della sincronizzazione alla visualizzazione. Può essere continuata in background anche se il rilascio della finestra nascosta dopo cinque minuti ha distrutto il renderer.

Se l’icona manca dopo la chiusura della finestra, avvia di nuovo dosya. Su Windows e Linux il gestore dell’istanza unica chiede al processo residente di mostrare o ricreare la finestra; macOS usa la normale procedura di attivazione.

## Guide correlate

- [Usare l’area di notifica desktop](/desktop/desktop-system-tray)
- [Verificare gli aggiornamenti desktop](/desktop/desktop-check-updates)
