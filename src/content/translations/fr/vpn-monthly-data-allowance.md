---
{
  "articleId": "hc-vpn-fair-use",
  "locale": "fr",
  "revision": 1,
  "title": "Votre quota mensuel de données VPN",
  "summary": "Suivez votre consommation dosya VPN du mois, voyez ce qui compte dans le quota d’utilisation raisonnable de 500 Go et ce qui se passe si vous l’atteignez.",
  "category": "vpn",
  "articleSlug": "monthly-data-allowance",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-11-27, d’après apps/api/src/lib/vpn/entitlement.ts, apps/api/src/lib/vpn/usage.ts, apps/api/src/lib/constants.ts, apps/api/migrations/0518_vpn.sql, apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw et apps/web/src/i18n/messages/en.json. La limite n’a pas été atteinte sur un compte de test pour ce guide.",
  "related": [
    "hc-vpn-privacy",
    "hc-vpn-plans",
    "hc-vpn-connect"
  ],
  "keywords": [
    "limite de données VPN",
    "utilisation raisonnable",
    "500 Go",
    "consommation VPN",
    "This month (consommation du mois)"
  ],
  "sourceRevision": 1,
  "sourceHash": "376aa2ba7bd0725e6317de1666575bf726e7fb714d035ab9bc14604a5c2b12a8"
}
---
dosya VPN inclut 500 Go de trafic par mois civil, dans le cadre d’une utilisation raisonnable. La plupart des gens n’en utilisent qu’une petite partie. Ce quota existe pour que quelques connexions très gourmandes ne ralentissent pas les serveurs partagés pour tous les autres.

## Étapes : vérifier votre consommation

- **Dans une application :** l’écran d’accueil affiche une carte ou une ligne **This month**, comme **12.4 / 500 GB** (12,4 Go sur 500).
- **Sur le web :** ouvrez **VPN** dans l’application web. La carte **This month** indique la quantité utilisée et la date de remise à zéro.

Ce chiffre peut avoir quelques minutes de retard, car les serveurs transmettent les totaux à intervalles réguliers.

## Résultat attendu

Vous voyez un seul chiffre pour tout le compte. Sur le web, la carte indique aussi la date à laquelle il revient à zéro.

## Ce qui est compté

- Les deux sens comptent : ce que vous téléchargez et ce que vous envoyez par le VPN.
- Tous les appareils de votre compte s’additionnent en un seul total.
- Les appareils situés derrière un routeur qui utilise votre profil comptent aussi.
- Le trafic échangé quand le VPN est désactivé ne compte pas.

À titre indicatif, une heure de vidéo HD représente environ 3 Go et une heure de vidéo 4K environ 7 Go. La navigation, les e-mails et la messagerie consomment beaucoup moins.

## Quand le compteur repart à zéro

La consommation revient à zéro au début du 1er de chaque mois, en UTC. Selon votre fuseau horaire, cela peut correspondre au soir du dernier jour du mois ou au matin du 1er.

Les données non utilisées ne sont pas reportées au mois suivant.

## Si vous atteignez le quota

Le VPN s’arrête jusqu’à la fin du mois et l’application affiche :

> « You've used this month's fair-use allowance. The VPN is back on the 1st. »

Un appareil connecté à ce moment-là est déconnecté en quelques minutes. Votre compte, vos fichiers, votre forfait et vos appareils ne sont pas touchés, et rien n’est facturé en plus. Le VPN fonctionne de nouveau automatiquement après la remise à zéro.

Il n’est pas possible d’acheter davantage de données VPN pour le mois en cours. Si votre activité exige régulièrement plus que le quota, [contactez l’assistance](/troubleshooting/contact-support) et expliquez-nous l’usage que vous en faites.

## Réduire votre consommation

- Déconnectez le VPN pour les gros téléchargements qui n’en ont pas besoin, comme les mises à jour de jeux.
- Baissez la qualité vidéo des applications de streaming.
- Repérez les applications de sauvegarde ou de synchronisation qui envoient des données en arrière-plan pendant votre connexion.
- Retirez les appareils VPN que vous ne reconnaissez plus. Voir [Ajouter, consulter et retirer des appareils VPN](/vpn/manage-devices).

## Ce que nous ne comptons pas

Nous conservons un seul total par compte et par mois. Nous n’enregistrons pas vers quels sites ou services les données sont allées, et nous ne les ventilons pas par application. La liste complète figure dans [Ce que dosya VPN enregistre à votre sujet](/vpn/what-we-record).

## Guides associés

- [Ce que dosya VPN enregistre à votre sujet](/vpn/what-we-record)
- [Qui peut utiliser dosya VPN et comment l’obtenir](/vpn/plans-and-subscriptions)
- [Connecter et déconnecter dosya VPN](/vpn/connect-and-disconnect)
