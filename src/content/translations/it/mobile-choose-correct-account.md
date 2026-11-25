---
{
  "articleId": "hc-mobile-choose-correct-account",
  "locale": "it",
  "revision": 1,
  "title": "Scegli l’account corretto su mobile",
  "summary": "Controlla l’email dell’account attivo e lo spazio di lavoro su mobile, poi cambia account in sicurezza senza conservare file nella cache, stato delle copie o instradamento delle notifiche push.",
  "category": "account",
  "articleSlug": "mobile-choose-correct-account",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente il 2026-10-14 con apps/mobile/app/(tabs)/settings.tsx, apps/mobile/app/profile.tsx, apps/mobile/src/files/WorkspaceSwitcher.tsx, apps/mobile/src/auth/authStore.ts, apps/mobile/src/auth/purge.ts e test dello store degli spazi di lavoro. Non è stato eseguito un cambio account reale.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "scegliere account corretto su mobile",
    "dettagli configurazione e permessi mobile",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 5,
  "sourceHash": "6105c55d4f89082379e031b5d2d004571e12cfbaa7b72085b94f40d9203ea026"
}
---
Su dosya mobile puoi accedere a un solo account alla volta. Controlla la scheda account e lo spazio di lavoro prima di caricare file, aprire una notifica privata o configurare la copia di sicurezza.

<figure class="help-screenshot"><a href="/screenshots/mobile-choose-correct-account-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-choose-correct-account-help-workflow-2026-10-14.webp" alt="Controllo dell’account su mobile: verifica dell’email nelle impostazioni, scelta dello spazio e nuovo accesso se l’identità è sbagliata." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Verifica l’identità prima di scegliere lo spazio di lavoro che riceverà caricamenti e attività di copia di sicurezza. <a href="/screenshots/mobile-choose-correct-account-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Impostazioni**. La scheda account in alto mostra il nome e l’email correnti; selezionala per aprire **Profilo** con la stessa identità.
2. In **Spazio di lavoro**, scegli **I miei spazi di lavoro**. Questa schermata è di sola lettura ed elenca gli spazi di lavoro, il ruolo **Proprietario**, **Amministratore**, **Membro** o **Visualizzatore** e la data di adesione dell’account.
3. Torna a una scheda e controlla il nome dello spazio di lavoro nell’intestazione. Tocca il nome per aprire **I tuoi spazi di lavoro** e scegliere quello desiderato. Lo spazio scelto viene salvato in modo sicuro per gli avvii successivi.
4. Se l’email è sbagliata, torna a **Impostazioni** e scegli **Esci**. Non puoi cambiare identità nella stessa sessione senza uscire.
5. In **Bentornato**, scegli **Continua con Google**, **Accedi con Apple**, **Continua con GitHub** oppure inserisci **Email** e **Password** corretti. L’indicatore **Ultimo utilizzo** identifica il metodo usato in precedenza con successo su questo dispositivo; non indica quale account del fornitore verrà scelto.
6. Dopo l’autenticazione e l’eventuale verifica a due fattori, ricontrolla la scheda account e l’elenco degli spazi prima di riprendere la copia di sicurezza o aprire file.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Informazioni sulla disponibilità di dosya su mobile e sui controlli di identità e spazio di lavoro." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Installa l’app dalla pagina mobile aggiornata, poi verifica l’identità con cui hai effettuato l’accesso. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Cambiare spazio di lavoro e cambiare account hanno effetti diversi. Il cambio di spazio mantiene la sessione e mostra per due secondi la schermata **Cambio spazio di lavoro…**. L’accesso a un altro account cancella subito la cache delle query dell’account precedente, poi rimuove lo stato locale dello spazio attivo, la coda dei caricamenti, la cronologia e le impostazioni della copia, lo stato dei contatti, la cronologia audio, la sessione Vault, i byte nella cache e il collegamento al provider File di iOS.

## Risultato previsto

L’email in **Impostazioni**, le voci in **I miei spazi di lavoro** e lo spazio di lavoro nell’intestazione appartengono tutti all’identità desiderata. I nuovi caricamenti e le notifiche dell’intero account usano ora quella sessione.

## Risoluzione dei problemi

**Il fornitore ha scelto l’identità sbagliata.** Esci, apri di nuovo l’accesso con lo stesso fornitore e usa il suo selettore di account. dosya non può cambiare la scelta di Google, Apple o GitHub nella propria interfaccia.

**Manca uno spazio di lavoro.** Conferma prima l’email di accesso. Poi aggiorna **I miei spazi di lavoro**; **Impossibile caricare gli spazi di lavoro** con **Riprova** indica un errore di caricamento, mentre **Nessun spazio** indica che l’API non ne ha restituito nessuno.

**Dopo il cambio account appare brevemente il vecchio contenuto.** Smetti di usare la schermata e riavvia l’app. L’app cancella le risposte in memoria prima di mostrare la nuova sessione; poi tenta di rimuovere i dati persistenti dell’account, senza garanzia di riuscita.

## Guide correlate

- [Installare il client mobile verificato](/account/mobile-install)
- [Controllare i permessi dopo il cambio account](/account/mobile-permissions)
