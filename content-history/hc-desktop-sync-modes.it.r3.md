---
{
  "articleId": "hc-desktop-sync-modes",
  "locale": "it",
  "revision": 3,
  "title": "Scegliere una modalità di sincronizzazione desktop",
  "summary": "Confronta le cinque modalità di sincronizzazione, scopri quali eliminazioni si propagano e scegli una regola per i conflitti prima di abbinare le cartelle.",
  "category": "desktop",
  "articleSlug": "sync-modes",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Definizioni delle cinque modalità, direzione e regole di eliminazione verificate nel codice desktop attuale il 2026-10-10. Acquisite schermate reali della procedura locale, incluse le scelte per i conflitti di Full Sync. Protect & Upload ha completato un trasferimento di esempio verificato a livello di byte in D1/R2 isolati; le altre quattro modalità, i conflitti e le eliminazioni non sono stati provati manualmente dall’inizio alla fine né in produzione. Aspetto e testo ripetuto verificati rispetto alle istruzioni esistenti e al soggetto dello screenshot; migrazione: apps/help/scripts/rewrite-task-copy.mjs. Nessuna modifica al comportamento del prodotto o alle immagini.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-version-history",
    "hc-restore-deleted"
  ],
  "keywords": [
    "sincronizzazione completa",
    "carica sul cloud",
    "proteggi e carica",
    "scarica dal cloud",
    "salva localmente",
    "modalità di sincronizzazione",
    "conflitto",
    "eliminazione",
    "copia di sicurezza"
  ],
  "sourceRevision": 3,
  "sourceHash": "d040b6fccf59a6f494651cc993c455630e3707e005a10db26c91fdf30957645a"
}
---
Scegli la modalità in **Sincronizzazione → Aggiungi cartella da sincronizzare → Modalità di sincronizzazione**. Usa **Sincronizzazione completa** per modifiche in entrambe le direzioni, **Proteggi e carica** per trasferire dal dispositivo al cloud conservando i file cloud eliminati in locale, o **Salva localmente** per trasferire dal cloud al dispositivo conservando i file locali eliminati nel cloud. Le altre due modalità unidirezionali propagano anche le eliminazioni dall’origine.

## Prima di iniziare

- Decidi quale lato è l’origine delle modifiche: questo computer, la cartella cloud o entrambi.
- Conserva una copia separata dei file importanti mentre provi un nuovo abbinamento. Usa una piccola cartella sacrificabile per provare eliminazioni o conflitti.
- Controlla lo spazio di lavoro e la destinazione cloud. Una destinazione errata può influire sui file già presenti.
- Leggi la colonna delle eliminazioni qui sotto. Una modalità che conserva i file di destinazione dopo l’eliminazione può comunque aggiornarli se cambia l’origine.

## Confronta le cinque modalità

<div class="help-table" role="region" aria-label="Confronto delle modalità di sincronizzazione desktop; scorri in orizzontale sugli schermi stretti" tabindex="0">
<table>
<thead><tr><th scope="col">Modalità nell’app</th><th scope="col">Direzione delle modifiche</th><th scope="col">Eliminazioni</th><th scope="col">Quando usarla</th></tr></thead>
<tbody>
<tr><th scope="row">Sincronizzazione completa</th><td>Locale ↔ cloud</td><td>Applicate in entrambe le direzioni</td><td>Modifichi su entrambi i lati e vuoi che restino identici.</td></tr>
<tr><th scope="row">Carica sul cloud</th><td>Locale → cloud</td><td>Un’eliminazione locale può rimuovere la copia nel cloud</td><td>Il computer è l’origine e i file nel cloud devono rispecchiarlo.</td></tr>
<tr><th scope="row">Proteggi e carica</th><td>Locale → cloud</td><td>Un’eliminazione locale non elimina la copia nel cloud</td><td>Vuoi caricare le modifiche locali conservando nel cloud le copie dei file rimossi localmente.</td></tr>
<tr><th scope="row">Scarica dal cloud</th><td>Cloud → locale</td><td>Un’eliminazione cloud può rimuovere la copia locale</td><td>Il cloud è l’origine e i file sul computer devono rispecchiarlo.</td></tr>
<tr><th scope="row">Salva localmente</th><td>Cloud → locale</td><td>Un’eliminazione cloud non elimina la copia locale</td><td>Vuoi scaricare le modifiche cloud conservando copie locali dei file rimossi dal cloud.</td></tr>
</tbody>
</table>
</div>

Nelle modalità unidirezionali, le modifiche fatte solo nella destinazione non tornano all’origine. Possono comunque essere influenzate da aggiornamenti successivi dell’origine. Per esempio, modificare un file scaricato in Salva localmente non carica quella modifica.

## Passaggi: scegli la modalità

