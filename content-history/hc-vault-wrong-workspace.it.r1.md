---
{
  "articleId": "hc-vault-wrong-workspace",
  "locale": "it",
  "revision": 1,
  "title": "Mostrare gli spazi Vault dello spazio di lavoro corretto",
  "summary": "Passa nel Vault mobile allo spazio di lavoro associato allo spazio cifrato cercato, distingui i tuoi spazi da quelli condivisi con te e aggiorna in sicurezza l'elenco dell'account.",
  "category": "files",
  "articleSlug": "vault-wrong-workspace",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto al codice sorgente locale attuale per intestazione dello spazio di lavoro mobile, individuazione degli spazi Vault, filtro dello spazio attivo, elenco degli spazi condivisi, memorizzazione per account e sblocco il 2026-10-14. Immagini e testo ripetuto verificati rispetto alle istruzioni esistenti e al soggetto dello screenshot; migrazione: apps/help/scripts/rewrite-task-copy.mjs. Nessuna modifica a comportamento del prodotto o immagini.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "Vault spazio di lavoro sbagliato",
    "spazio di lavoro archiviazione cloud cifrata",
    "spazio Vault mancante",
    "cambiare spazio di lavoro Vault",
    "Vault di dosya"
  ],
  "sourceRevision": 3,
  "sourceHash": "396550a4814383f20dca5cab24c8ece703b6679ea3519a9c507da4eba0e442df"
}
---
Il Vault mobile usa lo spazio di lavoro nell'intestazione per filtrare **I miei spazi**. Uno spazio associato a un altro spazio di lavoro non appare lì finché non cambi contesto. Gli spazi condivisi da altri appaiono separatamente in **Condivisi con me**.

<figure class="help-screenshot"><a href="/screenshots/vault-workspace-scope-map-2026-10-14.webp"><img src="/screenshots/vault-workspace-scope-map-2026-10-14.webp" alt="Flusso per mostrare gli spazi Vault corretti: tocca l'intestazione dello spazio di lavoro per aprire Your workspaces; apri lo spazio e verifica una cartella prevista o un file innocuo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Schema dell'interfaccia: leggi l'intestazione dello spazio di lavoro Vault, cambia contesto, controlla My Spaces e poi Shared with me. <a href="/screenshots/vault-workspace-scope-map-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Verifica quale account dosya possiede o riceve lo spazio cercato.
- Identifica lo spazio di lavoro dosya ordinario associato a quello spazio.
- Mantieni riservate la password del Vault e la chiave di recupero offline. Cambiare spazio di lavoro non richiede di nuovo nessuno dei due valori mentre Vault resta sbloccato.
- Non creare uno spazio sostitutivo solo perché quello cercato manca dalla vista corrente.

## Passaggi: cambiare ambito dello spazio di lavoro Vault

1. Apri la scheda **Vault** e sbloccalo normalmente.
2. Leggi il nome dello spazio di lavoro nell'intestazione sopra il contenuto Vault.
3. Tocca l'intestazione dello spazio di lavoro per aprire **I tuoi spazi di lavoro**.
4. Scegli lo spazio di lavoro associato allo spazio mancante. Attendi la fine del cambio di spazio di lavoro.
5. Torna a **I miei spazi** e cerca il nome previsto.
6. Se è stato creato o rinominato su un altro dispositivo, attendi che il nome segnaposto individuato venga aggiornato dai metadati cifrati dello spazio.
7. Controlla **Condivisi con me** quando un'altra persona ha condiviso lo spazio. Gli spazi condivisi sono elencati separatamente dal filtro **I miei spazi** dello spazio di lavoro attivo.
8. Apri lo spazio e verifica una cartella prevista o un file innocuo.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Schermata di recupero Vault di dosya per sbloccare spazi cifrati con una chiave di recupero offline." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Lo sblocco tramite recupero ripristina l'accesso all'identità Vault. Non sceglie uno spazio di lavoro né sposta uno spazio tra spazi di lavoro. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

**I miei spazi** mostra gli spazi associati allo spazio di lavoro scelto e l'apertura di quello cercato ne mostra i contenuti decifrati. Uno spazio condiviso resta in **Condivisi con me** indipendentemente dallo spazio di lavoro attivo.

## Limiti e dettagli importanti

- L'elenco degli spazi conosciuti è memorizzato sul telefono per ogni account connesso. Passare a un altro account dosya cambia identità Vault ed elenco disponibili.
- Gli spazi precedenti senza un'associazione globale memorizzata allo spazio di lavoro possono apparire in più contesti.
- Creare **Nuovo spazio** lo associa allo spazio di lavoro attivo in quel momento. Controlla l'intestazione prima di crearne uno.
- Cambiare spazio di lavoro modifica il filtro dell'elenco; non decifra, copia, rinomina o sposta file cifrati.

## Risoluzione dei problemi

**Lo spazio di lavoro corretto non mostra spazi.** Verifica l'account dosya, sblocca Vault e attendi il completamento della richiesta iniziale di individuazione. Usa **Riprova** se il controllo dell'identità o degli spazi segnala un errore.

**Uno spazio ha un nome segnaposto.** Lascia brevemente aperto l'elenco sbloccato. dosya risolve i nomi in background dai metadati cifrati degli spazi.

**Lo spazio è condiviso, non di tua proprietà.** Cerca in **Condivisi con me**. È separato intenzionalmente da **I miei spazi**.

**Vault richiede informazioni di recupero.** Completa prima il normale sblocco o recupero. L'assistenza non può ricostruire una password del Vault o una chiave di recupero persa.

## Guide correlate

- [Recuperare Vault](/files/vault-recovery)
- [Risolvere problemi di sblocco Vault](/troubleshooting/vault-unlock)
