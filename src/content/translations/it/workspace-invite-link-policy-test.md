---
{
  "articleId": "hc-workspace-invite-link-policy-test",
  "locale": "it",
  "revision": 1,
  "title": "Provare le regole di un link di invito",
  "summary": "Prova un link di invito in una sessione privata, verifica ruolo, scadenza e limite di utilizzi, poi revoca il link di prova dopo la verifica.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-link-policy-test",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Esaminato localmente il 2026-10-14 rispetto a apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/invite-link.ts, apps/api/src/pages/api/join/[token].ts e packages/test-harness/tests/team.int.test.ts. Non sono stati usati link di invito in produzione.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "provare regole link invito spazio di lavoro",
    "sicurezza inviti spazio di lavoro",
    "guida dosya",
    "spazio di archiviazione cloud team"
  ],
  "sourceRevision": 5,
  "sourceHash": "44da1cd6bd6d1c3aa3835fa8dd5bbb836decad6fc67c14fcfc12a91275c29cc3"
}
---
Un link di invito è una credenziale utilizzabile da chi lo possiede: un non membro idoneo diverso dal creatore può entrare con il ruolo salvato finché scadenza, utilizzi, revoca o limite dei membri non impediscono l’accettazione. I membri attuali ricevono `already_member` e un ex creatore non può usare il proprio URL.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: ruolo e limiti salvati, controllo del link attivo, prova con un non membro idoneo, rimozione del membro e revoca del link." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prova con un non membro che non ha creato il link; membri attuali e creatore non possono dimostrare il comportamento dell’accettazione. <a class="workflow-map-full" href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Chi esegue la prova deve avere **Invita membri** e può creare link solo per ruoli entro il proprio limite di permessi.
- Scegli un account di prova che non sia già membro dello spazio e non abbia creato il link.
- Le opzioni web sono utilizzi illimitati, 1, 5, 10, 25 o 100 e scadenza mai, 1, 7, 30 o 90 giorni.

## Passaggi

1. Apri **Team → Invita nello spazio di lavoro → Link di invito** nello spazio di lavoro corretto.
2. Scegli **Ruolo per i nuovi membri**, **Utilizzi massimi** e **Scade**, poi **Crea un link**.
3. In **Link di invito**, controlla ruolo, numero di utilizzi e scadenza mostrati prima di copiare l’URL.
4. Apri l’URL in una sessione privata del browser, accedi con l’account di prova e controlla spazio e ruolo mostrati prima di entrare.
5. Accetta una volta, torna in **Team** e verifica la nuova riga del membro e l’aumento del numero di utilizzi.
6. Rimuovi il membro di prova se opportuno, poi scegli **Revoca** sul link provato; lo stesso URL non deve essere riutilizzato.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Riferimento per la prova delle regole di un link: elenco inviti in sospeso dosya con destinatario, ruolo e controlli." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Riferimento per la prova delle regole di un link: elenco inviti in sospeso dosya con destinatario, ruolo e controlli. <a href="/screenshots/workspace-pending-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Limiti e comportamento di sicurezza

L’API accetta un `max_uses` intero da 1 a 10.000 o null per utilizzi illimitati e `expires_in_days` da 1 a 3.650 o null per nessuna scadenza. L’interfaccia offre intenzionalmente meno opzioni predefinite. Il ruolo assegnato non può essere Proprietario né concedere permessi che il creatore non possiede.

Rimuovere una persona di prova che è entrata non revoca automaticamente il link. La revoca è irreversibile per quell’URL, crea un evento di attività e non rimuove le persone già entrate.

## Risultato previsto

La sessione privata mostra spazio di lavoro e ruolo previsti, un’accettazione riuscita incrementa gli utilizzi e l’URL di prova revocato non ammette più altri account.

## Risoluzione dei problemi

**Non hai il permesso di invitare.** Al ruolo attuale manca **Invita membri**.

**Non puoi invitare con questo ruolo.** Scegli un ruolo i cui permessi siano contenuti nei tuoi.

**Il link rifiuta l’accettazione.** Potrebbe essere scaduto, revocato, al limite di utilizzi o bloccato dal limite di membri; controlla la riga del link attivo prima di crearne un altro.

**L’account attivo non può essere usato per la prova.** Un membro attuale riceve `already_member`; un ex creatore riceve **You created this invite link. Ask another member to invite you.** Usa un altro account non membro.

## Guide correlate

- [Controllare gli inviti in sospeso](/workspaces/workspace-pending-invites)
- [Usare i link di invito](/workspaces/invite-links)
