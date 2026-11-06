# Reviewer packet: German, interface-navigation.batch

Prepared 2026-10-26. Screen: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction.

## Brief

You are checking German copy for dosya, a cloud storage app for teams. The app addresses users as Sie. Mark anything a native speaker would not write for that screen element, anything that sounds translated, and any product term you would say differently. You may rewrite freely in the "Your version" column. Keep placeholders like {count} and the ICU plural blocks as they are. The English is there only so you know the intent; do not comment on it.

## 1. Product terms

Tick the ones you agree with. Replace the ones you would say differently.

| English | German | Where | Agree? / Your term |
|---|---|---|---|
| workspace | Workspace | everywhere | |
| workspace settings | Workspace-Einstellungen | settings page heading | |
| member | Mitglied | people in a workspace | |
| owner | Inhaber | workspace owner | |
| ownership | Inhaberschaft | transfer ownership | |
| transfer ownership | Inhaberschaft übertragen | danger zone button | |
| danger zone | Kritischer Bereich | settings section | |
| hard limits | Obergrenzen | settings section | |
| session timeout | Automatische Abmeldung nach | security select label | |
| share link | Freigabelink | everywhere | |
| expiry | Gültigkeit | link lifetime labels | |
| download rate limit | Downloads pro Stunde | security select label; the value is a count per hour, so the label says what is counted | |
| location | Speicherort | storage region field | |
| region | Region | storage region picker | |
| plan | Tarif | billing | |
| see plans | Tarife ansehen | locked feature cards | |
| configure | Einrichten | feature cards | |
| manage | Verwalten | everywhere | |
| remove | Entfernen | detaches, does not destroy | |
| delete | Löschen | destroys data | |
| cancel | Abbrechen | dialogs | |
| save | Speichern | forms | |
| edit | Bearbeiten | roles table | |
| view | Ansehen | roles table | |
| permission | Berechtigung | roles | |
| role | Rolle | roles | |
| file | Datei | everywhere | |
| folder | Ordner | everywhere | |
| upload | hochladen | everywhere | |
| download | herunterladen | everywhere | |
| download (noun) | Download | limits, billing | |
| password | Passwort | everywhere | |
| sign in | anmelden | auth | |
| sign out | abmelden | auth | |
| sign up | registrieren | auth | |
| two-factor authentication | Zwei-Faktor-Authentifizierung | security | |
| verification code | Bestätigungscode | emails, 2FA | |
| trash | Papierkorb | files | |
| backup | Sicherung | photos, NAS, WordPress | |
| back up | sichern | photos, NAS | |
| camera roll | Aufnahmen | mobile photo backup; iOS album name | |
| file request | Dateianfrage | collect files from anyone | |
| invite | einladen | team | |
| invitation | Einladung | team, email | |
| settings | Einstellungen | everywhere | |
| branding | Branding | white-label feature | |
| team | Team | everywhere | |
| teammate | Teammitglied | marketing | |
| cloud storage | Cloud-Speicher | marketing | |
| storage | Speicher | quota, plans | |
| locked | gesperrt | password-protected folder | |
| no entries | Keine Einträge | tables | |
| workspace info | Workspace-Info | settings section heading | |
| icon | Symbol | workspace icon upload field | |
| colour | Farbe | workspace colour picker | |
| max expiry | Max. Gültigkeit | share link lifetime select | |
| default expiry | Standardgültigkeit | share link lifetime select | |
| permanently (delete) | endgültig | destructive action hints | |
| leave (workspace) | verlassen | danger zone button, confirmation | |
| email (message) | E-Mail | emails, auth | |
| map | Karte | photos map view | |
| dashboard | Übersicht | desktop main navigation and workspace overview | |
| shared | Freigaben | desktop navigation and search tabs for shared content | |
| sync | Synchronisierung | desktop navigation, menus and sync feature | |
| A-B loop | A-B-Schleife | audio player repeat-region controls | |
| playback speed | Wiedergabegeschwindigkeit | audio player speed control and accessible name | |
| sleep timer | Sleep-Timer | audio player timer that stops playback | |
| archive | Archiv | archive viewer | |
| archive entry | Eintrag | archive viewer | |
| disk image | Datenträgerabbild | archive viewer | |
| audio file | Audiodatei | file-kind labels and descriptions | |
| book | Buch | file-kind label | |
| contact | Kontakt | file-kind label | |
| document | Dokument | file-kind label | |
| image | Bild | file-kind label | |
| video | Video | file-kind label | |
| bookmark | Lesezeichen | book reader | |
| reading theme | Darstellung | book reader appearance control | |
| sync folder | Synchronisierungsordner | desktop menu and tray | |
| sync (verb) | synchronisieren | synchronization commands and status copy | |
| Live Photo | Live Photo | Apple paired still-image and short-video format and its badges | |
| Finder | Finder | Apple's native file manager | |
| macOS | macOS | Apple operating system name | |
| System Settings (macOS) | Systemeinstellungen | native macOS settings application | |
| Locations (Finder section) | Orte | section heading in the Finder sidebar | |
| File Providers (macOS section) | Dateianbieter | extension section in macOS System Settings | |
| container file | Containerdatei | EPUB parser | |
| package document | Paketdokument | EPUB parser | |
| HEIC decoder | HEIC-Dekodierer | HEIC image decoding errors | |
| HEIC decoding | HEIC-Dekodierung | HEIC image decoding errors | |
| update | Update | desktop updater and update controls | |
| lock (verb) | sperren | Vault and file browser actions | |
| destination folder | Zielordner | folder pickers for moving, copying, saving, and uploading | |
| compression method | Komprimierungsverfahren | archive entry skip reasons | |
| session | Sitzung | authentication and account access | |
| admin | Admin | workspace role labels | |
| viewer | Betrachter | workspace role labels | |
| Terms of Service | Nutzungsbedingungen | legal consent copy and linked document name | |
| Privacy Policy | Datenschutzerklärung | legal consent copy and linked document name | |
| lyrics | Liedtext | audio player lyrics panel | |
| file type | Dateityp | file format support errors | |
| path | Pfad | book reader parser and paginator errors | |
| resume | fortsetzen | controls that resume a paused sync or upload operation (2026-10-16: generic rejection removed; the checker matches rejected words in every string) | |
| account | Konto | authentication and profile | |
| onboarding | Einführung | first-run desktop walkthrough | |
| encryption at rest | Verschlüsselung im Ruhezustand | security descriptions for stored files | |
| system tray | Infobereich | operating system notification area | |
| versioning | Versionierung | automatic file versions after changes | |
| Live Photo | Live Photo | Apple live still image and paired video format in Files | |
| library | Mediathek | photo, video and document collection in Files | |
| reset code | Zurücksetzcode | forgot-password flow | |
| recovery code | Notfallcode | one-time sign-in code used when the usual two-factor method is unavailable | |
| authenticator app | Authentifizierungs-App | app that generates sign-in verification codes | |
| instant sharing | Sofortfreigabe | Create Workspace feature overview heading | |
| favourites | Favoriten | files screen collection and file actions | |
| upload (noun) | Upload | upload queue, status, and security labels | |
| egress fees | Egress-Gebühren | upload benefit label for fees on outgoing data transfer | |
| sync pair | Synchronisierungspaar | sync folder configuration and errors | |
| sync engine | Synchronisierungsmodul | background synchronization process and errors | |
| conflict copy | Konfliktkopie | automatic copy created when both sides changed | |
| Issues (sync tab) | Probleme | sync page tab for conflicts and file errors | |
| one-way upload | Einweg-Upload | sync mode description | |
| one-way download | Einweg-Download | sync mode description | |
| safe upload mode | Sicherer Uploadmodus | sync mode that never deletes cloud files | |
| safe download mode | Sicherer Downloadmodus | sync mode that never deletes local files | |
| sync mode | Synchronisierungsmodus | Sync screen transfer-direction and deletion-behavior setting | |
| cloud folder | Cloud-Ordner | Sync screen folder stored in the Workspace | |
| rate limit | Anfragelimit | Sync runtime status after too many server requests | |
| upload batch | Upload-Paket | Sync runtime status for a grouped upload operation | |
| app data | App-Daten | desktop troubleshooting reset controls | |
| cache | Cache | desktop troubleshooting and temporary preview data | |
| support ticket | Support-Ticket | bug-report and troubleshooting copy | |
| troubleshooting | Fehlerbehebung | settings section for diagnostics, cache clearing and reset | |
| avatar | Avatar | profile picture controls and success messages | |
| billing | Abrechnung | profile billing section and web billing link | |
| API key | API-Schlüssel | developer credentials in the profile | |
| subscription | Abonnement | profile billing management heading | |
| Space (Vault) | Bereich | Vault encrypted collaboration container | |
| passphrase | Passphrase | Vault encryption setup and unlock (2026-10-16: generic rejection removed; the checker matches rejected words in every string) | |
| recovery key | Wiederherstellungsschlüssel | Vault identity recovery and unlock | |
| trust on first use | Vertrauen beim Erstkontakt | Vault member-key verification disclosure | |
| key transparency | Schlüsseltransparenz | Vault automatic member-key verification disclosure | |
| family plan | Familientarif | family membership, confirmations and status | |
| family storage pool | gemeinsamer Speicher | family shared-capacity summaries and accessible labels | |
| recipient | Empfänger | sharing dialog email recipients | |
| photo metadata | Fotometadaten | sharing option that removes photo details | |
| access level | Zugriffsart | file and folder lock-mode selector | |
| password lock | Passwortsperre | file and folder access restriction | |
| lock password | Sperrpasswort | password used to unlock a file or folder | |
| view only | Nur ansehen | file and folder access restriction | |
| LAN transfer | LAN-Übertragung | direct local-network file exchange | |
| transfer ID | Übertragungs-ID | identifier shown in LAN transfer receive errors | |
| signalling | Signalisierung | WebRTC connection setup | |
| room | Sitzung | temporary LAN transfer room (2026-10-16: generic rejection removed; the checker matches rejected words in every string) | |
| group | Gruppe | personal collection of file and folder shortcuts | |
| view (share link) | Aufruf | share-link view counts | |
| keyboard shortcut | Tastaturkurzbefehl | keyboard shortcut dialog | |
| map pin | Markierung | markers for located files on the map | |
| app theme | Design | appearance selector and save error | |
| duplicate | Duplikat | duplicate-file cleanup screen | |
| sidebar | Seitenleiste | desktop navigation visibility control | |
| log folder | Protokollordner | desktop diagnostics menu | |
| View desktop menu | Ansicht | desktop menu bar (2026-10-16: generic rejection removed; the checker matches rejected words in every string) | |
| Go desktop menu | Ziele | desktop menu bar | |
| desktop build | Build | desktop release and installer list | |
| pre-release | Vorabversion | desktop build badge | |
| file ID | Datei-ID | desktop IPC validation errors | |
| OAuth provider | OAuth-Anbieter | desktop authentication validation | |
| replace (find bar button) | Ersetzen | text editor find and replace bar | |
| replace all | Alle ersetzen | text editor find and replace bar | |
| match (search hit) | Treffer | text editor find and replace bar | |
| match case | Groß-/Kleinschreibung | text editor find and replace bar | |
| regular expression | regulärer Ausdruck | text editor find and replace bar | |
| whole word | Ganzes Wort | text editor find and replace bar | |
| live chat | Live-Chat | support chat feature name (menu row, support page card, panel) | |
| conversation (support chat) | Unterhaltung | support chat thread | |
| push notification | Push-Benachrichtigung | support chat away banner | |
| online (support status) | Online | support chat status line | |
| away (support status) | Abwesend | support chat status line | |
| paid plan | bezahlter Tarif | plan gating copy | |
| end (a support chat conversation) | beenden | support chat menu and confirmation: Unterhaltung beenden | |
| issue (support chat rating) | Anliegen | support chat rating card | |
| mute sounds | Ton ausschalten | support chat header sound toggle | |
| import (remote copy job) | Import | remote import page: one server-side copy job from another cloud | |
| service (remote cloud or server) | Dienst | remote import service picker and search | |
| import allowance | Importkontingent | monthly transfer quota meter and stop reasons | |
| trial allowance | Testkontingent | allowance meter label during the free trial | |
| connection (to a remote service) | Verbindung | remote import connection form and test | |
| source (import origin) | Quelle | remote import wizard step and table column | |
| destination (import target) | Ziel | remote import wizard step; the folder label uses Zielordner | |
| token (rclone authorize) | Token | remote import badge and authorize hint | |
| object storage | Objektspeicher | remote import service group heading | |
| cloud drives (consumer clouds) | Cloud-Speicher | remote import service group heading | |
| upgrade (button) | Upgrade | plan gating button on the remote import page (monolingual reviewer preferred Upgrade over Hochstufen) | |
| payment method | Zahlungsart | grace period copy and Update payment button | |
| AI search | KI-Suche | web Settings section and search results for content search (2026-10-26) | |
| processing units | Verarbeitungseinheiten | AI search: the owner's allowance that indexing spends | |
| AI processing | KI-Verarbeitung | Billing card heading for AI search processing units (2026-10-26) | |
| identity provider | Identitätsanbieter | help: Google, GitHub or Apple authentication and signup | |
| token family | Token-Familie | help: related mobile credentials and linked sessions revoked together | |
| browser session | Browsersitzung | help: account security and device sessions | |
| cooldown | Wartezeit | help: period before retrying code delivery, authentication or reset requests | |
| setup secret | Einrichtungsschlüssel | help: secret shown with the QR code when enrolling a TOTP authenticator app | |
| bearer URL | Zugangs-URL | help: public sharing URL whose possession grants access subject to configured controls | |
| download limit | Download-Obergrenze | help: total allowed preview or download byte sessions, matching German sharing control | |
| personal unlock grant | persönliche Entsperrfreigabe | help: temporary member-specific unlock that does not authorize public links | |
| byte session | Datensitzung | help: signed session grouping eligible preview or download byte requests for counting | |
| full lock | vollständige Sperre | help prose only: configured lock blocking public access; untranslated UI label Full lock remains English | |
| recipient grant | Empfängerfreigabe | help: signed time-limited browser permission following recipient verification | |
| password grant | Passwortfreigabe | help: signed time-limited browser permission following password verification | |
| revoke (share link) | widerrufen | help: permanently end a particular sharing token | |
| receipt (file request) | Empfangsbeleg | help: stamped confirmation of accepted uploads | |
| uploader folder | Personenordner | help: automatically assigned child folder for each uploader browser | |
| title folder | Titelordner | help: request-title-named parent folder under upload destination | |
| submission (file request) | Einreichung | help: files submitted through a file request | |
| request reference | Anfragereferenz | help: receipt reference that identifies the upload request | |
| guest reference | Gastreferenz | help: six-character fallback label used for an uploader folder | |
| manifest | Manifest | help: account-data-export downloadable list accompanying numbered ZIP archives | |
| access request | Auskunftsersuchen | help: verified account data request with a legal response deadline | |
| ballot cookie | Abstimmungs-Cookie | Help helpfulness vote cookie retained for up to 180 days | |
| view measurement | Aufrufmessung | Explicitly optional Help page-opening measurement | |
| helpfulness rating | Bewertung | Help Yes/No usefulness votes | |
| article revision | Artikelfassung | Help interactions tied to a specific article revision | |
| browser extension | Browser-Erweiterung | Help directory and category headings | |
| remote download | Download per URL | Help product card linking to server-side URL downloads | |
| webhook | Webhook | Help product directory and developer guide links | |
| photo backup | Fotosicherung | Help mobile category, product cards and featured guide links | |
| file workflow | Dateiablauf | Help automation, integration and developer category descriptions | |
| help center | Hilfecenter | German Help home, search and discovery navigation | |
| guide | Anleitung | Help guides, search results and category listings | |
| help interactions | interaktive Hilfefunktionen | Help API errors affecting reader feedback, questions and measurement; explicitly interactive functions, not static help content or help in general | |
| streamed ZIP archive | ZIP-Datenstrom | help: ZIP bytes streamed directly to the browser without a stored archive job | |
| archive request | Archivanfrage | help: one request for a streamed archive subject to file-count and source-size limits | |
| confinement | Ordnerbeschränkung | help: member access restricted to an assigned folder boundary in direct downloads | |

