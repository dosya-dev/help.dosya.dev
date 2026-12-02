---
{
  "articleId": "hc-personas",
  "locale": "it",
  "revision": 4,
  "title": "Trovare le persone e assegnare loro un nome con Personas",
  "summary": "Attiva Personas sul dispositivo, assegna nomi alle persone nelle foto, correggi o rimuovi gruppi e gestisci i dati cifrati dei volti e le impostazioni dello spazio di lavoro.",
  "category": "files",
  "articleSlug": "personas",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Fonti verificate in locale il 2026-11-08: apps/web/src/pages/personas/index.tsx, apps/web/src/pages/personas/first-run.tsx, apps/web/src/pages/personas/persona.tsx, apps/web/src/pages/settings/personas.tsx, apps/web/src/components/personas/name-field.tsx, apps/web/src/components/personas/progress-card.tsx, apps/web/src/components/layout/global-search.tsx, apps/web/src/i18n/messages/en.json e src/pages/biometric-data-policy.astro. Non sono stati testati: lettura dei volti sul dispositivo, sincronizzazione tra dispositivi, propagazione delle eliminazioni e precisione del riconoscimento. L’informativa collegata è la versione del repository datata 2026-11-01.",
  "related": [
    "hc-search-files",
    "hc-vault-overview",
    "hc-smart-search"
  ],
  "keywords": [
    "funzionalità Personas",
    "persone nelle foto",
    "riconoscimento dei volti",
    "assegnare nomi alle persone",
    "dati biometrici",
    "sul dispositivo"
  ],
  "sourceRevision": 2,
  "sourceHash": "92f6dcc09e7d2fc39a5bff146320bd92eac1bf2e9d81f4bf12f2fd1df408a8c5"
}
---
Personas raggruppa le foto in base alle persone presenti, così puoi assegnare loro un nome e ritrovare le foto in seguito. È disponibile su tutti i piani, anche quello gratuito, ed è disattivato finché non lo attivi per te in uno spazio di lavoro.

## Attiva Personas

1. Scegli lo spazio di lavoro e apri **Personas** nella barra laterale di File. Nell’app mobile si trova nel menu laterale della scheda **File**.
2. Scegli **Avvia la lettura su questo dispositivo**.
3. Se richiesto, imposta la password del Vault o sblocca il Vault con quella che hai già. Conserva il codice di recupero in un luogo sicuro. [Scopri di più su Vault](/files/vault-overview).
4. Durante la lettura tieni dosya aperto in una scheda del browser visibile. Il riquadro di avanzamento mostra **Read … photos on this device**. I telefoni possono leggere anche in background (consulta [Personas sul telefono](/files/personas-read-on-phone)) e l’app desktop legge ogni volta che è aperta (consulta [Personas su un computer](/files/personas-read-on-computer)).

I risultati sono personali. Attivare Personas non lo attiva per gli altri membri dello spazio di lavoro né condivide nomi e gruppi con loro.

Usa **Pausa** e **Riprendi** nel riquadro di avanzamento per controllare la lettura su questo dispositivo. Se la pagina mostra **Questo browser non può leggere le foto. I tuoi altri dispositivi sì.** (o **Questo dispositivo non può leggere le foto** nelle app), usa un altro dispositivo supportato per leggere le foto, oppure segui [Risolvere i problemi di lettura delle foto in Personas](/files/personas-not-reading). Questo browser può comunque mostrare le persone rilevate sugli altri tuoi dispositivi.

Personas legge le immagini fisse a cui hai accesso. Esclude video, file del Vault, foto nascoste o protette da password, cartelle bloccate, cestino e cartelle che scegli di escludere.

## Assegna un nome a una persona e ritrovala

1. Apri una persona in **Personas**.
2. Scegli **Aggiungi nome** accanto alla persona senza nome.
3. Inserisci un nome da 1 a 60 caratteri, poi scegli **Salva** o premi Invio. Usa un nome non ancora assegnato a un’altra persona.
4. Usa il campo di ricerca in alto nell’app oppure premi Comando+K su Mac o Ctrl+K su Windows. Digita l’inizio del nome, poi scegli la persona sotto **Persone**. [Scopri come funziona la ricerca](/files/search-files).

Per rinominare una persona usa la matita accanto al nome. Nomi e correzioni arrivano sugli altri tuoi dispositivi collegati tramite l’indice cifrato delle persone.

## Correggi un gruppo

Se una foto contiene la persona sbagliata, apri il menu **Opzioni della foto** e scegli **Non è questa persona** o **Non è {name}**. Questo corregge il gruppo senza eliminare la foto.

Se due gruppi mostrano la stessa persona, aprine uno e scegli **Unisci con…**. Scegli la persona corrispondente e controlla nome e copertina nella finestra di unione.

Scegli **Cambia copertina** per selezionare la foto usata per la persona, oppure usa **Imposta copertina** nel menu di una foto.

## Rimuovi una persona o elimina il tuo indice

Per rimuovere una persona, apri la sua pagina, scegli **Rimuovi persona** e conferma con **Rimuovi persona**. I dati del volto e il nome vengono rimossi dal tuo indice. Le foto rimangono. L’indice ricorda i volti rimossi, così, se le stesse foto vengono rilette, la persona non ricompare subito.

Per le opzioni dello spazio di lavoro, apri **Impostazioni di Personas**:

- **Leggi su questo dispositivo** mette in pausa o riprende la lettura qui.
- **Cartelle escluse → Aggiungi cartella** esclude da Personas le foto di quella cartella.
- Disattivare **Personas in questo spazio di lavoro** o scegliere **Elimina le mie persone dallo spazio di lavoro** chiede una conferma. **Disattiva ed elimina** rimuove persone, nomi e correzioni per questo spazio di lavoro.

L’eliminazione viene applicata agli altri tuoi dispositivi alla successiva sincronizzazione. Disattivare Personas non elimina le foto.

## Dati dei volti e privacy

I volti vengono letti sul tuo dispositivo. Il riconoscimento non avviene sui server di dosya. L’indice delle persone viene cifrato prima di lasciare il dispositivo e dosya non può leggere volti, gruppi o nomi conservati per la sincronizzazione.

La password del Vault o il codice di recupero sblocca la chiave dell’indice. Se perdi entrambi, dosya non può recuperare nomi e gruppi. I tuoi dispositivi possono rileggere le foto per creare un nuovo indice.

Consulta l’[Informativa sui dati biometrici](https://dosya.dev/biometric-data-policy/) per sapere tutto su dati dei volti, accesso, eliminazione e responsabilità quando le foto ritraggono altre persone. Secondo l’informativa, i dati cifrati eliminati possono restare nelle copie di sicurezza per il recupero fino a 30 giorni.

## Risultato previsto

Quando il dispositivo ha letto le foto idonee, Personas mostra gruppi a cui puoi dare un nome e che puoi correggere. I tuoi dispositivi possono sincronizzare l’indice cifrato senza condividere quei nomi con gli altri membri dello spazio di lavoro.

## Guide correlate

- [Cercare file nello spazio di lavoro corretto](/files/search-files)
- [Conoscere dosya Vault](/files/vault-overview)
- [Trovare file con Smart Search](/files/smart-search)
