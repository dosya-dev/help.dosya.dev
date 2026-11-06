---
{
  "articleId": "hc-desktop-review-launch-at-login",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier le lancement à l’ouverture de session",
  "summary": "Vérifiez le réglage de lancement enregistré selon la version de dosya, testez une ouverture de session et recherchez la cause d’un réglage absent ou refusé.",
  "category": "desktop",
  "articleSlug": "desktop-review-launch-at-login",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Prise en charge du démarrage et gestion de l’état appliqué examinées dans `apps/desktop/src/main/login-item.ts`, `ipc.ts`, `window-show.ts` et leurs tests le 2026-10-14. Aucun cycle d’ouverture de session en production n’a été testé.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "bureau vérification lancement à l’ouverture de session",
    "Détails du cycle de vie de l’application de bureau",
    "Aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "21108d4aa1eddff11edddbfa541c56f4546f707149419af700cc349949ada9cf"
}
---
Vérifiez **Lancer à la connexion** si dosya démarre sans raison apparente, ne démarre pas ou semble ignorer le réglage enregistré. Ce réglage est propre au compte utilisateur du système d’exploitation. Il ne dépend ni de l’espace de travail dosya actif, ni de l’abonnement, ni de votre rôle dans cet espace.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-review-launch-at-login-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-review-launch-at-login-help-workflow-2026-10-14.webp" alt="Processus de vérification du réglage de lancement automatique, de test d’une ouverture de session système et de comparaison du résultat appliqué." width="1200" height="675" loading="lazy" decoding="async" /></a>
  <figcaption>Vérifiez le réglage, la distribution et le résultat au démarrage lors d’un seul test contrôlé d’ouverture de session, avant de modifier d’autres paramètres de l’application de bureau. <a href="/screenshots/desktop-review-launch-at-login-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Avant de commencer

- Ouvrez **Synchronisation → Paramètres** et repérez la section **Application de bureau**.
- Notez la distribution installée et la version du système. La version du Mac App Store propose ce réglage sous macOS 13 ou ultérieur. Il est masqué sous macOS 12 et si cette version de l’application ne peut pas déterminer si le système est compatible.
- Terminez ou suspendez les transferts importants avant de fermer votre session sur l’ordinateur. Sa fermeture interrompt les opérations en cours.
- Fermez les fenêtres dosya en double et vérifiez si une autre entrée de démarrage ajoutée manuellement dans le système lance aussi l’application.

## Étapes

1. Lisez **Lancer à la connexion** et sa description, **Lancer automatiquement dosya à la connexion**. Le réglage affiché reflète l’état de l’élément d’ouverture de session appliqué par le système, pas seulement un fichier de préférences local.
2. Basculez le réglage une fois, attendez qu’il se stabilise, puis quittez et rouvrez les paramètres. L’application demande au système de modifier l’élément d’ouverture de session, puis relit l’état appliqué. Si le système refuse l’enregistrement, le réglage peut rester désactivé.
3. Fermez puis rouvrez une fois votre session système. Quitter et rouvrir dosya ne teste pas l’élément d’ouverture de session.
4. Sous macOS ou Windows, attendez quelques secondes l’initialisation en arrière-plan, puis ouvrez dosya via son icône dans la zone de notification ou la barre des menus. Le lancement à l’ouverture de session est volontairement masqué : macOS signale `wasOpenedAsHidden`, tandis que Windows enregistre l’argument `--hidden`. La fenêtre principale ne doit pas prendre le focus.
5. Sous Linux et dans les distributions hors Mac App Store, l’enregistrement utilise le mécanisme auxiliaire habituel d’Electron. Le code de l’application de bureau ne détecte explicitement le lancement masqué que sous macOS et Windows. Sous Linux, vérifiez donc que dosya démarre, sans supposer un comportement identique dans la zone de notification.
6. Revenez à **Synchronisation → Paramètres**. Confirmez que le réglage correspond toujours au résultat souhaité et vérifiez les paires attendues dans **Aperçu**.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Aperçu de dosya après un test de lancement automatique, pour vérifier le chargement de l’application et de l’espace synchronisé." width="1200" height="630" loading="lazy" decoding="async" /></a>
  <figcaption>Après l’ouverture de session système, ouvrez l’application qui s’exécute en arrière-plan et vérifiez que l’espace de travail et l’état des paires correspondent à vos attentes. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

Si le réglage est activé dans une version compatible, dosya s’enregistre une seule fois pour le compte système actuel et démarre à la prochaine ouverture de session. Sous macOS ou Windows, l’application reste masquée jusqu’à son ouverture via la zone de notification ou la barre des menus. Désactiver ce réglage annule ce lancement, sans vous déconnecter de dosya ni supprimer de paires de synchronisation ou de fichiers.

## Dépannage

**Le réglage est absent.** La version isolée du Mac App Store le masque sous macOS 12 ou si la version du système ne peut pas être déterminée. Passez à macOS 13 ou ultérieur, ou lancez dosya manuellement. Les autorisations de l’espace de travail ne feront pas apparaître ce réglage.

**Le réglage se désactive à nouveau.** L’application affiche l’état accepté par le système. Vérifiez ses réglages d’ouverture de session et sa politique de sécurité, puis réessayez une fois. Inutile de réinstaller l’application avant d’avoir exclu un refus du système.

**Deux instances semblent démarrer.** Supprimez les raccourcis, tâches planifiées ou éléments d’ouverture de session ajoutés séparément. Ne gardez que le réglage de l’application. Sous Windows, la lecture de l’état reconnaît aussi une ancienne entrée lançant l’exécutable, ce qui peut expliquer une configuration héritée.

**dosya a démarré sans fenêtre sous macOS ou Windows.** C’est le comportement masqué prévu au lancement automatique. Ouvrez l’application via la zone de notification ou la barre des menus, puis recherchez les erreurs dans Sync Overview.

## Guides associés

- [Installer l’application de bureau et se connecter](/desktop/install-and-sign-in)
- [Rechercher les mises à jour de l’application de bureau](/desktop/desktop-check-updates)
