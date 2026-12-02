---
{
  "articleId": "hc-vpn-server-start",
  "locale": "fr",
  "revision": 1,
  "title": "Pourquoi le serveur d’une ville met une ou deux minutes à démarrer",
  "summary": "Découvrez pourquoi une ville dosya VPN inactive met environ 1 à 2 minutes à démarrer, quand les serveurs s’éteignent et comment éviter l’attente.",
  "category": "vpn",
  "articleSlug": "first-connection-wait",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-11-27, d’après apps/api/src/lib/vpn/lifecycle.ts, apps/api/src/lib/vpn/sweep.ts, apps/api/src/lib/vpn/usage.ts, apps/api/src/pages/api/vpn/locations/[code]/start.ts, apps/vpn-node/README.md, apps/web/src/pages/vpn.tsx et apps/vpn-android/app/src/main/res/values/strings.xml. Les temps de démarrage proviennent de nos propres mesures des 2026-11-24 et 2026-11-25 ; aucune nouvelle mesure de temps n’a été réalisée pour ce guide.",
  "related": [
    "hc-vpn-locations",
    "hc-vpn-connect",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "Starting your server (démarrage du serveur)",
    "VPN lent à se connecter",
    "environ 1 à 2 min",
    "serveur à la demande",
    "serveur occupé"
  ],
  "sourceRevision": 1,
  "sourceHash": "5e357ef0fb8ca57b5b8330668b0c3e85de7ce6fd484df4da3bd5c387342559e2"
}
---
Quand vous vous connectez à une ville que personne n’utilise, dosya VPN y crée un nouveau serveur pour vous. Cela prend environ 1 à 2 minutes. Une fois le serveur prêt, quelques secondes suffisent pour s’y connecter, pour vous comme pour quiconque choisit cette ville.

## Ce que vous voyez pendant le démarrage

Le bouton affiche un chronomètre et l’application énumère trois étapes :

1. Le pays choisi.
2. **Starting your server in** suivi de la ville. C’est l’étape la plus longue.
3. **Securing the connection**, qui prend une seconde ou deux.

Vous pouvez laisser l’application ouverte ou la mettre en arrière-plan. Si vous ne voulez plus attendre, appuyez de nouveau sur le bouton pour annuler. Cela ne coûte rien.

Lors de nos propres tests, un nouveau serveur était prêt en 70 à 90 secondes environ. Si un serveur n’a toujours pas démarré au bout de 10 minutes, nous abandonnons et l’application affiche **We couldn't start** suivi du nom du pays. Appuyez de nouveau sur **Connect** pour réessayer.

## Quand les serveurs s’éteignent

Un serveur reste allumé tant qu’au moins un appareil y est connecté. Après la déconnexion du dernier appareil, nous le laissons tourner un moment au cas où quelqu’un reviendrait, puis nous le supprimons. En pratique, cela se produit entre 30 et 90 minutes après que la ville est devenue inactive.

Si vous vous déconnectez le temps de déjeuner puis vous reconnectez, la ville est donc en général encore **Ready**. Si vous revenez le lendemain matin, comptez de nouveau une courte attente, sauf si d’autres personnes utilisent cette ville.

## Étapes : éviter l’attente

- Choisissez dans la liste une ville marquée **Ready**.
- Restez connecté. Une connexion active maintient le serveur en marche.
- Ouvrez l’application et appuyez sur **Connect** une minute avant d’en avoir besoin.

## Résultat attendu

Pour une ville inactive, vous voyez **Connected** environ 1 à 2 minutes après avoir appuyé sur **Connect**. Pour une ville **Ready**, quelques secondes suffisent.

## Pourquoi nous avons fait ce choix

Faire tourner un serveur dans 20 villes jour et nuit coûte le même prix, que quelqu’un soit connecté ou non. Démarrer les serveurs à la demande nous permet d’inclure le VPN dans tous les forfaits payants au lieu de le facturer en supplément. Autre conséquence : chaque serveur est neuf. Ses journaux n’existent qu’en mémoire et disparaissent quand le serveur est supprimé.

## Messages que vous pouvez rencontrer

- **All of our VPN servers are busy right now. Please try again in a few minutes.** Nous limitons le nombre de serveurs en marche en même temps. Essayez une ville marquée **Ready** ou attendez quelques minutes.
- **New VPN connections are paused for the rest of the month. Locations that are already running still work.** Nous avons atteint notre plafond mensuel pour le démarrage de nouveaux serveurs. Choisissez une ville **Ready**.
- **You've started a lot of locations recently. Please try again in a while.** Un compte ne peut démarrer qu’un nombre limité de nouveaux serveurs par heure. Patientez ou utilisez une ville **Ready**.

## Un serveur a redémarré pendant que j’étais connecté

Il arrive qu’un serveur soit remplacé alors que des personnes y sont connectées. L’application le détecte, affiche **Reconnecting** et vous transfère vers le serveur de remplacement, en général en moins d’une minute. Vous n’avez rien à faire.

## Guides associés

- [Choisir ou changer la ville de votre VPN](/vpn/choose-location)
- [Connecter et déconnecter dosya VPN](/vpn/connect-and-disconnect)
- [Dépanner une connexion dosya VPN qui ne démarre pas](/vpn/cannot-connect)
