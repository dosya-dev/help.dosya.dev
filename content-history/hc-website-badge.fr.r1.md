---
{
  "articleId": "hc-website-badge",
  "locale": "fr",
  "revision": 1,
  "title": "Ajouter le badge Backed up with dosya.dev à votre site web",
  "summary": "Choisissez un badge clair, sombre ou automatique dans Intégrations, copiez le code HTML et collez-le dans le pied de page d’un site WordPress, Squarespace, Wix, Webflow, Shopify ou HTML simple.",
  "category": "integrations",
  "articleSlug": "website-badge",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Vérification locale dans le code source le 18/12/2026, d’après apps/web/src/pages/integrations/badge.tsx, apps/web/src/lib/integrations.ts (badgeSnippet, BADGE_FILES, BADGE_SIZE), apps/web/src/components/layout/dashboard-sidebar.tsx et apps/web/src/i18n/messages/en.json. Les étapes propres à chaque créateur de site viennent du texte de la page et n’ont pas été refaites dans chacun d’eux.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups",
    "hc-rclone-copy",
    "hc-s3-connect"
  ],
  "keywords": [
    "badge de site web",
    "badge sauvegardé avec dosya",
    "badge de sauvegarde en pied de page",
    "code HTML du badge dosya",
    "ajouter un badge au pied de page WordPress",
    "badge de confiance sauvegarde",
    "intégrer le badge dosya"
  ],
  "sourceRevision": 1,
  "sourceHash": "10250519dc2e244d5b8596434c2f7f9c52fbcb94b6256935271ea2e3d50f18bd"
}
---
Le badge de site web est une petite image « Backed up with dosya.dev » que vous pouvez placer dans le pied de page de votre site. Il indique aux visiteurs que les sauvegardes du site sont conservées sur dosya. Il est réservé aux sites dont les sauvegardes sont réellement stockées chez nous, que ce soit avec l’extension WordPress, rclone, S3 ou un autre outil.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-light-href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/website-badge-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/website-badge-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/website-badge-help-workflow-2026-12-18.webp" alt="Quatre volets : ouvrir Badge de site web dans Intégrations, choisir un style, copier le code et voir le badge dans le pied de page d’un site." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>L’image est chargée depuis dosya.dev : un badge collé reste à jour sans aucune intervention de votre part. <a class="workflow-map-full" href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-light-href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/website-badge-help-workflow-2026-12-18-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Les sauvegardes de votre site doivent déjà être envoyées vers dosya. Si ce n’est pas le cas, configurez-les d’abord. Pour WordPress, consultez [Connectez un site WordPress](/integrations/wordpress-connect).

Vous devez pouvoir ajouter un extrait de code HTML à votre pied de page. La plupart des créateurs de sites proposent pour cela un bloc de code ou d’intégration.

## Choisir un style

La page propose trois styles. L’aperçu montre l’apparence du badge sur une page claire et sur une page sombre.

- **Auto :** suit le réglage clair ou sombre de votre visiteur. Choisissez-le si votre site propose les deux modes.
- **Clair :** pour les pieds de page clairs.
- **Sombre :** pour les pieds de page sombres.

Le badge mesure 213 pixels sur 32 et renvoie vers dosya.dev. Ne modifiez pas ses couleurs et ne le redessinez pas.

## Étapes

1. Dans l’application web dosya, ouvrez **Intégrations** dans la barre latérale et sélectionnez la carte **Badge de site web**.
2. Sous **Choisir un style**, choisissez **Auto**, **Clair** ou **Sombre**, et vérifiez les deux aperçus.
3. Sous **Copier le code**, copiez l’intégralité de l’extrait HTML.
4. Sous **Ajouter à votre site**, sélectionnez l’onglet de votre créateur de site : WordPress, Squarespace, Wix, Webflow, Shopify ou **Site HTML**.
5. Suivez les trois courtes instructions de cet onglet pour coller le code dans votre pied de page, puis enregistrez ou publiez.
6. Ouvrez votre site en ligne, repérez le badge dans le pied de page et cliquez dessus pour confirmer qu’il ouvre dosya.dev.

## Notes par créateur de site

- **WordPress :** avec un thème de blocs, utilisez la partie de modèle Pied de page avec un bloc HTML personnalisé. Avec un thème classique, utilisez un widget HTML personnalisé dans une zone du pied de page.
- **Squarespace :** ajoutez un bloc Code au pied de page et désactivez son option Display Source après avoir collé le code.
- **Wix :** après avoir collé le code, faites glisser le cadre intégré dans le pied de page et réglez sa taille sur 213 × 32.
- **Site HTML :** collez le code à l’intérieur du pied de page, juste avant la balise de fermeture du pied de page, puis importez ou déployez la modification.

Si le badge ne s’affiche pas, vérifiez que l’extrait a été collé en entier, y compris les balises de lien ouvrante et fermante. Si votre site bloque les images provenant d’autres domaines, autorisez les images de dosya.dev.

## Résultat attendu

Le badge figure dans le pied de page de votre site, dans le style choisi, et un clic dessus ouvre dosya.dev dans le navigateur.

## Guides associés

- [Connectez un site WordPress](/integrations/wordpress-connect)
- [Gérez les sauvegardes WordPress](/integrations/wordpress-backups)
- [Copiez des fichiers avec rclone via WebDAV](/integrations/rclone)
- [Connecter un client compatible S3](/integrations/s3-connect)
