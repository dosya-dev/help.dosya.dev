---
{
  "articleId": "hc-passkeys-remove-or-recover",
  "locale": "it",
  "revision": 2,
  "title": "Rimuovi una passkey o recupera l’accesso dopo aver perso un dispositivo",
  "summary": "Rinomina o rimuovi una passkey di dosya e scopri cosa fare se il telefono o il portatile che la contiene viene perso, rubato o sostituito, anche reimpostando la password.",
  "category": "account",
  "articleSlug": "passkeys-remove-or-recover",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificato localmente sul codice sorgente il 2026-11-27 rispetto a apps/web/src/pages/profile/passkeys.tsx, apps/web/src/i18n/messages/en.json, apps/api/src/pages/api/me/passkeys/[id].ts, apps/api/src/lib/passkeys/assertion.ts, apps/api/src/lib/passkeys/reset.ts, apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/auth/reset-password-code.ts, apps/api/src/lib/notifications/catalog.ts, apps/mobile/src/profile/PasskeysSection.tsx e apps/mobile/src/i18n/messages/en.json. Nessuna passkey è stata rinominata, rimossa o reimpostata in produzione e l’app mobile non è stata provata su un dispositivo.",
  "related": [
    "hc-passkeys",
    "hc-sessions-lost-device-response",
    "hc-password-reset"
  ],
  "keywords": [
    "rimuovere una passkey",
    "rinominare una passkey",
    "passkey telefono perso",
    "dispositivo rubato",
    "passkey rimosse dopo la reimpostazione"
  ],
  "sourceRevision": 2,
  "sourceHash": "22126ca967ca5ed4b5520e1f83a8c8be307777ef22469063f6c47f32d2435b70"
}
---
Le tue passkey sono elencate in **Profilo → Password e 2FA**, nella sezione **Passkey**. Da lì puoi dare a una passkey un nome più chiaro o toglierla dal tuo account. Se rimuovi una passkey, perdi solo la possibilità di usarla per accedere. La password, l’accesso con Google, GitHub o Apple e le impostazioni di autenticazione a due fattori restano invariati.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-light-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" alt="Quattro riquadri mostrano come trovare una passkey in Password e 2FA, rinominarla, rimuovere la passkey di un dispositivo perso e aggiungerne una sul nuovo dispositivo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Rimuovi prima la passkey del dispositivo perso, poi chiudi le sue sessioni e aggiungi una passkey sul nuovo dispositivo. <a class="workflow-map-full" href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-light-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi: rinomina una passkey

1. Apri [Password e 2FA](https://app.dosya.dev/profile/password) sul web.
2. Trova la passkey nell’elenco **Passkey** e scegli **Rinomina**.
3. In **Rinomina passkey**, digita il nuovo nome. Può avere fino a 60 caratteri.
4. Scegli **Salva** e attendi **Passkey rinominata**.

Puoi rinominare solo dal web. L’app mobile mostra l’elenco ma non ha un pulsante per rinominare.

## Passaggi: rimuovi una passkey

1. Apri **Password e 2FA** e trova la passkey in **Passkey**.
2. Scegli **Rimuovi**. Sul telefono, tocca **Rimuovi** nella riga della passkey.
3. La finestra **Confermi?** indica il nome della passkey e avvisa che non potrà più essere usata per accedere. Scegli **Rimuovi** per confermare.
4. Attendi **Passkey rimossa**. La passkey sparisce dall’elenco.

Ti inviamo un avviso intitolato **A passkey was removed from your account**. Se non l’hai rimossa tu, cambia subito la password.

Rimuovere una passkey da dosya non la elimina dal dispositivo né dal gestore di password. Puoi eliminare tu stesso la voce rimasta. In ogni caso, non potrai più usarla per accedere a dosya.

## Se perdi o sostituisci un dispositivo

Controlla prima la riga della passkey. Il badge **Sincronizzata** indica che il tuo gestore di password ne ha una copia. Di solito puoi ancora accedere con quella passkey da un altro dispositivo che usa lo stesso gestore. Una passkey senza quel badge si trovava solo sul dispositivo perso.

1. **Accedi in un altro modo.** Usa email e password, **Continua con Google**, **Continua con GitHub** o **Continua con Apple**, oppure una passkey sincronizzata su un altro dispositivo. Se hai attivato l’autenticazione a due fattori, per questi metodi ti serve comunque il codice o un codice di recupero.
2. **Rimuovi la passkey persa.** Apri **Password e 2FA** e rimuovi quella con il nome del dispositivo mancante. La data di **Ultimo utilizzo** può aiutarti a riconoscerla.
3. **Chiudi le vecchie sessioni.** Un dispositivo perso potrebbe essere ancora connesso. Segui [Proteggi dosya dopo la perdita di un dispositivo connesso](/account/sessions-lost-device-response) per disconnetterlo.
4. **Aggiungi una passkey sul nuovo dispositivo.** Consulta [Aggiungi una passkey e usala per accedere](/account/passkeys).

## Se non riesci proprio ad accedere

Se il dispositivo perso era il tuo unico modo per accedere, reimposta la password dalla pagina di accesso. Trovi i passaggi in [Accedi e reimposta una password dimenticata](/account/reset-password).

Reimpostare la password rimuove tutte le passkey del tuo account, non solo quella persa. Così, se qualcun altro ha aggiunto una passkey, non potrà più usarla dopo la reimpostazione. Ti inviamo un avviso intitolato **Your passkeys were removed**. Quando hai di nuovo accesso, aggiungi nuove passkey sui dispositivi che hai ancora.

## Risultato atteso

La passkey persa o indesiderata non compare più in **Passkey** e non può più essere usata per accedere. Le altre passkey continuano a funzionare, a meno che tu non reimposti la password.

## Risoluzione dei problemi

- **Impossibile rimuovere la passkey.** o **Impossibile rinominare la passkey.** Ricarica la pagina e riprova.
- **Passkey not found** significa che è già stata rimossa, forse da un altro dispositivo. Ricarica l’elenco.
- Se una passkey rimossa compare ancora nella richiesta di accesso del dispositivo, si tratta della copia nel gestore di password. Se la scegli, compare **We couldn't sign you in with that passkey. Try again or use another sign-in method.** Eliminala dal gestore di password.

## Guide correlate

- [Aggiungi una passkey e usala per accedere](/account/passkeys)
- [Proteggi dosya dopo la perdita di un dispositivo connesso](/account/sessions-lost-device-response)
- [Recupera l’accesso quando il secondo fattore non è disponibile](/account/two-factor-recovery)
