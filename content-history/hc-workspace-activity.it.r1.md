---
{
  "articleId": "hc-workspace-activity",
  "locale": "it",
  "revision": 1,
  "title": "Leggere attività e dettagli di controllo dello spazio",
  "summary": "Filtra il registro attività, espandi un evento per i dettagli di indagine e scopri quali record e nomi sono visibili al tuo ruolo.",
  "category": "workspaces",
  "articleSlug": "activity",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Esaminati pagina Attività, filtri, paginazione, dettagli espansi e controlli di visibilità rispetto all’app web e all’API locali e ai test di visibilità il 2026-10-12. Gli eventi negli screenshot usano dati rappresentativi isolati.",
  "related": [
    "hc-link-activity",
    "hc-workspace-folder-access",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "registro attività",
    "registro di controllo",
    "cronologia spazio di lavoro",
    "filtri",
    "IP di origine",
    "ID richiesta"
  ],
  "sourceRevision": 1,
  "sourceHash": "5cbf58bad2efdb4d9a5d54eb847740113e9aeb77527a6708d5581f794ed80ca5"
}
---
Il registro attività aiuta un membro autorizzato a capire chi ha compiuto un’azione, quale risorsa ha interessato, quando è avvenuta e, se disponibile, da dove proveniva la richiesta. Usalo per indagare modifiche inattese, confermare attività amministrative o circoscrivere una richiesta di assistenza.

Il pannello compatto **Attività recente** in Team mostra alcuni eventi. Apri **Attività** per filtri, paginazione e dettagli espandibili.

## Prima di iniziare

- Scegli lo spazio di lavoro da esaminare.
- Il tuo ruolo richiede **Visualizza il registro attività** e accesso alla pagina Attività.
- Un membro limitato a una cartella non può aprire il registro dell’intero spazio di lavoro.
- Annota ora approssimativa, membro, nome della risorsa o azione che cerchi.
- I record testimoniano le richieste registrate. Controlla anche lo stato attuale del file, membro o link.

## Passaggi: trova un evento

1. Apri **Attività** dalla navigazione dello spazio o dal link **Tutto** accanto a un pannello attività della panoramica.
2. Controlla il numero totale di attività sotto **Registro attività**.
3. Apri **Categoria** e scegli una o più aree, come file, condivisione, team o autenticazione.
4. Apri **Membro** per limitare i risultati a uno o più autori.
5. Apri **Azione** per scegliere tipi di evento precisi. La categoria scelta restringe le azioni disponibili.
6. Esamina le righe risultanti. Ogni riga indica autore, azione, risorsa e tempo relativo quando disponibili.
7. Usa i controlli in fondo alla pagina per vedere eventi precedenti.
8. Scegli **Cancella filtri** per tornare alla vista completa.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-activity-log-2026-10-12.webp">
    <img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Registro Activity di dosya con filtri Category, Member e Action, diversi eventi dello spazio di lavoro e controlli di paginazione." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Combina i filtri Category, Member e Action, poi usa la paginazione per esaminare i record precedenti. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Passaggi: esamina i dettagli di un evento

1. Scegli una riga di attività per espanderla.
2. Leggi **Quando** per data e ora assolute e tempo trascorso.
3. Esamina **Dove** se sono disponibili IP di origine e posizione approssimativa.
4. Esamina **Dispositivo** per browser e sistema operativo rilevati.
5. Controlla **Sorgente** per distinguere attività web e attività di integrazioni o protocolli supportati.
6. Controlla **Risultato** per successo, errore o rifiuto.
7. Esamina gli identificativi **Risorsa**, **Richiesta** e **Sessione** se presenti. Aiutano l’assistenza privata a trovare i record correlati.
8. Scegli di nuovo la riga per comprimerla.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-activity-details-2026-10-12.webp">
    <img src="/screenshots/workspace-activity-details-2026-10-12.webp" alt="Evento di attività dosya espanso con ora, IP e posizione di origine, dispositivo, origine, esito, risorsa e dettagli della sessione." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Espandi una riga per vedere il contesto registrato. Se presenti, includi gli identificativi di richiesta o sessione in una richiesta di assistenza privata. <a href="/screenshots/workspace-activity-details-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Risultato previsto

Il registro mostra le attività che il tuo ruolo può esaminare, dalle più recenti. I filtri aggiornano il conteggio e la paginazione mostra righe precedenti. Espandendo una riga vedi i campi di contesto registrati per quell’evento.

Un indicatore di rifiuto o errore segnala che la richiesta non è stata completata correttamente. Confronta l’evento con lo stato attuale della risorsa prima di decidere cosa è cambiato.

## Limiti e privacy

- Non tutti gli eventi contengono ogni dettaglio. IP di origine, posizione, dispositivo, ID richiesta o ID sessione possono mancare.
- La posizione è approssimativa e può riflettere VPN, proxy, gateway aziendale o operatore mobile.
- I nomi delle risorse non vengono mostrati a chi non può aprire il file o la cartella corrispondente.
- I membri senza il permesso completo possono vedere solo riepiloghi più limitati in altre pagine.
- Un membro limitato a una cartella non può usare la pagina attività completa dello spazio di lavoro.
- Il registro rileva le azioni supportate dal prodotto; non è una traccia di rete in tempo reale né una cronologia dei contenuti dei file.
- I tempi relativi cambiano con il passare del tempo. Per un’indagine usa data e ora assolute nella riga espansa.

## Risoluzione dei problemi

**Attività non è disponibile.** Il ruolo non ha **Visualizza il registro attività**, le regole di accesso bloccano la pagina oppure il membro è limitato a una cartella. Chiedi a un proprietario di controllare ruolo e ambito.

**Nessun evento corrisponde ai filtri.** Cancella i filtri, amplia il periodo passando alle pagine precedenti e verifica che l’azione appartenga alla categoria scelta.

**Manca il nome di una risorsa.** Potrebbe essere stata eliminata oppure il tuo accesso attuale non consente di mostrarne il nome. Usa tipo di evento, data e ora e identificativo senza tentare di aggirare il limite.

**La posizione sembra errata.** Le posizioni di origine sono approssimative e spesso indicano il punto di uscita della rete. Confronta IP, dispositivo e sessione con gli accessi noti.

**Un evento richiede un’indagine.** Conserva data e ora, autore, azione, esito, risorsa, ID richiesta e ID sessione. Inviali all’[assistenza privata](https://app.dosya.dev/support); non pubblicare IP o dati di sessione sensibili.

## Domande frequenti

### Posso filtrare più membri o categorie?

Sì. I menu consentono selezioni multiple. La combinazione attiva determina i risultati.

### Un accesso non riuscito significa che qualcuno è entrato nell’account?

No. Un esito negativo o rifiutato indica che il tentativo registrato non è riuscito. Se non lo riconosci, controlla gli eventi vicini e le sessioni attive.

### L’attività può ripristinare un file o membro eliminato?

No. Registra il contesto. Usa la procedura di recupero o amministrazione pertinente per la risorsa attuale.

## Guide correlate

- [Controllare chi ha aperto o scaricato un link di condivisione](/sharing/link-activity)
- [Limitare un membro a una cartella](/workspaces/folder-access)
- [Rimuovere un membro, uscire o eliminare uno spazio](/workspaces/member-removal)
