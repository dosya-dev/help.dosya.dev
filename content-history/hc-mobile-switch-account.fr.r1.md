---
{
  "articleId": "hc-mobile-switch-account",
  "locale": "fr",
  "revision": 1,
  "title": "Changer de compte dans l’application mobile",
  "summary": "Déconnectez le compte dosya actuel, effacez ses données locales sur l’appareil, connectez le second compte et vérifiez les espaces de travail avant de relancer la sauvegarde.",
  "category": "account",
  "articleSlug": "mobile-switch-account",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code source local le 2026-10-14 dans apps/mobile/app/(tabs)/settings.tsx, apps/mobile/src/auth/authStore.ts, apps/mobile/src/auth/purge.ts, apps/mobile/src/auth/sessionDrop.ts, apps/mobile/app/_layout.tsx et les tests de changement de compte. Aucun changement de compte sur un appareil physique, aucune révocation de jeton en production ni aucun compte cloud réel n’a été utilisé.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions",
    "hc-mobile-backup-setup"
  ],
  "keywords": [
    "changer de compte dosya sur mobile",
    "se déconnecter d’une application de stockage cloud",
    "changer de compte sur mobile",
    "séparer les comptes de sauvegarde",
    "cache du compte dosya"
  ],
  "sourceRevision": 6,
  "sourceHash": "cd26b96935b07efbd1e0067a7e2e35402d5c12e602e00b0b2dfa52a43f555042"
}
---
L’application mobile n’affiche pas de liste de plusieurs comptes connectés. Pour changer de compte, utilisez **Se déconnecter**, puis connectez-vous à l’autre compte. Cette séparation empêche un compte d’hériter des fichiers mis en cache, de l’espace de travail actif ou du registre de sauvegarde photo de l’autre compte.

Attendez la fin des importations importantes. La déconnexion explicite efface les tâches en attente sur l’appareil, même sans accès au point de terminaison de déconnexion. Les fichiers déjà dans le cloud restent dans leur compte et leur espace de travail d’origine.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-switch-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-switch-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-switch-account-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-switch-account-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-switch-account-workflow-map-2026-10-14.webp" alt="Processus de changement de compte : importations terminées, déconnexion explicite, connexion au second compte et confirmation de l’espace de travail." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Terminez les tâches locales, déconnectez-vous, puis vérifiez l’identité du second compte avant d’activer sa sauvegarde. <a class="workflow-map-full" href="/screenshots/mobile-switch-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-switch-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-switch-account-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Ouvrez **Sauvegarde** et la file d’importation du premier compte. Laissez les transferts nécessaires se terminer : les éléments en attente ou préparés pour l’importation sont supprimés lors du nettoyage.
- Vérifiez les fichiers importants du premier compte depuis un autre client dosya si ce téléphone contient les seuls originaux locaux.
- Préparez le mot de passe du second compte ou l’accès à son fournisseur, ainsi que toute méthode d’authentification à deux facteurs requise.
- Notez les espaces de travail et les destinations de sauvegarde de chaque identité. Des noms similaires ne désignent pas le même stockage.

## Étapes

