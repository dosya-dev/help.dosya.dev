---
{
  "articleId": "hc-desktop-launch-login",
  "locale": "fr",
  "revision": 1,
  "title": "Démarrer dosya automatiquement à l’ouverture de session",
  "summary": "Activez dosya à l’ouverture de session, vérifiez son démarrage masqué sous macOS ou Windows et gardez vos paires de synchronisation prêtes sans rouvrir l’application manuellement.",
  "category": "desktop",
  "articleSlug": "desktop-launch-login",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Libellé du réglage et enregistrement au démarrage vérifiés dans `apps/desktop/src/renderer/pages/SyncPage.tsx`, `main/ipc.ts` et `main/window-show.ts` le 2026-10-14. Le démarrage en production reste non testé.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "démarrage ouverture de session ordinateur",
    "cycle de vie application de bureau",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "c57b16ce234b0f25f132364e4d4ecd3a1653c7035cc7d4bdbf2a9f018e560bb2"
}
---
Activez **Lancer à la connexion** pour démarrer dosya automatiquement après l’ouverture de session sur cet ordinateur. Sous macOS et Windows, ce démarrage est volontairement masqué pour initialiser la synchronisation sans afficher la fenêtre principale devant les autres applications.

<figure class="help-screenshot">
  <a class="workflow-map-link" href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14-dark.webp">
    <picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-launch-login-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" alt="Schéma de processus pour activer l’option de démarrage à la connexion et vérifier le démarrage masqué de dosya après vous être connecté." width="1200" height="675" loading="lazy" decoding="async" /></picture>
  </a>
  <figcaption>Dans les **Paramètres** de dosya, activez l’élément d’ouverture de session, testez une ouverture de session, puis consultez **Synchronisation → Aperçu**. <a class="workflow-map-full" href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Avant de commencer

- Connectez-vous à l’application de bureau dosya et vérifiez que les paires de synchronisation sont configurées pour cet ordinateur.
- Utilisez le compte système pour lequel cette entrée est nécessaire. Ce réglage est propre à chaque utilisateur, pas à chaque espace de travail dosya.
- La version du Mac App Store exige macOS 13 ou ultérieur. Les versions macOS téléchargées directement ou hors boutique Apple utilisent l’utilitaire habituel d’ouverture de session.
- Enregistrez votre travail avant de fermer la session pour le test. Si des fichiers changent, suspendez d’abord la synchronisation.

## Étapes

1. Dans la barre latérale, ouvrez **Synchronisation**, sélectionnez **Paramètres**, puis faites défiler jusqu’à **Application de bureau**.
2. Activez **Lancer à la connexion**. La description indique **Lancer automatiquement dosya à la connexion**. L’effet est immédiat. Le bouton distinct **Enregistrer les paramètres** règle la synchronisation, dont le nombre d’opérations simultanées. Inutile de l’utiliser pour enregistrer le démarrage automatique.
3. Quittez les paramètres, puis rouvrez-les. Vérifiez que l’option reste activée. L’application relit l’état auprès du système. Si elle est désactivée, l’enregistrement n’a pas été appliqué.
4. Effectuez l’action « se déconnecter » pour fermer la session système actuelle, puis utilisez « se connecter » à nouveau. Sous macOS et Windows, la fenêtre principale ne s’ouvre pas : le démarrage à l’ouverture de session est masqué.
5. Utilisez l’icône de la zone de notification ou de la barre des menus pour afficher dosya. Ouvrez **Synchronisation → Aperçu** et vérifiez l’état attendu de chaque paire. **Synchronisé**, **Synchronisation**, **En pause**, **Hors ligne**, **En attente**, **Attention requise** et **Autorisation requise** sont des états distincts. Le démarrage automatique ne lève ni pause ni erreur.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Espace de travail dosya après ouverture de session, avec la navigation vers Sync Overview pour vérifier l’état des paires." width="1100" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>Après l’ouverture de session, affichez l’application masquée en arrière-plan et vérifiez l’espace de travail prévu avant de compter sur la synchronisation automatique. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

dosya démarre une seule fois après l’ouverture de session. Sous macOS ou Windows, l’application reste dans la zone de notification ou la barre des menus jusqu’à son ouverture. Les paires activées deviennent disponibles pour le moteur de synchronisation, selon leur mode, les autorisations, le réglage de batterie, le réseau et toute pause enregistrée. Activer le démarrage ne crée aucune paire et ne déplace aucun fichier à lui seul.

Désactiver **Lancer à la connexion** ne change que les prochaines ouvertures de session. Cela ne ferme pas le processus en cours, ne désactive aucune paire enregistrée, ne révoque pas la session dosya et ne supprime aucun contenu local ou dans le cloud.

## Dépannage

**L’option de démarrage est absente.** Sous macOS 12, la version provenant du Mac App Store ne peut pas enregistrer le service requis et masque l’option. Mettez cet ordinateur à niveau vers macOS 13 ou une version ultérieure, ou ouvrez dosya manuellement à l’ouverture de session.

**L’option ne reste pas activée.** Le système ne signale pas l’élément d’ouverture de session comme actif. Vérifiez ses paramètres de démarrage et la politique de l’appareil, puis réessayez dans l’application.

**La synchronisation reste en pause au démarrage.** Une pause globale manuelle persiste. Utilisez **Reprendre tout**. Une pause de 30 minutes, 1 heure, 4 heures ou 8 heures reprend à l’échéance enregistrée. Le démarrage ne l’annule pas.

**L’application s’affiche au premier plan.** Sur les versions compatibles de macOS et de Windows, l’application démarre en arrière-plan. Vérifiez que dosya a été lancé par l’élément d’ouverture de session enregistré, et non par un autre raccourci ou lanceur.

## Guides associés

- [Installer l’application de bureau](/desktop/install-and-sign-in)
- [Diagnostiquer la synchronisation](/desktop/sync-issues)
