---
{
  "articleId": "hc-free-plan",
  "locale": "it",
  "revision": 1,
  "title": "Conoscere le quote del piano gratuito",
  "summary": "Scopri le quote gratuite di spazio, trasferimenti via protocollo, link, spazi di lavoro, membri e conservazione, dove controllare l’utilizzo e cosa succede ai limiti.",
  "category": "account",
  "articleSlug": "free-plan-allowances",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Esaminate il 2026-10-12 le pagine di produzione sull’uso corretto del piano gratuito e sui prezzi; controllato l’indicatore di spazio nell’app web locale. La tabella pubblicata confermava 5 GB permanenti di base, spazio da inviti, quote di trasferimento e concorrenza delle credenziali, numero di chiavi API e webhook, quote di download e link attivi, spazi posseduti e membri, tutte le 46 posizioni e finestre di conservazione gratuite. I prezzi dei piani a pagamento non sono stati copiati perché la pagina prezzi attuale è la fonte. Correzione mirata dei limiti di protocollo verificata nel codice il 2026-10-22 rispetto a apps/api/src/lib/usage/plan-limits.ts, apps/api/src/lib/usage/plan-limits.unit.test.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/pages/s3/[...path].byte-metering.unit.test.ts, apps/api/src/pages/webdav/[...path].ts, apps/api/src/pages/webdav/[...path].byte-metering.unit.test.ts, apps/api/src/lib/plans.ts e src/pages/fair-use.astro. Confermate esenzioni dai limiti di piano per chiamate e concorrenza WebDAV/S3/SFTP, mantenuti i limiti espliciti di chiave/ruolo e uscita giornaliera, esaminata visivamente la schermata storica della tabella pubblica. La tabella del 2026-10-12 resta solo come fotografia datata della policy. Catalogo piani e comportamento reale dei protocolli in produzione non interrogati. Data lastReviewed dell’articolo completo invariata. Correzione mirata della disponibilità di funzionalità verificata nel codice il 2026-10-26 rispetto al confronto piani, ai diritti di personalizzazione, agli inviti famiglia e al controllo della chat di assistenza. Corretta l’affermazione su tutte le funzionalità nell’introduzione e nelle FAQ, distinguendo tra condividere un piano famiglia a pagamento e aderirvi dal piano gratuito. La disponibilità della chat live segue la policy pubblicata per i piani a pagamento e il controllo di rilascio, non un’impostazione di produzione appena interrogata. Fotografie storiche della policy e data di revisione completa invariate.",
  "related": [
    "hc-create-account",
    "hc-create-link",
    "hc-create-workspace-region",
    "hc-api-key"
  ],
  "keywords": [
    "piano gratuito",
    "5 GB di spazio",
    "uso corretto",
    "limite giornaliero di trasferimento",
    "limite link di condivisione",
    "limite spazi di lavoro",
    "limite membri",
    "quota API",
    "conservazione"
  ],
  "sourceRevision": 3,
  "sourceHash": "18a5e212a3b30e76304723441a4678ba55e6bea559bbd0652f3306ceabeb5cb5"
}
---
Il piano gratuito è permanente e parte da 5 GB di spazio. Non richiede una carta e non ha scadenze o conto alla rovescia. Secondo la policy pubblicata, ogni invito può aggiungere 5 GB, fino a cinque inviti e 25 GB aggiuntivi.