1. **Apri la procedura di abbinamento.** Scegli **Sincronizzazione → Aggiungi cartella da sincronizzare**, indica entrambe le cartelle in **Cartelle**, poi scegli **Continua**.
2. **Scegli la direzione.** Scegli la modalità corrispondente all’origine desiderata. La procedura seleziona inizialmente **Proteggi e carica**, non Sincronizzazione completa.
3. **Controlla il comportamento delle eliminazioni.** Leggi la descrizione della modalità scelta. Se vuoi conservare la copia di destinazione dopo aver rimosso l’origine, usa la modalità protettiva corrispondente e provala con file di prova che puoi eliminare.
4. **Scegli una regola per i conflitti di Sincronizzazione completa.** Questa modalità mostra **Risoluzione dei conflitti**. Scegli **Tieni entrambe** per conservare entrambe le versioni in caso di conflitto, oppure **Vince l’ultima modifica** se la modifica più recente deve sostituire l’altra versione. L’impostazione predefinita è Tieni entrambe.
5. **Controlla Avanzate.** Scegli **Continua**, verifica esclusioni ed eventuali avvisi sulle dimensioni della cartella, poi scegli **Sincronizza**.
6. **Verifica la direzione con un esempio.** Aggiungi un file innocuo sul lato di origine e verifica che arrivi a destinazione. Per Sincronizzazione completa ripeti la prova con un altro esempio creato sull’altro lato. Controlla Problemi oltre allo stato della riga.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Le cinque modalità della procedura desktop, con Proteggi e carica selezionato e le descrizioni visibili." width="512" height="676" loading="lazy" decoding="async" />
  </a>
  <figcaption>Ogni modalità descrive <strong>direzione e comportamento delle eliminazioni</strong>. Scegli il comportamento necessario prima di selezionare Continua. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-conflicts-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-conflicts-2026-10-10.webp" alt="La modalità Sincronizzazione completa è selezionata nella procedura desktop; Risoluzione dei conflitti mostra Vince l’ultima modifica e Tieni entrambe." width="512" height="752" loading="lazy" decoding="async" />
  </a>
  <figcaption>La scelta di <strong>Sincronizzazione completa</strong> mostra le opzioni per i conflitti sotto l’elenco. <strong>Tieni entrambe</strong> è l’opzione predefinita; Vince l’ultima modifica può sostituire una versione. <a href="/screenshots/desktop-sync-conflicts-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Risultato previsto

La colonna **Modo** dell’abbinamento corrisponde alla scelta. Gli esempi creati sul lato di origine arrivano alla destinazione prevista; in una modalità unidirezionale, un esempio presente solo nella destinazione non torna all’origine tramite caricamento o download.

Per verificare una regola di eliminazione, usa un file di prova sacrificabile con copie già presenti su entrambi i lati. Rimuovilo dall’origine, attendi la fine della sincronizzazione e controlla entrambe le cartelle. Non provare una regola distruttiva con un file che devi conservare.

## Cambiare modalità a un abbinamento salvato

L’app mostra la modalità salvata ma non offre un comando per modificarla in Panoramica. Annota percorso locale e destinazione cloud, metti in pausa l’abbinamento, usa **Rimuovi** nel menu a tre punti e crea un nuovo abbinamento con la modalità desiderata. Rimuovi interrompe la relazione senza eliminare i file esistenti.

Controlla i file già presenti prima di ripartire. Ricreare un abbinamento avvia un nuovo confronto; non annulla eliminazioni o sostituzioni precedenti. Usa [File eliminati](/files/restore-deleted) o [Cronologia delle versioni](/files/version-history) quando queste opzioni di recupero sono applicabili.

## Limitazioni

Le modalità protettive conservano le copie di destinazione quando l’origine viene eliminata. Trasferiscono comunque le modifiche e non congelano per sempre ogni versione precedente. Recupero e versioni conservate dipendono dai limiti applicabili al file e all’account.

Le regole per i conflitti si applicano quando Sincronizzazione completa rileva modifiche concorrenti. Tieni entrambe evita di scegliere automaticamente un vincitore; può lasciare copie aggiuntive da confrontare. Vince l’ultima modifica non garantisce che la versione scelta sia quella che volevi conservare. Controlla **Problemi** per conflitti irrisolti e file ignorati.

## Risoluzione dei problemi

**Una modifica locale non è arrivata nel cloud.** Controlla se l’abbinamento usa Scarica dal cloud o Salva localmente. Queste modalità prendono le modifiche dal cloud, quindi non caricano quelle locali.

**Una modifica cloud non è arrivata sul computer.** Controlla se la modalità è Carica sul cloud o Proteggi e carica. Queste modalità caricano le modifiche locali e non scaricano quelle cloud.

**Una copia di destinazione è scomparsa dopo l’eliminazione dell’origine.** Verifica se usi Sincronizzazione completa, Carica sul cloud o Scarica dal cloud, che propagano le rispettive eliminazioni. Metti in pausa l’abbinamento prima di recuperare un file e controlla la modalità per evitare che venga rimosso di nuovo.

**Ci sono copie di conflitto duplicate.** Controlla Problemi e la regola per i conflitti. Con Tieni entrambe, confronta le copie, conserva la versione desiderata e risolvi il conflitto prima di continuare lavori importanti.

**La modalità sembra giusta ma manca un esempio.** Controlla pausa, spazio di lavoro, esclusioni, spazio di archiviazione ed errori dei file. Segui la risoluzione dei problemi di configurazione della cartella prima di ricreare l’abbinamento.

## Domande frequenti

### Quale modalità è selezionata per impostazione predefinita?

La procedura attuale usa Proteggi e carica per impostazione predefinita.

### La sincronizzazione unidirezionale impedisce modifiche alla destinazione?

No. Descrive la direzione del trasferimento, non i permessi. Le modifiche alla destinazione non tornano all’origine e possono risentire degli aggiornamenti successivi dell’origine.

### Una modalità protettiva crea una copia di sicurezza immune dalle eliminazioni?

Impedisce la propagazione delle eliminazioni nella direzione indicata. Gli aggiornamenti dell’origine si trasferiscono: conserva una copia di sicurezza indipendente se serve una copia recuperabile a parte.

## Guide correlate

- [Configurare la sincronizzazione desktop](/desktop/sync-folder)
- [Ripristinare una versione precedente](/files/version-history)
- [Ripristinare file eliminati](/files/restore-deleted)
