---
{
  "articleId": "hc-sftp-resolve-authentication-failure",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere un errore di autenticazione SFTP",
  "summary": "Risolvi i problemi di password SFTP di dosya controllando email esatta, restrizioni della chiave API, blocchi IP temporanei e autenticazione obbligatoria con password.",
  "category": "integrations",
  "articleSlug": "sftp-resolve-authentication-failure",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/integrations/sftp.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts e apps/ftp-server/src/config.ts. Non è stata tentata l’autenticazione in produzione.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "risolvere errore autenticazione sftp",
    "dettagli affidabilità connessione SFTP",
    "guida dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "169157ae947c6e5462c3656e39f82db9de52734e9550ead525dba725d5607647"
}
---
SFTP di dosya accetta solo l’autenticazione con password: il nome utente deve coincidere esattamente con l’email del proprietario della chiave API e la password deve essere il valore completo che inizia con `dos_`. Password dell’account, chiave privata SSH, metodo a chiave pubblica, nome dello spazio di lavoro o email di un altro membro vengono rifiutati.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" alt="Quattro passaggi: controllare l’autenticazione SFTP con password, confrontare l’email esatta del proprietario della chiave, rimuovere restrizioni incompatibili e attendere la fine del blocco di 15 minuti." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Procedura in quattro passaggi: controllare l’autenticazione SFTP con password, confrontare l’email esatta del proprietario della chiave, rimuovere restrizioni incompatibili e attendere la fine di un blocco di 15 minuti. <a class="workflow-map-full" href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Distingui un errore di accesso da un successivo rifiuto del percorso. L’autenticazione può riuscire mentre uno spazio di lavoro rimane nascosto o restituisce **Permission denied** perché il ruolo attuale non consente SFTP. Sostituire il client non può aggirare un controllo dello spazio di lavoro.

## Passaggi

1. Verifica che il profilo usi SFTP su `sftp.dosya.dev` con porta `2222`, autenticazione con password e nessuna impostazione esclusiva per chiave pubblica SSH. Una connessione sulla porta 22 o con protocollo FTP non appartiene a questo servizio.
2. In **Profilo → Chiavi API**, trova la chiave per nome o prefisso visibile. Verifica che non sia scaduta o revocata e digita l’email del proprietario con le stesse maiuscole e minuscole restituite da dosya per quella chiave.
3. Espandi le restrizioni della chiave. **Protocolli** deve includere SFTP; un ancoraggio **Cartella** o **Intervalli IP consentiti** non vuoti rendono incompatibile la credenziale; un vincolo allo spazio di lavoro deve indicare quello che intendi usare.
4. Controlla orari attivi e condizioni d’uso, poi verifica che il segreto sia il valore `dos_…` completo mostrato una sola volta, non il prefisso mascherato mostrato in seguito. Non stampare mai la chiave in un argomento del terminale o in un registro diagnostico.
5. Dopo diversi errori, smetti di tentare a caso. Cinque credenziali rifiutate dallo stesso indirizzo in un minuto attivano un blocco di 15 minuti; dopo aver corretto il profilo attendi l’intero intervallo.
6. Riconnettiti una volta. Se l’accesso riesce, esegui `ls` ed entra nello spazio di lavoro; se fallisce ancora, annota data e ora e se il client ha segnalato un timeout o il rifiuto della password, poi revoca e ricrea la chiave dedicata invece di continuare a indovinare.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Pagina SFTP di dosya con Get API Key seguito dal comando email-at-host sulla porta 2222." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Pagina SFTP di dosya con Get API Key seguito dal comando email-at-host sulla porta 2222. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Il server termina i tentativi di autenticazione che non si completano entro 30 secondi. Un timeout del backend o un errore 5xx può comunque rifiutare la sessione, ma questi problemi di disponibilità non contano come tentativi con credenziali errate; riprovare più tardi può funzionare. Le risposte API 401 e 403 per chiave incompatibile contano invece per il blocco dell’indirizzo.

Dopo l’accesso, **access to that workspace is not permitted for this credential** indica che l’appartenenza o `access_sftp` non sono stati superati. Chiedi a un proprietario o amministratore di correggere il ruolo invece di ampliare una chiave API non pertinente.

## Risultato previsto

Una connessione corretta si autentica con email esatta e chiave API, poi elenca gli spazi di lavoro consentiti da chiave e ruolo. Se l’autenticazione resta indisponibile, le informazioni raccolte distinguono rifiuto delle credenziali, blocco temporaneo e timeout del servizio senza esporre il segreto.

## Guide correlate

- [Connettere un client SFTP](/integrations/sftp-connect)
- [Risolvere problemi SFTP](/troubleshooting/sftp)