1. Ouvrez **Paramètres** et lisez le nom et l’adresse e-mail sur la fiche du compte.
2. Vérifiez que **Sauvegarde** est inactive et qu’aucune importation manuelle de fichier n’est en attente ou en cours.
3. Revenez à **Paramètres** et touchez **Se déconnecter**.
4. dosya tente d’abord de désabonner le téléphone des notifications push, puis demande au serveur de révoquer la session de renouvellement actuelle et sa session Fichiers iOS associée. Le délai d’attente de la requête de déconnexion est de quatre secondes au maximum. La déconnexion locale se poursuit hors ligne ou si la requête échoue.
5. Sur **Vous revoilà**, saisissez les identifiants du second compte dans **E-mail** et **Mot de passe**, ou choisissez son fournisseur Google, GitHub ou Apple. Effectuez l’étape **Authentification à deux facteurs** si elle s’affiche.
6. Ouvrez **Paramètres** et vérifiez le nom et l’adresse e-mail du second compte avant d’ouvrir un dossier ou de lancer une sauvegarde.
7. Ouvrez **Fichiers**, choisissez l’espace de travail voulu dans l’en-tête et ouvrez un élément connu du second compte.
8. Ouvrez **Paramètres → Sauvegarde**. Recréez les destinations du second compte et les choix propres à l’appareil : la déconnexion rétablit les réglages par défaut de la sauvegarde photo.
9. Lancez une petite sauvegarde de test, puis vérifiez sa copie cloud dans l’espace de travail sélectionné du second compte.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Vue du profil pour vérifier l’adresse e-mail après la connexion à un autre compte dosya sur mobile." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>L’adresse e-mail du profil est le repère le plus clair à vérifier avant toute importation ou tout partage depuis le second compte. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La fiche du compte, la liste des espaces de travail et les vues de fichiers correspondent au second compte. L’identifiant mobile du premier compte est révoqué dès que le serveur reçoit la demande de déconnexion. Son cache local n’apparaît plus sur le téléphone. Les fichiers déjà stockés dans les deux comptes restent inchangés.

## Données supprimées du téléphone

La déconnexion arrête la lecture et la sauvegarde, annule les tâches de fond prises en charge et efface : file d’importation, registre, historique et paramètres de sauvegarde, espace de travail actif, état de sauvegarde des contacts, inscription aux notifications, réponses API persistées, miniatures en cache, contenu des fichiers téléchargés, éléments récents CarPlay, état de déverrouillage Vault et trace du parcours initial du premier compte. Le nettoyage fait au mieux : l’échec d’une étape ne bloque pas la déconnexion.

Les préférences de l’appareil restent : **Déverrouiller avec la biométrie**, le rappel de la dernière méthode de connexion, le thème et les paramètres d’affichage des fichiers. Le verrouillage biométrique est conservé et peut donc protéger immédiatement le compte suivant.

## Points importants

- Aucun rôle ni forfait particulier n’est requis pour se déconnecter. L’appartenance et les permissions sont réévaluées quand le second compte ouvre un espace de travail.
- Se déconnecter ne supprime pas le compte : les fichiers du serveur, les espaces de travail et les données de facturation restent intacts.
- Si la révocation réseau échoue, l’ancien identifiant peut rester valide côté serveur jusqu’à sa révocation ou son expiration par un autre mécanisme, même si les jetons locaux ont disparu. Utilisez **Sessions** depuis un autre client connecté si l’appareil est perdu ou si la déconnexion a eu lieu hors ligne.
- Changer seulement d’espace de travail actif ne change pas l’adresse e-mail du compte. Utilisez l’en-tête de l’espace de travail pour passer d’un projet à l’autre et cette procédure de déconnexion pour changer d’identité.

## Dépannage

**Le premier compte apparaît encore après avoir touché Se déconnecter.** Attendez le changement d’écran et rouvrez dosya. Si la procédure a été interrompue, utilisez à nouveau **Paramètres → Se déconnecter**, puis consultez **Sessions** depuis un autre client.

**La vue Fichiers du second compte est vide.** Vérifiez l’adresse e-mail du compte, puis changez d’espace de travail actif. Un compte valide n’est pas forcément membre de l’espace de travail attendu.

**Les anciens paramètres de sauvegarde ont disparu.** Cette remise à zéro isole volontairement les comptes. Reconfigurez destinations, types de médias et règles de date, de taille, de Wi-Fi et de charge pour la nouvelle identité.

**Le verrouillage biométrique est resté actif.** Ce réglage dépend de l’installation, pas du compte. Désactivez **Paramètres → Sécurité → Déverrouiller avec la biométrie** s’il ne convient pas au nouvel utilisateur.

## Guides associés

- [Se connecter à dosya sur mobile](/account/mobile-sign-in)
- [Consulter et révoquer les sessions](/account/sessions)
- [Configurer la sauvegarde photo mobile](/files/mobile-photo-backup)
