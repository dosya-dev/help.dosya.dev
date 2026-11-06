---
{
  "articleId": "hc-wordpress-full-vs-incremental",
  "locale": "fr",
  "revision": 1,
  "title": "Distinguez sauvegardes WordPress complètes et incrémentales",
  "summary": "Distinguez les sauvegardes WordPress complètes et incrémentales, comprenez leurs dépendances et pourquoi une exécution valide peut redevenir complète.",
  "category": "integrations",
  "articleSlug": "wordpress-full-vs-incremental",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/wordpress/src/Jobs/BackupJob.php, apps/wordpress/src/Remote/RemoteStore.php, apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Wp/Admin/ListPayload.php, apps/api/src/pages/api/wp/backups/[id]/complete.ts. Le comportement en production du guide « Distinguez sauvegardes WordPress complètes et incrémentales » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "wordpress sauvegarde complète incrémentale",
    "détails sauvegarde WordPress",
    "aide dosya",
    "intégration stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "f47366e7dee2ad56cf70fd703578bfe1d58cda4b37f4778380693bb9fbc3fb70"
}
---
Une sauvegarde complète écrit tout le contenu sélectionné de la base et des fichiers. Une sauvegarde incrémentale peut réutiliser les entrées inchangées des volumes antérieurs et n’écrit que les données modifiées. Elle dépend donc des sauvegardes référencées.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" alt="Quatre volets : comparez les sauvegardes terminées, distinguez les nouveaux octets de la taille à restaurer, gardez la chaîne référencée et lisez le refus de suppression lié aux dépendances." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre volets comparent les sauvegardes terminées, distinguent les nouveaux octets de la taille à restaurer, montrent comment conserver la chaîne référencée et expliquent le refus de suppression lié aux sauvegardes dépendantes. <a class="workflow-map-full" href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Étapes

1. Ouvrez **dosya Backup → Backups** et comparez **Type**, **Contents**, **Size** et **Stored** pour deux sauvegardes terminées.
2. Lisez l’indication de contenu d’une sauvegarde incrémentale, comme **incremental, 38 MB new**. La taille principale est celle de l’ensemble à restaurer. L’indication décrit la portion nouvellement écrite.
3. La première sauvegarde connectée est une sauvegarde complète. Les sauvegardes de base seule, locales seules ou sans manifeste distant précédent utilisable restent complètes.
4. Pour une sauvegarde incrémentale, le module doit voir la précédente et toutes celles référencées comme importées ou vérifiées, trouver leurs volumes locaux et garder une base complète de moins de 30 jours.
5. Si dosya ne peut lister les précédentes, la nouvelle ligne indique **dosya could not be reached to check the earlier backups, so this backup is a full one.** Une chaîne dépassant le plafond de références repart aussi en sauvegarde complète.
6. Avant de supprimer une base, lisez le refus de l’action. La liste désactive la suppression et indique combien de sauvegardes plus récentes dépendent de cette ligne. Supprimez d’abord les dépendances uniquement pour retirer la chaîne.

Contenu et type de sauvegarde sont distincts. **Database**, **Files** et **Database + files** décrivent le contenu. La mention sauvegarde complète ou sauvegarde incrémentale indique si les volumes réutilisent des données antérieures.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Vue d’ensemble du module WordPress dosya, pour distinguer sauvegardes complètes et incrémentales." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vue d’ensemble du module WordPress dosya, pour distinguer sauvegardes complètes et incrémentales. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

Chaque ligne indique le type effectif et les nouveaux octets stockés. La sauvegarde complète créée en remplacement reste valide et indépendante. Une sauvegarde incrémentale reste restaurable tant que sa chaîne locale et distante référencée est conservée.

## Guides associés

- [Gérez les sauvegardes WordPress](/integrations/wordpress-backups)
- [Vérifiez l’état des sauvegardes](/integrations/wordpress-review-backup-status)
