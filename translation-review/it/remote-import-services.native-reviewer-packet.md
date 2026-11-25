# Reviewer packet: Italian, remote-import-services.reviewer.batch

Prepared 2026-11-08. Screen: Complete help article flow: Choose a supported cloud import service. Check the services available for remote cloud import, which sources are excluded, and when to use a native importer or run rclone yourself.

## Brief

You are checking Italian copy for dosya, a cloud storage app for teams. The app addresses users as tu. Mark anything a native speaker would not write for that screen element, anything that sounds translated, and any product term you would say differently. You may rewrite freely in the "Your version" column. Keep placeholders like {count} and the ICU plural blocks as they are. The English is there only so you know the intent; do not comment on it.

## 1. Product terms

Tick the ones you agree with. Replace the ones you would say differently.

| English | Italian | Where | Agree? / Your term |
|---|---|---|---|
| workspace | spazio di lavoro | everywhere | |
| folder | cartella | everywhere | |
| file | file | everywhere | |
| upload | carica | buttons and actions | |
| download | scarica | buttons and actions | |
| share link | link di condivisione | everywhere | |
| file request | richiesta di file | collect files from anyone | |
| sync | sincronizzazione | desktop sync | |
| sync (verb) | sincronizza | desktop sync buttons | |
| password | password | account password | |
| passphrase (Vault) | password del Vault | the secret that unlocks Vault | |
| sign in | accedi | auth | |
| sign out | esci | auth | |
| sign up | registrati | auth | |
| trash | cestino | deleted items | |
| settings | impostazioni | settings screens | |
| member | membro | workspace member | |
| owner | proprietario | workspace owner | |
| two-factor authentication | autenticazione a due fattori | sentences; short UI uses 2FA | |
| recovery key | chiave di recupero | Vault and 2FA recovery | |
| dashboard | panoramica | home screen | |
| storage | spazio di archiviazione | quota and usage | |
| A to B loop | ripetizione da A a B | audio player control for repeating between two points | |
| Live Photo | Live Photo | Apple media feature name | |
| inspector | dettagli | file viewer inspector panel | |
| filmstrip | sequenza di miniature | file viewer thumbnail strip | |
| cloud import | importazione dal cloud | direct import from storage providers | |
| remote download | download remoto | server-side download directly into workspace | |
| billing | fatturazione | plans and invoices | |
| clipboard | appunti | copy and paste | |
| group | gruppo | personal file-shortcut collection | |
| integration | integrazione | external connected tools | |
| keyboard shortcut | scorciatoia da tastiera | keyboard commands | |
| anchor | ancoraggio | comment media-position anchor | |
| revoke | revoca | buttons revoking access, keys and invitations | |
| copyright report | segnalazione di violazione del copyright | copyright holder reports | |
| theme | tema | interface appearance | |
| zoom | zoom | magnification controls | |
| root | radice | workspace top level | |
| viewer | lettore | workspace permission role; natural shortened web label under reuseCheckLength | |
| backup | copia di sicurezza | file/site backup | |
| plugin | plugin | WordPress/Lightroom extension software | |
| provider | fornitore | storage and auth provider | |
| picture in picture | video in sovrimpressione | floating video playback window | |
| plain text | testo semplice | file viewer text mode | |
| gallery | galleria | Lightroom published client photo gallery | |
| catalog | catalogo | Lightroom photo catalog | |
| workflow | flusso | automation workflow | |
| scope | ambito | API permissions and research scope | |
| safe harbor | tutela per i ricercatori | security-researcher protection policy | |
| storage package | pacchetto di archiviazione | redeemable storage allowance | |
| sidebar | barra laterale | navigation sidebar | |
| import | importazione | cloud file imports | |
| copyright | copyright | copyright ownership and formal notices | |
| upload dock | pannello dei caricamenti | upload progress panel | |
| permission | permesso | API/workspace role permissions | |
| lock mode | modalità di blocco | file/folder lock mode | |
| archive | archivio | compressed archive files; follows shipped desktop labels | |
| branding | identità visiva | workspace brand appearance | |
| bug report | segnalazione di errore | product fault report | |
| feature request | richiesta di funzionalità | product feature proposal | |
| coupon code | codice coupon | billing/redemption coupon | |
| hidden files | file nascosti | hidden file visibility | |
| disk image | immagine disco | ISO/disk image file kind | |
| event | evento | activity/webhook event | |
| network drive | unità di rete | mounted remote storage | |
| reach | ambito di accesso | API key workspace/folder reach, not verb reach | |
| recurring | ricorrente | recurring subscription | |
| referral | invito agli amici | friend invitation reward program | |
| bug bounty program | programma di ricompense per le vulnerabilità | security research reward program | |
| gateway | gateway | S3 protocol gateway | |
| support | assistenza | customer support | |
| Space | spazio | Vault shared encrypted storage entity | |
| IP allowlist | elenco di IP consentiti | API key source address restriction | |
| invitation link | link di invito | workspace/family invitation link | |
| recovery code | codice di recupero | 2FA single-use recovery code; distinct from Vault recovery key | |
| reset link | link per reimpostare la password | account password reset email | |
| audit trail | registro di controllo | tamper-evident record of events and time | |
| CLI | CLI | command-line interface technical initialism | |
| location | posizione | storage region/location selector, follows reviewed common wording | |
| breadcrumb | percorso di navigazione | hierarchical folder navigation accessibility | |
| end-to-end encrypted | crittografato da un capo all’altro | demo claims about file encryption; actual source claim retained | |
| region | regione | storage infrastructure region | |
| tile | riquadro | file view layout tiles | |
| metadata | metadati | photo metadata removal before share download | |
| one-time code | codice monouso | private share recipient email confirmation | |
| upload queue | coda dei caricamenti | upload page queue of pending/completed transfers | |
| admin | amministratore | workspace permission role, matches inherited common label | |
| hash | hash | one-way IP-derived identifier in share analytics | |
| edge | nodo periferico | server recording geographic event location, not UI edge | |
| recipient | destinatario | file request and private share recipient | |
| ciphertext | testo cifrato | Vault cryptographic storage, exact shipped desktop concept | |
| Vault encryption | cifratura | Vault-specific controls and descriptions, same as shipped desktop; encryption badge Cifratura end-to-end | |
| AI | IA | artificial intelligence app/assistant labels, excluding proper names | |
| authenticator app | app di autenticazione | account two-factor TOTP app, not Vault | |
| QR code | codice QR | authenticator setup scan code | |
| browser push | notifiche push del browser | notification delivery channel | |
| data subject access report | rapporto sui dati personali | readable account data export/legal response; compact report = rapporto | |
| data erasure | cancellazione dei dati | privacy right; UI file actions remain elimina | |
| restriction of processing | limitazione del trattamento | data rights request to retain data but stop using it | |
| objection | opposizione | privacy right to object to legitimate-interest processing | |
| machine-readable | leggibile da sistemi automatici | structured export manifest/CSV/JSON | |
| manifest | manifesto | data export machine-readable file list, not PWA display name | |
| hard limit | limite vincolante | workspace enforced file/storage/download limits | |
| IP blocklist | elenco di IP bloccati | workspace access security rules | |
| country allowlist | paesi consentiti | geographic access security rules | |
| country blocklist | paesi bloccati | geographic access security rules | |
| ownership | proprietà | workspace owner transfer, not copyright ownership | |
| handle | identificativo | permanent claimed share URL handle, not account username | |
| brand name | nome del marchio | workspace external-facing identity | |
| brand colour | colore del marchio | share-page identity colour, email remains black and white | |
| custom role | ruolo personalizzato | workspace user-defined permission role | |
| egress | traffico in uscita | daily role/API data transfer allowance, GB per day | |
| fingerprint (file) | impronta | duplicate scan computes a file fingerprint | |
| family plan | piano famiglia | shared paid plan, separate accounts and shared quota/bill | |
| family spot | posto nel piano famiglia | capacity for an invited account, compact posto in controls | |
| add-on | opzione aggiuntiva | recurring plan/storage add-on, distinct from redeemed packages | |
| proration | conguaglio | proportional price adjustment for remaining billing period | |
| subscription | abbonamento | paid recurring plan | |
| cancel subscription | disdici l’abbonamento | stop renewal, access persists until documented end/grace date | |
| receipt | ricevuta | checkout confirmation order receipt, distinct from invoice fattura | |
| SDK | SDK | standard software development kit abbreviation used with S3 tools | |
| redeem | riscatta | claim a package/code storage benefit | |
| redemption | riscatto | package/code redemption flow | |
| license code | codice di licenza | Gumroad purchase license credential | |
| redemption claim | autorizzazione al riscatto | single-use server claim exchanged for a code, not the original stored code | |
| guards | vincoli | API key IP, time and expiry safety constraints | |
| IP range | intervallo IP | API key allowed CIDR/network address ranges | |
| endpoint | indirizzo del servizio | S3 service connection address field; code endpoint identifier unchanged | |
| access key ID | ID chiave di accesso | S3 credential public access key identifier | |
| secret access key | chiave di accesso segreta | S3 secret credential, shown once | |
| webhook | webhook | technical integration name, identical to reviewed desktop and inherited common.heading.webhooks | |
| webhook endpoint | destinazione webhook | registered destination URL receiving webhook events; distinct from S3 endpoint address field | |
| webhook delivery | invio | one signed event POST delivery/attempt | |
| signing secret | chiave segreta di firma | webhook HMAC verification secret shown once and replaced immediately | |
| client | client | standard Italian technical noun for software making requests, also used in S3 helper | |
| Save to dosya (extension) | Salva su dosya | browser extension function name, matches reviewed common save action | |
| callback URL | URL di ritorno | extension OAuth authorization redirect, not a generic response body | |
| AppImage | AppImage | canonical Linux executable package format | |
| Snap Store | Snap Store | canonical external Linux app store name | |
| SmartScreen | SmartScreen | Windows security feature proper name | |
| geotagged photos | foto con dati di posizione | photo map with embedded geographic coordinates | |
| collection (Lightroom) | raccolta | Lightroom photo collection published as gallery | |
| Plug-in Manager | gestione dei plugin | functional description of external Lightroom tool, not an invented catalog UI label | |
| dosya Backup | dosya Backup | literal WordPress plugin product name, not generic backup noun | |
| WordPress Backups | WordPress Backups | actual storage folder name shared with WordPress plugin; never translate the path | |
| retention | conservazione | backup retention duration, distinct from legal record retention context | |
| immutability | immutabilità | backup lock period preventing deletion | |
| node (n8n) | nodo | n8n workflow integration step package, not a server edge | |
| trigger | evento di attivazione | Zapier automation starting event | |
| Zap | Zap | canonical Zapier automation object name | |
| self-hosted | autogestito | n8n installation hosted by the user, not n8n Cloud | |
| remote (rclone) | connessione remota | named rclone remote configuration object, not any server | |
| API endpoint | punto di accesso API | documented REST API route/operation, distinct from service URL field and webhook destination | |
| bearer token | token Bearer | HTTP Bearer authentication scheme; literal header token retained | |
| token | token | standard Italian technical noun for an API credential | |
| bucket | contenitore | S3 workspace storage bucket; literal code bucket IDs unchanged | |
| headless | non interattivo | CLI automation without interactive credential prompt | |
| smart view | vista intelligente | workspace-wide virtual file views excluded from anchored mount | |
| camera roll | rullino | mobile photo/video camera library backed up in background | |
| media library | libreria multimediale | personal photos/video/audio onboarding purpose | |
| storage breakdown | ripartizione dello spazio | dashboard chart of storage usage by type/category | |
| team drive | unità condivisa | onboarding shared team-storage purpose, not a mandatory network protocol | |
| support ticket | richiesta di assistenza | support conversation, compact richiesta in context; matches shipped desktop | |
| help center | centro assistenza | help articles/search, same reviewed common wording | |
| cryptographic plaintext | dati in chiaro |  | |
| transfer | trasferimento | Navigazione: trasferimenti di file | |
| security check | controllo di sicurezza | firewall error on sign-in/sign-up | |
| leaked password | password trapelata | sign-in/sign-up breached-password error | |
| inbox | posta in arrivo | sign-in/sign-up/verify/two-factor errors (desktop) | |
| sign-in in your browser | accesso tramite browser | sign-in/sign-up/verify/two-factor errors (desktop) | |
| move | spostare | moving files and folders; button form "Sposta" (files.action.move), drag-to-move confirm dialog | |
| item | elemento | combined file and folder counts (common.label.item), drag-to-move dialog and drag pill | |
| Are you sure? (confirmation dialog title) | Confermi? | common.heading.areYouSure; generic confirmation dialog title (drag-and-drop move) | |
| Untitled (default file name) | Senza titolo | default base name of a new blank file (Senza titolo.md) | |
| text file | file di testo | Files New menu, .txt | |
| Word document | documento Word | Files New menu, .docx | |
| New (create menu) | Nuovo | Files toolbar button and right-click group that create a folder or blank file | |
| unsaved changes | modifiche non salvate | text editor status bar and leave dialog | |
| discard changes | Scarta modifiche | text editor leave dialog and draft banner (Scarta) | |
| location (breadcrumb) | percorso | accessible name of the folder path breadcrumb; distinct from the storage-region posizione | |
| overwrite | Sovrascrivi | text editor conflict dialog | |
| save as copy | Salva come copia | text editor conflict dialog | |
| split (editor view) | Divisa | text editor view switch: source and preview side by side | |
| replace (find bar button) | Sostituisci | text editor find and replace bar | |
| replace all | Sostituisci tutto | text editor find and replace bar | |
| match (search hit) | risultato | text editor find and replace bar | |
| match case | Maiuscole/minuscole | text editor find and replace bar | |
| regular expression | espressione regolare | text editor find and replace bar | |
| whole word | Parola intera | text editor find and replace bar | |
| password manager | gestore di password | Vault onboarding advice on where to keep the recovery key | |
| spare (Vault recovery key caption) | copia di riserva | Vault onboarding illustration | |
| screenshot | screenshot | everywhere | |
| source-available | con codice sorgente disponibile | About dosya card; public source, not open source | |
| end-to-end encryption | cifratura end-to-end | Vault encryption, matches shipped desktop vault.label.endToEndEncrypted | |
| trackpad | trackpad | desktop gesture hints (Apple Italy term) | |
| live chat | chat live | support chat feature name (menu row, support page card, panel) | |
| conversation (support chat) | conversazione | support chat thread | |
| push notification | notifica push | support chat away banner | |
| online (support status) | Online | support chat status line | |
| away (support status) | Offline | support chat status line | |
| paid plan | piano a pagamento | plan gating copy | |
| end (a support chat conversation) | terminare | support chat menu and confirmation: Termina conversazione | |
| issue (support chat rating) | problema | support chat rating card | |
| feedback (support chat rating) | feedback | support chat rating card | |
| mute sounds | Disattiva audio | support chat header sound toggle; pairs with Attiva audio as in the media player | |
| service (remote import) | servizio | remote cloud or server the import copies from | |
| import allowance | quota di importazione | monthly transfer quota of the plan; compact quota on meter labels | |
| connection | connessione | remote import connection settings and wizard step | |
| test connection | Verifica connessione | remote import wizard button and sentences (verifica la connessione) | |
| source (remote import) | origine | wizard step and table column for the remote side | |
| destination (remote import) | destinazione | wizard step for the dosya folder | |
| trial | prova | free trial period; Quota di prova on the meter | |
| object storage | object storage | service category heading, S3-style storage; Italian hosting market uses the English term | |
| cloud drive | archivio cloud | service category heading for consumer cloud drives | |
| payment method | metodo di pagamento | billing grace period copy | |
| AI search | Ricerca con IA | web Settings section and search results for content search (2026-10-26) | |
| processing units | unità di elaborazione | AI search: the owner's allowance that indexing spends | |
| AI processing | Elaborazione con IA | Billing card heading for AI search processing units (2026-10-26) | |
| persona (one person found in photos) | persona | Personas pages: hide, merge, rename a persona. The feature name Personas itself stays English (ruling R59). | |
| Biometric data policy | Informativa sui dati biometrici | Personas consent checkbox, Personas page privacy note, Settings | |
| Google Takeout | Google Takeout | Integrations > Google Takeout | |
| album | album | Google Takeout import | |
| zip file | file zip | Google Takeout import | |
| part (of an export) | parte | Google Takeout import | |
| date taken | data di scatto | Google Takeout import | |
| import (verb) | importa | Google Takeout import | |
| Smart Search | Smart Search | Plan chooser and pricing: the paid content-search feature. Kept as a name, like Personas; the in-app search label stays Ricerca con IA. | |
| Free (plan name, in a short line) | Gratis | Short plan-chooser lines such as “Gratis: 10 GB al giorno”. Full sentences say “piano gratuito”. | |
| branded share links | link con il tuo marchio | Included-feature name on the plan chooser: share links carrying the workspace logo, name and colour. | |
| VAT | IVA | Receipt notes about euro prices. | |
| freelancer | freelance | Plan size descriptions. | |
| storage (compact label) | spazio | Plan chooser labels and legends where “spazio di archiviazione” does not fit: Spazio, Spazio aggiuntivo, Nuovo spazio. | |
| family place | posto famiglia | billing family add-on block name; 'posto' alone in counts (posti aggiuntivi, posto in più) | |
| unit (add-on stepper unit) | unità | billing add-on blocks: what one step of the stepper adds | |
| extra (places) | in più | billing family places summary and block bottom line, matches billing.label.includedIncludedExtraExtra | |
| Google Calendar | Google Calendar | Google's Italian product name is unchanged | |
| calendar | calendario | calendar (.ics) file viewer | |
| guest | invitato | calendar (.ics) file viewer | |
| organizer | organizzatore | calendar (.ics) file viewer | |
| reminder | promemoria | calendar (.ics) file viewer | |
| repeating event | evento ricorrente | calendar (.ics) file viewer; side-panel count label “Ricorrenti” | |
| time zone | fuso orario | calendar (.ics) file viewer | |
| all day | Senza orario | calendar (.ics) file viewer: badge on an event with no start time; “Tutto il giorno” is 15 over a 12 max | |
| agenda (list view) | Agenda | calendar (.ics) file viewer: tab showing events as a list | |
| reserve (family storage) | riservare | family storage reservations | |
| reservation (family storage) | riserva | family storage reservations | |
| make available offline | rendi disponibile offline | mobile offline files | |
| offline files | file offline | mobile offline files | |
| storage budget | limite di spazio | mobile offline files | |
| saved version (offline copy) | copia salvata | mobile offline files | |
| remove from offline | rimuovi dal telefono | mobile offline files | |
| PIN (app lock) | PIN | mobile app lock 6-digit PIN | |
| cast (send media to a TV) | invia | mobile file viewer, Cast to TV (Chromecast/AirPlay) | |
| stop casting | Interrompi invio | mobile file viewer, Cast to TV (Chromecast/AirPlay) | |
| TV | TV | mobile file viewer, Cast to TV (Chromecast/AirPlay) | |
| TV controls | Comandi TV | mobile file viewer, Cast to TV (Chromecast/AirPlay) | |
| Control Center (Apple) | Centro di Controllo | mobile file viewer, Cast to TV (Chromecast/AirPlay) | |
| slideshow | presentazione | TV app: slideshow panel, Play/Start slideshow buttons, Settings row | |
| Select (remote button) | tasto centrale | TV app: the remote's centre/click button in Settings explanations | |
| workspace switcher | selettore degli spazi di lavoro | TV app: panel opened from the workspace button at the top of the menu | |
| Continue watching | Continua a guardare | TV app Home row of videos to resume | |