## 2. Strings

| Key | Where it appears | English | Translation | Your version |
|---|---|---|---|---|
| interface000 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Dosya Help | Dosya Help | dosya-Hilfe | |
| interface001 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Help | Help | Hilfe | |
| interface002 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Skip to content | Skip to content | Zum Inhalt springen | |
| interface003 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Dosya Help home | Dosya Help home | Startseite der dosya-Hilfe | |
| interface004 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Main navigation | Main navigation | Hauptnavigation | |
| interface005 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Search | Search | Suchen | |
| interface006 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Contact support | Contact support | Support kontaktieren | |
| interface007 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Open Dosya | Open Dosya | dosya öffnen | |
| interface008 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Footer | Footer | Fußzeile | |
| interface009 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Cloud storage | Cloud storage | Cloud-Speicher | |
| interface010 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Secure file sharing | Secure file sharing | Sichere Dateifreigabe | |
| interface011 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Large file transfer | Large file transfer | Große Dateien übertragen | |
| interface012 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Video tutorials | Video tutorials | Videoanleitungen | |
| interface013 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Developer docs | Developer docs | Entwicklerdokumentation | |
| interface014 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Privacy | Privacy | Datenschutz | |
| interface015 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Status | Status | Status | |
| interface016 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Language | Language | Sprache | |
| interface017 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Help home | Help home | Hilfe-Startseite | |
| interface030 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Guide pages | Guide pages | Anleitungsseiten | |
| interface031 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Previous | Previous | Zurück | |
| interface032 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Next | Next | Weiter | |
| interface033 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Page {page} | Page {page} | Seite {page} | |
| interface034 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Showing {start}–{end} of {total} guides | Showing {start}–{end} of {total} guides | {start}–{end} von {total} Anleitungen | |
| interface035 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Showing {start}–{end} of {total} guide | Showing {start}–{end} of {total} guide | {start}–{end} von {total} Anleitung | |
| interface036 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: {count} guides | {count} guides | {count} Anleitungen | |
| interface037 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: {count} guide | {count} guide | {count} Anleitung | |
| interface038 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: View all {count} guides | View all {count} guides | Alle {count} Anleitungen ansehen | |
| interface039 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Start with these guides | Start with these guides | Anleitungen für den Einstieg | |
| interface040 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Featured {category} guides | Featured {category} guides | Empfohlene Anleitungen: {category} | |
| interface041 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Browse page {page} of {pages}. | Browse page {page} of {pages}. | Seite {page} von {pages} ansehen | |
| interface042 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Choose an app or integration | Choose an app or integration | App oder Integration wählen | |
| interface043 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Web app | Web app | Web-App | |
| interface044 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Desktop app | Desktop app | Desktop-App | |
| interface045 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Browser extension | Browser extension | Browser-Erweiterung | |
| interface046 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Mobile app | Mobile app | Mobile App | |
| interface047 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Upload, share and manage files | Upload, share and manage files | Dateien hochladen, freigeben und verwalten | |
| interface048 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Install and set up folder sync | Install and set up folder sync | Installieren und Ordnersynchronisierung einrichten | |
| interface049 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Connect and save from your browser | Connect and save from your browser | Browser verbinden und Inhalte speichern | |
| interface050 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Apps and photo backup | Apps and photo backup | Apps und Fotosicherung | |
| interface051 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Import files and folders | Import files and folders | Dateien und Ordner importieren | |
| interface052 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Setup in Dosya | Setup in Dosya | In dosya einrichten | |
| interface053 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Automate file workflows | Automate file workflows | Dateiabläufe automatisieren | |
| interface054 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Build self-hosted file workflows | Build self-hosted file workflows | Dateiabläufe auf eigener Infrastruktur erstellen | |
| interface055 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Publish client galleries from Lightroom | Publish client galleries from Lightroom | Kundengalerien aus Lightroom veröffentlichen | |
| interface056 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Back up and restore your site | Back up and restore your site | Website sichern und wiederherstellen | |
| interface057 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Copy files with WebDAV | Copy files with WebDAV | Dateien mit WebDAV kopieren | |
| interface058 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Connect a client and transfer files | Connect a client and transfer files | Client verbinden und Dateien übertragen | |
| interface059 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Connect your transfer client | Connect your transfer client | Übertragungsclient verbinden | |
| interface060 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Connect S3-compatible tools | Connect S3-compatible tools | S3-kompatible Werkzeuge verbinden | |
| interface061 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Use the command line | Use the command line | Befehlszeile verwenden | |
| interface062 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Build with the API | Build with the API | Mit der API entwickeln | |
| interface063 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Webhooks | Webhooks | Webhooks | |
| interface064 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Receive workspace events | Receive workspace events | Workspace-Ereignisse empfangen | |
| interface065 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Remote download | Remote download | Download per URL | |
| interface066 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Save a file from a URL | Save a file from a URL | Datei über eine URL speichern | |
| interface067 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Integrations | Integrations | Integrationen | |
| interface068 | HELP MODE: ProductCards.astro setup instruction prefix. Followed inline by bold Integrationen, then the next fragment. Final assembled sentence: Melden Sie sich für „In dosya einrichten“ zuerst an. Öffnen Sie dann Integrationen in der Seitenleiste und wählen Sie OneDrive oder Dropbox. Catalog source key: For “Setup in Dosya”, sign in first, then open | For “Setup in Dosya”, sign in first, then open | Melden Sie sich für „In dosya einrichten“ zuerst an. Öffnen Sie dann | |
| interface069 | HELP MODE: ProductCards.astro setup instruction middle after bold Integrationen, before bold OneDrive. Must join prefix and following choices naturally. Catalog source key: in the sidebar and choose | in the sidebar and choose | in der Seitenleiste und wählen Sie | |
| interface070 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: or | or | oder | |
| interface071 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Dark mode | Dark mode | Dunkler Modus | |
| interface072 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Switch to dark mode | Switch to dark mode | Zum dunklen Modus wechseln | |
| interface073 | UI MODE: HelpLayout.astro main navigation, accessible landmarks, footer, theme toggle; Pagination.astro count/navigation controls; ProductCards.astro app/integration directory. Translation is a label or linked action, except the noted complete setup instruction. Catalog source key: Switch to light mode | Switch to light mode | Zum hellen Modus wechseln | |

## 3. Questions

- **interface015** [identical]: Status is the established German noun and matches the English source spelling. Is this the right call?
- **interface063** [identical]: Webhooks is the conventional technical term in German; it is recorded as a new product term in this batch. Is this the right call?
- **interface068** [term]: Melden Sie sich … an is the separated formal imperative of anmelden. The setup label matches In dosya einrichten used on the product cards. Is this the right call?
