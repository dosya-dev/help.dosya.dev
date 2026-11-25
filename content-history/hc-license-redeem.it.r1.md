---
{
  "articleId": "hc-license-redeem",
  "locale": "it",
  "revision": 1,
  "title": "Riscattare una licenza o un coupon di archiviazione",
  "summary": "Riscatta in sicurezza una licenza Gumroad o un coupon dosya, conferma il pacchetto e la durata e verifica il contributo nel registro dello spazio dell’account.",
  "category": "account",
  "articleSlug": "redeem-license",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente rispetto a apps/web/src/pages/redeem.tsx, apps/api/src/pages/api/licenses/redemption-intents.ts, apps/api/src/pages/api/licenses/redemption-claims/[claim].ts e apps/api/src/pages/api/licenses/redemption-claims/[claim]/activate.ts il 2026-10-14. Il riscatto in produzione non è stato tentato.",
  "related": [
    "hc-license-manage",
    "hc-checkout-verify",
    "hc-storage-usage",
    "hc-contact-support"
  ],
  "keywords": [
    "riscattare licenza",
    "licenza Gumroad",
    "codice coupon",
    "pacchetto di archiviazione",
    "riscattare codice",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "9d60b77eae70f48d9c7414a801c7fea75b4a5540917693df4bda5f2a4e1b34ea"
}
---
La pagina di riscatto accetta una **Licenza Gumroad** o un **Codice coupon**, scambia il codice segreto con una richiesta opaca monouso e conserva solo quest’ultima durante l’accesso.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-light-href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/redeem-license-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/redeem-license-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/redeem-license-workflow-map-2026-10-14.webp" alt="Flusso di riscatto: licenza Gumroad o codice coupon, richiesta protetta, conferma dell’account e spazio attivo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Inserisci il codice segreto una sola volta, prosegui con la richiesta opaca, attiva il pacchetto controllato e verifica che lo spazio sia attivo sull’account desiderato. <a class="workflow-map-full" href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-light-href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/redeem-license-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Apri `/redeem`, scegli l’origine corretta e inserisci il codice. Il campo Gumroad accetta al massimo 128 caratteri; quello coupon 64. Entrambi rifiutano i caratteri di controllo e i coupon seguono il formato `DOSYA-…`.
2. Prosegui con **Protezione del codice di licenza**. La pagina indica che il codice viene scambiato con una richiesta e non viene salvato nel browser.
3. Accedi all’account dosya desiderato o crealo, poi verifica la sua email. Il riscatto rifiuta gli indirizzi non verificati con **Verify your dosya.dev email before redeeming a license.**
4. Controlla nome del pacchetto, spazio aggiunto, fornitore, intervallo o data di fine e totale cumulato attuale. Conferma l’attivazione una volta sola.
5. Controlla **Spazio attivo**, poi apri Fatturazione → **Pacchetti riscattati** e confronta il contributo con **Limite totale**.

La richiesta opaca dura 15 minuti. Cinque tentativi con coupon sconosciuti provocano un blocco di 15 minuti; la creazione di richieste è limitata a 10 tentativi per IP all’ora. Un’interruzione del fornitore restituisce **We could not verify this license right now. Please try again.** e conserva la richiesta per riprovare. L’API segnala come riprovabili una contesa temporanea della riserva o **This redemption is already in progress. Please try again shortly.**; una richiesta riservata a un altro account o un codice usato, scaduto, non valido o non disponibile richiede l’account proprietario o una richiesta valida diversa.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Registro dello spazio con il contributo del pacchetto riscattato e il suo effetto sul limite totale in grassetto." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confronta la quantità aggiunta dal pacchetto con il registro per non scambiare un riscatto duplicato o non aggiornato per nuova capacità. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

Il pacchetto aggiunge una volta i byte indicati, il codice grezzo non resta nello stato di continuazione del browser e la fatturazione registra il ciclo di vita dell’assegnazione.

Per **This coupon code was already used** o **Questo link di riscatto è scaduto**, procurati un nuovo codice valido. Usa **Riscatta un altro pacchetto** solo per un pacchetto diverso.

## Guide correlate

- [Gestire i pacchetti riscattati](/account/manage-license-storage)
- [Verificare lo spazio dopo un aggiornamento](/account/plan-verify-storage-upgrade)
