---
{
  "articleId": "hc-share-change-expiry",
  "locale": "fr",
  "revision": 1,
  "title": "Prolonger ou raccourcir l’expiration d’un lien de partage",
  "summary": "Modifiez dans l’application mobile l’échéance d’un lien actif ou expiré non révoqué, en gardant son URL et en respectant les plafonds de l’espace de travail et du forfait gratuit.",
  "category": "sharing",
  "articleSlug": "share-change-expiry",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Code source vérifié localement le 2026-10-14 dans apps/mobile/app/shares/[id].tsx, apps/mobile/src/share/EditShareSheet.tsx, apps/mobile/src/share/expiry.ts, apps/api/src/pages/api/shares/[id].ts, apps/api/src/lib/share/update.ts et apps/api/src/lib/share/apply-update.ts. Production : aucun lien modifié.",
  "related": [
    "hc-create-link",
    "hc-password-link"
  ],
  "keywords": [
    "modifier expiration partage",
    "expiration lien de partage",
    "prolonger partage fichier",
    "partage de fichiers"
  ],
  "sourceRevision": 5,
  "sourceHash": "9468b51c4908d81891851b2f47ac276d9934008ebee22bfea1a16af8c93125e1"
}
---
L’application native dosya peut modifier tout lien non révoqué, même expiré. Enregistrer une autre expiration garde le jeton et l’URL déjà envoyée, puis applique aussitôt la nouvelle échéance. La page web Partagé affiche l’expiration, mais ne propose pas ce panneau de modification.

<figure class="help-screenshot"><a href="/screenshots/share-change-expiry-help-workflow-2026-10-14.webp"><img src="/screenshots/share-change-expiry-help-workflow-2026-10-14.webp" alt="Processus mobile de modification d’expiration, de Modifier à une nouvelle échéance puis Enregistrer." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Modifiez la durée du lien existant pour que toutes les copies déjà envoyées de l’URL suivent l’échéance enregistrée. <a href="/screenshots/share-change-expiry-help-workflow-2026-10-14.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Qui peut modifier le lien

Ouvrez **Partagé**, choisissez **Par moi** et le lien dans l’application iPhone ou Android. Le créateur doit disposer du droit **Voir ses propres liens partagés** ; **Voir tous les liens partagés** permet à un membre autorisé de modifier le lien d’un autre. La cible doit rester dans son périmètre d’espace de travail. Un lien révoqué n’a pas d’action **Modifier** et répond **This link has been revoked and can no longer be changed** si un ancien client soumet encore la requête.

Les choix sont **1 heure**, **24 heures**, **7 jours**, **30 jours**, **90 jours**, **Choisir la date** et **Jamais**. Une date personnalisée doit se situer entre une minute et 3 650 jours après l’enregistrement. Le maximum de l’espace de travail réduit silencieusement tout choix supérieur, même **Jamais**. Pour un créateur au forfait gratuit, la nouvelle échéance est aussi plafonnée à sept jours après modification.

## Étapes

1. Dans l’application mobile, ouvrez **Partagé** et le lien à modifier.
2. Vérifiez le nom du fichier et la valeur **Expire** actuelle dans ses détails.
3. Touchez **Modifier**, puis utilisez le sélecteur **Expire** dans **Modifier ce lien**.
4. Choisissez la durée voulue. Pour une date exacte, choisissez **Choisir la date**, sélectionnez-la au calendrier et vérifiez la ligne **Valable jusqu’au ...**.
5. Examinez les avertissements liés aux autres contrôles modifiés. L’expiration seule ne retire pas le mot de passe et ne change ni destinataires ni lecture seule.
6. Touchez **Enregistrer**. La réussite affiche **Lien mis à jour** et ferme le panneau.
7. Rouvrez les détails et lisez l’échéance obtenue. Fiez-vous à cette valeur, sans supposer que **Jamais** ou une date lointaine échappe aux plafonds du forfait ou de l’espace de travail.

<figure class="help-screenshot"><a href="/screenshots/share-links-overview-2026-10-13.webp"><img src="/screenshots/share-links-overview-2026-10-13.webp" alt="Vue des liens avec colonnes d’état et d’expiration pour trouver un lien non révoqué avant modification mobile." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La vue distingue liens actifs, proches de l’expiration, expirés et révoqués ; les liens expirés restent modifiables, mais la révocation est définitive. <a href="/screenshots/share-links-overview-2026-10-13.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Ce que voient les destinataires

Prolonger un lien actif laisse la même adresse fonctionner plus longtemps. Repousser l’échéance d’un lien expiré non révoqué à une date future réactive la même URL sans remplacement. Raccourcir l’échéance peut fermer l’accès à tous dès que la nouvelle échéance est dépassée. **Jamais** retire la date seulement si l’espace de travail et le forfait le permettent. La modification ne renvoie aucun e-mail et n’avertit pas les destinataires externes : communiquez vous-même tout changement important.

Si le calendrier reste incomplet, l’application affiche **Choisissez une date d’expiration pour le lien.** Une date passée ou trop proche produit **Expiry must be at least a minute in the future** ; une date trop lointaine renvoie **Expiry cannot be more than 3650 days from now**. **Aucune modification pour le moment.** signifie que la commande **Enregistrer** reste désactivée.

## Résultat attendu

Les détails donnent l’expiration finale stockée ; toutes les copies existantes de l’URL suivent cette échéance. L’adresse reste identique et aucun lien n’est créé.

## Guides associés

- [Créer un lien de partage](/sharing/create-link)
- [Ajouter un mot de passe](/sharing/password-link)