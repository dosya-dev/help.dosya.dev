---
{
  "articleId": "hc-desktop-restart-safely",
  "locale": "fr",
  "revision": 1,
  "title": "Redémarrer l’application de bureau en toute sécurité",
  "summary": "Quittez dosya en laissant le nettoyage se terminer et relancez-la pour conserver l’état de synchronisation, remettre les opérations en attente et supprimer les fichiers reçus incomplets.",
  "category": "desktop",
  "articleSlug": "desktop-restart-safely",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale à partir de apps/desktop/src/main/index.ts, apps/desktop/src/main/quit-state.ts, apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/lan-receive.ts et apps/desktop/src/main/vault-save.ts. Aucun processus client de production n’a été redémarré.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "redémarrer l’application de bureau en toute sécurité",
    "cycle de vie de l’application de bureau",
    "aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "52fc8499bd8b636c3bac2970c1ad74fe391addeaad5d712835b020fd8904ec80"
}
---
Fermer la fenêtre masque généralement dosya dans la zone de notification. Pour redémarrer, utilisez **Quitter dosya** ou la commande Quit de l’application. Le moteur de synchronisation et les flux de réception ont alors un délai de nettoyage limité.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-restart-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" alt="Quatre volets : état de synchronisation noté, choix de Quit dosya, nettoyage de cinq secondes et vérification des opérations remises en attente après relance." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quittez par la commande prévue, laissez le nettoyage se terminer dans le délai imparti, puis vérifiez que les opérations interrompues sont remises en attente. <a class="workflow-map-full" href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Avant de commencer**

- Enregistrez votre travail dans les autres éditeurs. dosya ne peut pas conserver les modifications non enregistrées d’une autre application.
- Notez l’état de la paire concernée et le nombre affiché dans `N files not synced` pour comparer l’état après relance.

## Étapes

1. Consultez **Sync > Overview**. Notez les transferts actifs, l’état des paires et le nombre d’erreurs de fichiers. La pause est facultative : le moteur enregistre les changements au fur et à mesure.
2. Dans le menu de la zone de notification ou de la barre de menus, choisissez **Quitter dosya**, ou la commande Quit du système. Fermer la fenêtre ne prouve pas l’arrêt du processus.
3. Attendez jusqu’à cinq secondes. dosya arrête la surveillance et les interrogations périodiques, libère l’accès aux dossiers, interrompt les réceptions LAN et les flux d’écriture en clair du Vault avant la fin de ce délai d’arrêt.
4. Relancez dosya. Connectez-vous si la session n’est plus valide. Le moteur de synchronisation ne démarre pas sans session. Un changement de compte supprime les anciennes paires pour éviter d’exposer les données d’un compte à l’autre.
5. Revenez à **Sync > Overview**. Au démarrage, les opérations en base laissées à l’état `running` sont remises en attente. Les paires activées reprennent, sauf si la synchronisation est mise en pause globalement.
6. Comparez l’état des paires à celui noté avant l’arrêt et consultez le registre des erreurs. Après interruption, les fichiers de destination LAN ou Vault ne doivent pas rester incomplets tout en paraissant terminés. Relancez toute opération source dont le transfert reste nécessaire.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Vue d’ensemble de dosya après arrêt complet et relance, pour vérifier la session et le contexte de reprise de la synchronisation." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Après la relance, comparez le compte, l’espace de travail, l’état des paires et les opérations en attente aux valeurs notées avant de quitter. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Les modifications de synchronisation terminées restent enregistrées, car le moteur les écrit au fur et à mesure. Les opérations interrompues dans la file d’attente reprennent depuis l’état en attente, sans dépendre d’une sauvegarde à l’arrêt du processus.

Si dosya se masque simplement dans la zone de notification, choisissez à nouveau **Quitter dosya**. Un arrêt forcé par le système peut empêcher le nettoyage normal de cinq secondes. Au redémarrage, les opérations en base restées en cours sont tout de même remises en attente.

## Guides associés

- [Installer l’application de bureau et se connecter](/desktop/install-and-sign-in)
- [Rechercher les mises à jour de l’application de bureau](/desktop/desktop-check-updates)
