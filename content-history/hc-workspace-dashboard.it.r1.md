---
{
  "articleId": "hc-workspace-dashboard",
  "locale": "it",
  "revision": 1,
  "title": "Leggere la panoramica degli spazi di lavoro",
  "summary": "Interpreta spazio totale, origini della capacità, uso degli spazi di proprietà e appartenenze condivise nella panoramica dell’account.",
  "category": "workspaces",
  "articleSlug": "workspace-dashboard",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Esaminati apps/web/src/pages/workspace-dashboard.tsx, components/layout/dashboard-sidebar.tsx, lib/workspace-dashboard.ts, apps/api/src/pages/api/workspace-dashboard.ts e lib/workspace-dashboard.ts con i relativi test di snapshot e unità. Nessuna distribuzione o accesso a dati di produzione.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "panoramica spazi di lavoro",
    "panoramica spazi e membri",
    "uso spazio di lavoro cloud",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "75388bc2d7690c702c96aa5021e65cbf027408e3e69f9f0e68050acc2f33b338"
}
---
La **Panoramica spazio di lavoro** dell’account risponde a due domande: quanto spazio possiedi nei tuoi spazi di lavoro e quali spazi di altri proprietari sono condivisi con te. Non mostra attività recenti né numero di membri.

Per la pagina basta aver effettuato l’accesso. Dopo l’apertura di una riga valgono comunque i permessi del relativo spazio; uno spazio condiviso può mostrare **Proprietario**, **Amministratore**, **Membro**, **Lettore** o **Ruolo su misura**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-dashboard-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-dashboard-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" alt="Panoramica Workspace dell’account con spazio totale, origini della capacità, righe degli spazi di proprietà e spazi condivisi da altri proprietari." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Leggi **Your storage** insieme alla ripartizione delle origini, poi distingui l’uso degli spazi di proprietà dalle righe di sola appartenenza in **Shared with you**. <a class="workflow-map-full" href="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-dashboard-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Sezioni della panoramica

| Sezione | Cosa mostra |
| --- | --- |
| **Spazio di archiviazione** | Byte usati da tutti gli spazi di tua proprietà, byte liberi e limite effettivo dell’account. Lo spazio libero non è mai mostrato sotto zero. |
| Barra dell’utilizzo a segmenti | Quota di ogni spazio di proprietà nella parte usata. La percentuale su ogni riga è il suo utilizzo diviso per la capacità totale, arrotondato all’intero. |
| **Spazi di lavoro tuoi** | Nome, icona, byte usati e percentuale del limite dell’account. Scegliere una riga attiva lo spazio e apre la sua panoramica principale. |
| **Origine dello spazio** | Piano base e righe ammissibili di opzioni aggiuntive, pacchetti personalizzati, licenze attive e inviti agli amici. I byte sommati danno il totale **Spazio di archiviazione**. |
| **Condiviso con te** | Spazi di altri proprietari, con nome del proprietario e tuo ruolo. I loro byte sono attribuiti al proprietario e volutamente esclusi dal tuo totale. |

La risposta è privata e può restare in cache fino a 60 secondi. Un caricamento o un’eliminazione appena completati, una riconciliazione del piano o una modifica della licenza possono richiedere un aggiornamento dopo tale intervallo.

## Passaggi

1. Apri il selettore degli spazi di lavoro nella barra laterale e scegli **Panoramica spazio di lavoro**.
2. In **Spazio di archiviazione**, annota `used`, `free of`, totale e percentuale sotto la barra.
3. Somma le righe in **Origine dello spazio**. La somma deve corrispondere al totale mostrato; una fonte facoltativa da zero byte viene omessa.
4. Esamina **Spazi di lavoro tuoi**. Passa sui segmenti colorati o leggili per vedere come i byte degli spazi di proprietà contribuiscono alla parte riempita.
5. Controlla separatamente **Condiviso con te**. Il sottotitolo indica **Usano lo spazio di archiviazione del proprietario, non il tuo.** Nome del proprietario e ruolo spiegano perché uno spazio visibile non contribuisce alla tua capacità.
6. Scegli una riga di proprietà o condivisa solo dopo averne controllato nome e icona. Il clic attiva lo spazio e apre la sua panoramica.
7. Usa **Ottieni più spazio di archiviazione** quando il limite vincolante è il totale del proprietario: apre la fatturazione. Usa **Impostazioni → Limiti massimi** dello spazio quando invece un limite esplicito dello spazio blocca le scritture.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Panoramica Team di uno spazio di lavoro attivo, usata dopo quella dell’account per verificarne selezione e ruoli dei membri." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La panoramica elenca appartenenze e proprietari; apri Team nello spazio scelto per i dettagli sui singoli membri. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risolvere valori discordanti

**Uno spazio condiviso manca dall’utilizzo.** È previsto: usa la capacità del proprietario. Cercalo in **Condiviso con te**, dove vedi proprietario e tuo ruolo.

**La percentuale di una riga sembra inferiore alla sua quota di byte usati.** La percentuale usa come denominatore l’intera capacità, mentre ogni segmento colorato rappresenta una quota della parte già usata della barra.

**Una riga di origine è sparita dopo una scadenza.** Un account gratuito o scaduto esclude dalla capacità effettiva opzioni aggiuntive e pacchetti personalizzati a pagamento. Licenze riscattate attive e spazio degli inviti agli amici ammissibile sono calcolati separatamente.

**I valori non sono cambiati subito.** Attendi la scadenza della cache privata di 60 secondi e ricarica una volta. Se il numero resta vecchio, apri lo spazio e confronta la sua vista di archiviazione prima di ripetere un trasferimento.

**Failed to load workspace dashboard.** Verifica che la sessione sia valida, riprova la pagina e non usare una vista parziale o vuota per decidere sulla capacità.

## Risultato previsto

La somma delle origini corrisponde al limite totale e i byte degli spazi di proprietà al valore usato. Le appartenenze condivise restano fuori dal calcolo dello spazio dell’account. Aprire una riga attiva lo spazio di cui hai controllato nome e proprietario.

## Guide correlate

- [Ruoli dello spazio di lavoro](/workspaces/roles)
- [Invitare membri del team](/workspaces/invite-team)
