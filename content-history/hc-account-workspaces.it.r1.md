---
{
  "articleId": "hc-account-workspaces",
  "locale": "it",
  "revision": 1,
  "title": "Esamina tutti gli spazi di lavoro del tuo account",
  "summary": "Consulta l'elenco I miei spazi di lavoro, verifica gli spazi a cui appartieni e il tuo ruolo e usa il selettore per esaminarne file o impostazioni.",
  "category": "account",
  "articleSlug": "manage-workspaces",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato rispetto a apps/web/src/pages/profile/workspaces.tsx, apps/web/src/lib/workspace-dashboard.ts, apps/api/src/pages/api/workspaces/index.ts e apps/api/src/lib/workspace/member-workspaces.ts. La verifica è rimasta locale e non ha effettuato richieste a produzione, database o fornitori.",
  "related": [
    "hc-switch-workspaces",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "spazi di lavoro account",
    "appartenenza spazio di lavoro",
    "ruolo spazio di lavoro",
    "spazi di lavoro archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "701035c0ebbbf68e69629588d3b3eb51795c377aa8d97a296ae2ee692039fed6"
}
---
La pagina del profilo **I miei spazi** elenca gli spazi di lavoro a cui appartieni. Mostra tutti quelli accessibili con l'account connesso che non sono in eliminazione, inclusi quelli di altri proprietari. La pagina non cambia lo spazio attivo e non permette di aprire gli spazi dalle rispettive righe.

Ogni voce mostra il nome e l'icona dello spazio di lavoro, il tempo trascorso dall'ingresso e il ruolo. I ruoli predefiniti sono **Proprietario**, **Amministratore**, **Membro** e **Lettore**. Un ruolo definito nello spazio appare come **Ruolo su misura**, perché l'elenco non riceve il nome del ruolo personalizzato.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-workspaces-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/manage-workspaces-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" alt="Elenco degli spazi di lavoro dell'account con nomi e ruoli, prima di passare a uno spazio da esaminare." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Controlla prima la riga dello spazio, poi usa il selettore degli spazi di lavoro per esaminarne file o impostazioni. <a class="workflow-map-full" href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-workspaces-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Profilo** e scegli **I miei spazi**. Nella vista web su telefono, apri prima **Profilo** e scegli la riga **I miei spazi**.
2. Confronta il nome e l'icona dello spazio di lavoro con quelli dello spazio che cerchi. L'elenco segue la data di creazione degli spazi, non l'ordine di apertura recente.
3. Leggi l'indicatore del ruolo. Il ruolo **Proprietario** dà il controllo sulla proprietà dello spazio; **Amministratore**, **Membro** e **Lettore** hanno permessi diversi. Se vedi **Ruolo su misura**, verifica il nome preciso nelle impostazioni del team dello spazio.
4. Se non riconosci uno spazio, annota il tempo indicato sotto **Dal**.
5. Per esaminare i contenuti, usa il selettore principale degli spazi di lavoro e scegli lo stesso spazio. Controlla di nuovo il nome prima di modificare file, membri, regole di archiviazione o impostazioni di condivisione.
6. Per lasciare o eliminare uno spazio di lavoro, usa l'azione prevista per l'appartenenza o per lo spazio. L'elenco del profilo è di sola lettura.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Area profilo dosya da cui aprire l'elenco My workspaces dell'account." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Dal profilo puoi aprire <strong>My workspaces</strong>, dove trovi gli spazi di lavoro dell'account senza cambiare quello corrente. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Cosa include l'elenco

Il server esclude gli spazi di lavoro il cui stato dei contenuti è già **deleting**. Le normali sessioni nel browser e su dispositivo mobile ricevono tutti gli spazi a cui appartiene l'utente connesso. Una chiave API vincolata a uno spazio riceve solo quello spazio, ma l'accesso tramite chiave API non è la normale procedura del profilo.

L'appartenenza agli spazi di lavoro altrui non conta nel limite di creazione del piano gratuito. Il limite riguarda gli spazi di proprietà dell'account: al massimo **3**. La pagina può quindi mostrare più di tre appartenenze.

## Risoluzione dei problemi

Se la pagina indica **Nessun spazio**, verifica l'email nell'intestazione del profilo e aggiorna la pagina. Se manca uno spazio di lavoro, potresti non farne più parte oppure lo spazio potrebbe essere in eliminazione. Se vedi **Ruolo su misura**, apri la pagina del team di quello spazio per vedere il nome e i permessi del ruolo.

Se non riconosci uno spazio, evita di modificarne i contenuti finché non hai identificato il proprietario e l'invito. Nella segnalazione indica la data di ingresso e il nome dello spazio di lavoro.

## Risultato previsto

Puoi riconoscere ogni spazio di lavoro elencato, capire il ruolo mostrato e passare allo spazio desiderato solo se serve un'ulteriore verifica.

## Guide correlate

- [Cambiare spazio di lavoro](/account/switch-workspaces)
- [Lasciare o eliminare uno spazio di lavoro](/workspaces/member-removal)
