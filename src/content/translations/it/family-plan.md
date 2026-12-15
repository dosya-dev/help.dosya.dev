---
{
  "articleId": "hc-family-plan",
  "locale": "it",
  "revision": 2,
  "title": "Configurare e gestire un piano famiglia",
  "summary": "Condividi uno spazio di archiviazione a pagamento con la famiglia, gestisci i cinque posti inclusi e gli inviti, riserva spazio a una persona, controlla l’utilizzo e scopri cosa succede quando qualcuno esce.",
  "category": "account",
  "articleSlug": "family-plan",
  "status": "published",
  "lastReviewed": "2026-12-13",
  "verification": "Verificati nel codice il 2026-10-15 la scheda Piano Famiglia in Fatturazione, le route e i test API della famiglia, la logica dello spazio condiviso, il controllo del checkout e le migrazioni 0401 e 0402. Non sono stati eseguiti inviti, rimozioni, acquisti o modifiche a famiglie in produzione. Sezione sulle riserve verificata nel codice il 2026-12-13 con family-card.tsx, family-reservation-dialog.tsx, i testi family.*, reservation.ts e setFamilyReservation. Nessuna riserva è stata impostata in produzione.",
  "related": [
    "hc-plan-choose",
    "hc-plan-upgrade-storage",
    "hc-free-plan",
    "hc-billing-request-refund"
  ],
  "keywords": [
    "piano famiglia dosya",
    "spazio cloud famiglia",
    "condividere spazio con la famiglia",
    "piano spazio famiglia",
    "invitare membro famiglia",
    "spazio cloud condiviso",
    "riservare spazio famiglia",
    "limite spazio famiglia"
  ],
  "sourceRevision": 2,
  "sourceHash": "1786ff10de5836db7bfb66ae967342ea4db9d5c84ed983f1e6f5ace36d09d474"
}
---
Ogni piano dosya a pagamento può condividere con i familiari lo spazio disponibile e la fattura. Il titolare pagante riceve **cinque posti famiglia inclusi** e non ne occupa uno. Se l’abbonamento lo consente, si possono acquistare posti aggiuntivi da Fatturazione fino al limite indicato nella finestra di acquisto.

Ogni partecipante mantiene un account dosya separato. La scheda Famiglia chiarisce il limite di privacy: **“I tuoi file restano privati; si condividono solo lo spazio di archiviazione e la fattura.”** L’appartenenza non dà ai familiari accesso agli spazi di lavoro o ai file degli altri.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-light-href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/family-plan-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/family-plan-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/family-plan-workflow-map-2026-10-15.webp" alt="Flusso del piano famiglia: idoneità del titolare pagante, invito, controllo dell’utilizzo condiviso e uscita o rimozione sicura." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa la vista Members per posti e inviti, poi controlla Usage prima di aggiungere o rimuovere una persona dallo spazio condiviso. <a class="workflow-map-full" href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-light-href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/family-plan-workflow-map-2026-10-15-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi: invita e verifica un membro

1. Accedi con l’account pagante, apri **Fatturazione** e trova la scheda **Piano Famiglia**.
2. Apri **Membri** e controlla il numero di posti occupati. Gli inviti in sospeso contano nel limite disponibile.
3. Inserisci l’email dell’account del destinatario e scegli **Invita**. L’invito scade dopo sette giorni.
4. Chiedi al destinatario di aprire e accettare l’invito dopo aver effettuato l’accesso con l’email verificata corrispondente.
5. Torna a **Membri** e verifica che la riga sia attiva anziché **Invitato**; usa **Uso** per vedere il contributo di ogni persona al totale condiviso.
6. Verifica che entrambi gli account mostrino lo stesso spazio famiglia, mentre ogni persona vede solo i contenuti consentiti dai permessi del proprio spazio di lavoro.

## Comandi del titolare pagante

Il titolare pagante può inviare di nuovo o revocare un invito in sospeso, oppure rimuovere un membro attivo. Un invito in sospeso mantiene occupato un posto. Quando tutti i posti inclusi sono occupati, rimuovi un membro o revoca un invito inutilizzato prima di aggiungere un’altra persona.

Se previsto, **Acquista altri posti nel piano famiglia** apre la finestra dei componenti aggiuntivi. Il catalogo consente fino a dieci posti in più e la scheda Famiglia mostra separatamente i numeri di posti inclusi e in più. Se un abbonamento termina mentre la famiglia supera la capienza, nessuno viene rimosso automaticamente; i nuovi inviti attendono finché il numero non rientra nel limite attuale o la capienza viene ripristinata.

Rimuovere un membro attivo riporta il suo account al piano gratuito. I suoi file non vengono trasferiti al titolare pagante né eliminati durante la rimozione. Controlla **Uso** prima di agire, così la persona sa se il proprio totale archiviato supera la quota gratuita.

## Riserva spazio per una persona

