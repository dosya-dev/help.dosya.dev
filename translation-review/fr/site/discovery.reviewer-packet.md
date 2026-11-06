# Reviewer packet: French, discovery

Prepared 2026-10-28. Screen: The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options.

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
| site.042 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Choose an app or integration | Applications et intégrations | |
| site.043 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Web app | Application web | |
| site.044 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Desktop app | Application de bureau | |
| site.045 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Browser extension | Extension de navigateur | |
| site.046 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Mobile app | Application mobile | |
| site.047 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Upload, share and manage files | Importer, partager, gérer les fichiers | |
| site.048 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Install and set up folder sync | Installer et configurer la synchronisation des dossiers | |
| site.049 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Connect and save from your browser | Se connecter et enregistrer depuis le navigateur | |
| site.050 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Apps and photo backup | Applications et sauvegarde photo | |
| site.051 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Import files and folders | Importer des fichiers et dossiers | |
| site.052 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Setup in Dosya | Configuration dans dosya | |
| site.053 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Automate file workflows | Automatiser les tâches sur fichiers | |
| site.054 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Build self-hosted file workflows | Créer des processus pour vos fichiers sur votre propre serveur | |
| site.055 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Publish client galleries from Lightroom | Publier des galeries clients depuis Lightroom | |
| site.056 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Back up and restore your site | Sauvegarder et restaurer votre site | |
| site.057 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Copy files with WebDAV | Copier des fichiers avec WebDAV | |
| site.058 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Connect a client and transfer files | Connecter un client et transférer des fichiers | |
| site.059 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Connect your transfer client | Connecter votre client de transfert | |
| site.060 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Connect S3-compatible tools | Connecter des outils compatibles S3 | |
| site.061 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Use the command line | Utiliser la ligne de commande | |
| site.062 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Build with the API | Développer avec l’API | |
| site.063 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Webhooks | Webhooks | |
| site.064 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Receive workspace events | Recevoir les événements de l’espace de travail | |
| site.065 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Remote download | Téléchargement à distance | |
| site.066 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Save a file from a URL | Enregistrer un fichier par URL | |
| site.067 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Integrations | Intégrations | |
| site.068 | Sentence fragment around the bold Integrations, OneDrive and Dropbox labels: configuration requires sign-in first, then sidebar Integrations and either service. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | For “Setup in Dosya”, sign in first, then open | Pour « Configuration dans dosya », connectez-vous et ouvrez | |
| site.069 | Sentence fragment around the bold Integrations, OneDrive and Dropbox labels: configuration requires sign-in first, then sidebar Integrations and either service. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | in the sidebar and choose | dans la barre latérale et choisissez | |
| site.070 | Sentence fragment around the bold Integrations, OneDrive and Dropbox labels: configuration requires sign-in first, then sidebar Integrations and either service. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | or | ou | |
| site.074 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Cloud Storage, File Sharing & Upload Help | Aide : stockage cloud, partage et importation | |
| site.075 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Cloud storage, file sharing and upload help | Aide : stockage cloud, partage et importation | |
| site.076 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Step-by-step Dosya cloud storage help for uploading files and folders, organizing online storage, sharing files securely, and collecting client uploads. | Des guides pas à pas pour importer des fichiers et des dossiers dans dosya, organiser votre stockage cloud, partager vos fichiers en toute sécurité et recevoir ceux de vos clients. | |
| site.077 | Linked sentence fragments, in order: learn how to / upload files and folders / organize cloud storage / share files securely / and collect client uploads. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Learn how to | Apprenez à | |
| site.078 | Linked sentence fragments, in order: learn how to / upload files and folders / organize cloud storage / share files securely / and collect client uploads. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | upload files and folders | importer des fichiers et dossiers | |
| site.079 | Linked sentence fragments, in order: learn how to / upload files and folders / organize cloud storage / share files securely / and collect client uploads. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | organize your cloud storage | organiser votre stockage cloud | |
| site.080 | Linked sentence fragments, in order: learn how to / upload files and folders / organize cloud storage / share files securely / and collect client uploads. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | share files securely | partager vos fichiers en sécurité | |
| site.081 | Linked sentence fragments, in order: learn how to / upload files and folders / organize cloud storage / share files securely / and collect client uploads. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | and collect uploads from clients. | et à recevoir les fichiers de vos clients. | |
| site.082 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Search the help center | Recherche dans le centre d’aide | |
| site.083 | Input placeholder. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Try “password” or “upload a folder” | Essayez « mot de passe » ou « importer un dossier » | |
| site.084 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Browse the guides | Parcourir les guides | |
| site.085 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Need a hand? | Besoin d’aide ? | |
| site.086 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | For your account, billing or a private file, speak with the support team. | Pour votre compte, la facturation ou un fichier privé, contactez l’équipe d’assistance. | |
| site.087 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Prefer to watch? | Vous préférez les vidéos ? | |
| site.088 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | The video tutorials walk through the app. | Les tutoriels vidéo présentent l’application. | |
| site.089 | Button or navigation link label. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Explore video tutorials | Voir les tutoriels vidéo | |
| site.090 | Empty-state sentence around video tutorials and product FAQ links. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Our step-by-step guides are being checked. In the meantime, explore the | Nos guides pas à pas sont en cours de vérification. En attendant, consultez les | |
| site.091 | Empty-state sentence around video tutorials and product FAQ links. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | existing video tutorials | tutoriels vidéo disponibles | |
| site.092 | Empty-state sentence around video tutorials and product FAQ links. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | product FAQs | questions fréquentes sur le produit | |
| site.093 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Search English Dosya task guides. | Recherchez des guides dosya en français. | |
| site.094 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | What do you want to do? | Que souhaitez-vous faire ? | |
| site.095 | Input placeholder. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Search English guides | Rechercher des guides en français | |
| site.096 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Enter a task or keyword to find a guide. | Saisissez une tâche ou un mot-clé à rechercher. | |
| site.097 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Still need help? | Encore besoin d’aide ? | |
| site.098 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Check the spelling or try fewer words. You can also paste the exact error message into search. | Vérifiez l’orthographe ou essayez avec moins de mots. Vous pouvez aussi coller le message d’erreur exact dans la recherche. | |
| site.099 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Browse all help topics | Parcourir tous les sujets d’aide | |
| site.100 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | contact support | contacter l’assistance | |
| site.101 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Search needs JavaScript. You can | La recherche exige JavaScript. Vous pouvez | |
| site.102 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | browse the guides by category | parcourir les guides par catégorie | |
| site.103 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Searching… | Recherche en cours… | |
| site.104 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | {count} guides found. | {count} guides trouvés. | |
| site.105 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | {count} guide found. | {count} guide trouvé. | |
| site.106 | Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | No matching guides. | Aucun guide correspondant. | |
| site.107 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. The help homepage and search flow: product cards, introductory linked sentence, search form, search result states, empty-state help and contact options. | Search is unavailable. Please try again or browse the help home. | La recherche est indisponible. Réessayez ou consultez l’accueil de l’aide. | |

