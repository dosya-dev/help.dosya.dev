---
{
  "articleId": "hc-mobile-biometric-lock",
  "locale": "fr",
  "revision": 1,
  "title": "Activer le verrouillage biométrique de l’application",
  "summary": "Protégez l’application mobile connectée avec la biométrie déjà configurée, testez le verrouillage après un passage en arrière-plan et retrouvez l’accès sans risque si la biométrie devient indisponible.",
  "category": "account",
  "articleSlug": "mobile-biometric-lock",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié le 2026-10-14 à partir des sources locales apps/mobile/app/security.tsx, apps/mobile/src/auth/biometric.ts, apps/mobile/src/auth/BiometricGate.tsx, apps/mobile/src/auth/purge.ts et de leurs tests Jest ciblés. La demande biométrique et la solution de repli du système n’ont pas été testées sur un appareil physique ni sur un service en production.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "verrouillage biométrique dosya",
    "application de stockage cloud Face ID",
    "verrouillage d’application par empreinte Android",
    "sécurité du compte sur mobile",
    "déverrouiller dosya"
  ],
  "sourceRevision": 6,
  "sourceHash": "1674ebc8d5784b7d71cb6711bf51fa759eca64c013bd17160c64d4f2cc5bda22"
}
---
**Déverrouiller avec la biométrie** protège l’interface dosya connectée sur un seul téléphone. Cette option utilise la biométrie déjà enregistrée dans le système. Elle ne remplace pas le mot de passe du compte, n’active pas l’authentification à deux facteurs, ne change pas le chiffrement des fichiers dans le cloud et ne révoque aucune session.

Ce réglage est accessible à tout compte connecté, quels que soient le forfait et le rôle dans l’espace de travail. dosya masque toute la section **Verrouillage de l’application** si l’appareil ne signale aucun matériel biométrique ou aucune biométrie enregistrée.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14.webp" alt="Processus de verrouillage biométrique, du réglage Security au test après passage en arrière-plan." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Activez le réglage local, passez dosya en arrière-plan, puis revenez dans l’application pour vérifier le verrouillage réel. <a class="workflow-map-full" href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Configurez Face ID, Touch ID ou une biométrie Android compatible dans les paramètres de sécurité du téléphone.
- Connectez-vous au compte dosya que vous souhaitez protéger lorsque l’application est ouverte.
- Mémorisez le mot de passe du compte dosya et gardez vos moyens de récupération 2FA accessibles. Le verrouillage ne permet pas de récupérer le compte.
- Terminez ou suspendez vos opérations sensibles sur les fichiers avant le test pour qu’une demande biométrique annulée n’interrompe pas une action pendant la vérification.

## Étapes

1. Dans dosya, ouvrez **Paramètres**.
2. Sélectionnez **Sécurité**, avec la description **Mot de passe, 2FA et déverrouillage biométrique**. L’écran de destination s’intitule **Mot de passe et 2FA**.
3. Sous **Verrouillage de l’application**, activez **Déverrouiller avec la biométrie**. Le réglage est enregistré immédiatement. La version actuelle ne demande alors aucune confirmation d’enregistrement biométrique.
4. Ouvrez une autre application pour passer dosya en arrière-plan. Le seul affichage de la fenêtre biométrique du système crée un état inactif, sans véritable passage en arrière-plan. dosya ne redemande donc pas l’authentification en boucle après un déverrouillage réussi.
5. Revenez dans dosya. Le système affiche la demande **Déverrouiller dosya.dev**.
6. Authentifiez-vous avec la biométrie enregistrée. En cas d’annulation ou d’échec, dosya affiche **Verrouillé** et un bouton **Déverrouiller**. Touchez-le pour réessayer.
7. Rouvrez **Paramètres → Sécurité** et vérifiez que **Déverrouiller avec la biométrie** reste activé après un redémarrage normal de l’application.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Vue du profil dosya pour vérifier quel compte connecté est protégé par le verrouillage local de l’application." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Vérifiez l’identité du profil avant de tester le verrouillage local sur un téléphone partagé. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Après un véritable passage en arrière-plan, dosya lance l’authentification locale avant d’afficher les onglets du compte connecté. Si elle réussit, l’application s’ouvre aussitôt. En cas d’annulation ou d’échec, l’écran **Verrouillé** reste affiché et propose à nouveau l’action **Déverrouiller**.

## Conséquences pour l’appareil et le compte

- Le réglage est conservé dans le stockage sécurisé de l’appareil, pour cette installation. La déconnexion explicite et le nettoyage lors d’un changement de compte le conservent volontairement. Le prochain compte connecté sur ce téléphone est donc aussi protégé.
- Si le matériel biométrique devient indisponible ou si toutes les biométries enregistrées sont supprimées, dosya laisse l’accès ouvert plutôt que de vous bloquer. Enregistrez à nouveau une biométrie dans le système, puis revenez au réglage.
- L’application n’envoie aucun modèle biométrique à dosya. Le module Expo d’authentification locale indique seulement si la vérification du système a réussi.
- Le verrouillage s’applique lorsque vous revenez dans l’application après un passage en arrière-plan et au démarrage. Il est indépendant du jeton d’accès valable une heure et de la session mobile renouvelable de 60 jours.
- Désactiver le réglage supprime la préférence locale. L’effet est immédiat et ne nécessite aucune autorisation dans l’espace de travail.

## Dépannage

**La section Verrouillage de l’application est absente.** Elle ne s’affiche que si le système signale un matériel compatible et une biométrie enregistrée. Configurez-en une dans les paramètres de sécurité du système, puis rouvrez **Mot de passe et 2FA**.

**Aucune demande à l’activation.** C’est normal. Passez dosya en arrière-plan, puis rouvrez l’application pour tester le verrouillage.

**L’écran reste sur Verrouillé.** Touchez **Déverrouiller** et authentifiez-vous dans la fenêtre du système. Si l’identité enregistrée ne fonctionne plus, fermez dosya, corrigez ou supprimez cet enregistrement dans les paramètres système, puis rouvrez l’application. Sans biométrie utilisable, dosya s’ouvre sans verrouillage et vous laisse revenir au réglage.

**Le changement de compte n’a pas désactivé l’option.** Le verrouillage s’applique volontairement au téléphone. Désactivez **Déverrouiller avec la biométrie** dans la nouvelle session si cela ne convient pas au nouvel utilisateur.

## Guides associés

- [Se connecter à dosya sur mobile](/account/mobile-sign-in)
- [Consulter et révoquer les sessions](/account/sessions)
- [Changer de compte dans l’application mobile](/account/mobile-switch-account)
