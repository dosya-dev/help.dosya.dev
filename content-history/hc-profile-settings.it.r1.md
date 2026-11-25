---
{
  "articleId": "hc-profile-settings",
  "locale": "it",
  "revision": 1,
  "title": "Modificare i dati del profilo e le impostazioni dell'account",
  "summary": "Naviga nelle impostazioni del profilo dosya, aggiorna i dati personali, scopri come funzionano gli account solo OAuth e quali modifiche di sicurezza disconnettono i dispositivi.",
  "category": "account",
  "articleSlug": "profile-settings",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato localmente rispetto a apps/web/src/pages/profile/index.tsx, apps/web/src/pages/profile/identity.tsx, apps/web/src/pages/profile/password.tsx, apps/api/src/pages/api/me/name.ts, apps/api/src/pages/api/me/avatar.ts, apps/api/src/lib/access/rest-scope.ts e apps/api/src/lib/auth-guards.ts. Non sono state effettuate modifiche al profilo in produzione. Il paragrafo sulla lingua dell'interfaccia è stato verificato sul codice sorgente il 2026-10-22 rispetto a apps/web/src/pages/profile/appearance.tsx, apps/web/src/components/language-field.tsx e apps/web/src/components/language-menu.tsx.",
  "related": [
    "hc-two-factor",
    "hc-sessions",
    "hc-api-key"
  ],
  "keywords": [
    "profilo",
    "cambiare nome",
    "cambiare email",
    "immagine del profilo",
    "impostazioni account",
    "notifiche",
    "spazio di archiviazione cloud sicuro",
    "guida di dosya"
  ],
  "sourceRevision": 6,
  "sourceHash": "b68351af4c99698942c81002dd6e377b92bedd4a8acfb63d4dcb415019e91aee"
}
---
dosya suddivide le impostazioni dell'account in pagine dedicate. Su desktop, la barra laterale raggruppa **Identità**, **Aspetto**, **Password e 2FA**, **Chiavi API**, **Sessioni**, **Notifiche**, **Integrazioni**, **App IA collegate**, appartenenza agli spazi di lavoro, privacy ed eliminazione dell'account. In un browser della larghezza di un telefono, /profile mostra le stesse destinazioni come elenco. Le schermate web delle impostazioni usano la sessione attiva. A livello API, le chiavi con ambito completo possono attualmente aggiornare il nome visualizzato con `PUT /api/me/name` e caricare un avatar con `POST /api/me/avatar`; le chiavi limitate non possono effettuare queste modifiche, mentre email, password, autenticazione a due fattori, sessioni, privacy ed eliminazione hanno propri vincoli che richiedono una sessione.

<figure class="help-screenshot"><a href="/screenshots/profile-settings-help-workflow-2026-10-14.webp"><img src="/screenshots/profile-settings-help-workflow-2026-10-14.webp" alt="Schema del profilo in quattro passaggi: menu Profile, immagine avatar sotto 2 MB, comando Change email e richiesta della password attuale." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le schede illustrate mostrano l'apertura del profilo, la scelta di un piccolo avatar, la modifica dell'email e l'inserimento della password attuale. <a href="/screenshots/profile-settings-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Profilo → Identità** per controllare nome, email e avatar dell'account attivo, mese di iscrizione e numero di spazi di lavoro.
2. Modifica il nome e scegli **Salva**. Un nome vuoto dopo la rimozione degli spazi non viene inviato. Se la modifica riesce, compare **Saved — Your name has been updated.**
3. Per sostituire l'avatar, scegli la foto. Il selettore del browser accetta PNG, JPEG, WebP o GIF; il client rifiuta file superiori a 2 MB con **File too large — Image must be under 2 MB**.
4. Considera il cambio di email un'operazione di sicurezza. Inserisci il nuovo indirizzo, conferma la password attuale e usa il codice a sei cifre inviato alla casella del nuovo indirizzo. Scade dopo 10 minuti e consente 5 tentativi; tra le richieste di codici occorre attendere 30 secondi. Il vecchio indirizzo resta quello di accesso fino alla conferma. Gli account solo OAuth devono impostare una password prima di cambiare email.
5. Usa **Password e 2FA** per password e secondi fattori. Un account creato solo con Google, GitHub o Apple mostra **Non impostato** e **Imposta una password**; impostare una password aggiunge l'accesso con email e password.
6. Controlla **Sessioni** dopo aver cambiato la password. L'aggiornamento conserva la credenziale utilizzata e revoca subito le altre credenziali dei browser e dei dispositivi mobili.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Pagina Identity di dosya con campo Full name, pulsante Save, email verificata, data di iscrizione e numero di spazi di lavoro." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La scheda identità visibile mostra il nome salvato sopra l'email verificata di sola lettura e i dettagli dell'iscrizione. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Scegli la lingua dell'interfaccia in **Profilo → Aspetto → Lingua**. La scelta viene salvata in questo browser. L'eliminazione dell'account ha una pagina dedicata alle operazioni irreversibili e non rientra nella normale modifica del profilo.

## Risultato previsto

Ogni modifica salvata aggiorna il profilo e mostra una notifica di conferma. Le modifiche all'identità riguardano l'account in tutti gli spazi di lavoro. Le operazioni di sicurezza possono inviare un'email al proprietario e revocare gli altri dispositivi; cambiare avatar o nome visualizzato non modifica file archiviati o ruoli negli spazi di lavoro.

## Guide correlate

- [Configurare l'autenticazione a due fattori](/account/two-factor)
- [Controllare le sessioni attive](/account/sessions)
- [Creare una chiave API](/developers/api-key)
