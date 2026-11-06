# Reviewer packet: French, service-errors

Prepared 2026-10-28. Screen: Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks.

## Brief

You are checking French copy for dosya, a cloud storage app for teams. The app addresses users as vous. Mark anything a native speaker would not write for that screen element, anything that sounds translated, and any product term you would say differently. You may rewrite freely in the "Your version" column. Keep placeholders like {count} and the ICU plural blocks as they are. The English is there only so you know the intent; do not comment on it.

## 1. Product terms

Tick the ones you agree with. Replace the ones you would say differently.

| English | French | Where | Agree? / Your term |
|---|---|---|---|
| workspace | espace de travail | everywhere | |
| folder | dossier | everywhere | |
| file | fichier | everywhere | |
| upload | importer | buttons and actions | |
| download | télécharger | everywhere | |
| share link | lien de partage | everywhere | |
| file request | demande de fichiers | collect files from anyone | |
| sync | synchronisation | desktop sync | |
| sync (verb) | synchroniser | desktop sync | |
| password | mot de passe | account password | |
| passphrase (Vault) | mot de passe du Vault | the secret that unlocks Vault; distinct from the account password | |
| sign in | se connecter | auth | |
| sign out | se déconnecter | auth | |
| sign up | s'inscrire | auth | |
| trash | corbeille | deleted items | |
| settings | paramètres | settings screens | |
| member | membre | workspace member | |
| owner | propriétaire | workspace owner | |
| two-factor authentication | authentification à deux facteurs | sentences; short UI uses 2FA | |
| 2FA (short form) | 2FA | buttons, short labels and titles only | |
| recovery key | clé de récupération | Vault and 2FA recovery | |
| dashboard | tableau de bord | home screen | |
| storage | stockage | quota and usage | |
| email address | adresse e-mail | everywhere | |
| byte (B) | octet (o) | file and storage size labels | |
| email | e-mail | compact field labels | |
| Mac App Store | Mac App Store | updates, About and menus | |
| Microsoft Store | Microsoft Store | updates, About and menus | |
| Snap Store | Snap Store | updates, About and menus | |
| sign in (compact button) | connexion | buttons limited to ten characters | |
| sync (compact label) | synch. | compact navigation labels | |
| view only | lecture seule | file access status | |
| workspace (compact label) | espace | compact navigation labels where the full term does not fit | |
| Live Photo | Live Photo | Apple Live Photo feature and badges | |
| bookmark | signet | ebook reader page marker | |
| replace (find bar button) | Remplacer | text editor find and replace bar | |
| replace all | Tout remplacer | text editor find and replace bar | |
| match (search hit) | occurrence | text editor find and replace bar | |
| match case | Respecter la casse | text editor find and replace bar | |
| regular expression | expression régulière | text editor find and replace bar | |
| whole word | Mot entier | text editor find and replace bar | |
| live chat | chat en direct | support chat feature name (menu row, support page card, panel) | |
| support (team) | assistance | dosya support, support page | |
| support ticket | demande d’assistance | support page and chat | |
| conversation (support chat) | conversation | support chat thread | |
| push notification | notification push | support chat away banner | |
| online (support status) | En ligne | support chat status line | |
| away (support status) | Absent | support chat status line | |
| paid plan | forfait payant | plan gating copy | |
| end (a support chat conversation) | terminer | support chat menu and confirmation: Terminer la conversation | |
| issue (support chat rating) | problème | support chat rating card | |
| feedback (support chat rating) | avis | support chat rating card | |
| mute sounds | Couper le son | support chat header sound toggle | |
| import (remote copy job) | importation | remote import page: headings, statuses, errors | |
| service (remote cloud or server) | service | remote import wizard service list | |
| allowance (monthly import quota) | quota d’importation | remote import meter and errors; « quota d’essai » during the trial | |
| connection (to a remote service) | connexion | remote import wizard: Tester la connexion, step label | |
| destination (dosya folder of an import) | destination | remote import wizard step 3 | |
| source (remote service and path) | source | remote import wizard step 1, imports table column | |
| token (rclone authorize) | jeton | remote import token badge and hint; matches the REST API page | |
| object storage | stockage objet | remote import service category | |
| bucket (S3) | compartiment | S3 paths; matches the S3 integration page | |
| upgrade (button) | Mettre à niveau | short buttons that open billing to pick a paid plan | |
| AI search | Recherche IA | web Settings section and search results for content search (2026-10-26) | |
| processing units | unités de traitement | AI search: the owner's allowance that indexing spends | |
| AI processing | Traitement par IA | Billing card heading for AI search processing units (2026-10-26) | |
| webhook | webhook | API integrations events; webhooks plural | |
| cloud storage | stockage cloud | cloud storage service | |
| upload (noun) | importation | web uploads | |
| guide | guide | help articles | |
| backup | sauvegarde | backup copies | |
| credential | identifiant | API and client credentials | |
| rate limit | limite de fréquence des requêtes | API request limits | |
| workflow | processus | sequence of file operations, not necessarily automated | |
| workspace switcher | sélecteur d’espace de travail | account help: control used to change the active workspace | |

