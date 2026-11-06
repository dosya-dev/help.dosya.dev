---
{
  "articleId": "hc-mobile-backup-history",
  "locale": "fr",
  "revision": 1,
  "title": "Consulter l’historique de sauvegarde mobile",
  "summary": "Lisez Activité de Sauvegarde, propre à l’appareil : éléments sauvegardés, déjà sauvegardés, échecs et rien de nouveau. Comprenez la conservation et la déconnexion.",
  "category": "files",
  "articleSlug": "mobile-backup-history",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/mobile/src/backup/history.ts, apps/mobile/src/backup/ui/ActivityFeed.tsx, apps/mobile/src/backup/orchestrator.ts et apps/mobile/app/(tabs)/backup.tsx. Comportement en production non testé ; révision en attente de publication.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "historique de sauvegarde mobile",
    "état et widgets de sauvegarde mobile",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "a2f06799bb6da3ddd18ad2f94a64fe420446422b3d53e8c4a31a8cc73116536e"
}
---
**Activité** mobile résume les sauvegardes récentes sur cet appareil. Trouvez-y un cycle, puis vérifiez les fichiers importants dans **Fichiers** côté cloud : la ligne n’est pas un reçu attestant chaque octet.

<figure class="help-screenshot"><a href="/screenshots/mobile-backup-history-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-backup-history-help-workflow-2026-10-14.webp" alt="Processus sombre en quatre étapes : Activité de sauvegarde mobile, décomptes récents, vérification du résultat et actualisation." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Les cartes décrivent les étapes : ouvrez la sauvegarde mobile, examinez le dernier cycle, comparez les éléments transférés, ignorés et en échec, puis rouvrez Activité. <a href="/screenshots/mobile-backup-history-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Contenu d’une ligne d’historique**

Chaque entrée commence par l’heure formatée et le nom de l’espace de travail. La seconde ligne commence par **_N_ sauvegardés**, puis ajoute **_N_ déjà sauvegardés** et **_N_ échecs** si ces décomptes ne sont pas nuls. Avec les trois à zéro, elle indique **Rien de nouveau**. Le décompte des exclusions de taille est stocké, mais non affiché ici.

## Étapes

1. Ouvrez **Sauvegarde**, puis descendez à **Activité**. Pendant un cycle, l’écran peut montrer **Analyse de votre photothèque…**, les pourcentages d’importation, le nombre en file et au plus cinq erreurs, puis **Encore _N_ éléments en échec.**
2. Trouvez la ligne la plus récente du bon espace de travail. L’historique va du plus récent au plus ancien, par pages de six cycles.
3. Comparez les décomptes à l’état actuel et à **Éléments en échec**. Un cycle peut signaler des échecs. Les éléments trop gros restent une catégorie distincte de limite de taille.
4. Ouvrez **Fichiers** et vérifiez plusieurs fichiers cloud attendus : dossier de destination, taille et contenu lisible.
5. Si **Aucune sauvegarde pour le moment.** apparaît, vérifiez qu’un cycle a réellement travaillé. Une exécution manuelle sans travail peut changer Dernière sauvegarde sans ajouter d’historique vide.


**Conservation et confidentialité**

La table SQLite locale conserve les 100 derniers cycles et supprime les plus anciens. Le flux reste sur l’appareil, sans synchronisation comme historique du compte. Se déconnecter vide toute la table : ses lignes ne sont pas délimitées pour être réutilisées sans risque par un autre compte sur la même installation.

Le retrait d’une ligne par conservation ou déconnexion ne supprime pas les fichiers cloud importés. Inversement, son décompte ne prouve pas qu’aucun renommage, déplacement, verrouillage ou suppression n’a modifié le fichier depuis.

## Résultat attendu

Activité décrit le cycle récent avec des décomptes locaux. La pagination montre les anciens cycles conservés. Fichiers côté cloud confirme séparément les résultats importants.

## Guides associés

- [Suivre la sauvegarde mobile](/files/mobile-backup-progress)
- [Corriger la sauvegarde en arrière-plan en pause](/troubleshooting/mobile-background-backup)
