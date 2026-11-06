---
{
  "articleId": "hc-share-recipient-email-verification",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier l’adresse d’un destinataire désigné",
  "summary": "Avec l’adresse invitée, demandez un code à six chiffres et saisissez-le sous 15 minutes, en cinq essais maximum. Résolvez les erreurs sans révéler les destinataires.",
  "category": "sharing",
  "articleSlug": "share-recipient-email-verification",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Comportement vérifié dans les sources locales le 2026-10-14 ; déploiement en production non vérifié. Sources : src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/request-code.ts, apps/api/src/pages/api/share/[token]/verify-code.ts, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/auth.ts.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "vérification e-mail du destinataire du partage",
    "accès du destinataire au lien de partage",
    "aide dosya",
    "partage de fichiers"
  ],
  "sourceRevision": 5,
  "sourceHash": "7e6fb91b394e963b827416aa80191b8e30214574a71901a977905d0bab3434f8"
}
---
Un partage privé exige de prouver l’accès à une boîte e-mail invitée. dosya répond toujours de la même façon à la demande de code : la page ne révèle jamais si l’adresse figure parmi les destinataires.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" alt="Quatre étapes : saisir l’adresse invitée, lire la réponse générique, vérifier le code sous 15 minutes en cinq essais maximum et recevoir l’autorisation de 30 minutes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Utilisez la boîte e-mail invitée et le dernier code à six chiffres, puis laissez Verify recharger le partage restreint avec l’autorisation temporaire du navigateur. <a class="workflow-map-full" href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Face à **This file was shared privately**, saisissez l’adresse e-mail exacte invitée, puis choisissez **Send code**.
2. Lisez la confirmation systématique : **If address was invited, a 6-digit code is on its way. It expires in 15 minutes.** Une adresse non invitée reçoit le même message à l’écran, mais aucun e-mail.
3. Ouvrez le dernier message **Your dosya.dev access code** et vérifiez qu’il décrit l’expéditeur ou l’élément attendu. Demander un autre code remplace tout code encore en attente.
4. Saisissez les six chiffres et choisissez **Verify** sous 15 minutes. Le code tolère cinq essais incorrects ; ensuite, la page en exige un nouveau.
5. Face à **That code has expired. Request a new one.**, choisissez **Use a different email**, ressaisissez l’adresse et redemandez un code. Face à **That code is not correct**, videz le champ et utilisez seulement le dernier message.
6. Après réussite, laissez la page recharger le partage. Le navigateur reçoit une autorisation destinataire de 30 minutes. L’expéditeur voit que l’adresse a été vérifiée, mais les lignes d’ouverture et de téléchargement restent anonymes.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Page du destinataire affichant le contrôle d’accès avant un partage protégé." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Pour un lien privé, le premier contrôle est **This file was shared privately**. Utilisez la boîte e-mail invitée et le code à six chiffres actuel avant toute demande de mot de passe. <a href="/screenshots/password-recipient-2026-10-10.webp">Agrandir la capture</a>.</figcaption></figure>

## Résultat attendu

L’adresse invitée accède au contenu avec une autorisation de navigateur de 30 minutes. Ni la réponse à la demande ni le journal d’accès ne révèlent l’appartenance à la liste des destinataires.

**Les demandes de code sont limitées à cinq par lien et IP en 15 minutes ; les vérifications, à dix requêtes par lien et IP sur cette période.**
**Le code ne sert qu’à cette vérification. Ne l’envoyez jamais à l’expéditeur ni à l’assistance.**

## Guides associés

- [Ouvrir un lien indisponible](/sharing/unavailable-link)
- [Vérifier l’identité du destinataire](/sharing/share-recipient-verification)