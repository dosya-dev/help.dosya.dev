---
{
  "articleId": "hc-api-key-naming",
  "locale": "it",
  "revision": 1,
  "title": "Come scegliere un nome per la chiave API che indichi responsabile e scopo",
  "summary": "Scegli un nome facile da cercare, entro 64 caratteri, che identifichi il client e lo scopo. Se devi cambiarlo, sostituisci la credenziale in sicurezza.",
  "category": "developers",
  "articleSlug": "api-key-naming",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-15 rispetto a apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts e apps/api/src/lib/api-key-limits.ts. Stato produzione: la procedura rivista di denominazione e sostituzione non è ancora stata verificata sul servizio attivo.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "nome chiave API",
    "gestione chiave API",
    "assistenza dosya",
    "API archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "b50f196712df3a7b903dab95e4fdf50bc4bd2be57b734fb95c94ea2fefd09774"
}
---
Il nome di una chiave API è un’etichetta ricercabile salvata accanto alla credenziale. dosya non lo suddivide in campi per responsabile, ambiente o scopo e consente nomi duplicati.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-naming-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-naming-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" alt="Quattro pannelli mostrano come scegliere una convenzione basata su client e scopo, inserire un nome entro 64 caratteri, cercare la riga mascherata e sostituire la chiave se il nome non è più corretto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro pannelli mostrano come scegliere una convenzione basata su client e scopo, inserire un nome entro 64 caratteri, cercare la riga mascherata e sostituire la chiave se il nome non è più corretto. <a class="workflow-map-full" href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-naming-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Scegli una convenzione utile

In **Profilo → Chiavi API**, la finestra **Crea una chiave API** chiede **A cosa serve?** e suggerisce `e.g. rclone backup`. Puoi usare una convenzione come `client-environment-owner` o `client-purpose`, per esempio `rclone-prod-ops`. È una scelta organizzativa, non un formato imposto dal server.

## Passaggi

1. Identifica l’applicazione, l’ambiente e il team o la persona responsabile della credenziale.
2. Componi un nome breve con gli elementi distintivi, evitando di includere il segreto, dati dei clienti o numeri di ticket temporanei.
3. Inseriscilo in **A cosa serve?** e rimani entro il limite di 64 caratteri.
4. Scegli permessi e restrizioni, premi **Genera la chiave** e conserva separatamente dal nome il valore `dos_…`, che viene mostrato una sola volta.
5. Torna alla tabella delle chiavi API e usa **Cerca nome o prefisso** per verificare che la nuova riga sia individuabile senza ambiguità.
6. Se il nome non è più corretto, crea una chiave sostitutiva con le stesse impostazioni e il nome corretto, migra il client e revoca la vecchia chiave.

## Convalida e identità

Gli errori API esatti sono `Name is required` e `Name must be 64 characters or less`. Nell’interfaccia web compare il testo di aiuto **Solo un’etichetta per riconoscerla in seguito.** Il nome non è un valore di autenticazione e non è necessario che sia univoco.

L’elenco mostra un’impronta mascherata e permette di cercare per nome o prefisso salvato. Non puoi modificare direttamente i nomi esistenti. La chiave sostitutiva ha un segreto diverso: attendi che il client sia aggiornato prima di revocare la vecchia chiave.

L’account può avere al massimo 20 chiavi API; il piano gratuito ne consente 3. Le chiavi scadute contano ancora finché non vengono eliminate.

## Risultato previsto

Puoi riconoscere la riga dal nome e dall’impronta mascherata senza esporre la credenziale e risalire al client prima di sostituire o revocare la chiave.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Pagina REST API di dosya, con i link Get API Key e View SDKs, come riferimento per scegliere un nome che indichi il responsabile e lo scopo della chiave API." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Pagina REST API di dosya, con i link Get API Key e View SDKs, come riferimento per scegliere un nome che indichi il responsabile e lo scopo della chiave API. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Guide correlate

- [Creare una chiave API](/developers/api-key)
- [Scegliere gli ambiti della chiave](/developers/api-key-scopes)
