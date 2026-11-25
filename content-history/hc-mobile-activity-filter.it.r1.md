---
{
  "articleId": "hc-mobile-activity-filter",
  "locale": "it",
  "revision": 1,
  "title": "Filtrare l’attività dello spazio di lavoro su mobile",
  "summary": "Filtra l’attività dello spazio di lavoro su mobile per categoria, membro e azione; scopri il limite di 50 membri e cosa fare se non trovi eventi.",
  "category": "account",
  "articleSlug": "mobile-activity-filter",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/mobile/app/activity.tsx, apps/mobile/src/activity/ActivityFilterSheet.tsx, apps/mobile/src/activity/api.ts, apps/api/src/pages/api/activity.ts e ai test dei permessi di attività. Non sono stati interrogati dati di attività né eseguite operazioni in produzione.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "filtrare attività mobile",
    "attività e notifiche mobile",
    "assistenza dosya",
    "archiviazione cloud sicura"
  ],
  "sourceRevision": 5,
  "sourceHash": "4345e9c84163bc1afb5a524b63630355218100cd9ed2d82a9fe6ff6b352342b2"
}
---
La schermata **Attività** dell’app mobile filtra il registro di controllo dello spazio di lavoro attivo. Il filtro è di sola lettura: cambia le righe richieste e non modifica mai file, membri o eventi registrati.

<figure class="help-screenshot"><a href="/screenshots/mobile-activity-filter-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-activity-filter-help-workflow-2026-10-14.webp" alt="Filtro delle attività nell’app mobile con opzioni per categoria, membro e azione prima di applicare i filtri al feed." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Il pannello dei filtri conserva le modifiche come bozza finché Show activity non le applica. <a href="/screenshots/mobile-activity-filter-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Un membro deve avere il permesso `view_activity` nello spazio di lavoro. L’accesso limitato a una cartella non è sufficiente perché il feed copre tutto lo spazio di lavoro. Anche l’elenco **Membro** richiede `view_team_members`; senza questo permesso l’attività può caricarsi mentre la sezione del filtro mostra **Nessun membro da filtrare.**

## Passaggi

1. Nell’app mobile, usa il nome dello spazio di lavoro in alto per scegliere quello da esaminare. Durante il cambio compare **Cambio spazio di lavoro…** per due secondi, mentre le richieste del nuovo spazio vengono aggiornate.
2. Apri **Impostazioni**, poi scegli **Attività** sotto **Spazio di lavoro**.
3. Scegli **Filtra**. Il pannello si intitola **Filtra attività** e contiene le sezioni **Categoria**, **Membro** e **Azione**.
4. Scegli uno o più valori. Le azioni proposte nell’ultima sezione dipendono dalle categorie scelte; rimuovere una categoria elimina anche le azioni non più visibili.
5. Scegli **Mostra attività**. Le modifiche in bozza non vengono inviate finché non usi questo pulsante. Toccando lo sfondo chiudi il pannello e scarti la bozza.
6. Leggi il conteggio sopra l’elenco. Un risultato filtrato appare, per esempio, come **12 attività (filtrati)**. Anche il pulsante dei filtri mostra il numero di selezioni attive.

Il client invia all’API gli elenchi di categorie e azioni e limita la selezione dei membri a **50 ID utente**. I risultati ripartono dalla pagina 1 a ogni modifica di un filtro; l’API restituisce **30 righe per pagina** per impostazione predefinita.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Informazioni sulla disponibilità dell’app mobile dosya per identificare l’app supportata prima di aprire i filtri Attività." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Usa la versione mobile corrente affinché il filtro Attività corrisponda al catalogo del server. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Appaiono solo gli eventi che corrispondono a tutti i filtri applicati. Se non ce ne sono, la schermata mostra **Nessun risultato corrisponde ai filtri.** Scegli **Cancella filtri**, oppure riapri il pannello e scegli **Cancella tutti**, per ripristinare il feed senza filtri.

## Risoluzione dei problemi

**La pagina Attività restituisce un errore di permesso.** Il messaggio del server è **You don't have permission to view the activity log**. Chiedi a un proprietario dello spazio di lavoro di concedere `view_activity`; cambiare un filtro locale non può aggirare il permesso.

**La sezione Membro è vuota.** L’accesso all’attività e quello all’elenco dei membri sono separati. Un ruolo con `view_activity` ma senza `view_team_members` non può scegliere tra i membri, anche se i filtri per categoria e azione continuano a funzionare.

**Le righe meno recenti non si caricano.** Le righe già presenti restano visibili con **Impossibile caricare di più. Riprova.** Scegli **Riprova** quando la connessione torna disponibile. **Carica precedenti** appare finché esiste un’altra pagina.

## Guide correlate

- [Verificare i permessi del telefono per accedere all’attività](/account/mobile-permissions)
- [Analizzare gli avvisi dopo aver filtrato l’attività](/troubleshooting/notifications)
