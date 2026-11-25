---
{
  "articleId": "hc-share-preview-branding",
  "locale": "it",
  "revision": 1,
  "title": "Vedere l’anteprima dell’identità visiva delle condivisioni",
  "summary": "Confronta pagina di condivisione desktop e telefono, vista protetta e modello email reale prima di salvare l’identità visiva dello spazio di lavoro per i destinatari.",
  "category": "sharing",
  "articleSlug": "preview-branding",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificati implementazione locale dell’anteprima e test dell’endpoint: apps/web/src/pages/settings/branding.tsx; apps/web/src/pages/settings/branding-share-preview.tsx; apps/web/src/pages/settings/branding.test.tsx; apps/api/src/pages/api/workspaces/[id]/branding/preview-email.ts; apps/api/src/pages/api/workspaces/[id]/branding/preview-email.unit.test.ts. L’anteprima rilasciata in produzione non è stata provata.",
  "related": [
    "hc-share-branding",
    "hc-create-link"
  ],
  "keywords": [
    "anteprima identità visiva",
    "anteprima pagina condivisione",
    "logo spazio di lavoro",
    "condivisione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "128a9fd3a27293b6555e39e98add0abcbb716ecde9a1aeca145c9a6a8cc1a626"
}
---
L’anteprima dell’identità visiva mostra la presentazione per i destinatari senza creare condivisioni, inviare email o cambiare accessi. I membri con **access_settings** possono aprire la vista locale **Pagina di condivisione** anche se la pagina è di sola lettura; gli editor autorizzati possono anche vedere modifiche non salvate e richiedere la vista **Email** generata dal server.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/preview-branding-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-branding-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-branding-workflow-map-2026-10-14.webp" alt="Procedura di anteprima Branding con schede Share page ed Email, larghezze Desktop e Phone e stato di prova Password protected." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa ogni scheda e larghezza per controllare la bozza attuale, poi salva prima di confrontarla con una condivisione aperta senza accesso. <a class="workflow-map-full" href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/preview-branding-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Nell’app web dosya vai a **Impostazioni dello spazio di lavoro → Identità visiva**. Il caricamento richiede appartenenza allo spazio di lavoro e **access_settings**. Il pulsante **Vedi** resta disponibile quando `can_edit` è falso, anche con piano scaduto, revoca amministrativa o ruolo senza **manage_branding**; in questi casi i controlli mostrano i valori salvati in sola lettura.
2. Se puoi modificare, inserisci un **Nome del marchio** proposto, scegli il **Colore del marchio** a sei cifre, carica il logo se serve e imposta **Personalizza la pagina di condivisione**, **Personalizza le email** e **Nascondi il pulsante Salva su dosya**. Chi può solo leggere vede invece lo stato salvato del modulo. Se il nome è vuoto, l’esempio usa la presentazione dosya perché un’identità visiva incompleta non sarebbe applicata ai destinatari reali.
3. Scegli **Vedi** nel pannello **Anteprima**. La finestra si intitola **Cosa vedono i destinatari** e spiega: **File e mittente di esempio. Vedi anche le modifiche non salvate, ma i destinatari le vedranno solo dopo il salvataggio.**
4. Scegli **Pagina di condivisione**, poi alterna **App desktop** e **Telefono**. Telefono imposta la pagina simulata a 390 pixel. Controlla il file di esempio `Q4-report.pdf`, la dimensione di 2,4 MB e il tipo PDF, il nome del mittente, **Scarica**, **Copia il link** e, se non nascosto, **Salva su dosya**. La pagina simulata usa intenzionalmente i token scuri della pagina destinatario dosya in entrambi i temi dell’app; usa quindi i controlli di larghezza senza aspettarti versioni chiare e scure separate.
5. Attiva **Protetto da password**. L’esempio bloccato deve mostrare **Questo file è protetto da password**, un campo password, **Sblocca** e **Non serve un account.** Prima dello sblocco, nome del file, dimensione e mittente sono nascosti mentre gli elementi del marchio consentiti restano visibili. Disattiva l’interruttore per tornare all’esempio aperto.
6. Scegli **Email**. A differenza della simulazione locale della pagina di condivisione, questa scheda invia la bozza al server e richiede **access_settings**, **manage_branding**, un piano a pagamento che abiliti l’identità visiva e uno spazio di lavoro non revocato. Una richiesta non idonea segnala **Branding is available on paid plans.**; uno spazio revocato segnala **Branding has been disabled for this workspace. Contact support.**; un permesso di modifica mancante segnala **You do not have permission to change branding**. La richiesta attende 400 ms dopo l’ultima modifica alla bozza. Durante l’attesa il pannello mostra **Generazione dell’email…**; se la generazione fallisce mostra **Impossibile generare l’anteprima dell’email.**
7. Controlla testata email, logo e nome dello spazio di lavoro. Il colore del marchio non si applica all’email e l’esempio resta in bianco e nero. L’indirizzo del mittente rimane `noreply@dosya.dev`; l’anteprima non invia il messaggio di esempio.
8. Esci dalla finestra, correggi eventuali nomi tagliati, colori poco contrastati o loghi inadatti e riapri **Vedi**. Quando il risultato è adatto, scegli **Salva l’identità visiva** nella pagina delle impostazioni. Il caricamento o la rimozione del logo hanno già avuto effetto; nome, colore e interruttori richiedono questo salvataggio.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Schermata delle regole dello spazio di lavoro usata con l’anteprima per verificare che i controlli di sicurezza dei destinatari restino configurati." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Controlla separatamente le regole di accesso: l’anteprima visiva mostra la presentazione, non l’applicazione di password, destinatari, scadenza o download. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Cosa non dimostra l’anteprima

L’esempio della pagina di condivisione è una riproduzione locale nel browser della schermata destinatario, mentre il pannello Email proviene dal generatore del modello sul server ed è limitato agli editor autorizzati. Nessun pannello crea righe nel registro accessi, invia email, salva impostazioni dell’identità visiva, verifica un token di link reale o conferma la consegna a una casella. L’anteprima non può mostrare come si adatterà un nome reale insolitamente lungo perché usa valori fissi.

## Verificare dopo il salvataggio

Crea o riusa un link attivo non riservato, aprilo senza accesso effettuato e confronta nome dello spazio di lavoro, logo, colore, pulsanti e stato bloccato con la bozza. Se l’identità visiva email è importante, invia quella condivisione di prova a un indirizzo che controlli e verifica testata ricevuta, nome del mittente e indirizzo `noreply@dosya.dev`. Questo confronto reale dimostra che impostazioni salvate, idoneità e consegna al destinatario concordano.

## Risultato previsto

Le due schede mostrano la bozza attuale senza inviare contenuti o modificare lo spazio di lavoro. Dopo **Salva l’identità visiva**, le superfici consentite per i destinatari usano la bozza mentre le protezioni di accesso continuano a funzionare indipendentemente.

## Guide correlate

- [Personalizzare l’identità visiva della condivisione](/sharing/custom-branding)
- [Creare un link di condivisione](/sharing/create-link)
- [Leggere le statistiche dei link di condivisione](/sharing/analytics)
