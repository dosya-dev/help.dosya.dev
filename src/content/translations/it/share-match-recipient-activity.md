---
{
  "articleId": "hc-share-match-recipient-activity",
  "locale": "it",
  "revision": 1,
  "title": "Collegare un destinatario all’attività di condivisione",
  "summary": "Usa correttamente la verifica dei destinatari e il registro accessi anonimo, senza attribuire singole aperture o download a una persona nominativa senza prove.",
  "category": "sharing",
  "articleSlug": "share-match-recipient-activity",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts e apps/api/src/lib/repo/repo-d1/shares.unit.test.ts. Stato in produzione: nessuna attività dei destinatari è stata generata.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "attività destinatario condivisione",
    "registro accessi link file",
    "statistiche verifica destinatario",
    "privacy condivisione"
  ],
  "sourceRevision": 5,
  "sourceHash": "8a88cdddc0413e10b2db6fc0c55d5f956dde8042e329a6259610ce4b01b267db"
}
---
dosya può mostrare quali indirizzi invitati hanno completato la verifica e, separatamente, gli eventi anonimi del link. Non può dimostrare che una specifica riga **Aperto** o **Scaricato** appartenga a un destinatario nominativo. Usa i due pannelli insieme senza collegare fatti che il prodotto non memorizza.

<figure class="help-screenshot"><a href="/screenshots/share-match-recipient-activity-help-workflow-2026-10-14.webp"><img src="/screenshots/share-match-recipient-activity-help-workflow-2026-10-14.webp" alt="Procedura di interpretazione delle statistiche che separa la verifica dei destinatari nominativi dalle righe anonime di apertura e download." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Verifica chi ha superato il controllo della casella nel pannello Invited, poi considera le righe Access log attività anonime e non prove riferite a una persona nominativa. <a href="/screenshots/share-match-recipient-activity-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Significato dei dati

Per un link riservato, **Invitato** elenca ogni email come **Verificato** o **Non aperto**. La data e ora della verifica sono registrate quando il codice monouso di quell’indirizzo riesce. Dimostrano il controllo della casella e che la persona ha raggiunto la verifica della condivisione; non indicano l’ora di ogni apertura successiva.

**Accessi** conserva ora dell’evento, **Aperto** o **Scaricato**, un prefisso di otto caratteri di un hash dell’indirizzo di rete, paese quando fornito dal nodo periferico e informazioni sul dispositivo ricavate dai dati. Non ha una colonna con l’email del destinatario. Neppure il cookie di autorizzazione del destinatario, valido 30 minuti, indica l’indirizzo verificato nell’evento: anche il traffico riservato resta quindi senza attribuzione per singola riga.

Per un link pubblico non esiste alcun elenco di invitati. Chiunque abbia l’URL può usarlo e l’indicatore principale delle statistiche dice correttamente che il proprietario non sa chi siano queste persone.

## Passaggi

1. Apri **Condivisi**, scegli il link pertinente ed entra nella pagina delle statistiche.
2. Verifica se **Accesso** indica **Persone invitate: N** o **Chiunque abbia il link**. Solo la prima modalità contiene dati di verifica nominativi.
3. Per un link riservato, esamina **Invitato**. Registra solo se ogni indirizzo è **Verificato** o **Non aperto**.
4. Controlla l’indicatore principale del numero di invitati verificati. Non considerarlo il totale delle visite.
5. Usa **7 g**, **30 g** o **90 g** per esaminare prime aperture e download nell’intervallo scelto per il grafico.
6. In **Accessi**, filtra con **Tutto**, **Aperture** o **Download**. Considera identificativo opaco del visitatore, paese e dispositivo come contesto dell’evento.
7. Se un singolo destinatario chiede se il download è riuscito, usa la sua conferma o un link controllato separato. Non attribuirgli una riga anonima basandoti solo su orario, posizione o dispositivo.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Statistiche di condivisione dosya con il pannello destinatari Invited accanto al registro anonimo Access log di aperture e download." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Il pannello laterale indica chi ha verificato; la tabella eventi indica cosa è successo, quando e da quale identificativo opaco del visitatore. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Limiti di conteggio e privacy

Un’apertura è deduplicata in base all’hash dell’indirizzo salvato, quindi il grafico mostra prime aperture, non visite ripetute. I download non sono deduplicati. Le suddivisioni della copertura leggono al massimo 5.000 visitatori e mostrano **Conteggio sui primi 5.000 visitatori.** quando sono troncate. L’API del registro accessi restituisce 25 righe alla volta; la schermata indica quanti eventi caricati mostra sul totale.

Il paese può essere `-` se il nodo periferico non ha potuto localizzare un evento o la riga precede la raccolta del paese. Le etichette di browser e dispositivo sono dedotte dall’user agent registrato. Nessuno di questi campi è abbastanza affidabile da trasformare l’identificativo anonimo del visitatore in un’identità.

Servono **Visualizza i tuoi link condivisi** per il proprio record o **Visualizza tutti i link condivisi** per quello di un altro membro, oltre all’accesso a spazio di lavoro e destinazione. Una destinazione nascosta restituisce la stessa risposta di link non trovato di un link sconosciuto.

## Risultato previsto

La verifica distingue gli invitati verificati dagli eventi di accesso anonimi. I rapporti possono indicare chi ha completato la verifica email e come è stato usato il link, ma non attribuiscono una specifica apertura o download a una persona nominativa.

## Guide correlate

- [Leggere le statistiche di condivisione](/sharing/analytics)
- [Leggere l’attività del link](/sharing/link-activity)
