---
{
  "articleId": "hc-license-manage",
  "locale": "it",
  "revision": 1,
  "title": "Gestire i pacchetti di archiviazione riscattati",
  "summary": "Controlla fornitore, contributo e stato di scadenza o rinnovo di ogni pacchetto riscattato, poi verifica il suo effetto esatto sul limite totale di spazio dell’account.",
  "category": "account",
  "articleSlug": "manage-license-storage",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente rispetto a apps/web/src/pages/billing.tsx, apps/web/src/lib/license-timeline.ts, apps/api/src/pages/api/billing/status.ts e apps/api/src/lib/billing/provider-entitlement.ts il 2026-10-14. Le iscrizioni presso i fornitori in produzione non sono state modificate.",
  "related": [
    "hc-license-redeem",
    "hc-storage-usage",
    "hc-plan-cancel-downgrade",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "pacchetto riscattato",
    "spazio licenza",
    "spazio Gumroad",
    "scadenza pacchetto",
    "spazio assegnato",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "11dd01d24a9ad704eeb1c79aaa6a72aed4dbc629cb86b1407949be282392fde0"
}
---
La fatturazione elenca lo spazio attivato tramite licenze Gumroad e coupon dosya separatamente dall’abbonamento Stripe.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-license-storage-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/manage-license-storage-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" alt="Procedura dei pacchetti riscattati con fornitore, stato del ciclo di vita, quantità Adds e contributo nel riepilogo Storage." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Conta le righe dei pacchetti attivi, confronta i valori aggiunti con il riepilogo e usa <strong>Gestisci su Gumroad</strong> per le iscrizioni esterne. <a class="workflow-map-full" href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-license-storage-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Apri **Fatturazione → Pacchetti riscattati**. Ogni riga mostra nome del pacchetto, fornitore, intervallo quando noto, data di riscatto, stato temporale e **Aggiunge [dimensione]**.
2. Conta solo le righe con stato attivo. Le assegnazioni terminate o revocate restano visibili nella cronologia ma contribuiscono con zero byte.
3. Confronta il contributo dei pacchetti attivi con la relativa riga in **Riepilogo dello spazio di archiviazione** e il **Limite totale** in grassetto.
4. Per i pacchetti Gumroad scegli **Gestisci su Gumroad** per gestire l’iscrizione esterna. Il prossimo rinnovo visualizzato è stimato dalla data di acquisto; Gumroad controlla la data esatta dell’addebito.
5. Per un coupon a tempo, annota la data di fine mostrata. Da quel momento il relativo spazio non viene più conteggiato, senza eliminare i file esistenti.

Lo spazio riscattato si somma al piano base, alle opzioni aggiuntive Stripe e ai bonus degli inviti agli amici. Se, perso un contributo, l’utilizzo supera il nuovo totale, i caricamenti si fermano mentre i file restano intatti.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Ripartizione dello spazio in cui i pacchetti riscattati attivi si sommano a piano base, opzioni aggiuntive, inviti agli amici e Total limit." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Solo le assegnazioni attive aumentano questo totale; i pacchetti terminati o revocati restano nella cronologia e contribuiscono con zero byte. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Risultato previsto

Ogni pacchetto ha uno stato chiaro: attivo, in scadenza o terminato. Solo i contributi attivi sono inclusi nel limite effettivo di spazio dell’account.

Se un’iscrizione presso il fornitore è attiva ma la riga non è aggiornata, verificala su Gumroad e ricarica Fatturazione. Non riscattare ripetutamente lo stesso codice: le richieste in stato finale indicano che il link o il codice è usato, scaduto o non disponibile.

## Guide correlate

- [Riscattare una licenza di archiviazione](/account/redeem-license)
- [Verificare lo spazio dopo l’upgrade](/account/plan-verify-storage-upgrade)