Il piano gratuito include app, API, WebDAV, S3, SFTP, link di condivisione e Vault, con quote per trasferimenti, numero di oggetti, dimensione dei team e conservazione della cronologia. L’identità visiva dello spazio di lavoro e la condivisione dello spazio con la famiglia richiedono un piano a pagamento. Dal piano gratuito puoi aderire al piano famiglia di un’altra persona. La [pagina prezzi](https://dosya.dev/pricing/) attuale indica chat live per i piani a pagamento e richieste di assistenza per tutti. Consulta la [pagina sull’uso corretto](https://dosya.dev/fair-use/) prima di progettare un flusso automatico o ad alto volume: le quote possono cambiare dopo la revisione di questa guida.

## Prima di iniziare

- Verifica che lo spazio di lavoro attivo nell’app web sia quello di cui vuoi controllare lo spazio.
- Distingui **Spazio di archiviazione utilizzato** dai **dati trasferiti**. Un file da 2 GB archiviato una volta occupa circa 2 GB; scaricarlo o trasferirlo in seguito può consumare una quota giornaliera senza creare un’altra copia archiviata.
- Distingui l’uso diretto dell’app da quello tramite credenziale. Le quote in byte delle credenziali e quelle dell’account per i link pubblici sono contatori diversi. Il codice attuale esenta chiamate e concorrenza WebDAV, S3 e SFTP dai limiti di piano; restano applicabili limiti espliciti di chiave o ruolo.
- Consulta la [pagina prezzi](https://dosya.dev/pricing/) per capacità e prezzi attuali dei piani a pagamento.

## Passaggi: individua la quota applicabile

1. Apri l’app web e leggi il nome dello spazio di lavoro attivo in cima alla barra laterale.
2. Controlla l’indicatore in fondo alla barra per vedere capacità usata e disponibile di quello spazio.
3. Individua l’azione interrotta: trasferimento API o via protocollo, download da link, creazione di chiave o link, invito a uno spazio di lavoro o accesso a cronologia precedente.
4. Confrontala con la tabella e verifica se la quota si azzera, si libera quando un elemento scade o viene rimosso, oppure richiede un altro piano.
5. Leggi il messaggio di dosya prima di riprovare. Una quota giornaliera riprende dopo l’azzeramento della finestra; un limite di oggetti richiede di solito la rimozione o la scadenza di un vecchio oggetto.

<figure class="help-screenshot">
  <a href="/screenshots/web-app-navigation-2026-10-12.webp"><img src="/screenshots/web-app-navigation-2026-10-12.webp" alt="Panoramica web dosya con spazio di lavoro attivo e indicatore di spazio in fondo alla barra laterale." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Controlla il nome dello spazio di lavoro sopra la barra laterale e l’indicatore di spazio in basso a sinistra. Lo spazio si riferisce allo spazio di lavoro attivo. <a href="/screenshots/web-app-navigation-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Quote gratuite pubblicate: fotografia verificata

I seguenti valori della policy pubblica sono stati verificati il 2026-10-12. Sono una fotografia datata, non una garanzia che ogni limite storico di trasferimento sia applicato invariato. Leggi la distinzione sull’implementazione prima di diagnosticare un rifiuto di protocollo:

| Area | Quota gratuita | Cosa la libera o azzera |
| --- | --- | --- |
| Spazio base | 5 GB permanenti | Elimina i dati inutili, svuota il cestino quando opportuno, aggiungi spazio tramite inviti o cambia piano. |
| Spazio da inviti | 5 GB per invito, fino a 5 inviti | La capacità aggiunta segue il programma di inviti; controlla lo stato nella relativa schermata dell’account. |
| API, WebDAV e S3 per credenziale: fotografia pubblicata | 60 richieste al minuto, 5 GB trasferiti al giorno, 2 trasferimenti simultanei nella tabella pubblica esaminata | Le esenzioni per chiamate e concorrenza qui sotto prevalgono su quel riepilogo storico. I limiti in byte usano il catalogo del piano attivo. |
| Chiavi API | 3 | Elimina una chiave non più usata, poi creane un’altra. |
| Endpoint webhook | 3 in totale | Elimina un endpoint inutilizzato, poi creane un altro. |
| Download da link di condivisione | 10 GB al giorno per account | La finestra giornaliera si azzera. Esaurita la quota, i visitatori vedono una pagina temporaneamente occupata. |
| Link di condivisione attivi | 5 alla volta, ognuno fino a 7 giorni | Revoca un link inutilizzato o attendi la scadenza. |
| Spazi di lavoro posseduti | 3 | Gli spazi esistenti restano. Uno spazio di un’altra persona non conta se non ne sei proprietario. |
| Membri per spazio di lavoro | 5 incluso te | Rimuovi un membro non necessario o cambia piano. Essere membro di uno spazio altrui non conta nel limite di tre spazi posseduti. |
| Posizioni di archiviazione | Tutte le 46 posizioni pubblicate | Scegli alla creazione dello spazio di lavoro; il piano non riduce il catalogo. |
| Cronologia versioni | 7 giorni e le 10 versioni più recenti per impostazione predefinita | La pulizia programmata rimuove le versioni più vecchie; quella corrente resta. Le regole dello spazio di lavoro possono influire sul numero massimo. |
| Cestino | 7 giorni | I file eliminati vengono rimossi definitivamente dopo la finestra di conservazione. |
| Cronologia attività | 7 giorni | Le attività più vecchie escono dalla finestra visibile. |

<figure class="help-screenshot">
  <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Tabella dosya sull’uso corretto che confronta quote di trasferimenti, link, team e conservazione dei piani gratuiti e a pagamento." width="704" height="657" loading="lazy" decoding="async" /></a>
  <figcaption>Questa schermata esaminata del 2026-10-12 conserva la tabella della policy pubblicata. La riga con 60 richieste e due trasferimenti è una fotografia storica, non prova che le richieste WebDAV o S3 attuali ricevano quei limiti di piano. Leggi la nota sull’implementazione qui sotto. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Applicazione attuale ai protocolli

Il codice verificato il 2026-10-22 tratta WebDAV, S3 e SFTP diversamente dal REST ordinario: un limite di piano non restringe numero di richieste o trasferimenti simultanei dei protocolli. Restano applicabili limiti espliciti per chiave o ruolo su richieste o concorrenza. Restano attivi anche i limiti giornalieri di traffico in uscita del piano; la limitazione antiabuso indipendente del gateway è separata. Il limite in byte viene caricato dal catalogo del piano attivo; un valore statico di riserva non prova la quota attualmente configurata in produzione.

Un rifiuto S3 o WebDAV attuale va quindi interpretato in base al suo motivo. Le 60 richieste al minuto e i due trasferimenti simultanei della vecchia tabella pubblica da soli non sono una diagnosi valida. Usa il messaggio specifico sul limite di chiave, ruolo o frequenza e Retry-After quando disponibile.

## Cosa succede al raggiungimento di una quota

Le quote di trasferimento per uso corretto sospendono le operazioni successive invece di rallentare ogni trasferimento. Le richieste oltre il limite sono rifiutate finché la finestra non si azzera e un link può mostrare una pagina temporaneamente occupata. Un trasferimento già in corso può terminare. Raggiungere la quota non elimina file né revoca la credenziale.

I limiti numerici funzionano diversamente. Con tre chiavi API, per esempio, quelle esistenti continuano a funzionare ma non puoi crearne un’altra finché non ne elimini una o cambi piano. Con cinque link gratuiti attivi, quelli esistenti restano attivi; revocane uno o attendi la scadenza prima di crearne un altro.

La conservazione è pulizia programmata, non un contatore di utilizzo. Una versione gratuita oltre la finestra può essere rimossa automaticamente, il cestino viene svuotato definitivamente secondo programma e le vecchie attività escono dalla cronologia visibile. La pulizia delle versioni non rimuove quella corrente di un file attivo.

## Nessun costo di uscita: il piano gratuito ha limiti di trasferimento

dosya non aggiunge un costo del traffico in uscita per gigabyte alla fattura. Il piano gratuito mantiene quote giornaliere documentate per uso corretto delle credenziali API o di protocollo e dei download da link pubblici. Raggiunta una quota, le operazioni si fermano fino all’azzeramento della finestra, senza generare un costo di trasferimento inatteso.

I piani a pagamento attualmente non mostrano misurazione predefinita del piano per API, WebDAV e S3 e offrono download da link senza contatore. Limiti generali di frequenza per sicurezza e abusi possono comunque valere per ogni piano. Consulta il riferimento per sviluppatori per i carichi via protocollo e contatta l’assistenza prima di usare un account personale come infrastruttura di distribuzione pubblica.

## Risultato previsto

Puoi individuare se il comportamento dipende da capacità di spazio, quota di trasferimento temporale, numero di oggetti o finestra di conservazione. Sai dove trovare la capacità dello spazio di lavoro attuale e se attendere un azzeramento, rimuovere un elemento inutilizzato, ripristinare qualcosa ancora conservato o esaminare i piani a pagamento attuali.

## Limiti e data di revisione

Questa guida conserva la policy pubblica verificata il 2026-10-12 e aggiunge un controllo mirato dell’implementazione del 2026-10-22. La [pagina sull’uso corretto](https://dosya.dev/fair-use/) e la [pagina prezzi](https://dosya.dev/pricing/) descrivono la policy pubblica, mentre il codice distingue limiti di piano e limiti espliciti di accesso. Limiti esatti in byte, tempi di azzeramento e contatore pertinente dipendono dal catalogo caricato e dalla risposta del prodotto; questa revisione non ha interrogato un catalogo piani di produzione. Non presumere che un’altra credenziale cambi una quota di condivisione dell’account.

## Risoluzione dei problemi

**Un caricamento segnala spazio insufficiente.** Controlla lo spazio di lavoro attivo e l’indicatore nella barra laterale. Rimuovi dati inutili, controlla cestino e versioni conservate oppure aggiungi capacità. Cambiare spazio di lavoro cambia la capacità mostrata.

**Un client API, WebDAV o S3 riceve un limite di frequenza.** Ferma i tentativi automatici rapidi e leggi il rifiuto esatto. WebDAV, S3 e SFTP non ricevono limiti di piano su numero di richieste o concorrenza, ma limiti espliciti di chiave/ruolo, quote giornaliere di traffico in uscita e limitazioni antiabuso indipendenti possono ancora rifiutare operazioni. REST può ricevere anche i limiti di piano caricati per quella superficie. Segui Retry-After se presente, riduci il parallelismo per un rifiuto esplicito di concorrenza e attendi la finestra di byte appropriata, senza presumere che ogni 429 sia il limite gratuito di 60 richieste.

**Un link pubblico mostra una pagina temporaneamente occupata.** L’account potrebbe aver consumato la quota gratuita giornaliera di 10 GB per i link. Link e file sorgente restano intatti; i visitatori possono tornare dopo l’azzeramento della finestra.

**dosya non crea un altro link di condivisione.** Il piano gratuito consente cinque link attivi alla volta. Revoca un link inutilizzato o attendine la scadenza. I link gratuiti durano al massimo sette giorni.

**dosya non crea un altro spazio di lavoro o non invita un altro membro.** Il piano gratuito consente attualmente di possedere tre spazi e avere cinque membri per spazio, incluso il proprietario. Raggiungere il limite non rimuove spazi o membri esistenti.

**Manca una vecchia versione, un file eliminato o un’attività.** Controlla la finestra gratuita di conservazione di sette giorni applicabile. Ripristina gli elementi prima della scadenza; cambiare piano dopo la pulizia non recupera la cronologia scaduta.

## Domande frequenti

### Il piano gratuito scade?

No. Il piano gratuito pubblicato è permanente, parte da 5 GB e non richiede una carta.

### Alcune funzionalità sono disattivate nel piano gratuito?

Alcune richiedono un piano a pagamento, tra cui identità visiva dello spazio di lavoro e condivisione dello spazio con la famiglia. Chi usa il piano gratuito può comunque aderire al piano famiglia altrui. La pagina prezzi attuale indica chat live per i piani a pagamento; le richieste di assistenza sono disponibili anche nel piano gratuito. Quest’ultimo ha inoltre quote inferiori e conservazione più breve. Controlla il [confronto attuale](https://dosya.dev/pricing/) prima di scegliere.

### dosya mi addebita un costo se trasferisco troppi dati?

Non viene aggiunto un costo del traffico in uscita per gigabyte. La quota gratuita pertinente sospende richieste o download successivi fino all’azzeramento.

### Entrare nello spazio altrui usa uno dei miei tre spazi posseduti?

No. Il limite pubblicato riguarda gli spazi di lavoro che possiedi.

## Guide correlate

- [Creare un account e verificare l’email](/account/create-and-verify-account)
- [Creare un link di condivisione](/sharing/create-link)
- [Creare uno spazio di lavoro e sceglierne la posizione](/workspaces/create-and-choose-region)
- [Creare e proteggere una chiave API](/developers/api-key)
