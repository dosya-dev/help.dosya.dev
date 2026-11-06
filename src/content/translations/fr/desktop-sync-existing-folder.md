---
{
  "articleId": "hc-desktop-sync-existing-folder",
  "locale": "fr",
  "revision": 1,
  "title": "Synchroniser un dossier local existant en toute sécurité",
  "summary": "Associez un dossier existant sans perte de part et d’autre : choisissez le mode et la règle de conflit, faites une sauvegarde, puis vérifiez les résultats de la première synchronisation.",
  "category": "desktop",
  "articleSlug": "desktop-sync-existing-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-15 : apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/sync/planner.ts, apps/desktop/src/main/sync/first-sync.test.ts, apps/desktop/src/main/sync/system-paths.ts et apps/desktop/src/renderer/pages/SyncPage.tsx. Ce processus de première synchronisation n’a pas été testé en production.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "synchronisation sur ordinateur dossier existant",
    "planification de la synchronisation sur ordinateur",
    "aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "cd9823cfd447ca0867f8f2c017705bb60adbf6febe0aa3c3567fe7d8694c2e67"
}
---
Associer deux dossiers contenant déjà des fichiers revient à les fusionner. dosya ne propose pas de simulation avant de sélectionner **Commencer la synchronisation**. Sauvegardez les données locales irremplaçables et choisissez les règles de suppression et de conflit avant de créer la paire.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" alt="Association en quatre étapes : sauvegarder le dossier local, choisir les deux chemins, sélectionner Protect & Upload ou Full Sync, puis vérifier un fichier connu." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sauvegardez le dossier local, confirmez les deux chemins et le côté qui fait référence, puis vérifiez un résultat connu dans le cloud. <a class="workflow-map-full" href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Ouvrez **Synchronisation** dans l’application de bureau actuelle et connectez-vous à l’espace de travail voulu. Un dossier local ne peut pas chevaucher une autre racine de synchronisation configurée. dosya refuse ce choix et vous demande de supprimer la paire existante ou de choisir un autre dossier.

Pour envoyer le contenu d’un dossier local vers le cloud, privilégiez **Protéger et importer**. Ce mode importe les modifications locales sans jamais supprimer de fichiers du cloud. Utilisez **Synchronisation complète** uniquement si les modifications locales et du cloud, suppressions comprises, doivent se propager dans les deux sens.

## Étapes

1. Copiez le dossier local important vers une sauvegarde distincte, hors de toute racine de synchronisation dosya.
2. Dans **Synchronisation**, sélectionnez **Ajouter un dossier à synchroniser**, choisissez la destination sous **Dossier dans le cloud**, puis le chemin existant sous **Dossier local**.
3. Sélectionnez **Protéger et importer** si le dossier local fait référence. Choisissez **Synchronisation complète** uniquement si les éléments propres au cloud doivent être téléchargés et les suppressions répercutées des deux côtés.
4. Pour **Synchronisation complète**, gardez **Conserver les deux copies** si des fichiers indépendants peuvent avoir le même chemin. Ne sélectionnez **Conserver la dernière modification** qu’après avoir vérifié les horodatages.
5. Vérifiez les exclusions et la taille du dossier, puis sélectionnez **Commencer la synchronisation**. La paire est créée et démarre immédiatement.
6. Examinez **Activité**, **Problèmes**, le dossier local et la destination cloud jusqu’à ce qu’un petit fichier connu ait le chemin et le contenu binaire attendus.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Guide « Synchroniser un dossier local existant en toute sécurité » : choix du mode de synchronisation dosya entre un dossier local et une destination d’espace de travail." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>Illustration du guide « Synchroniser un dossier local existant en toute sécurité » : choix du mode de synchronisation dosya entre un dossier local et une destination dans l’espace de travail. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

À la première synchronisation complète, un fichier uniquement local est importé et un fichier présent uniquement dans le cloud est téléchargé. Si des fichiers distincts occupent le même chemin des deux côtés, **Conserver les deux copies** renomme automatiquement la version locale en copie en conflit, datée et nommée d’après l’appareil, puis l’importe. Le cycle suivant rétablit la version cloud au chemin initial. dosya consigne un avis indiquant que les deux versions ont été conservées. **Conserver la dernière modification** compare plutôt l’heure de mise à jour dans le cloud à l’heure de modification locale et transfère la version la plus récente.

## Résultat attendu

La paire apparaît dans **Synchronisation** et le fichier témoin atteint la destination attendue. Au rapprochement initial, le contenu présent uniquement dans le cloud n’est pas pris pour une suppression. **Conserver les deux copies** conserve deux fichiers aux noms distincts, sans éliminer de version.

Si dosya indique que le dossier est inclus dans un autre dossier synchronisé, le contient ou lui est identique, supprimez la paire en conflit ou choisissez un chemin local sans chevauchement. Supprimer une paire arrête la synchronisation sans supprimer les fichiers d’un côté ni de l’autre.

## Guides associés

- [Modes de synchronisation](/desktop/sync-modes)
- [Configurer un dossier de synchronisation](/desktop/sync-folder)
