---
{
  "articleId": "hc-vpn-privacy",
  "locale": "fr",
  "revision": 1,
  "title": "Ce que dosya VPN enregistre à votre sujet",
  "summary": "Découvrez précisément ce que dosya VPN conserve quand vous vous connectez, ce qu’il ne voit ni ne garde jamais, où se trouve votre clé et quel résolveur DNS le VPN utilise.",
  "category": "vpn",
  "articleSlug": "what-we-record",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-11-27, d’après apps/api/migrations/0518_vpn.sql, apps/api/src/lib/vpn/usage.ts, apps/api/src/lib/vpn/lifecycle.ts, apps/api/src/pages/api/internal/vpn/node/sync.ts, apps/api/src/lib/audit/non-audited.ts, apps/api/src/pages/api/vpn/index.ts, apps/vpn-node/image/setup.sh et apps/vpn-node/README.md. Ce guide décrit le service tel qu’il était conçu à cette date ; il ne constitue pas un avis juridique et ne remplace pas la politique de confidentialité.",
  "related": [
    "hc-vpn-overview",
    "hc-vpn-fair-use",
    "hc-sessions"
  ],
  "keywords": [
    "journaux VPN",
    "VPN sans journaux (no logs)",
    "confidentialité VPN",
    "données conservées par le VPN",
    "DNS"
  ],
  "sourceRevision": 1,
  "sourceHash": "fc58820727c9686a9ab7fbd9e4c804dc69d432c40a57155896c94f3e7a098746"
}
---
Nous avons conçu dosya VPN pour conserver le moins de données possible, tout en assurant le service et en appliquant ses limites. Ce guide détaille ce que cela signifie en pratique.

## Ce que nous n’enregistrons jamais

- **Les sites web et services que vous utilisez.** Les serveurs ne journalisent pas les destinations, et aucune information à leur sujet n’est envoyée à nos systèmes.
- **Le contenu de votre trafic.**
- **L’adresse depuis laquelle vous vous connectez.** Les serveurs VPN ne nous transmettent la consommation que par clé d’appareil. Nos systèmes refusent tout rapport contenant une adresse de client.
- **Votre clé privée.** Elle est générée sur votre appareil, ou dans votre navigateur pour les profils WireGuard, et ne le quitte jamais.

## Ce que nous conservons

| Quoi | Pourquoi | Détail |
| --- | --- | --- |
| Données utilisées par mois | Pour appliquer le quota d’utilisation raisonnable | Un total par compte pour chaque mois, envoi et téléchargement confondus. Aucune ventilation par site, application ou ville. |
| Vos appareils VPN | Pour que les serveurs les reconnaissent | Le nom et le type que vous avez indiqués, la clé publique, la date d’ajout et la date de retrait. |
| Dernière connexion de chaque appareil | Pour l’afficher dans votre liste d’appareils | Un horodatage par appareil, mis à jour pendant qu’il est connecté. |
| Qui a démarré un serveur | Pour limiter le nombre de serveurs démarrés par un même compte | Quand vous démarrez une ville inactive en appuyant sur **Connect**, nous enregistrons que votre compte a démarré cette ville, et à quel moment. Rejoindre une ville déjà active ne laisse aucune trace de ce type. |

Nous ne conservons pas d’historique de vos connexions. Hormis les deux enregistrements ci-dessus, l’heure de la dernière connexion de chaque appareil et les démarrages de serveur, il n’existe aucune liste de sessions, d’horaires ou de durées.

## Étapes : voir ce que nous conservons sur votre compte

1. Connectez-vous à l’application web et ouvrez **VPN** dans la barre latérale.
2. Regardez **Your devices**. Chaque ligne correspond à un appareil enregistré, avec l’heure de sa dernière connexion.
3. Regardez **This month**. Ce chiffre est le total enregistré pour le mois en cours.

## Résultat attendu

Une liste d’appareils et un total mensuel : voilà les données VPN liées à votre compte que vous pouvez consulter vous-même. Si vous retirez un appareil de cette liste, il perd l’accès au VPN dans les 2 minutes.

## Ce que sait un serveur VPN pendant votre connexion

Pour acheminer le trafic, un serveur en marche garde forcément en mémoire l’adresse actuelle et la clé publique de votre appareil. Nos serveurs sont configurés pour que les journaux système restent uniquement en mémoire, et non sur disque. Quand un serveur est supprimé, une fois sa ville devenue inactive, cette mémoire disparaît.

## Requêtes DNS

Pendant la connexion, votre appareil envoie ses requêtes DNS par le tunnel à Quad9 (9.9.9.9 et 149.112.112.112), un résolveur public indépendant. Quad9 voit les requêtes arriver du serveur dosya, et non de votre adresse. Nous ne traitons ni ne journalisons ces requêtes nous-mêmes.

## Votre compte dosya est distinct

Se connecter à une application VPN est une connexion dosya normale. Comme toute autre session, elle apparaît dans la liste des sessions de votre compte, avec son appareil et sa localisation approximative. Cet enregistrement concerne la connexion au compte, pas ce que vous faites par le VPN. Consultez le [guide des sessions](/account/sessions).

Les paiements d’un forfait ou d’un abonnement VPN sont traités par notre prestataire de paiement, par Apple ou par Google, et sont enregistrés comme des achats.

## Ce que des tiers peuvent encore voir

- **Votre fournisseur d’accès à Internet** voit que vous envoyez du trafic chiffré vers un serveur dosya VPN, et en quelle quantité.
- **Les sites web** voient l’adresse du serveur dosya, et peuvent toujours vous identifier grâce à vos comptes, aux cookies ou à l’empreinte du navigateur.
- **L’entreprise qui héberge nos serveurs** peut voir le trafic qui quitte le serveur vers les sites web, comme avec n’importe quel VPN.

Un VPN améliore la confidentialité sur les réseaux non fiables et masque votre adresse aux sites. Il ne vous rend pas anonyme.

## Guides associés

- [Comment fonctionne dosya VPN](/vpn/how-it-works)
- [Votre quota mensuel de données VPN](/vpn/monthly-data-allowance)
- [Examiner les sessions actives](/account/sessions)
