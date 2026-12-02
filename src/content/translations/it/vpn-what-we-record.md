---
{
  "articleId": "hc-vpn-privacy",
  "locale": "it",
  "revision": 1,
  "title": "Cosa registra dosya VPN su di te",
  "summary": "Scopri esattamente cosa conserva dosya VPN quando ti connetti, cosa non vede o non conserva mai, dove si trova la tua chiave e quale resolver DNS usa la VPN.",
  "category": "vpn",
  "articleSlug": "what-we-record",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificato localmente sul codice sorgente il 2026-11-27 rispetto a apps/api/migrations/0518_vpn.sql, apps/api/src/lib/vpn/usage.ts, apps/api/src/lib/vpn/lifecycle.ts, apps/api/src/pages/api/internal/vpn/node/sync.ts, apps/api/src/lib/audit/non-audited.ts, apps/api/src/pages/api/vpn/index.ts, apps/vpn-node/image/setup.sh e apps/vpn-node/README.md. Questa guida descrive il servizio così come era realizzato in quella data; non costituisce consulenza legale e non sostituisce l’informativa sulla privacy.",
  "related": [
    "hc-vpn-overview",
    "hc-vpn-fair-use",
    "hc-sessions"
  ],
  "keywords": [
    "log VPN",
    "nessun log",
    "privacy VPN",
    "quali dati conserva la VPN",
    "DNS"
  ],
  "sourceRevision": 1,
  "sourceHash": "fc58820727c9686a9ab7fbd9e4c804dc69d432c40a57155896c94f3e7a098746"
}
---
Abbiamo progettato dosya VPN per conservare il meno possibile, pur continuando a far funzionare il servizio e a farne rispettare i limiti. Questa guida spiega cosa significa in pratica.

## Cosa non registriamo mai

- **I siti web e i servizi che usi.** I server non registrano le destinazioni e nessuna informazione al riguardo viene inviata ai nostri sistemi.
- **Il contenuto del tuo traffico.**
- **L’indirizzo da cui ti connetti.** I server VPN ci comunicano l’utilizzo solo in base alla chiave del dispositivo. I nostri sistemi rifiutano qualsiasi rapporto che includa l’indirizzo di un client.
- **La tua chiave privata.** Viene creata sul tuo dispositivo, o nel tuo browser per i profili WireGuard, e non lo lascia mai.

## Cosa conserviamo

| Cosa | Perché | Dettaglio |
| --- | --- | --- |
| Dati usati al mese | Per applicare la quota di uso corretto | Un totale per account per ogni mese, caricamento più download. Nessuna suddivisione per sito, app o città. |
| I tuoi dispositivi VPN | Perché i server possano riconoscerli | Il nome e il tipo che hai indicato, la chiave pubblica, quando è stato aggiunto e quando è stato rimosso. |
| Quando ogni dispositivo si è connesso l’ultima volta | Per mostrarlo nel tuo elenco dei dispositivi | Una data e ora per dispositivo, aggiornata mentre è connesso. |
| Chi ha avviato un server | Per limitare quanti server avvia un account | Quando il tuo **Connect** avvia una città inattiva, registriamo che il tuo account ha avviato quella città e quando. Connettersi a una città già attiva non lascia alcuna registrazione di questo tipo. |

Non conserviamo una cronologia delle tue connessioni. Oltre ai due dati indicati sopra, cioè l’orario dell’ultima connessione di ciascun dispositivo e gli avvii dei server, non esiste alcun elenco di sessioni, orari o durate.

## Passaggi: controlla cosa conserviamo per il tuo account

1. Accedi all’app web e apri **VPN** nella barra laterale.
2. Guarda **Your devices**. Ogni riga è un dispositivo memorizzato con l’orario dell’ultima connessione.
3. Guarda **This month**. Quel dato è il totale memorizzato per il mese in corso.

## Risultato previsto

Un elenco di dispositivi e un totale mensile sono i dati VPN legati al tuo account che puoi controllare da solo. Se rimuovi un dispositivo da lì, smette di connettersi entro 2 minuti.

## Cosa sa un server VPN mentre sei connesso

Per instradare il traffico, un server in funzione tiene necessariamente in memoria l’indirizzo attuale e la chiave pubblica del tuo dispositivo. I nostri server sono configurati per tenere i log di sistema solo in memoria, non su disco. Quando un server viene eliminato dopo che la sua città è diventata inattiva, quella memoria scompare.

## Ricerche DNS

Mentre sei connesso, il tuo dispositivo invia le ricerche DNS attraverso il tunnel a Quad9 (9.9.9.9 e 149.112.112.112), un resolver pubblico indipendente. Quad9 vede le ricerche arrivare dal server dosya, non dal tuo indirizzo. Noi non gestiamo né registriamo queste ricerche.

## Il tuo account dosya è separato

L’accesso a un’app VPN è un normale accesso a dosya. Come ogni altra sessione, compare nell’elenco delle sessioni del tuo account con il dispositivo e la posizione approssimativa. Quella registrazione riguarda l’accesso, non ciò che fai attraverso la VPN. Consulta la [guida alle sessioni](/account/sessions).

I pagamenti per un piano o per un abbonamento VPN sono gestiti dal nostro fornitore dei pagamenti, da Apple o da Google e vengono registrati come acquisti.

## Cosa possono ancora vedere gli altri

- **Il tuo fornitore di accesso a internet** vede che invii traffico cifrato a un server dosya VPN, e quanto.
- **I siti web** vedono l’indirizzo del server dosya e possono comunque identificarti tramite account, cookie o impronta digitale del browser.
- **L’azienda che ospita i nostri server** può vedere il traffico che esce dal server verso i siti web, come con qualsiasi VPN.

Una VPN migliora la privacy sulle reti non affidabili e nasconde il tuo indirizzo ai siti. Non ti rende anonimo.

## Guide correlate

- [Come funziona dosya VPN](/vpn/how-it-works)
- [La tua quota dati mensile della VPN](/vpn/monthly-data-allowance)
- [Controlla le sessioni attive](/account/sessions)
