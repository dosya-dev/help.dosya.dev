---
{
  "articleId": "hc-vpn-fair-use",
  "locale": "it",
  "revision": 1,
  "title": "La tua quota dati mensile della VPN",
  "summary": "Controlla quanti dati di dosya VPN hai usato questo mese, cosa rientra nella quota di uso corretto di 500 GB e cosa succede se la raggiungi.",
  "category": "vpn",
  "articleSlug": "monthly-data-allowance",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificato localmente sul codice sorgente il 2026-11-27 rispetto a apps/api/src/lib/vpn/entitlement.ts, apps/api/src/lib/vpn/usage.ts, apps/api/src/lib/constants.ts, apps/api/migrations/0518_vpn.sql, apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw e apps/web/src/i18n/messages/en.json. Per questa guida il limite non è stato raggiunto su un account di prova.",
  "related": [
    "hc-vpn-privacy",
    "hc-vpn-plans",
    "hc-vpn-connect"
  ],
  "keywords": [
    "limite dati VPN",
    "uso corretto",
    "500 GB",
    "utilizzo VPN",
    "riquadro This month"
  ],
  "sourceRevision": 1,
  "sourceHash": "376aa2ba7bd0725e6317de1666575bf726e7fb714d035ab9bc14604a5c2b12a8"
}
---
dosya VPN include 500 GB di traffico per ogni mese solare, nel rispetto dell’uso corretto. La maggior parte delle persone ne usa solo una piccola frazione. La quota esiste perché poche connessioni molto intense non rallentino i server condivisi per tutti gli altri.

## Passaggi: controlla il tuo utilizzo

- **In un’app:** la schermata principale mostra un riquadro o una riga **This month**, per esempio **12.4 / 500 GB**.
- **Sul web:** apri **VPN** nell’app web. Il riquadro **This month** mostra la quantità usata e la data di azzeramento.

Il dato può essere in ritardo di qualche minuto rispetto all’utilizzo reale, perché i server comunicano i totali a intervalli.

## Risultato previsto

Vedi un unico dato per tutto l’account. Sul web, il riquadro indica anche la data in cui il dato torna a zero.

## Cosa viene conteggiato

- Contano entrambe le direzioni: ciò che scarichi e ciò che carichi attraverso la VPN.
- Tutti i dispositivi del tuo account confluiscono in un unico totale.
- Contano anche i dispositivi dietro un router che usa il tuo profilo.
- Il traffico a VPN disattivata non conta.

Indicativamente, un’ora di video HD corrisponde a circa 3 GB e un’ora di video 4K a circa 7 GB. Navigazione, email e messaggistica consumano molto meno.

## Quando si azzera il mese

L’utilizzo torna a zero all’inizio del 1° di ogni mese, in UTC. A seconda del tuo fuso orario, può essere la sera dell’ultimo giorno del mese o la mattina del 1°.

I dati non usati non passano al mese successivo.

## Se raggiungi la quota

La VPN si ferma per il resto del mese e l’app mostra:

> “You've used this month's fair-use allowance. The VPN is back on the 1st.”

Un dispositivo connesso in quel momento viene disconnesso entro pochi minuti. Il tuo account, i file, il piano e i dispositivi non subiscono modifiche e non viene addebitato nulla in più. Dopo l’azzeramento la VPN riprende a funzionare automaticamente.

Non è possibile acquistare altri dati VPN per il mese in corso. Se per lavoro ti serve regolarmente più della quota, [contatta l’assistenza](/troubleshooting/contact-support) e spiegaci per cosa la usi.

## Riduci il tuo utilizzo

- Disconnettiti mentre scarichi file di grandi dimensioni che non richiedono la VPN, come gli aggiornamenti dei giochi.
- Abbassa la qualità video nelle app di streaming.
- Controlla se ci sono app di copia di sicurezza o di sincronizzazione che caricano dati in background mentre sei connesso.
- Rimuovi i dispositivi VPN che non riconosci più. Consulta [Aggiungi, controlla e rimuovi i dispositivi VPN](/vpn/manage-devices).

## Cosa non conteggiamo

Conserviamo un solo totale per account e per mese. Non registriamo verso quali siti o servizi sono andati i dati e non li suddividiamo per app. [Cosa registra dosya VPN su di te](/vpn/what-we-record) elenca tutto ciò che conserviamo.

## Guide correlate

- [Cosa registra dosya VPN su di te](/vpn/what-we-record)
- [Chi può usare dosya VPN e come ottenerla](/vpn/plans-and-subscriptions)
- [Connettiti a dosya VPN e disconnettiti](/vpn/connect-and-disconnect)
