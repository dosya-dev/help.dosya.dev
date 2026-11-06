---
{
  "articleId": "hc-share-recipient-password",
  "locale": "fr",
  "revision": 1,
  "title": "Saisir le mot de passe d’un lien de partage en sécurité",
  "summary": "Saisissez le mot de passe transmis, gérez erreurs réseau et blocages, puis comprenez l’autorisation de 30 minutes du navigateur et la confidentialité du verrouillage complet.",
  "category": "sharing",
  "articleSlug": "share-recipient-password",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Comportement vérifié dans les sources locales le 2026-10-14 ; déploiement en production non vérifié. Sources : src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/unlock.ts, apps/api/src/lib/unlock-throttle.ts, apps/api/src/lib/auth.ts, apps/api/src/lib/share/apply-update.ts. Correction ciblée vérifiée le 2026-10-23 dans src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/share/[token]/unlock.ts et apps/api/src/lib/share/apply-update.ts. Diffusion ZIP des lots et reprise après erreur réseau alignées : une réponse absente ne prouve pas que la requête n’a pas été traitée, et changer le mot de passe ne réinitialise pas la limite indépendante par jeton et IP. La date de revue complète et les captures gardent leur portée initiale. Aucune action destinataire en production.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "mot de passe du destinataire du partage",
    "accès du destinataire au lien de partage",
    "aide dosya",
    "partage de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "763f66b10734627a22a5f10f4ac22999261f79c29fb50a3e906e7a6fd663b77e"
}
---
L’accès par mot de passe est distinct du compte dosya. La page retire les espaces autour du secret, limite les essais et autorise le navigateur actuel pendant 30 minutes après un déverrouillage réussi.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-password-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-password-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" alt="Quatre étapes : vérifier le contrôle de mot de passe, obtenir le secret séparément, éviter le blocage après cinq essais et vérifier la session déverrouillée de 30 minutes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Saisissez le mot de passe transmis séparément sans multiplier les essais, puis vérifiez le contenu prévu pendant l’autorisation signée du navigateur. <a class="workflow-map-full" href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-password-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Face à **This file is password protected** ou **This file is fully locked**, vérifiez que la marque correspond à l’expéditeur. Le verrouillage complet masque volontairement les détails avant déverrouillage.
2. Obtenez le mot de passe par le canal distinct convenu. Collez-le dans **Password**. La page retire les espaces au début et à la fin.
3. Choisissez **Unlock** une seule fois. Un secret incorrect affiche **Incorrect password** ou, à défaut, **That password is not correct.** **Could not reach the server. Try again.** signifie que la réponse n’a pu être achevée ou lue : le serveur peut néanmoins avoir traité l’essai. Vérifiez la connexion avant une seule nouvelle tentative ultérieure.
4. Ne devinez pas le secret. dosya permet cinq essais par jeton et IP en 15 minutes. Cinq échecs consécutifs bloquent aussi le lien lui-même pendant 15 minutes.
5. Face à **Too many attempts, try again later.**, attendez la fin du blocage ou demandez à l’expéditeur de changer le mot de passe sur mobile. Cela efface le blocage de déverrouillage enregistré pour le lien, mais ne réinitialise pas la limite distincte par jeton et IP.
6. Après réussite, vérifiez le contenu attendu. dosya conserve un cookie signé de 30 minutes : les actualisations sautent le contrôle jusqu’à son expiration. Dans une nouvelle fenêtre privée, vous devez déverrouiller à nouveau.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Contrôle de mot de passe avant révélation du partage protégé." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Saisissez ici le mot de passe transmis séparément. Un lien sous verrouillage complet ne révèle volontairement aucune métadonnée de fichier auparavant. <a href="/screenshots/password-recipient-2026-10-10.webp">Agrandir la capture</a>.</figcaption></figure>

## Résultat attendu

Le bon mot de passe révèle le partage prévu et autorise temporairement ce seul navigateur. Des échecs répétés entraînent un blocage explicite de 15 minutes.

**Un lien restreint et protégé par mot de passe exige de vérifier l’adresse e-mail avant ce contrôle.**
**N’incluez jamais le mot de passe dans un signalement de problème ni dans le même message que l’URL.**

## Guides associés

- [Ouvrir un lien indisponible](/sharing/unavailable-link)
- [Vérifier l’identité du destinataire](/sharing/share-recipient-verification)