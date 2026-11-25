---
{
  "articleId": "hc-vault-lost-passphrase-plan",
  "locale": "it",
  "revision": 1,
  "title": "Pianificare il recupero della password del Vault persa",
  "summary": "Recupera il Vault con la chiave di recupero mostrata una sola volta, riconosci gli errori di sblocco e distruggi l’identità solo se accetti la perdita permanente della leggibilità.",
  "category": "files",
  "articleSlug": "vault-lost-passphrase-plan",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/web/src/stores/e2ee.ts, apps/web/src/components/e2ee/unlock-gate.tsx, apps/web/src/components/e2ee/encrypted-browser.tsx, apps/api/src/pages/api/e2ee/user-keys.ts e packages/e2ee-client/src/file.ts il 2026-10-14. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "password del Vault persa recupero",
    "recupero e diagnostica Vault",
    "Guida di dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebba2e723bff2bcd64ba38c30c161af1b08b485ec3c75b28e53cce4b7abafc3f"
}
---
dosya non può rivelare o reimpostare la password del Vault. Usa la chiave di recupero mostrata una sola volta alla configurazione; spazi e trattini nella chiave incollata vengono ignorati.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" alt="Schema in quattro passaggi adattato al tema: passa alla chiave di recupero, sblocca, verifica uno spazio e riserva distruzione e ricreazione all’ultima possibilità." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il piano distingue il recupero dell’accesso dalla distruzione irreversibile dell’identità. <a class="workflow-map-full" href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Nella scheda **Sblocca Vault**, scegli **Usa chiave di recupero**. Non creare una nuova identità se ti servono ancora i file cifrati esistenti.
2. Incolla la chiave di recupero in **Chiave di recupero**. Può contenere spazi o trattini, che vengono rimossi senza cambiare maiuscole e minuscole.
3. Scegli **Sblocca** e attendi la schermata Vault. Una chiave errata produce `That recovery key did not unlock your Vault.` Una versione senza supporto al recupero segnala che lo sblocco tramite recupero non è disponibile.
4. Apri ogni spazio importante e scarica un file noto. Il solo sblocco riuscito è una prova meno forte della decifratura di contenuti effettivi.
5. Conserva offline il materiale di accesso recuperato. La chiave di recupero della configurazione è mostrata una sola volta e non viene mai conservata dall’archivio web.
6. Se il recupero è impossibile, usa **Elimina il Vault e ricomincia** solo per rimuovere definitivamente la tua identità, le autorizzazioni e le appartenenze agli spazi.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Schermata di recupero Vault con campo per la chiave di recupero e comandi per sbloccare, usare la password del Vault o distruggerlo e ricominciare." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La modalità con chiave di recupero è il percorso supportato quando la password del Vault non è disponibile. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

**Chi perde l’accesso.** La distruzione rimuove solo l’identità e l’accesso di chi la esegue. Gli altri membri mantengono le proprie identità e l’accesso ai dati degli spazi condivisi; uno spazio senza membri non può più essere aperto da nessuno.

**Conferma come ultima possibilità.** La distruzione dell’identità richiede la password dell’account dosya e la casella `I understand my encrypted files cannot be recovered after this.` Un account con 2FA tramite app di autenticazione deve fornire anche un codice corrente. La 2FA con codice email non può completare l’operazione; passa a un’app di autenticazione nelle impostazioni di sicurezza prima di riprovare. Non è possibile annullare e l’assistenza non può ricostruire le chiavi dell’identità distrutta.

## Risultato previsto

Una chiave di recupero valida ripristina l’accesso alla decifratura e consente di scaricare i file noti. Se non rimane alcuna credenziale, prendi una decisione esplicita e irreversibile invece di scambiare la configurazione di un nuovo Vault per un recupero.

## Guide correlate

- [Seguire la guida completa al recupero del Vault](/files/vault-recovery)
- [Interpretare gli errori di sblocco del Vault](/troubleshooting/vault-unlock)
