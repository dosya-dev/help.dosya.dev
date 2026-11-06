---
{
  "articleId": "hc-desktop-deep-link-troubleshoot",
  "locale": "fr",
  "revision": 1,
  "title": "Résoudre un problème de lien profond dans l’application de bureau",
  "summary": "Diagnostiquez les liens d’authentification et de dossier de synchronisation de dosya sous macOS, Windows et Linux, en rejetant les destinations non prises en charge, expirées ou dangereuses.",
  "category": "desktop",
  "articleSlug": "desktop-deep-link-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale effectuée avec apps/desktop/src/main/deep-link.ts, apps/desktop/src/main/deep-link-path.ts, apps/desktop/src/main/index.ts, apps/desktop/build/installer.nsh et apps/desktop/tests/e2e/deep-link-protocol.spec.ts. Les rappels OAuth de production et l’enregistrement des protocoles du système d’exploitation n’ont pas été testés.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "résoudre un problème de lien profond sur ordinateur",
    "navigation et notifications de l’application de bureau",
    "aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 6,
  "sourceHash": "33c143526e88f88c16fab0c7462e0bd5972a78b69949bb8076dd8a5c5492ab75"
}
---
Utilisez le lien canonique `dosya://auth/callback` pour l’authentification et `dosya://sync?path=…` pour un dossier de synchronisation local. Aucun repli vers le navigateur n’est prévu pour une destination non prise en charge : identifiez le lien en cause.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" alt="Quatre vues montrent le type de lien profond, un réessai système en version empaquetée, la relance après expiration d’un rappel et la validation d’un chemin de synchronisation absolu et sûr." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Distinguez l’acheminement des liens de l’état d’authentification à usage unique et de la validation stricte du chemin de synchronisation. <a class="workflow-map-full" href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Avant de commencer**

- Ne divulguez pas le lien complet, car un rappel d’authentification peut contenir un jeton.
- Vérifiez que dosya est installé. La connexion est requise pour les activités de synchronisation, tandis que le rappel d’authentification fait lui-même partie de la connexion.

## Étapes

1. Comparez le lien aux formes canoniques `dosya://auth/callback?token=…&state=…` et `dosya://sync?path=…`. Le client gère l’authentification et les destinations de synchronisation ; utilisez ces formes documentées lorsque vous créez ou réessayez un lien.
2. Si rien ne se lance, démarrez dosya une fois, puis réessayez. Les versions distribuées sous forme de paquets enregistrent le schéma ; sous Windows, elles réparent également l’enregistrement du client de protocole au démarrage, tandis que macOS utilise `open-url` et que Windows/Linux reçoivent des arguments d’URL.
3. Pour un rappel d’authentification, redémarrez le processus de connexion au lieu de rejouer une ancienne URL. Le rappel nécessite le `state` à usage unique en attente ; un état manquant ou différent est refusé.
4. Après un rappel valide, vérifiez que le client affiche le tableau de bord après la connexion. Le cookie de session obtenu est valable 30 jours ; ne collez pas le jeton du rappel dans un rapport.
5. Pour un lien de synchronisation, vérifiez que `path` désigne un répertoire absolu existant. La valeur décodée doit rester dans la limite de 1 000 caractères et ne contenir aucun caractère de contrôle, caractère NUL ou segment de chemin `..`.
6. Réessayez le lien de synchronisation validé et vérifiez que dosya ouvre `/sync?localPath=…`. Au démarrage à froid, les liens ne sont traités qu’une fois le moteur de rendu prêt. Si une destination n’est pas prise en charge ou est mal formée, aucune redirection de repli vers le navigateur n’est effectuée.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Vue de dosya sur ordinateur après un rappel d’authentification valide ou avant l’ouverture d’un lien de dossier de synchronisation pris en charge." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Pour vérifier un lien personnalisé pris en charge, contrôlez l’état de connexion dans l’application, et non l’onglet du navigateur. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Un rappel valide termine la connexion en attente, tandis qu’un lien de synchronisation valide ouvre la page Sync avec le répertoire local vérifié. Un chemin encodé plusieurs fois est décodé au maximum cinq fois avant d’être refusé.

Si le système d’exploitation lance un autre programme ou ne fait rien après le premier lancement de dosya, réparez ou réinstallez le client distribué sous forme de paquet pour ce système ; l’application ne propose pas d’option « ouvrir dans le navigateur ».

## Guides associés

- [Utiliser la zone de notification](/desktop/desktop-system-tray)
- [Rechercher les mises à jour](/desktop/desktop-check-updates)
