# Reviewer packet: French, interactions

Prepared 2026-10-28. Screen: The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors.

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
| site.108 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Was this helpful? | Ce guide vous a-t-il été utile ? | |
| site.109 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Loading helpfulness results… | Chargement des évaluations… | |
| site.110 | Button or navigation link label. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Yes | Oui | |
| site.111 | Button or navigation link label. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | No | Non | |
| site.112 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Voting saves a necessary ballot cookie for up to 180 days so you can change your answer. | Votre vote enregistre un cookie nécessaire pendant 180 jours au maximum pour vous permettre de changer de réponse. | |
| site.113 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | What could we improve? | Que pourrions-nous améliorer ? | |
| site.114 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | (optional) | (facultatif) | |
| site.115 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Confusing steps | Étapes peu claires | |
| site.116 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Outdated information | Informations obsolètes | |
| site.117 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Missing information | Informations manquantes | |
| site.118 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Did not solve the problem | Problème non résolu | |
| site.119 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Something else | Autre | |
| site.120 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Private explanation | Explication privée | |
| site.121 | Input placeholder. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Tell us which step needs attention. Keep passwords and private file details out of this box. | Indiquez l’étape à améliorer. Ne saisissez aucun mot de passe ni aucune information sur vos fichiers privés ici. | |
| site.122 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Only authorized Dosya staff can read this explanation. It stays linked to this version of the guide. | Seuls les membres autorisés de l’équipe dosya peuvent lire cette explication. Elle reste associée à cette version du guide. | |
| site.123 | Button or navigation link label. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Send private feedback | Envoyer un avis privé | |
| site.124 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | About views and your privacy | Vues et confidentialité | |
| site.125 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Views count page openings, not reading or task completion. | Les vues indiquent des ouvertures, pas des lectures ni des tâches accomplies. | |
| site.126 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | View measurement is off by default. If you enable it, a separate 30-minute cookie prevents repeat openings from increasing the count. We do not use fingerprinting or connect this session to uploads or shares. | La mesure des vues est désactivée par défaut. Si vous l’activez, un cookie distinct valable 30 minutes évite de compter les ouvertures répétées. Nous n’utilisons pas d’empreinte numérique et ne relions pas cette session aux importations ni aux partages. | |
| site.127 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Allow help article view measurement | Autoriser la mesure des vues des guides d’aide | |
| site.128 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Questions and replies | Questions et réponses | |
| site.129 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Ask about the steps in this guide. Questions are reviewed before publication. | Posez une question sur les étapes de ce guide. Les questions sont examinées avant publication. | |
| site.130 | Privacy sentence around the private support link. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Keep account details, credentials and private files out of public questions. Use | Ne publiez ni données de compte, ni identifiants, ni fichiers privés dans vos questions. Utilisez | |
| site.131 | Privacy sentence around the private support link. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | private support | l’assistance privée | |
| site.132 | Privacy sentence around the private support link. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | for those. | pour ces sujets. | |
| site.133 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Loading questions… | Chargement des questions… | |
| site.134 | Accessible navigation or landmark label. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Question pages | Pages de questions | |
| site.135 | Button or navigation link label. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Newer questions | Voir les questions plus récentes | |
| site.136 | Button or navigation link label. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Earlier questions | Voir les questions plus anciennes | |
| site.137 | Sign-in link followed by sentence fragment about asking a question. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Sign in to your Dosya account | Se connecter à votre compte dosya | |
| site.138 | Sign-in link followed by sentence fragment about asking a question. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. |  to ask a question. |  pour poser une question. | |
| site.139 | Button the reader clicks after signing in on another page to refresh account state. First-person acknowledgement of a completed sign-in, not a request to authenticate again. | I've signed in | Je me suis connecté | |
| site.140 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Your question | Votre question | |
| site.141 | Button or navigation link label. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Submit for review | Soumettre à validation | |
| site.142 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Your questions | Vos questions | |
| site.143 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Feedback and questions need JavaScript. You can still read this guide and | Les avis et les questions nécessitent JavaScript. Vous pouvez toujours lire ce guide et | |
| site.144 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | The help service could not respond. Try again. | Impossible d’obtenir une réponse du service d’aide. Réessayez. | |
| site.145 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Could not save. Try again. | Impossible d’enregistrer. Réessayez. | |
| site.146 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | {yes} of {total} voters found this helpful. | Votes favorables à ce guide : {yes} sur {total}. | |
| site.147 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | No votes yet. | Aucun vote pour le moment. | |
| site.148 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | {count} opt-in views. A view counts an opening, not reading or task completion. | Vues avec consentement : {count}. Une vue indique une ouverture, pas une lecture ni une tâche accomplie. | |
| site.149 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Staff reply | Réponse de l’équipe | |
| site.150 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Earlier revision {revision} | Version antérieure {revision} | |
| site.151 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Showing {count} of {total} published questions. Newest questions appear first. | Questions publiées : {count} sur {total}. Les plus récentes s’affichent en premier. | |
| site.152 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Page {page} of {pages} | Page {page} sur {pages} | |
| site.153 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | No published questions yet. | Aucune question publiée à ce jour. | |
| site.154 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Pending review | En attente de validation | |
| site.155 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Published | Publiée | |
| site.156 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Not published | Non publiée | |
| site.157 | Button or navigation link label. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Remove my question | Supprimer votre question | |
| site.158 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Questions are unavailable. Reload this page to try again. | Les questions sont indisponibles. Rechargez cette page pour réessayer. | |
| site.159 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Saving your vote… | Enregistrement de votre vote… | |
| site.160 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Thanks. You can change your answer at any time. | Merci. Vous pouvez modifier votre réponse à tout moment. | |
| site.161 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Sending… | Envoi en cours… | |
| site.162 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Your private feedback has been sent to Dosya staff. | Votre avis privé a été envoyé à l’équipe dosya. | |
| site.163 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Submitting… | Envoi en cours… | |
| site.164 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Your question is pending review. It will appear publicly only after approval. | Votre question est en attente de validation. Elle ne sera publique qu’après approbation. | |
| site.165 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | View measurement enabled. | Mesure des vues activée. | |
| site.166 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | View measurement disabled. | Mesure des vues désactivée. | |
| site.273 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Dosya team | Équipe dosya | |
| site.274 | Visible heading, explanatory copy or status text in this flow. The article feedback and moderated questions flow: voting, private feedback, optional view measurement, public questions, sign-in, pagination, moderation states and request errors. | Former member | Ancien membre | |

## 3. Questions

- **site.137** [term]: Connectez-vous is the vous imperative of the fixed term se connecter. Is this the right call?
- **site.145** [length]: A few extra characters preserve the complete French grammatical form in this flexible-width text element. Is this the right call?
- **site.108** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.112** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.125** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.127** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.135** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.136** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.144** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.148** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.153** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
