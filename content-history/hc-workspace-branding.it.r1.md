---
{
  "articleId": "hc-workspace-branding",
  "locale": "it",
  "revision": 1,
  "title": "Configurare l’identità visiva dello spazio di lavoro",
  "summary": "Configura l’identità visiva nei piani a pagamento, visualizza anteprime di pagine ed email, controlla i limiti delle immagini e le regole dell’identificativo permanente.",
  "category": "workspaces",
  "articleSlug": "branding",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Esaminato rispetto a apps/web/src/pages/settings/branding.tsx, apps/api/src/pages/api/workspaces/[id]/branding.ts, branding/logo.ts, branding/handle.ts, branding/preview-email.ts, apps/api/src/lib/branding/entitlement.ts e migrazione 0196. Revisione locale dei sorgenti senza azioni in produzione.",
  "related": [
    "hc-share-branding",
    "hc-share-preview-branding"
  ],
  "keywords": [
    "identità visiva spazio di lavoro",
    "logo spazio di lavoro",
    "impostazioni marchio",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "f0329dea3ed23e40cf999cc4b52b9119b25682db1eed8f674cd3e8e6622b0c27"
}
---
L’identità visiva cambia ciò che le persone esterne vedono nelle pagine pubbliche di condivisione e nelle email di notifica. È disponibile nei piani a pagamento; il piano gratuito mantiene l’identità visiva dosya.

I ruoli predefiniti Proprietario e Amministratore possono modificarla perché dispongono sia di **Accedi alle Impostazioni** sia di **Gestisci l’identità visiva**. Un ruolo personalizzato richiede entrambi. Solo il proprietario può richiedere l’identificativo permanente del link.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/branding-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/branding-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/branding-workflow-map-2026-10-14.webp" alt="Sequenza dell’identità visiva: apertura di Configure, anteprima della pagina pubblica e salvataggio di nome, logo e colore approvati." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa l’anteprima destinatario prima di salvare: il caricamento del logo è immediato, mentre nome, colore e interruttori attendono **Save branding**. <a class="workflow-map-full" href="/screenshots/branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/branding-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Effetti dei controlli

| Controllo | Regola e risultato per il destinatario |
| --- | --- |
| **Logo** | Solo PNG, JPEG o WebP, al massimo 2 MiB (2.097.152 byte). File vuoti, GIF e SVG vengono rifiutati. Un caricamento riuscito sostituisce subito il logo pubblico. |
| **Nome del marchio** | Necessario prima che appaia qualsiasi personalizzazione. Gli spazi esterni vengono rimossi; massimo 48 caratteri, senza interruzioni di riga o caratteri di controllo. |
| **Colore del marchio** | Valore esadecimale facoltativo a sei cifre, per esempio `#B4472E`. Colora gli elementi della pagina; l’email resta in bianco e nero. |
| **Pagina e link di condivisione** | Mostra nome, logo e colore sulla pagina pubblica e usa nell’URL l’identificativo permanente richiesto. |
| **Email** | Usa il nome del marchio nell’intestazione e nel nome visualizzato del mittente. L’indirizzo resta `noreply@dosya.dev` e gli oggetti identificano ancora dosya.dev. |
| **Nascondi il pulsante Salva su dosya** | Rimuove quel pulsante solo quando l’identità visiva della pagina di condivisione è attiva. |

## Passaggi

1. Nello spazio di lavoro previsto apri **Impostazioni → Informazioni sullo spazio di lavoro** e trova **Identità visiva**.
2. Scegli **Configura**. Se la riga indica **Branding is available on Starter and up**, il piano attuale del proprietario non include la funzione. Se **Configura** è disattivato, controlla il ruolo o contatta l’assistenza se lo spazio segnala che la funzione è stata disabilitata.
3. Carica un logo non riservato. Nell’anteprima verifica margini trasparenti, ritaglio e contrasto in entrambi i temi.
4. Inserisci **Nome del marchio** e, se vuoi, **Colore del marchio**. Il nome è necessario prima che logo, colore o interruttori per i destinatari abbiano effetto.
5. Scegli **Pagina e link di condivisione**, **Email** e **Nascondi il pulsante Salva su dosya** per le superfici approvate dall’organizzazione.
6. Apri **Anteprima → Vedi**. L’anteprima della condivisione usa i valori non salvati; quella email usa il modello reale, ma viene restituita solo al browser e non invia messaggi.
7. Scegli **Salva l’identità visiva**, poi apri una condivisione di prova in una finestra senza accesso per controllare la vista del destinatario.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Impostazioni dello spazio di lavoro con il contesto attivo da cui si apre la riga Branding." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Verifica il nome dello spazio attivo prima di aprire Branding: ogni spazio conserva la propria identità per i destinatari. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Richiedere un identificativo permanente per i link

Il proprietario può inserire un identificativo da 3 a 30 caratteri. Deve usare lettere minuscole, numeri e trattini singoli, iniziare e terminare con una lettera o un numero ed evitare nomi riservati o già assegnati. Le verifiche di disponibilità sono limitate a 30 al minuto per utente autenticato.

Leggi la finestra di conferma prima di scegliere **Assegna definitivamente**. L’identificativo richiesto produce URL della forma `dosya.dev/s/@yourname/…`; non può essere cambiato nell’interfaccia dello spazio, non viene liberato revocando l’identità visiva e richiede l’assistenza per modificarlo.

## Ripristino e azzeramento

- **Usa un’immagine PNG, JPEG o WebP.** Il tipo MIME dichiarato o la firma del file non sono supportati. Esporta una nuova immagine raster.
- **I loghi non devono superare 2 MB.** Comprimi o ridimensiona l’origine sotto 2.097.152 byte.
- **A brand name can be at most 48 characters.** Accorcia il nome visibile; gli spazi esterni vengono rimossi al salvataggio.
- **Use a six-digit hex colour, for example #B4472E.** Inserisci tutte e sei le cifre dopo `#`.
- **You do not have permission to change branding.** Chiedi a un proprietario di concedere **Accedi alle Impostazioni** e **Gestisci l’identità visiva**, oppure di effettuare la modifica.
- **Branding is available on paid plans.** Il piano effettivo del proprietario non include `white_label`; l’identità salvata resta disponibile per un successivo aggiornamento del piano.
- **Ripristina l’aspetto di dosya** cancella nome e colore e poi rimuove il logo. I tre interruttori e l’identificativo permanente restano invariati. Se la rimozione del logo fallisce dopo l’azzeramento del testo, l’interfaccia mostra **Ripristino parziale** per consentire un nuovo tentativo.

## Risultato previsto

La pagina di condivisione salvata mostra nome approvato, logo e colore facoltativi; l’email mantiene indirizzo dosya.dev e convenzioni dell’oggetto. Aggiornando la pagina dell’identità visiva ricompaiono i valori salvati e l’identificativo permanente resta in sola lettura.

## Guide correlate

- [Personalizzare l’identità visiva](/sharing/custom-branding)
- [Vedere l’anteprima dell’identità visiva](/sharing/preview-branding)
