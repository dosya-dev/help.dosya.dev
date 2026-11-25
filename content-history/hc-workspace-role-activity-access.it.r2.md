---
{
  "articleId": "hc-workspace-role-activity-access",
  "locale": "it",
  "revision": 2,
  "title": "Concedere a un ruolo personalizzato l'accesso al registro attività",
  "summary": "Concedi a un ruolo personalizzato l'accesso completo alle attività dello spazio di lavoro, verifica la pagina Registro attività e i campi forensi e tutela la privacy delle risorse nascoste.",
  "category": "workspaces",
  "articleSlug": "workspace-role-activity-access",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/role-create.tsx, apps/web/src/pages/activity.tsx, apps/api/src/pages/api/activity.ts, apps/api/src/pages/api/team.ts e packages/test-harness/tests/activity.int.test.ts. Nessun ruolo è stato modificato in produzione.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "ruolo spazio di lavoro accesso attività",
    "ruoli personalizzati spazio di lavoro",
    "assistenza dosya",
    "archiviazione cloud per team"
  ],
  "sourceRevision": 5,
  "sourceHash": "9489c6e903aac10a16cd6f3824be44763a6b1d76e335a4dd5fb14b2a505e09e9"
}
---
**Visualizza il registro attività** consente di vedere il registro dell'intero spazio di lavoro. Senza questo permesso, l'endpoint API Activity completo restituisce 403 e la barra Team mostra solo gli eventi del membro corrente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: permesso di accesso alla pagina, conferma Role updated, accesso ai filtri Action e Member e protezione dei nomi nascosti." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>View activity log controlla l'accesso alla pagina; Action funziona senza accesso all'elenco dei membri, mentre le opzioni Member richiedono anche View team members. <a class="workflow-map-full" href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Chi modifica il ruolo deve avere **Gestisci ruoli** e **Visualizza il registro attività** per concedere quest'ultimo.
- **Visualizza il registro attività** controlla l'accesso alla pagina Registro attività; chi ha accesso solo a una cartella non può aprire la pagina dell'intero spazio di lavoro.
- Le attività possono contenere indirizzi IP, informazioni sui dispositivi, sessioni e metadati operativi da tenere privati.

## Passaggi

1. Apri **Impostazioni dello spazio di lavoro → Ruoli e autorizzazioni** e scegli **Modifica** per il ruolo personalizzato desiderato.
2. In **Impostazioni generali dello spazio di lavoro**, attiva **Visualizza il registro attività** ed esamina eventuali permessi sensibili non correlati del ruolo.
3. Scegli **Salva modifiche** e attendi **Ruolo aggiornato — Il ruolo e i suoi permessi sono stati salvati.**
4. Se necessario, assegna il ruolo a un membro di prova sotto il tuo controllo, attendi circa 60 secondi e ricarica la sua sessione.
5. Apri **Registro attività** e applica un filtro **Azione**; usa **Membro** solo se il ruolo ha anche **Visualizza i membri del team**.
6. Espandi un evento noto e verifica che compaiano i dettagli consentiti e che i nomi delle risorse nascoste o bloccate restino riservati.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Riferimento per “Concedere a un ruolo personalizzato l'accesso al registro attività”: editor dei ruoli dosya con i permessi dello spazio prima dell'assegnazione." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Concedere a un ruolo personalizzato l'accesso al registro attività”: editor dei ruoli dosya con i permessi dello spazio prima dell'assegnazione. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Conseguenze sull'accesso

Le modifiche alla definizione del ruolo interessano tutti i membri che hanno quel ruolo personalizzato. Le modifiche ai permessi generano notifiche sulle autorizzazioni acquisite e perse. La pagina Registro attività carica 30 record per volta e offre i filtri Categoria, Membro e Azione.

Il permesso per le attività non aggira le regole di visibilità dei file, i blocchi o i limiti delle cartelle. Fornisce informazioni per il controllo, ma non autorizza ad aprire o ripristinare la risorsa interessata. **Visualizza i membri del team** popola solo il filtro Membro; Azione resta disponibile anche senza questo permesso.

## Risultato previsto

Il membro di prova può aprire e filtrare la pagina Registro attività completa ed esaminare i dettagli consentiti, ma non può ottenere nomi o contenuti esclusi da altri controlli di accesso.

## Risoluzione dei problemi

**You don’t have permission to view workspace activity.** Il nuovo ruolo non si è propagato, l'interruttore non è stato salvato o è attivo lo spazio di lavoro errato.

**La pagina Registro attività non è disponibile.** Verifica che l’attivazione di **Visualizza il registro attività** sia stata salvata; rimuovi il vincolo alla cartella solo se il membro deve davvero consultare il registro dell'intero spazio di lavoro.

**Il filtro Membro non offre opzioni.** Aggiungi **Visualizza i membri del team** solo se chi esamina le attività ha bisogno dell'elenco dei membri dello spazio di lavoro; usa Categoria e Azione senza questo permesso.

**Manca un campo.** Non tutti gli eventi registrano ogni valore forense e il server può rimuovere un valore per tutelare la privacy.

## Guide correlate

- [Capire i ruoli](/workspaces/roles)
- [Cambiare il ruolo di un membro](/workspaces/workspace-change-role)