## 2. Strings

| Key | Where it appears | English | Translation | Your version |
|---|---|---|---|---|
| site.246 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks. | Endpoint not found. | Point d’accès introuvable. | |
| site.247 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks. | Choose whether to enable view measurement. | Choisissez d’activer ou non la mesure des vues. | |
| site.248 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks. | Article language does not match. | La langue de l’article ne correspond pas. | |
| site.249 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks. | Sign in to remove your question. | Connectez-vous pour retirer la question. | |
| site.250 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks. | Question not found. | Question introuvable. | |
| site.251 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks. | Help interactions are temporarily unavailable. Please try again. | Les interactions du centre d’aide sont temporairement indisponibles. Réessayez. | |
| site.252 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks. | Article not found. | Article introuvable. | |
| site.253 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks. | Invalid article revision. | Version de l’article invalide. | |
| site.254 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks. | Article revision not found. | Version de l’article introuvable. | |
| site.255 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks. | Invalid questions page. | La page de questions est invalide. | |
| site.256 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks. | View tracking requires your permission. | La mesure des vues nécessite votre autorisation. | |
| site.257 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks. | Enable help view measurement first. | Activez d’abord la mesure des vues de l’aide. | |
| site.258 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks. | Staff and automated traffic are excluded from helpfulness measurements. | Les visites de l’équipe et le trafic automatisé sont exclus des mesures d’utilité. | |
| site.259 | ERROR MODE: API error when an anonymous ballot cookie is missing. The ballot session is separate from sign-in; the reader must initialize voting before casting their vote. | Enable a ballot before voting. | Session de vote absente. Créez-en une avant de voter. | |
| site.260 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks. | Invalid vote. | Le vote est invalide. | |
| site.261 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks. | Choose a feedback reason. | Choisissez le motif de votre avis. | |
| site.262 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks. | Vote before leaving feedback. | Votez avant de laisser un avis. | |
| site.263 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks. | Sign in to your Dosya account to ask a question. | Connectez-vous à votre compte dosya pour poser une question. | |
| site.264 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks. | This request must come from the help center. | Cette requête doit provenir du centre d’aide. | |
| site.265 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks. | Send JSON. | Envoyez les données au format JSON. | |
| site.266 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks. | Missing request body. | Corps de requête manquant. | |
| site.267 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks. | This request is too large. | Cette requête est trop volumineuse. | |
| site.268 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks. | Invalid JSON. | Le JSON est invalide. | |
| site.269 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks. | Enter text between {min} and {max} characters. | Saisissez un texte de {min} à {max} caractères. | |
| site.270 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks. | Unsupported help language. | Langue de l’aide non prise en charge. | |
| site.271 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks. | Help interactions are not configured yet. | Les interactions de l’aide ne sont pas configurées. | |
| site.272 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. Service responses shown in the article interactions status region after votes, view-consent changes, question submissions or authentication checks. | Too many requests. Wait a minute and try again. | Trop de requêtes. Attendez une minute et réessayez. | |

## 3. Questions

- **site.248** [term]: Match here is a language consistency condition, not a search occurrence. Is this the right call?
- **site.248** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.249** [term]: Connectez-vous is the vous imperative of the fixed term se connecter. Is this the right call?
- **site.249** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.270** [length]: A few extra characters preserve the complete French grammatical form in this flexible-width text element. Is this the right call?
- **site.254** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.255** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.256** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.257** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.259** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.261** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.263** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.265** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.267** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.271** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
