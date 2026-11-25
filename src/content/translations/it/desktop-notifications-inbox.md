---
{
  "articleId": "hc-desktop-notifications-inbox",
  "locale": "it",
  "revision": 1,
  "title": "Esaminare le notifiche desktop",
  "summary": "Usa la campanella e la posta in arrivo completa delle notifiche desktop, segna o rimuovi elementi, carica pagine precedenti e scopri quali azioni hanno destinazioni desktop.",
  "category": "desktop",
  "articleSlug": "desktop-notifications-inbox",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificati localmente apps/desktop/src/renderer/components/notifications/NotificationBell.tsx, apps/desktop/src/renderer/pages/NotificationsPage.tsx, apps/desktop/src/renderer/lib/notifications-api.ts e apps/api/src/pages/api/notifications/index.ts. Il comportamento in produzione non è stato provato e nessuno stato delle notifiche è stato modificato.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "posta in arrivo notifiche desktop",
    "navigazione e notifiche desktop",
    "assistenza dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "9f0b8b29f5eebaa855167cbd0db742e65a7d62dc9fd4c2e55593d960e40b0547"
}
---
Le notifiche desktop appartengono all’account dosya connesso. La campanella nella barra del titolo offre un’anteprima di dieci elementi; **Vedi tutto** apre la posta in arrivo paginata per messaggi personali e generali meno recenti.

<figure class="help-screenshot"><a href="/screenshots/desktop-notifications-inbox-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-notifications-inbox-help-workflow-2026-10-14.webp" alt="Flusso notifiche desktop: badge delle non lette, anteprima di dieci elementi della campanella, link View all e azioni della posta in arrivo completa." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Usa la campanella per l’attività recente, poi apri la posta in arrivo completa se l’elemento è troppo vecchio per comparire nell’anteprima. <a href="/screenshots/desktop-notifications-inbox-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Accedi all’account che deve ricevere la notifica. L’accesso alla posta in arrivo è legato all’account e non è limitato da piano o ruolo nello spazio di lavoro.
- Verifica che l’app desktop sia online. Il riepilogo delle non lette si aggiorna ogni 60 secondi; aprendo la campanella viene richiesta una nuova anteprima.
- Considera un’azione della notifica come un’azione reale sul prodotto. Leggi titolo, testo, autore, tempo trascorso e destinazione prima di scegliere un’azione.

## Procedura

1. Scegli la campanella **Notifiche** nella barra del titolo. La sua etichetta accessibile include il numero esatto delle non lette; il badge visibile mostra **99+** quando supera 99.
2. In **Notifiche**, esamina i dieci elementi più recenti raggruppati per giorno. Una notifica non letta ha un punto e un titolo più marcato. La riga sotto può mostrare tempo relativo e nome dell’autore.
3. Fai clic su una riga per segnarla come letta. Se il percorso web salvato ha un equivalente desktop, dosya apre anche la destinazione; altrimenti l’elemento resta leggibile senza navigare verso un percorso non funzionante.
4. Usa **Segna tutte lette** per rimuovere lo stato non letto da tutte le notifiche personali e generali attive dell’account.
5. Scegli il comando **Chiudi _titolo_** per nascondere un elemento. Le azioni nella notifica possono anche nasconderlo o aprire una destinazione desktop supportata.
6. Scegli **Vedi tutto** per la pagina completa **Notifiche**. Richiede 30 elementi per pagina e mostra **Carica precedenti** finché rimane un cursore; il server accetta al massimo 50 elementi per richiesta.
7. Scegli **Impostazioni** dall’anteprima per aprire le impostazioni del profilo desktop quando vuoi cambiare le preferenze delle notifiche.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Panoramica dell’app desktop dosya con la campanella delle notifiche nella barra del titolo specifica della piattaforma." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La campanella si trova nella barra del titolo e si apre verso il lato visibile della finestra su ogni piattaforma desktop. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Lettura, rimozione e navigazione

Lettura e rimozione aggiornano il server e invalidano il riepilogo delle non lette. La posta in arrivo completa applica subito la modifica nell’interfaccia; se la richiesta fallisce, scarta lo stato provvisorio e recupera l’elenco dal server.

Rimuovere è diverso da leggere. Un elemento letto resta nella cronologia, mentre uno rimosso è escluso dalle successive richieste della posta in arrivo. L’interfaccia desktop non offre un pulsante per annullare la rimozione: verifica il titolo prima di scegliere X.

I percorsi delle notifiche sono creati come percorsi web e associati a destinazioni desktop note. Le azioni di navigazione non supportate sono intenzionalmente nascoste. Un messaggio può quindi essere valido anche se un clic sulla riga non lascia la posta in arrivo.

## Risoluzione dei problemi

- **Caricamento…** che non termina indica di solito una sessione scaduta o un errore di rete. Riconnettiti, accedi di nuovo se necessario e riapri la campanella.
- **Sei in pari.** significa che la ricerca corrente non ha elementi visibili; può apparire anche dopo aver rimosso l’ultimo elemento.
- Se un badge resta non aggiornato dopo la lettura, attendi la modifica e l’aggiornamento del riepilogo o chiudi e riapri la campanella.
- Se **Carica precedenti** non funziona, mantieni la pagina corrente e riprova più tardi. Le notifiche caricate sono deduplicate per ID, quindi riprovare non crea righe duplicate.
- Una notifica di un altro account non compare dopo aver cambiato account; torna a quello che l’ha ricevuta.

## Risultato previsto

Campanella e posta in arrivo completa mostrano solo le notifiche visibili dell’account autenticato. Lo stato di lettura persiste, la rimozione esclude l’elemento dagli elenchi futuri, le pagine precedenti si caricano in gruppi cronologici e solo le azioni con destinazioni desktop valide avviano la navigazione.

## Guide correlate

- [Usare l’area di notifica desktop](/desktop/desktop-system-tray)
- [Verificare gli aggiornamenti desktop](/desktop/desktop-check-updates)
