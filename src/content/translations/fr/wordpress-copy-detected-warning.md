---
{
  "articleId": "hc-wordpress-copy-detected-warning",
  "locale": "fr",
  "revision": 1,
  "title": "Réagissez à un avertissement de copie détectée dans WordPress",
  "summary": "Résolvez l’avertissement de copie WordPress : identifiez le clone, arrêtez les nouvelles sauvegardes et connectez l’installation qui doit continuer.",
  "category": "integrations",
  "articleSlug": "wordpress-copy-detected-warning",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 : apps/api/src/pages/api/wp/sites/[id]/heartbeat.ts, apps/api/src/pages/api/wp/backups/index.ts, apps/wordpress/src/Wp/Connector.php, apps/web/src/pages/integrations/wordpress.tsx, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php. Le comportement en production de « Réagissez à un avertissement de copie détectée dans WordPress » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "avertissement de copie WordPress détectée",
    "détails des sauvegardes WordPress",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "292a0612b7b9bf3f6210f9109ce9189ea92ac26f0dffb307a435c4beaf64c7a9"
}
---
dosya identifie une installation WordPress par une empreinte enregistrée. Si le même identifiant signale une URL de site ou d’accueil différente, le service marque la connexion **Copie détectée, vérifiez le site** pour empêcher un clone d’écrire discrètement dans la chaîne de sauvegarde du site original.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" alt="Quatre vues : relevé de la ligne signalant une copie, distinction entre original et clone, déconnexion de l’identifiant copié et vérification d’un dossier distinct pour le site voulu." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre vues : relevé de la ligne signalant une copie, distinction entre original et clone, déconnexion de l’identifiant copié et vérification d’un dossier distinct pour le site voulu. <a class="workflow-map-full" href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Dans dosya, ouvrez **Intégrations → WordPress** et repérez la ligne **Copie détectée, vérifiez le site**. Notez le nom du site, son URL, son espace de travail et sa dernière sauvegarde avant de modifier l’une ou l’autre installation.
2. Déterminez si le changement d’URL vient d’une migration voulue, d’un clone de préproduction ou d’une copie inattendue de la base de données. Ne laissez pas les deux installations garder la même clé de site enregistrée.
3. Suspendez les sauvegardes planifiées sur la copie qui ne doit pas détenir la connexion. Un site soupçonné d’être un clone peut signaler son état et terminer une sauvegarde en cours, mais l’API refuse tout nouvel enregistrement de sauvegarde.
4. Sur l’installation qui doit continuer, ouvrez **dosya Backup → dosya** et déconnectez l’identifiant copié s’il reste lisible. Les sauvegardes stockées dans dosya sont conservées.
5. Choisissez **Connect again**, autorisez l’espace de travail voulu et laissez le processus créer une nouvelle connexion restreinte. La reconnexion peut créer un dossier de site avec un nouveau suffixe. Elle ne fusionne pas l’ancienne chaîne.
6. Lancez une sauvegarde manuelle depuis l’installation voulue. Vérifiez sa nouvelle ligne de site et son dossier. Décidez ensuite séparément de garder ou de retirer l’ancienne connexion, seulement après avoir confirmé la nouvelle copie.

L’avertissement de copie protège l’identité liée à l’identifiant. Ce n’est pas une preuve de compromission. Gardez les deux URL et les derniers horodatages de réussite si la copie était inattendue.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Illustration de « Réagissez à un avertissement de copie détectée dans WordPress » : présentation du plug-in dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Illustration de « Réagissez à un avertissement de copie détectée dans WordPress » : présentation du plug-in dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Seule l’installation WordPress voulue peut enregistrer de nouvelles sauvegardes avec son nouvel identifiant. Les sauvegardes distantes antérieures restent dans leur dossier original. La nouvelle connexion commence sa propre chaîne sans rattacher discrètement les données du clone à l’ancien enregistrement.

## Guides associés

- [Gérez les sauvegardes WordPress](/integrations/wordpress-backups)
- [Examinez l’état des sauvegardes](/integrations/wordpress-review-backup-status)