## 3. Questions

- **site.048** [length]: The full French product term or example requires more room than the default 30% budget; this wrapping card/link has a 65-character budget. Is this the right call?
- **site.049** [length]: The full French product term or example requires more room than the default 30% budget; this wrapping card/link has a 65-character budget. Is this the right call?
- **site.051** [term]: The source names the import action, so the French infinitive importer is used, not the remote-job noun importation. Is this the right call?
- **site.051** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.063** [identical]: Standard French wording is identical to English here. Is this the right call?
- **site.064** [length]: The full French product term or example requires more room than the default 30% budget; this wrapping card/link has a 65-character budget. Is this the right call?
- **site.068** [term]: Connectez-vous is the vous imperative of the fixed term se connecter. Is this the right call?
- **site.068** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.074** [term]: The concise title groups storage, sharing and imports; fichiers is explicit in surrounding page copy. Is this the right call?
- **site.075** [term]: The concise title groups storage, sharing and imports; fichiers is explicit in surrounding page copy. Is this the right call?
- **site.076** [term]: Online storage refers to stockage cloud; En ligne is a support presence status. Is this the right call?
- **site.083** [length]: The full French product term or example requires more room than the default 30% budget; this wrapping card/link has a 65-character budget. Is this the right call?
- **site.096** [term]: The instruction uses recherche for the search flow; guide is explicit in the search input and result context. Is this the right call?
- **site.069** [length]: A few extra characters preserve the complete French grammatical form in this flexible-width text element. Is this the right call?
- **site.047** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.050** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.053** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.054** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.054** [term]: The reviewer proposed flux de travail, but the fixed glossary term processus takes precedence; the rest of the monolingual rewrite is applied. Is this the right call?
- **site.056** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.057** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.058** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.059** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.060** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.078** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.080** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.081** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.082** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.092** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.093** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.095** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.098** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.099** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.101** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.102** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
