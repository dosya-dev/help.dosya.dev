---
{
  "articleId": "hc-upload-estimate-storage",
  "locale": "fr",
  "revision": 1,
  "title": "Estimez le stockage avant une grosse importation",
  "summary": "Additionnez les octets source, comparez-les au stockage libre et tenez compte des versions, de la corbeille, des importations simultanées et des plafonds de l’espace de travail.",
  "category": "uploading",
  "articleSlug": "upload-estimate-storage",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-15. Le comportement en production n’a pas été testé pour cette révision. Vérification dans : apps/web/src/components/layout/dashboard-sidebar.tsx, apps/web/src/lib/upload-limits.ts, apps/api/src/pages/api/workspaces/[id]/upload-limits.ts, apps/api/src/lib/quota.ts, apps/api/src/lib/upload/measured-quota.ts.",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "estimer le stockage avant importation",
    "préparation et test d’importation",
    "aide dosya",
    "importation de fichiers"
  ],
  "sourceRevision": 5,
  "sourceHash": "2f70b8a3502aed4652dc16cc742c8cc497f5a1af08eee15f77ad93c82705986b"
}
---
Le sélecteur d’espace de travail indique le stockage **libre sur** le total. La barre latérale indique **Stockage**, utilisé et total. Le contrôle avant importation lit aussi l’indication `storage_remaining_bytes`, fondée sur un quota en cache pendant 60 secondes. Elle avertit sans garantir qu’un lot simultané tiendra.

Le contrôle serveur faisant autorité tient compte des droits de stockage totaux du propriétaire sur tous ses espaces de travail et de tout plafond inférieur propre à l’espace. Les fichiers dans la corbeille occupent du stockage jusqu’à suppression définitive. Une importation de même nom peut ajouter une version conservée au lieu de remplacer les octets existants.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-estimate-storage-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" alt="Estimation en quatre étapes : total des octets source, espace libre, marge pour les données actives et règle de stockage par membre commune à l’espace de travail." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Additionnez les tailles des sources, vérifiez l’espace de travail cible et gardez une marge. Un refus lié au stockage par membre correspond à un paramètre unique de l’espace de travail appliqué aux membres. <a class="workflow-map-full" href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Dans le système d’exploitation, sélectionnez les fichiers source et notez leur taille totale en octets. Comptez chaque fichier des dossiers, pas seulement l’entrée du dossier.
2. Ouvrez le sélecteur d’espace de travail dosya et lisez la valeur **libres sur** de l’espace cible. Vérifiez le nom de l’espace avant toute soustraction.
3. Vérifiez l’affichage utilisé/total de **Stockage** dans la barre latérale. Examinez un écart dû à un transfert actif, à un autre espace utilisant les droits du propriétaire ou à un plafond de l’espace.
4. Gardez une marge pour les importations d’autres onglets ou appareils et les éléments de même nom qui créeront des versions. La corbeille reste comptée jusqu’à suppression définitive.
5. Ouvrez **Importations**, réglez le **Dossier** final et ajoutez un petit élément représentatif. Si un lot ultérieur dépasse l’indication actuelle, dosya avertit **Tout ne tiendra peut-être pas** et indique le dépassement approximatif.
6. Laissez l’échantillon atteindre **Terminé**, actualisez le stockage affiché, puis ajoutez les autres sources. Suivez chaque ligne pendant que le serveur revérifie les octets mesurés.

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="Vue Fichiers de dosya avec jauge de stockage utilisé/total dans la barre latérale et bouton Importer mis en évidence." width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption>La barre latérale de Fichiers affiche le stockage utilisé par l’espace de travail avant que l’action <strong>Importer</strong> mise en évidence ne lance un transfert. <a href="/screenshots/files-upload-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le total source prévu est inférieur à l’espace libre actuellement affiché, avec assez de marge pour les changements simultanés. L’importation de l’élément de test se termine dans le dossier voulu avant le lancement du gros lot.

Un refus serveur commençant par **You've used ... across all your workspaces** indique que les droits globaux du compte propriétaire limitent le stockage. Videz la corbeille ou passez à un forfait supérieur. **This workspace has a N GB storage limit and this doesn't fit** indique un plafond d’espace inférieur. Videz sa corbeille ou demandez à un propriétaire/admin de le relever. Un refus lié au stockage par membre indique **You've reached your N GB per-member storage limit**. C’est un seul paramètre **Stockage par membre** de l’espace de travail, appliqué uniformément aux membres. Demandez à un propriétaire ou admin de le relever.

## Guides associés

- [Importez des fichiers et dossiers dans dosya](/uploading/files-and-folders)
- [Suivez chaque état des transferts sensibles au stockage](/uploading/progress-and-states)
