---
{
  "articleId": "hc-desktop-vault-spaces",
  "locale": "it",
  "revision": 1,
  "title": "Esplorare gli spazi Vault su desktop",
  "summary": "Trova gli spazi Vault associati allo spazio di lavoro attivo, distingui i tuoi da quelli condivisi e apri in sicurezza le cartelle cifrate su desktop.",
  "category": "desktop",
  "articleSlug": "desktop-vault-spaces",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/desktop/src/renderer/components/vault/VaultBrowser.tsx, VaultSpaces.tsx, apps/desktop/src/renderer/lib/vault/store.ts e apps/api/src/pages/api/e2ee/my-workspaces.ts. Il comportamento in produzione non è stato provato e non è stata eseguita alcuna azione in produzione.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "spazi Vault desktop",
    "Vault nell’app desktop",
    "guida dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "2a6645559ece7b0e766423781270d870b5b061258177f9f8ca0fe42ad7c6be53"
}
---
Gli spazi Vault sono contenitori cifrati end-to-end nell’app desktop. L’elenco riguarda l’account con cui hai effettuato l’accesso: **I miei spazi** mostra gli spazi che hai creato per lo spazio di lavoro di archiviazione attivo, mentre **Condiviso con me** mostra quelli cifrati a cui un altro utente dosya ti ha concesso accesso.

<figure class="help-screenshot"><a href="/screenshots/desktop-vault-spaces-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vault-spaces-help-workflow-2026-10-14.webp" alt="Flusso Vault desktop con My Spaces, Shared with me, uno spazio scelto e il percorso delle sue cartelle cifrate." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Scegli lo spazio Vault corretto prima di seguire il percorso delle sue cartelle cifrate. <a href="/screenshots/desktop-vault-spaces-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Accedi all’app desktop dosya e scegli lo spazio di lavoro di archiviazione di cui ti servono gli spazi. Vault è disponibile per gli account connessi senza attivare un piano separato.
- Sblocca **Vault** con la password di cifratura del Vault o la chiave di recupero. Il navigatore degli spazi è nascosto mentre Vault è bloccato.
- Attendi il primo aggiornamento. Un elemento appena condiviso può inizialmente mostrare **Spazio condiviso** mentre il client ne decifra il nome reale in background.

## Passaggi

1. Scegli **Vault** nella barra laterale desktop. L’intestazione sbloccata deve mostrare **Cifratura end-to-end** e un pulsante **Blocca**.
2. In **I miei spazi**, scegli lo spazio legato allo spazio di lavoro di archiviazione attivo. Qui compaiono anche gli spazi meno recenti senza un’associazione salvata.
3. Usa **Condiviso con me** per uno spazio concesso da un altro membro. Questi spazi restano visibili quando cambi spazio di lavoro di archiviazione attivo perché l’autorizzazione appartiene al tuo account.
4. Apri una scheda di cartella con etichetta **Cartella cifrata**. Usa il percorso di navigazione in cima per tornare alla radice dello spazio o a una cartella precedente.
5. Verifica che i nomi di file e cartelle corrispondano allo spazio desiderato prima di caricare, scaricare o aprire **Membri**.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Panoramica di Vault dosya che illustra la cifratura sul client e l’archiviazione cifrata sul servizio." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vault cifra i contenuti dei file sul dispositivo prima che dosya li archivi. <a href="/screenshots/vault-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Come funziona la scelta dello spazio

Quando apri uno spazio, l’app verifica la cronologia firmata delle appartenenze, decifra l’indice localmente e carica la cartella radice. Il server restituisce solo gli ID degli spazi a cui appartiene l’account connesso. Uno spazio creato su questo dispositivo viene mantenuto come record fondatore attendibile localmente; uno spazio scoperto o condiviso si apre con controlli di attendibilità al primo utilizzo.

Il menu degli spazi si comprime automaticamente quando l’area visibile è larga 1.000 pixel o meno. Per larghezze maggiori usa il comando **Comprimi** o **Espandi**; la preferenza è salvata solo su questo computer.

## Se uno spazio manca o non si apre

- **Impossibile verificare la presenza di spazi condivisi.** Verifica che la sessione desktop sia online, poi blocca e sblocca Vault per richiedere di nuovo l’elenco delle appartenenze dell’account.
- **Impossibile aprire lo spazio.** Non ricreare lo spazio. Riprova dopo aver verificato connessione e appartenenza: crearne un altro produce un contenitore cifrato diverso.
- Un ex membro non riceve più lo spazio nell’elenco dopo la revoca. Chiedi a un membro con il permesso necessario nello spazio di lavoro di concedere di nuovo l’accesso.
- Quando cambi account, prima di caricare quello successivo il client cancella dalla memoria i nomi degli spazi, lo spazio attivo, i membri e la chiave di recupero mostrata una sola volta dell’account precedente.

## Risultato previsto

Lo spazio scelto si apre alla radice cifrata, il suo nome reale sostituisce l’eventuale segnaposto temporaneo e il navigatore elenca solo le voci decifrate per quello spazio. La sola navigazione non carica, elimina, rinomina né cambia le appartenenze.

## Guide correlate

- [Capire Vault](/files/vault-overview)
- [Recuperare Vault](/files/vault-recovery)
