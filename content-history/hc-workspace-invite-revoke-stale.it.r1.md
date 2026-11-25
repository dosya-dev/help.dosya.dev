---
{
  "articleId": "hc-workspace-invite-revoke-stale",
  "locale": "it",
  "revision": 1,
  "title": "Revocare un invito allo spazio di lavoro non più necessario",
  "summary": "Revoca un invito email in sospeso, verifica che il suo URL utilizzabile da chi lo possiede restituisca la risposta di revoca e scopri quali notifiche e appartenenze restano invariate.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-revoke-stale",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/invites/[id]/revoke.ts, apps/api/src/pages/api/invite/[token].ts e packages/test-harness/tests/team.int.test.ts. Nessun invito in produzione è stato revocato.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "spazio di lavoro revocare invito obsoleto",
    "sicurezza inviti spazio di lavoro",
    "Guida di dosya",
    "spazio di archiviazione cloud per team"
  ],
  "sourceRevision": 5,
  "sourceHash": "9c5796e2778a68c75863088887866adb1f3122cfde490f71d4eb8354bdeb8bc3"
}
---
La revoca rende subito inutilizzabile un invito email in sospeso. Non rimuove un membro che ha già accettato; usa la procedura di rimozione del membro se la persona è già entrata.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: identifica la riga dell’invito, conferma la revoca, controlla la notifica e la risposta di revoca del vecchio URL." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Revoca l’invito in sospeso corretto e verifica che il vecchio URL restituisca This invite has been revoked. <a class="workflow-map-full" href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Prima di iniziare

- Il ruolo di chi agisce richiede **Invita membri** nello spazio di lavoro dell’invito.
- Salva il vecchio URL solo se serve una verifica controllata dopo la revoca. Consideralo una credenziale finché l’azione non riesce.
- Verifica che la persona interessata non abbia già accettato.

## Passaggi

1. Apri **Team** nello spazio di lavoro indicato nell’invito.
2. In **Inviti in attesa**, confronta email del destinatario, ruolo, mittente e tempo rimanente alla scadenza.
3. Scegli **Revoca** su quella riga e rileggi l’indirizzo nella finestra **Revoca l’invito**.
4. Conferma **Revoca** e attendi **Invito revocato — L’invito non è più valido.**
5. Verifica che la riga scompaia da **Inviti in attesa** dopo il ricaricamento dei dati del team.
6. Apri l’URL salvato in una sessione privata e verifica che restituisca **This invite has been revoked** invece della schermata di adesione.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Riferimento per revocare un invito obsoleto: elenco dosya degli inviti in sospeso con destinatario, ruolo e comandi." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Riferimento per revocare un invito obsoleto: elenco dosya degli inviti in sospeso con destinatario, ruolo e comandi. <a href="/screenshots/workspace-pending-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Effetti e reversibilità

L’API salva data e ora della revoca e le successive verifiche dell’invito restituiscono HTTP 410. Un account dosya esistente all’email invitata riceve un avviso di revoca nell’app; un indirizzo senza account non riceve altre email.

La revoca non permette di ripristinare lo stesso invito. Un invito successivo all’indirizzo riceve un nuovo identificativo, token, ruolo e scadenza di sette giorni. L’appartenenza già accettata non cambia.

## Risultato previsto

La riga obsoleta è assente, il vecchio URL viene rifiutato come revocato e nessun membro già accettato perde l’accesso allo spazio di lavoro per effetto della revoca.

## Risoluzione dei problemi

**Già revocato.** Ricarica Team; un altro amministratore ha completato l’azione.

**Invito non trovato.** Il record è stato sostituito, rimosso o appartiene a un altro spazio di lavoro.

**La persona appare ancora tra i membri.** L’invito era già stato accettato; usa il comando di rimozione dopo aver controllato condivisioni attive e richieste di file.

## Guide correlate

- [Controllare gli inviti in sospeso](/workspaces/workspace-pending-invites)
- [Usare i link di invito](/workspaces/invite-links)