Di norma tutta la famiglia condivide un unico spazio famiglia, quindi una persona può occupare spazio su cui gli altri contavano. Il titolare può **riservare** spazio a un membro attivo. Una riserva fa due cose insieme: tiene lo spazio da parte per quella persona ed è anche il suo limite. La finestra lo dice chiaramente: **“Questo spazio è riservato a [nome] ed è anche il suo limite. Nessun altro in famiglia può usarlo.”**

1. Accedi con l’account pagante, apri **Fatturazione** e trova la scheda **Piano Famiglia**.
2. Accanto a un membro attivo, scegli **Riserva**. Gli inviti in sospeso non possono avere una riserva finché non vengono accettati.
3. Imposta la quantità in GB interi con i pulsanti meno e più, oppure digitala. La finestra mostra quanto usa ora la persona e il massimo che puoi riservarle. **Massimo** inserisce quel valore.
4. Scegli **Riserva [dimensione]**. Da quel momento il pulsante accanto al membro mostra la dimensione riservata al posto di **Riserva**. Sceglilo per cambiare la quantità, poi scegli **Salva [dimensione]**.

Il massimo che puoi riservare a una persona è lo spazio del piano meno quello già riservato agli altri. Se la quantità non ci sta, la finestra mostra **“Per [nome] si possono riservare solo [dimensione]. Riduci la riserva di qualcun altro per liberare spazio.”** Ridurre una riserva funziona sempre, anche quando le riserve superano lo spazio famiglia.

Se riservi meno di quanto la persona ha già archiviato, non viene eliminato nulla. I suoi caricamenti si fermano finché lo spazio che usa non scende sotto la nuova quantità, e la finestra ti avvisa prima del salvataggio.

Il membro vede **Riservato per te da [titolare]** e **“Questo spazio è solo tuo. I caricamenti si fermano a [dimensione].”** Chi non ha una riserva condivide lo spazio rimasto, indicato come **Libero per tutti**. Lo spazio messo da parte ma non ancora usato compare come **Riservato, non usato**.

Per terminare una riserva, scegli **Rimuovi riserva**. I file della persona restano dove sono e lei torna a condividere con gli altri lo spazio libero della famiglia. Le riserve richiedono un piano a pagamento: se il piano del titolare termina, decadono insieme al resto del piano famiglia.

## Comandi e conseguenze per i membri

Un membro vede l’indicatore **Condiviso con te** e può scegliere **Esci dal piano Famiglia**. La conferma spiega che l’account torna al piano gratuito con **5 GB**. All’uscita non viene eliminato nulla, ma se il membro archivia più di 5 GB i caricamenti si fermano finché non riduce l’utilizzo o sceglie un piano a pagamento.

Un membro attuale non può acquistare un piano separato prima di uscire. Il checkout restituisce **“Esci dal piano famiglia prima di acquistare un piano tuo”** se l’appartenenza punta ancora allo spazio del titolare pagante.

Anche la fine o il rimborso dell’abbonamento del titolare riportano i membri attivi alle regole del piano gratuito. Controlla le [conseguenze del rimborso](/account/request-refund) prima di stornare un pagamento recente del piano famiglia.

## Risultato previsto

Il titolare vede l’account che ha accettato come attivo in Membri, entrambi vedono il totale condiviso e nessuno dei due account ottiene accesso ai file privati dell’altra persona.

## Risoluzione dei problemi

**L’invito risulta scaduto.** Il destinatario deve chiedere al titolare di inviarlo di nuovo; il link aggiornato ha una nuova validità di sette giorni.

**Il modulo dice che la persona è già in una famiglia.** Un account può appartenere a un solo spazio famiglia. Deve uscire dalla famiglia attuale prima di unirsi a un’altra.

**Invita è disattivato.** Controlla se tutti i posti sono occupati, un invito è ancora in sospeso, la famiglia supera la capienza o il piano a pagamento del titolare è terminato.

**L’utilizzo sembra superiore ai file del titolare.** Il numero include i dati archiviati dal titolare e da ogni membro attivo nello spazio famiglia.

**Un membro non riesce a caricare file anche se lo spazio famiglia ha ancora spazio libero.** Potrebbe aver raggiunto la sua riserva. Il titolare può aumentarla o rimuoverla dal pulsante che mostra la dimensione riservata accanto a quel membro.

**La scheda Famiglia dice “Le riserve superano lo spazio del tuo piano.”** Lo spazio del piano è sceso sotto il totale riservato, per esempio dopo un cambio di piano. Riduci le riserve finché non rientrano, così tutti possono caricare file.

## Guide correlate

- [Scegliere un piano per le proprie esigenze di spazio](/account/choose-plan)
- [Passare a un piano superiore o aggiungere spazio](/account/upgrade-storage)
- [Conoscere le quote del piano gratuito](/account/free-plan-allowances)
- [Richiedere un rimborso e capire cosa cambia](/account/request-refund)

