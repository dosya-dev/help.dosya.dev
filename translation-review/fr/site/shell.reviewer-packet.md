# Reviewer packet: French, shell

Prepared 2026-10-28. Screen: The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen.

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
| site.000 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Dosya Help | Aide dosya | |
| site.001 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Help | Aide | |
| site.002 | Accessible navigation or landmark label. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Skip to content | Aller au contenu | |
| site.003 | Accessible navigation or landmark label. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Dosya Help home | Accueil de l’aide dosya | |
| site.004 | Accessible navigation or landmark label. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Main navigation | Navigation principale | |
| site.005 | Button or navigation link label. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Search | Rechercher | |
| site.006 | Button or navigation link label. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Contact support | Contacter l’assistance | |
| site.007 | Button or navigation link label. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Open Dosya | Ouvrir dosya | |
| site.008 | Accessible navigation or landmark label. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Footer | Pied de page | |
| site.009 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Cloud storage | Stockage cloud | |
| site.010 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Secure file sharing | Partage sécurisé de fichiers | |
| site.011 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Large file transfer | Transfert de fichiers volumineux | |
| site.012 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Video tutorials | Tutoriels vidéo | |
| site.013 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Developer docs | Documentation pour les développeurs | |
| site.014 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Privacy | Confidentialité | |
| site.015 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Status | État du service | |
| site.016 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Language | Langue | |
| site.017 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Help home | Accueil de l’aide | |
| site.018 | Accessible navigation or landmark label. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Breadcrumb | Fil d’Ariane | |
| site.019 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Last reviewed | Dernière vérification | |
| site.020 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Continue with another task | Passer à une autre tâche | |
| site.021 | Accessible navigation or landmark label. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | On this page | Sur cette page | |
| site.022 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Get private support | Obtenir une assistance privée | |
| site.023 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Common next steps | Étapes suivantes habituelles | |
| site.024 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Check the outcome before you retry | Vérifier le résultat avant de réessayer | |
| site.025 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Use these shared checks when a task needs a second look. | Si une tâche doit être revérifiée, effectuez ces vérifications. | |
| site.026 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Check that a change worked | Vérifier qu’une modification a eu l’effet voulu | |
| site.027 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Confirm the saved state before repeating an action. | Vérifiez l’état enregistré avant de répéter une action. | |
| site.028 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Prepare a safe support request | Demande d’assistance en toute sécurité | |
| site.029 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Send useful evidence without exposing secrets. | Envoyez des éléments utiles sans divulguer de secrets. | |
| site.030 | Accessible navigation or landmark label. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Guide pages | Pagination des guides | |
| site.031 | Button or navigation link label. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Previous | Précédent | |
| site.032 | Button or navigation link label. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Next | Suivant | |
| site.033 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Page {page} | Page {page} | |
| site.034 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Showing {start}–{end} of {total} guides | Guides {start}–{end} sur {total} | |
| site.035 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Showing {start}–{end} of {total} guide | Guide {start}–{end} sur {total} | |
| site.036 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | {count} guides | {count} guides | |
| site.037 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | {count} guide | {count} guide | |
| site.038 | Button or navigation link label. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | View all {count} guides | Voir les {count} guides | |
| site.039 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Start with these guides | Guides pour commencer | |
| site.040 | Accessible navigation or landmark label. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Featured {category} guides | Sélection de guides : {category} | |
| site.041 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Browse page {page} of {pages}. | Consultez la page {page} sur {pages}. | |
| site.071 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Dark mode | Mode sombre | |
| site.072 | Button or navigation link label. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Switch to dark mode | Passer au mode sombre | |
| site.073 | Button or navigation link label. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Switch to light mode | Passer au mode clair | |
| site.167 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Guide not found | Guide introuvable | |
| site.168 | ERROR MODE: Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | This help guide is unavailable. | Ce guide d’aide est indisponible. | |
| site.169 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | This guide may have moved or may still be under review. | Ce guide a peut-être été déplacé ou est encore en cours de vérification. | |
| site.170 | Button or navigation link label. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Browse the help center | Parcourir le centre d’aide | |
| site.171 | Visible heading, explanatory copy or status text in this flow. The shared help-center frame: header navigation, footer, language and theme controls, article navigation, guide pagination, and unavailable guide screen. | Screenshots show the English interface. | Les captures montrent l’interface en anglais. | |

## 3. Questions

- **site.033** [identical]: Standard French wording is identical to English here. Is this the right call?
- **site.036** [identical]: Standard French wording is identical to English here. Is this the right call?
- **site.037** [identical]: Standard French wording is identical to English here. Is this the right call?
- **site.011** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.013** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.026** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.028** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.040** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.041** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
- **site.169** [length]: The full French action and fixed terms need additional room; this wrapping text has an explicit element budget. Is this the right call?
