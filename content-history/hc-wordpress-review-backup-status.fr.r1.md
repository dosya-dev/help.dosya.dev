---
{
  "articleId": "hc-wordpress-review-backup-status",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifiez l’état des sauvegardes WordPress",
  "summary": "Lisez la dernière sauvegarde, les octets stockés, les avertissements et l’échéance de protection de chaque site connecté. Distinguez importation et vérification achevée.",
  "category": "integrations",
  "articleSlug": "wordpress-review-backup-status",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources vérifiées le 2026-10-14. Aucune sauvegarde de production lancée ni modifiée. Informations contrôlées dans apps/web/src/pages/integrations/wordpress.tsx, apps/web/src/pages/integrations/wordpress.test.tsx, apps/api/src/pages/api/wp/sites/index.ts, apps/api/src/pages/api/wp/sites/[id]/backups.ts, apps/api/src/lib/wp/types.ts et apps/api/src/lib/plans.ts. Les schémas sont des illustrations explicatives, pas des captures de comptes actifs.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "wordpress vérifier état sauvegarde",
    "opérations sauvegarde WordPress",
    "état sauvegarde WordPress",
    "intégration stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "576a8656618e9be311ec194b3883f5de457837aaa12a7e71d35a06d4c40e1a06"
}
---
La page d’intégration WordPress de dosya offre au compte ayant connecté un site une vue d’état de ses sites. Repérez les sauvegardes anciennes, en erreur, non vérifiées ou protégées, puis ouvrez wp-admin pour les opérations de récupération.

<figure class="help-screenshot"><a href="/screenshots/wordpress-review-backup-status-help-workflow-2026-10-14.webp"><img src="/screenshots/wordpress-review-backup-status-help-workflow-2026-10-14.webp" alt="Vérification des sauvegardes via les colonnes Site, Last backup, Stored et Status de la page d’intégration WordPress de dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Lisez toute la ligne du site. Date récente, nombre d’octets et protection répondent à des questions distinctes et se vérifient ensemble. <a href="/screenshots/wordpress-review-backup-status-help-workflow-2026-10-14.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Étapes

1. Connectez-vous à dosya avec le compte ayant autorisé la connexion WordPress, puis ouvrez **Intégrations → WordPress**.
2. Dans **Vos sites WordPress**, repérez le nom **Site** et l’hôte. La page charge au plus 20 sites. S’il y en a davantage, elle affiche **Affichage de 20 sites sur _total_.**
3. Lisez **Dernière sauvegarde**. **Aucune pour le moment** signifie qu’aucune sauvegarde n’a été renvoyée. **Importation…** indique que la plus récente est en cours. **Échec** précise la date de l’échec. La ligne d’une sauvegarde réussie indique un temps relatif et `complète, <size>` ou `incrémentale, ajout de <size>`.
4. Comparez **Volume stocké**. dosya affiche le total d’octets de la première sauvegarde importée ou vérifiée de l’historique renvoyé. **Aucun** indique l’absence d’une telle copie. **Inconnu** signifie que la demande d’historique du site a échoué.
5. Lisez **Statut** indépendamment de la taille. Les libellés possibles sont **Aucune sauvegarde pour le moment**, **Dernière sauvegarde en échec**, **Copie détectée, vérifiez le site**, **Protégée jusqu’au _date et heure_**, **Connecté** ou **Inconnu**.
6. Vérifiez la ligne de forfait au-dessus : **_count_ sur _limit_ avec votre forfait · conservation : _days_ j · protection : _hours_ h**. Les tailles utilisent un format binaire en octets. Les échéances de protection indiquent une date et une heure locales exactes.
7. Pour examiner une ligne, ouvrez **dosya Backup → Backups** dans le wp-admin du site. Par choix, cette vue web ne lance, ne restaure, ne télécharge et ne supprime aucune sauvegarde.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Vue d’ensemble de l’intégration WordPress dosya, pour repérer le tableau d’état des sites connectés." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La vue d’intégration mène au tableau des sites du compte. Les opérations de sauvegarde restent dans l’administration WordPress de chaque site. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

Vous connaissez l’état de la dernière sauvegarde du site, les octets déclarés d’une copie stockée et la présence éventuelle d’une sauvegarde conservée encore protégée. L’état vert **Connecté** seul ne certifie pas la vérification de la dernière importation.

## Interprétez les états inhabituels

- **Inconnu** sous **Dernière sauvegarde**, **Volume stocké** ou **Statut** indique que dosya a listé le site sans pouvoir charger ses sauvegardes. Actualisez une fois. Si cela persiste, consultez wp-admin et le journal du module.
- **Copie détectée, vérifiez le site** prime sur l’état de sauvegarde. Examinez l’avertissement de copie avant d’autoriser cette installation à importer sous l’identité d’origine.
- **Protégée jusqu’au _date_** utilise la fin de verrou la plus tardive des sauvegardes renvoyées. Pendant ce délai, la clé limitée du site ne peut modifier ni supprimer la copie distante protégée.
- **Dernière sauvegarde en échec** n’efface pas une sauvegarde antérieure terminée. Consultez le journal WordPress pour trouver la cause et vérifiez l’ancienne ligne avant de réessayer.

## Guides associés

- [Connectez WordPress](/integrations/wordpress-connect)
- [Gérez les sauvegardes WordPress](/integrations/wordpress-backups)
