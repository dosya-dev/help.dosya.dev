---
{
  "articleId": "hc-rename-group",
  "locale": "it",
  "revision": 1,
  "title": "Rinominare un gruppo per organizzare i file",
  "summary": "Rinomina un gruppo personale in dosya Desktop mantenendo file e cartelle aggiunti e risolvi in sicurezza nomi vuoti o troppo lunghi, accessi mancanti ed errori di salvataggio.",
  "category": "files",
  "articleSlug": "rename-group",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato il 2026-10-14 rispetto a apps/desktop/src/renderer/pages/GroupsPage.tsx, apps/desktop/src/renderer/lib/groups-api.ts, apps/mobile/app/groups.tsx, apps/mobile/src/groups/api.ts, apps/web/src/components/files-sidebar.tsx, apps/api/src/pages/api/groups/[id].ts e apps/api/src/pages/api/groups/[id].unit.test.ts. La ridenominazione non è stata eseguita in produzione.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "rinominare gruppo",
    "preferiti e gruppi",
    "guida di dosya",
    "spazio di archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "1c0aa5f37e79914837af1afdc8f5d4b674bce53581525d2e1956b14c1d9f88fe"
}
---
I gruppi sono collegamenti personali: solo chi li crea li vede, anche quando più persone appartengono allo stesso spazio di lavoro. Rinominare un gruppo cambia l'etichetta e lascia al loro posto tutti i file e le cartelle aggiunti.

Il comando attuale per rinominare si trova in **dosya desktop**. La barra laterale del browser e la schermata mobile **I miei gruppi** consentono di creare, aprire o eliminare gruppi, ma attualmente non offrono Rinomina.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-group-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rename-group-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rename-group-workflow-map-2026-10-14.webp" alt="Percorso per rinominare un gruppo in dosya Desktop dalla pagina Groups al campo del nome e al segno di spunta per salvare." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Rinomina il collegamento personale nella sua posizione, poi confronta il numero di elementi prima e dopo il salvataggio. <a class="workflow-map-full" href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-group-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Apri dosya Desktop, scegli lo spazio di lavoro corretto e scegli **Gruppi** nella barra laterale.
- Annota il numero attuale di elementi del gruppo. Un gruppo può contenere file e cartelle di posizioni diverse nello spazio di lavoro.
- Il tuo account deve ancora appartenere allo spazio di lavoro, avere accesso alla pagina File ed essere proprietario del gruppo. Essere proprietario o amministratore dello spazio di lavoro non consente di modificare il gruppo di un'altra persona.

## Passaggi

1. Trova la scheda del gruppo e scegli il pulsante con la matita, il cui suggerimento è **Rinomina**.
2. Sostituisci il testo nel campo del nome. Gli spazi iniziali e finali vengono rimossi all'invio.
3. Mantieni il nome, senza tali spazi, tra 1 e 100 caratteri. Il segno di spunta è disattivato per un valore vuoto o superiore a 100 caratteri.
4. Scegli il segno di spunta per salvare. Anche Invio invia un valore non vuoto; Esc o il pulsante X annullano la modifica.
5. Attendi l'aggiornamento dell'elenco dei gruppi, poi riapri o esamina la scheda rinominata.

Il server risponde a un valore vuoto con “Group name is required” e a uno di 101 caratteri con “Group name too long.” Un gruppo mancante, eliminato o di un'altra persona viene segnalato come “Group not found”; un ex membro riceve “Access denied.” La notifica di errore desktop mostra il messaggio del server e lascia disponibile la modifica per correggerla.

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Area Groups per identificare un gruppo personale e confrontare il numero di elementi prima e dopo la ridenominazione." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Il punto colorato e il numero di elementi identificano lo stesso gruppo personale dopo il cambio di nome. <a href="/screenshots/organize-create-group-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La scheda mostra il nuovo nome senza spazi iniziali e finali, mentre colore, numero di elementi, collegamenti a file e cartelle e contenuti archiviati rimangono invariati. La ridenominazione non sposta dati né modifica l'accesso ai file di alcuno.

Non esiste una cronologia separata per annullare il nome di un gruppo. Se hai salvato un'etichetta errata, scegli di nuovo **Rinomina** e ripristina il testo precedente.

## Risoluzione dei problemi

**Il comando di ridenominazione manca.** Usa dosya Desktop. Nella versione verificata le viste dei gruppi su browser e mobile non lo offrono.

**Il gruppo è scomparso.** Controlla lo spazio di lavoro attivo e l'account connesso. I gruppi sono personali, quindi cambiando account vedrai una raccolta diversa.

**Il salvataggio non è riuscito e rimane il vecchio nome.** Correggi la lunghezza o riprova dopo aver ripristinato la connessione. L'API aggiorna il nome solo dopo una richiesta riuscita, quindi un rifiuto non rinomina parzialmente il gruppo.

## Guide correlate

- [Organizzare i file](/files/organize-files)
- [Cercare i file](/files/search-files)
