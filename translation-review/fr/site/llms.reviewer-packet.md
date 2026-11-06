# Reviewer packet: French, llms

Prepared 2026-10-28. Screen: French plain-text help discovery index and full guide export.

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
| title | Discovery text in the plain-text help index, read by people and automated clients. Labels precede URLs or article metadata; descriptions explain the linked resource. | Dosya Help Center | Centre d’aide dosya | |
| description | Discovery text in the plain-text help index, read by people and automated clients. Labels precede URLs or article metadata; descriptions explain the linked resource. | Official help for Dosya cloud storage, file sharing, apps, integrations, security, automation, and troubleshooting. | Aide officielle : stockage cloud dosya, partage de fichiers, applications, intégrations, sécurité, automatisation et dépannage. | |
| homeLabel | Discovery text in the plain-text help index, read by people and automated clients. Labels precede URLs or article metadata; descriptions explain the linked resource. | Help home | Accueil de l’aide | |
| homeDescription | Discovery text in the plain-text help index, read by people and automated clients. Labels precede URLs or article metadata; descriptions explain the linked resource. | Browse every help category. | Parcourez les catégories d’aide. | |
| searchLabel | Discovery text in the plain-text help index, read by people and automated clients. Labels precede URLs or article metadata; descriptions explain the linked resource. | Search | Recherche | |
| searchDescription | Discovery text in the plain-text help index, read by people and automated clients. Labels precede URLs or article metadata; descriptions explain the linked resource. | Search published Dosya guides. | Recherchez les guides dosya publiés. | |
| fullLabel | Discovery text in the plain-text help index, read by people and automated clients. Labels precede URLs or article metadata; descriptions explain the linked resource. | Full guide text | Texte intégral des guides | |
| fullDescription | Discovery text in the plain-text help index, read by people and automated clients. Labels precede URLs or article metadata; descriptions explain the linked resource. | Read the complete text of all {count} published guides. | Lisez le texte intégral des {count} guides publiés. | |
| mobileLabel | Discovery text in the plain-text help index, read by people and automated clients. Labels precede URLs or article metadata; descriptions explain the linked resource. | Mobile app help | Aide de l’application mobile | |
| mobileDescription | Discovery text in the plain-text help index, read by people and automated clients. Labels precede URLs or article metadata; descriptions explain the linked resource. | Browse iPhone and Android backup, file, contact, and playback guides. | Guides iPhone et Android : sauvegarde, fichiers, contacts et lecture multimédia. | |
| websiteLabel | Discovery text in the plain-text help index, read by people and automated clients. Labels precede URLs or article metadata; descriptions explain the linked resource. | Dosya website | Site web dosya | |
| websiteDescription | Discovery text in the plain-text help index, read by people and automated clients. Labels precede URLs or article metadata; descriptions explain the linked resource. | Product information, downloads, and company resources. | Produit, téléchargements et ressources de l’entreprise. | |
| sourceLabel | Discovery text in the plain-text help index, read by people and automated clients. Labels precede URLs or article metadata; descriptions explain the linked resource. | Source | Source | |
| reviewedLabel | Discovery text in the plain-text help index, read by people and automated clients. Labels precede URLs or article metadata; descriptions explain the linked resource. | Last reviewed | Dernière vérification | |
| category.uploading | Discovery text in the plain-text help index, read by people and automated clients. Labels precede URLs or article metadata; descriptions explain the linked resource. | File uploads and downloads | Importation et téléchargement | |
| category.sharing | Discovery text in the plain-text help index, read by people and automated clients. Labels precede URLs or article metadata; descriptions explain the linked resource. | File sharing and file requests | Partage et demandes de fichiers | |
| category.files | Discovery text in the plain-text help index, read by people and automated clients. Labels precede URLs or article metadata; descriptions explain the linked resource. | Cloud storage and file management | Stockage cloud et gestion des fichiers | |
| category.account | Discovery text in the plain-text help index, read by people and automated clients. Labels precede URLs or article metadata; descriptions explain the linked resource. | Account and security | Compte et sécurité | |
| category.workspaces | Discovery text in the plain-text help index, read by people and automated clients. Labels precede URLs or article metadata; descriptions explain the linked resource. | Workspaces and teams | Espaces de travail et équipes | |
| category.developers | Discovery text in the plain-text help index, read by people and automated clients. Labels precede URLs or article metadata; descriptions explain the linked resource. | API keys and integrations | Clés API et intégrations | |
| category.desktop | Discovery text in the plain-text help index, read by people and automated clients. Labels precede URLs or article metadata; descriptions explain the linked resource. | Desktop app | Application de bureau | |
| category.extension | Discovery text in the plain-text help index, read by people and automated clients. Labels precede URLs or article metadata; descriptions explain the linked resource. | Browser extension | Extension de navigateur | |
| category.integrations | Discovery text in the plain-text help index, read by people and automated clients. Labels precede URLs or article metadata; descriptions explain the linked resource. | Integrations | Intégrations | |
| category.troubleshooting | Discovery text in the plain-text help index, read by people and automated clients. Labels precede URLs or article metadata; descriptions explain the linked resource. | Troubleshooting | Dépannage | |

## 3. Questions

- **sourceLabel** [identical]: Source is also the standard French metadata label. Is this the right call?
- **category.uploading** [term]: The category heading abbreviates the repeated object fichiers in the file-help directory. Is this the right call?
