---
{
  "articleId": "hc-desktop-check-updates",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier les mises à jour de l’application de bureau",
  "summary": "Vérifiez les mises à jour d’une version téléchargée directement, suivez chaque état du téléchargement et installez-la en toute sécurité sur Windows, macOS et Linux sans perdre votre travail.",
  "category": "desktop",
  "articleSlug": "desktop-check-updates",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement avec apps/desktop/src/renderer/pages/ProfilePage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/main/updater.ts, apps/desktop/src/main/update-install.ts et apps/desktop/src/main/update-install.test.ts. Les contrôles et libellés d’état, le blocage de la fermeture si l’éditeur contient des modifications non enregistrées, l’affichage manuel de l’AppImage sous Linux, les vérifications au démarrage et toutes les quatre heures, ainsi que la protection contre les boucles de plantage ont été inspectés. Aucun appel aux flux de mise à jour ni aux installateurs de production. Aucune action en production.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "vérification des mises à jour de l’application de bureau",
    "cycle de vie de l’application de bureau",
    "Aide Dosya",
    "stockage cloud"
  ],
  "sourceRevision": 8,
  "sourceHash": "bca5e253f1b46da2512843e88eb7b1432ea507c076f5ac2472d9520e3b9b77ab"
}
---
Une version de dosya téléchargée directement vérifie le flux de mises à jour automatiquement et sur demande. Lancez une vérification dans **Profil → À propos**. Les versions de boutique masquent ces contrôles et se mettent à jour depuis leur boutique.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-check-updates-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" alt="Processus de mise à jour d’une version de bureau téléchargée directement : recherche, téléchargement, redémarrage et vérification de la version." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Suivez l’état de la mise à jour en direct et ne l’installez qu’une fois les transferts en cours arrivés à un état stable. <a class="workflow-map-full" href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Ouvrez **Profil → À propos**. Vérifiez le nom de l’application et sa **Version {version}** actuelle avant la recherche.
- Enregistrez votre travail dans l’éditeur et laissez importations, téléchargements et synchronisation se stabiliser avant de redémarrer. La mise à jour est accessible à tout compte connecté, quel que soit son forfait, sans rôle requis dans un espace de travail.
- Cette procédure concerne les versions téléchargées directement sous Windows, macOS et Linux. Les versions de boutique masquent les contrôles de mise à jour intégrés. Consultez le guide du canal Microsoft Store, Mac App Store ou Snap.
- Autorisez l’accès réseau à **api.dosya.dev**. L’application empaquetée vérifie le flux 5 secondes après chaque démarrage, puis toutes les 4 heures en fonctionnement, sauf si la protection contre les boucles de plantage est active.

## Étapes

1. Dans **Profil → À propos**, sélectionnez **Chercher une mise à jour**. L’état devient **Vérification…**.
2. Si une mise à jour est disponible, l’état affiche **Téléchargement à {percent} %**. Attendez la fin du téléchargement.
3. Sous Windows ou macOS, vérifiez que vous avez enregistré tout travail dans l’éditeur, puis sélectionnez **Installer et redémarrer** et suivez les indications concernant les modifications non enregistrées. Lorsque l’installation commence, **Installation de la version {version} en cours. dosya redémarrera bientôt.** apparaît ; l’application se ferme, installe la mise à jour, puis redémarre.
4. Sous Linux avec une AppImage, sélectionnez **Afficher le fichier téléchargé**. L’état indique que la version téléchargée doit être installée manuellement. Remplacez l’AppImage active, conservez son droit d’exécution, puis lancez la nouvelle version.
5. Après la réouverture, revenez dans **Profil → À propos** et vérifiez que **Version {version}** affiche la version prévue. Vérifiez que les paires de synchronisation ont retrouvé leur état attendu.
6. Si l’état indique **You’re on the latest version**, aucun redémarrage n’est nécessaire. S’il affiche **Mise à jour impossible : {message}**, notez le message avant de réessayer.

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Espace de travail Dosya utilisé après le redémarrage pour vérifier la version installée et la reprise de la synchronisation." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Après l’installation, rouvrez le même espace de travail et vérifiez la version de l’application ainsi que l’état de la synchronisation. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## États, délais et mesures de protection

Dans **Profil → À propos**, le contrôle de mise à jour peut afficher **Chercher une mise à jour**, **Vérification…**, **Téléchargement à {percent} %** ou **Installer et redémarrer**. La zone d’état indique **La version {version} est prête à être installée**, **You’re on the latest version** ou **Mise à jour impossible : {message}**. Sous Linux, elle affiche **Afficher le fichier téléchargé** et précise que l’installation est manuelle. Cette page ne fournit pas l’historique des versions.

Avant de redémarrer sous Windows ou macOS, l’application vérifie si l’éditeur contient des modifications non enregistrées. La fenêtre propose **Continuer à modifier** ou **Quitter quand même**. Choisissez **Continuer à modifier** et enregistrez votre travail avant de réessayer. Si une fenêtre bloque l’installation, un mécanisme de surveillance peut la fermer de force après 15 secondes. Sous Linux, l’AppImage téléchargée est affichée pour un remplacement manuel, sans cet installateur.

La protection contre les boucles de plantage examine les démarrages récents. Si les trois démarrages précédents datent de moins de 30 secondes, le suivant désactive le téléchargement et l’installation automatiques et supprime seulement la vérification toutes les quatre heures. La vérification prévue cinq secondes après le démarrage reste active. Une exécution stable de 60 secondes efface l’enregistrement. Un diagnostic manuel est plus sûr que de relancer à répétition une version qui échoue.

## Résolution des problèmes

- **Mise à jour impossible : {message}** contient le texte d’erreur du programme de mise à jour. Vérifiez l’accès réseau au flux de mise à jour, notez le message, puis réessayez une fois.
- Si **Installer et redémarrer** n’apparaît pas, attendez que la mise à jour soit prête. Les versions distribuées par une boutique masquent les contrôles de mise à jour directe.
- Sous Linux, choisissez **Afficher le fichier téléchargé**, remplacez l’AppImage active, conservez son droit d’exécution et lancez le nouveau fichier avant de supprimer l’ancien.
- Pour les informations de version, utilisez le lien **Notes de version** afin d’ouvrir dosya.dev/changelog.

## Résultat attendu

Une version distribuée directement affiche **You’re on the latest version** ou télécharge la mise à jour pour la plateforme installée. Sous Windows et macOS, l’application installe la mise à jour et redémarre. Sous Linux, l’AppImage est affichée pour un remplacement manuel. Vérifiez la version finale dans **Profil → À propos**.

## Guides associés

- [Installer l’application de bureau](/desktop/install-and-sign-in)
- [Diagnostiquer la synchronisation de bureau](/desktop/sync-issues)
