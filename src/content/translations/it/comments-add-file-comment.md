---
{
  "articleId": "hc-comments-add-file-comment",
  "locale": "it",
  "revision": 1,
  "title": "Aggiungere un commento a un file dosya",
  "summary": "Aggiungi un commento al file, ancorato a una pagina o a un punto di riproduzione, con menzioni e contesto chiaro per la revisione; verifica autore, data, ora e stato di consegna ai destinatari.",
  "category": "files",
  "articleSlug": "comments-add-file-comment",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato il 2026-10-14 rispetto a apps/web/src/components/comments/comments-panel.tsx, apps/web/src/components/comments/mention-composer.tsx e apps/api/src/pages/api/comments/index.ts. Queste istruzioni si basano sul codice e non su una verifica rapida in produzione.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "aggiungere commento file",
    "commenti e risposte file",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "520ac4ee0721d3e944da22e97d4c74c1c2be0e61ec02b4098be1c5c2682864d0"
}
---
I commenti conservano le decisioni di revisione accanto al file a cui si riferiscono. Nel visualizzatore web, un commento può includere anche la pagina PDF o il punto di riproduzione attivo quando selezioni il campo di composizione.

<figure class="help-screenshot"><a href="/screenshots/comments-add-file-comment-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-add-file-comment-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi per commentare un file: apri Comments, scrivi un breve commento di prova, controlla autore, data e ora, poi aggiorna la discussione." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La mappa mostra la sequenza per pubblicare un commento al file e verificare che rimanga nella discussione. <a href="/screenshots/comments-add-file-comment-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Prima di iniziare.** Accedi allo spazio di lavoro a cui appartiene il file. Devi essere membro dello spazio e avere accesso al file e il permesso `access_files`. Se la cartella è completamente bloccata, sbloccala prima; il blocco del download del file non impedisce di commentarlo.

## Passaggi

1. Apri **File**, scegli l'elemento e aprine l'anteprima. Scegli **Commenti** nei dettagli. Il numero accanto alla scheda indica i messaggi già associati al file.
2. Per un PDF, mostra la pagina desiderata prima di selezionare il campo. Per audio o video, raggiungi prima il punto pertinente. dosya registra un numero di pagina PDF da 1 in poi o una posizione multimediale in millisecondi interi da 0 in poi.
3. In **Scrivi un commento… Usa @ per menzionare**, inserisci la decisione, la modifica richiesta e dettagli sufficienti sulla posizione per riconoscerla in seguito. Gli spazi iniziali e finali vengono rimossi e deve rimanere del testo. Il massimo è 5.000 caratteri; un contatore appare dopo 4.500.
4. Digita `@` per scegliere un collega che può vedere il file. Il selettore attende 150 ms dopo la digitazione, cerca al massimo 50 membri idonei e mostra fino a 10 opzioni. Un commento può menzionare al massimo 20 persone.
5. Scegli **Invia** o premi Invio. Usa Maiusc+Invio per andare a capo. Invio non invia il commento durante la composizione con un metodo di input.
6. Verifica che la nuova voce mostri il tuo nome, la data e l'ora. Se hai associato una pagina o un punto di riproduzione, usa l'ancoraggio per tornare allo stesso contesto.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Pagina Comments di dosya per Launch review.pdf con messaggi datati, barra laterale dei dettagli del file e campo di composizione." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>L'immagine di riferimento mostra la discussione di Launch review.pdf accanto a proprietà del file, View file, Download e campo di composizione. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Cosa ricevono gli altri.** Ogni membro idoneo menzionato riceve una notifica del commento. Se non sei il proprietario del file, anche il proprietario riceve una notifica; altri partecipanti alla discussione possono riceverla se non sono già stati inclusi come proprietario o menzionati. Le notifiche per i commenti alle cartelle sono diverse e non si applicano a questa procedura per i file.

**Se non riesci a pubblicare.** `Comment body is required` significa che non è rimasto testo dopo la rimozione degli spazi. Se compare `Comment too long (max 5000 characters)`, accorcia il testo. Se compare `Too many mentions (max 20)`, rimuovi alcuni destinatari. Altrimenti il visualizzatore segnala **Impossibile pubblicare il commento.**; la pagina separata indica **Comment failed — Your comment could not be posted.** Aggiorna prima di riprovare per evitare duplicati se il commento viene pubblicato in ritardo.

## Risultato previsto

Il commento appare una sola volta, dal più vecchio al più recente, con la tua identità e l'ora. Pagina, punto di riproduzione e versione eventualmente associati restano legati al messaggio; i candidati alle menzioni inaccessibili vengono omessi senza essere esposti.

## Guide correlate

- [Esaminare la procedura completa dei commenti sui file](/files/comments-and-replies)
- [Aprire un file nel visualizzatore di anteprima](/files/preview-files)
