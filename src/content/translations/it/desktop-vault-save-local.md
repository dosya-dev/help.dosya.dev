---
{
  "articleId": "hc-desktop-vault-save-local",
  "locale": "it",
  "revision": 1,
  "title": "Salvare localmente un file Vault da desktop",
  "summary": "Sblocca Vault, scarica e decifra un file in una destinazione locale affidabile, poi proteggi la copia in chiaro che resta sul disco fuori da Vault.",
  "category": "desktop",
  "articleSlug": "desktop-vault-save-local",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice verificato localmente il 2026-10-15 rispetto a apps/desktop/src/renderer/components/vault/VaultBrowser.tsx, apps/desktop/src/renderer/components/vault/UnlockGate.tsx, apps/desktop/src/renderer/lib/vault/store.ts e apps/desktop/src/main/vault-save.ts; nessun file Vault in produzione è stato decifrato.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "desktop Vault salvare localmente",
    "Vault nell’app desktop",
    "guida dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "28b317edd887186da6163720b2137d7299bcac872caaeba27909ecbd2386ce5f"
}
---
Salvare da Vault decifra l’oggetto scelto sul dispositivo e scrive una copia locale in chiaro. Il risultato non è più protetto dalla cifratura di Vault: scegli con attenzione destinazione e periodo di conservazione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi per salvare un file Vault: sbloccare Vault, scegliere Download, confermare Save decrypted file e verificare e proteggere il risultato in chiaro." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Scarica e decifra un elemento Vault mantenendo sotto il tuo controllo la copia locale non cifrata. <a class="workflow-map-full" href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Apri **Vault** e usa **Sblocca Vault** con la password del Vault o **Sblocca con la chiave di recupero**. Verifica nome e dimensione dell’elemento prima di iniziare. Il salvataggio desktop consente fino a quattro destinazioni simultanee o in attesa; un ulteriore tentativo può restituire **Troppi download in corso**.

## Passaggi

1. Sblocca Vault e scegli l’elemento cifrato noto nello spazio di lavoro Vault attivo.
2. Usa il comando **Scarica** dell’elemento: si apre la finestra del sistema operativo intitolata **Salva file decifrato**.
3. Scegli una destinazione affidabile, controlla il nome di output normalizzato e conferma il salvataggio; annullare qui impedisce l’avvio della decifratura.
4. Attendi mentre il contenuto Vault viene decifrato in blocchi in chiaro da 4 MiB e inviato alla destinazione desktop.
5. Verifica il messaggio **Salvato** e la relativa ricevuta **Salvato in {path}**, poi apri il file e confrontane il contenuto con quello previsto.
6. Sposta, cifra o elimina la copia in chiaro secondo le regole locali quando non serve più.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Riferimento per salvare localmente un file Vault da desktop: pagina panoramica di Vault dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per salvare localmente un file Vault da desktop: pagina panoramica di Vault dosya. <a href="/screenshots/vault-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Un nuovo file riceve la modalità riservata al proprietario `0600` dove la piattaforma lo supporta. Sovrascrivere un file esistente ne mantiene i permessi precedenti. Un errore di scrittura o decifratura mostra **Impossibile scaricare**, interrompe la scrittura e rimuove l’output parziale in chiaro.

Il salvataggio non elimina né modifica l’elemento cifrato nel Vault. Non c’è un limite complessivo alla dimensione del file in questa procedura, anche se ogni blocco IPC è limitato a 64 MiB.

## Risultato previsto

L’elemento scelto resta cifrato nel Vault e una copia leggibile in chiaro esiste nel percorso locale approvato. La ricevuta di salvataggio indica esattamente dove è stata scritta.

Tratta il risultato locale come dato sensibile ordinario. Chiavi di recupero e cifratura del Vault non lo proteggono più dopo la decifratura riuscita.

## Guide correlate

- [Capire Vault](/files/vault-overview)
- [Recuperare Vault](/files/vault-recovery)
