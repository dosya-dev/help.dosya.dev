---
{
  "articleId": "hc-change-display-name",
  "locale": "it",
  "revision": 1,
  "title": "Cambiare il nome visualizzato dell'account",
  "summary": "Aggiorna il nome completo per tutti gli spazi di lavoro, scopri il limite di 80 caratteri e verifica il nome salvato senza cambiare email o password.",
  "category": "account",
  "articleSlug": "change-display-name",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente con apps/web/src/pages/profile/identity.tsx, apps/api/src/pages/api/me/name.ts, packages/shared/src/validation/policy.ts e apps/api/src/pages/api/me/name.unit.test.ts. Nessuna richiesta ha raggiunto servizi di produzione o un fornitore di identità.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "cambiare nome visualizzato",
    "nome completo dosya",
    "nome profilo account",
    "account archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "a21f275c32bdebad7598a8fc022c1b4fcfdaea8caa1da5bf29edec9c4d3c56ef"
}
---
Il nome visualizzato in dosya corrisponde al campo **Nome completo** in **Profilo → Identità**. È visibile ai colleghi in tutti gli spazi di lavoro: salvando la modifica, cambi il nome associato all'account ovunque sia mostrato. Non cambiano email, password di accesso, proprietà dello spazio di lavoro o dei file.

I nomi possono contenere spazi, apostrofi, trattini e caratteri Unicode. dosya rimuove i caratteri di spaziatura iniziali e finali e i caratteri di formattazione invisibili, normalizza il testo salvato e consente al massimo **80 caratteri**. Un valore vuoto o composto solo da caratteri invisibili restituisce **Inserisci un nome.**; uno oltre il limite restituisce **Name is too long (max 80 chars)**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-light-href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/change-display-name-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/change-display-name-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/change-display-name-workflow-map-2026-10-14.webp" alt="Procedura nella sezione Identity del profilo per modificare Full name e salvare il nome visualizzato dell'account." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Modifica <strong>Full name</strong>, salvalo una volta e verifica l'intestazione dell'account senza cambiare <strong>Email address</strong>. <a class="workflow-map-full" href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-light-href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/change-display-name-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Profilo → Identità**. Nella vista web compatta, apri **Profilo** e scegli **Identità**.
2. Controlla l'email sotto il nome attuale per assicurarti di modificare l'account desiderato.
3. In **Nome completo**, inserisci il nome che i colleghi devono vedere. Il risultato normalizzato non deve superare 80 caratteri.
4. Scegli **Salva** accanto al campo.
5. Attendi la conferma **Saved — Your name has been updated.**
6. Ricarica **Identità** e apri uno spazio di lavoro in cui un altro membro possa vedere il nome dell'account.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Impostazioni Identity con il campo Full name, il comando Save e la riga Email address invariata." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Il campo <strong>Full name</strong> controlla il nome condiviso dell'account; la riga separata <strong>Email address</strong> rimane l'indirizzo di accesso e fatturazione. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Cosa cambia dopo il salvataggio

Il valore aggiornato viene salvato nell'account e i record di identità nella cache usati per l'autenticazione da browser e dispositivi mobili vengono invalidati. Alla successiva lettura dell'identità, i client possono quindi mostrare il nuovo nome. Le sessioni esistenti restano connesse.

Il nome può apparire negli elenchi dei membri, negli inviti, nelle attività di condivisione o in altre viste collaborative. Essendo una proprietà dell'account, non puoi assegnare un nome personale diverso a ogni spazio di lavoro.

## Risoluzione dei problemi

Se non succede nulla quando scegli **Salva**, rimuovi il contenuto composto solo da caratteri di spaziatura. Se un nome lungo viene rifiutato, riducilo a 80 caratteri o meno. Se la richiesta non va a buon fine, compare **Impossibile aggiornare.** seguito dal messaggio del server, oppure **Impossibile salvare la modifica.** se non è disponibile un motivo specifico.

Se il vecchio nome rimane in una vista aperta, aggiorna quella vista dopo la notifica di conferma. Se l'email è cambiata o viene richiesto un codice di verifica, stai usando il comando separato per cambiare email; annulla quella procedura prima di continuare.

## Risultato previsto

Il nuovo nome visualizzato appare dopo l'aggiornamento e nelle aree collaborative dell'account, mentre l'email di accesso e le sessioni attive restano invariate.

## Guide correlate

- [Aggiornare le impostazioni del profilo](/account/profile-settings)
- [Esaminare le sessioni](/account/sessions)