## 2. Strings

| Key | Where it appears | English | Translation | Your version |
|---|---|---|---|---|
| title | HELP MODE: Plain-text title metadata of the integrations guide; no Markdown formatting. Article flow: Choose a supported cloud import service. Preserve every limit, condition, permission and consequence. | Choose a supported cloud import service | Scegli un servizio supportato per l’importazione dal cloud | |
| summary | HELP MODE: Plain-text summary metadata of the integrations guide; no Markdown formatting. Article flow: Choose a supported cloud import service. Preserve every limit, condition, permission and consequence. | Check the services available for remote cloud import, which sources are excluded, and when to use a native importer or run rclone yourself. | Scopri quali servizi sono disponibili per l’importazione remota dal cloud, quali sono esclusi e quando usare un’importazione nativa o eseguire rclone sul tuo computer. | |
| verification | HELP MODE: Plain-text verification metadata of the integrations guide; no Markdown formatting. Internal factual verification provenance; paths, test names and dates must stay exact. | Source-reviewed locally on 2026-11-08 against apps/api/src/lib/rclone-import/allowlist.ts, apps/api/src/lib/rclone-import/options.ts and apps/web/src/components/rclone-import/remote-import-wizard.tsx. Checked controls, labels and applicable restrictions in source. No real cloud account, live import or physical device was tested. | Codice sorgente esaminato localmente il 2026-11-08 rispetto a apps/api/src/lib/rclone-import/allowlist.ts, apps/api/src/lib/rclone-import/options.ts e apps/web/src/components/rclone-import/remote-import-wizard.tsx. Controllati nel codice comandi, etichette e limitazioni applicabili. Non sono stati provati account cloud reali, importazioni effettive o dispositivi fisici. | |
| keyword0 | HELP MODE: Search keyword for this same guide, not a visible application label. Flow: Choose a supported cloud import service. | remote import services | servizi importazione remota | |
| keyword1 | HELP MODE: Search keyword for this same guide, not a visible application label. Flow: Choose a supported cloud import service. | MEGA pCloud Box | importazione MEGA pCloud Box | |
| keyword2 | HELP MODE: Search keyword for this same guide, not a visible application label. Flow: Choose a supported cloud import service. | SFTP SMB WebDAV import | importazione SFTP SMB WebDAV | |
| body0 | HELP MODE: Complete Markdown paragraph or numbered instruction block in integrations. Flow: Choose a supported cloud import service. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tu. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | Choose your source in **Integrations → Import from another cloud**. Use **Search services**, a category filter or **Show all** to find it. The transfer runs on dosya's servers; [local rclone setup](/integrations/rclone) is a separate way to copy files from your own computer. | Scegli l’origine in **Integrazioni → Importa da un altro cloud**. Usa **Cerca servizi**, un filtro per categoria o **Mostra tutto** per trovarla. Il trasferimento avviene sui server di dosya; la [configurazione locale di rclone](/integrations/rclone) è un metodo distinto per copiare file dal tuo computer. | |
| body2 | HELP MODE: Section heading in integrations. Flow: Choose a supported cloud import service. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tu. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Steps: choose a supported service | ## Passaggi: scegli un servizio supportato | |
| body4 | HELP MODE: Complete Markdown paragraph or numbered instruction block in integrations. Flow: Choose a supported cloud import service. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tu. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | \| Category \| Services \| \| --- \| --- \| \| Object storage \| Amazon S3 and S3-compatible storage, Backblaze B2, Azure Blob Storage, Azure Files, Google Cloud Storage, OpenStack Swift, Storj, QingStor, Internet Archive, Akamai NetStorage, Cloudinary, ImageKit \| \| Servers and protocols \| SFTP, FTP, SMB / CIFS, WebDAV, HTTP directory, Seafile, Enterprise File Fabric, DOI dataset \| \| Cloud drives \| MEGA, pCloud, Box, Citrix ShareFile, Yandex Disk, Zoho WorkDrive, put.io, premiumize.me, HiDrive, Koofr, OpenDrive, Mail.ru Cloud, SugarSync, PikPak, 1Fichier, Gofile, Pixeldrain, Linkbox, Quatrix, FileLu, Filen, Internxt, Uloz.to, Files.com, Drime, Shade FS, Huawei Drive \| | \| Categoria \| Servizi \| \| --- \| --- \| \| Object storage \| Amazon S3 e storage compatibili con S3, Backblaze B2, Azure Blob Storage, Azure Files, Google Cloud Storage, OpenStack Swift, Storj, QingStor, Internet Archive, Akamai NetStorage, Cloudinary, ImageKit \| \| Server e protocolli \| SFTP, FTP, SMB / CIFS, WebDAV, directory HTTP, Seafile, Enterprise File Fabric, dataset DOI \| \| Archivi cloud \| MEGA, pCloud, Box, Citrix ShareFile, Yandex Disk, Zoho WorkDrive, put.io, premiumize.me, HiDrive, Koofr, OpenDrive, Mail.ru Cloud, SugarSync, PikPak, 1Fichier, Gofile, Pixeldrain, Linkbox, Quatrix, FileLu, Filen, Internxt, Uloz.to, Files.com, Drime, Shade FS, Huawei Drive \| | |
| body6 | HELP MODE: Complete Markdown paragraph or numbered instruction block in integrations. Flow: Choose a supported cloud import service. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tu. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | The fields depend on the service. Supply the source account's credentials, not your dosya password. A **Token** badge means there is an extra [authorization step](/integrations/remote-import-tokens). | I campi dipendono dal servizio. Inserisci le credenziali dell’account di origine, non la password di dosya. Il badge **Token** indica un [passaggio di autorizzazione](/integrations/remote-import-tokens) aggiuntivo. | |
| body8 | HELP MODE: Section heading in integrations. Flow: Choose a supported cloud import service. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tu. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Sources to use elsewhere | ## Origini da importare con altri metodi | |
| body10 | HELP MODE: Complete Markdown paragraph or numbered instruction block in integrations. Flow: Choose a supported cloud import service. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tu. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | For Google Drive, OneDrive and Dropbox, use the separate native import guides: [Google Drive](/integrations/google-drive), [OneDrive](/integrations/onedrive) and [Dropbox](/integrations/dropbox). | Per Google Drive, OneDrive e Dropbox, consulta le guide separate per l’importazione nativa: [Google Drive](/integrations/google-drive), [OneDrive](/integrations/onedrive) e [Dropbox](/integrations/dropbox). | |
| body12 | HELP MODE: Complete Markdown paragraph or numbered instruction block in integrations. Flow: Choose a supported cloud import service. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tu. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | Remote import does not support iCloud, Proton Drive, Jottacloud or Google Photos. A Google Cloud Storage bucket is different from Google Photos or Google Drive. | L’importazione remota non supporta iCloud, Proton Drive, Jottacloud o Google Photos. Un bucket Google Cloud Storage è diverso da Google Photos e Google Drive. | |
| body14 | HELP MODE: Complete Markdown paragraph or numbered instruction block in integrations. Flow: Choose a supported cloud import service. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tu. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | The source must be reachable from dosya's servers. Private network addresses, localhost and dosya's own addresses are refused. A NAS available only on your home network cannot be used as a remote SMB or SFTP source through that private address. Do not change your network security merely to get past this refusal. | L’origine deve essere raggiungibile dai server di dosya. Gli indirizzi di rete privati, localhost e gli indirizzi di dosya vengono rifiutati. Un NAS accessibile solo sulla rete domestica non può essere usato come origine SMB o SFTP remota tramite il suo indirizzo privato. Non modificare la sicurezza della rete solo per aggirare questa limitazione. | |
| body16 | HELP MODE: Complete Markdown paragraph or numbered instruction block in integrations. Flow: Choose a supported cloud import service. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tu. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | Once you have chosen a service, [test its connection and start the import](/integrations/remote-import-start). | Dopo aver scelto un servizio, [verifica la connessione e avvia l’importazione](/integrations/remote-import-start). | |
| body18 | HELP MODE: Section heading in integrations. Flow: Choose a supported cloud import service. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tu. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Expected result | ## Risultato previsto | |
| body20 | HELP MODE: Complete Markdown paragraph or numbered instruction block in integrations. Flow: Choose a supported cloud import service. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tu. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | Selecting a supported service opens its connection fields. A successful connection test lists the source files so you can choose the folder to import. | Selezionando un servizio supportato si aprono i campi di connessione. Se la verifica riesce, vengono elencati i file di origine e puoi scegliere la cartella da importare. | |
| body22 | HELP MODE: Section heading in integrations. Flow: Choose a supported cloud import service. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tu. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Related guides | ## Guide correlate | |
| body24 | HELP MODE: Complete Markdown paragraph or numbered instruction block in integrations. Flow: Choose a supported cloud import service. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tu. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | - [Import from another cloud](/integrations/remote-import) - [Authorize a cloud service for remote import](/integrations/remote-import-tokens) - [Run rclone on your computer](/integrations/rclone)  | - [Importare da un altro cloud](/integrations/remote-import) - [Autorizzare un servizio cloud per l’importazione remota](/integrations/remote-import-tokens) - [Eseguire rclone sul computer](/integrations/rclone)  | |

## 3. Questions

- **summary** [term]: Remote qualifies import, not a remote connection. Is this the right call?
- **verification** [term]: Source refers to code, not an import origin. Is this the right call?
- **keyword0** [term]: Remote qualifies import, not a remote connection. Is this the right call?
- **body6** [term]: Aggiuntivo is natural for an additional step. Is this the right call?
- **body12** [term]: Storage is part of the Google Cloud Storage name; support is a verb; remote qualifies import; bucket is the technical term for this service. Is this the right call?
- **body14** [term]: Remote qualifies the source, not a connection. Is this the right call?
- **body24** [term]: Remote qualifies import, not a connection. Is this the right call?
