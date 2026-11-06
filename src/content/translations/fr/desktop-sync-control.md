---
{
  "articleId": "hc-desktop-sync-control",
  "locale": "fr",
  "revision": 1,
  "title": "Mettre en pause, reprendre ou arrêter la synchronisation sur ordinateur",
  "summary": "Mettez en pause la synchronisation d’un dossier ou tous les transferts, reprenez-les ou lancez un nouveau cycle et retirez une association sans supprimer les fichiers existants.",
  "category": "desktop",
  "articleSlug": "pause-resume-sync",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification dans l’application macOS native actuelle avec une paire de synchronisation enregistrée isolée le 2026-10-12 : la mise en pause a affiché l’état En pause et Reprendre ; le menu de la ligne affichait Open folder et Remove. Les contrôles globaux, d’espace de travail et de zone de notification/menu, ainsi que la conservation après retrait, ont été vérifiés avec les sources et les tests. Le retrait n’a pas été exécuté sur des données de production. L’affichage et les textes répétés ont été vérifiés par rapport au guide et au sujet de la capture d’écran ; migration : apps/help/scripts/rewrite-task-copy.mjs. Aucun comportement du produit ni élément graphique n’a été modifié.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes",
    "hc-desktop-one-off-upload"
  ],
  "keywords": [
    "mettre en pause la synchronisation",
    "reprendre la synchronisation",
    "arrêter la synchronisation sur ordinateur",
    "retirer un dossier synchronisé",
    "synchroniser maintenant",
    "quitter l’application de bureau"
  ],
  "sourceRevision": 2,
  "sourceHash": "9efb78f321b62ea613c9d175d01f7a8c60e0c6198c0febfdee04b5a8f45fe904"
}
---
Utilisez les contrôles de **Synchronisation → Aperçu** pour mettre une paire en pause, mettre en pause les paires de l’espace de travail, les reprendre ou sélectionner **Synchroniser maintenant**. Pour ne plus gérer un dossier comme paire, ouvrez son menu à trois points et choisissez **Retirer**. Le retrait conserve les fichiers locaux et cloud existants.

## Avant de commencer

- Identifiez la paire à l’aide de son dossier cloud, de son chemin local et de son mode.
- Consultez **Activité** pour voir les opérations déjà en cours et laissez les transferts importants se terminer lorsque c’est possible.
- Conservez des copies distinctes des fichiers importants avant de laisser les deux côtés diverger pendant une mise en pause.
- Notez le mode et la liste d’exclusion avant de retirer une paire, car une paire recréée effectue une nouvelle comparaison.

## Choisissez l’action dont vous avez besoin

| Objectif | Action |
| --- | --- |
| Mettre un dossier en pause | Sélectionnez **Pause** |
| Arrêter temporairement toutes les paires affichées de l’espace de travail | Sélectionnez **Tout mettre en pause** en haut de Synchronisation |
| Arrêter temporairement toutes les paires de l’application | Utilisez **Suspendre** dans le menu de la zone de notification ou de l’application, ou la pause minutée des paramètres ou du menu Synchronisation, si disponible |
| Redémarrer une paire en pause | Sélectionnez **Reprendre** sur sa ligne |
| Demander une nouvelle comparaison | Sélectionnez **Synchroniser maintenant** après avoir corrigé la cause |
| Dissocier deux dossiers | Ouvrez le menu de la ligne et sélectionnez **Retirer** |

## Étapes : mettre en pause et reprendre un dossier

1. Ouvrez **Synchronisation** et restez dans **Aperçu**.
2. Repérez la paire à l’aide de son dossier cloud, de son chemin local et de son mode.
3. Sélectionnez l’icône de mise en pause sur cette ligne. Attendez que **Statut** affiche **En pause**.
4. N’effectuez que des modifications locales ou cloud sans risque, et seulement si vous comprenez le comportement du mode après la reprise.
5. Sélectionnez **Reprendre** sur la ligne. Consultez **Activité**, puis vérifiez la destination prévue lorsque le cycle se stabilise.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-pause-remove-2026-10-12.webp">
    <img src="/screenshots/desktop-sync-pause-remove-2026-10-12.webp" alt="Vue d’ensemble de la synchronisation sur ordinateur avec une paire marquée Paused, Resume all en haut, et le menu affichant Open folder et Remove." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Le statut de la ligne confirme l’état <strong>Paused</strong>. Resume est disponible sur la ligne, <strong>Resume all</strong> s’applique à la vue de l’espace de travail, et le menu à trois points contient <strong>Remove</strong>. <a href="/screenshots/desktop-sync-pause-remove-2026-10-12.webp">Ouvrir la capture d’écran en taille réelle</a>.</figcaption>
</figure>

## Mettre en pause ou reprendre plusieurs dossiers

Le contrôle **Tout mettre en pause** ou **Reprendre tout**, en haut, s’applique aux paires affichées de l’espace de travail actif. Les menus de la zone de notification et de l’application offrent aussi une pause et une reprise globales. Avec **Suspendre pendant 1 heure** ou une durée définie, la synchronisation reprend automatiquement.

Vérifiez la bannière et chaque ligne après avoir utilisé un contrôle global. Un dossier peut aussi nécessiter une autorisation, être hors ligne ou présenter sa propre erreur ; la reprise globale ne corrige pas ces situations.

## Utiliser Synchroniser maintenant

**Synchroniser maintenant** demande un nouveau cycle pour une ligne. Utilisez-le après avoir rétabli un lecteur, une connexion ou une autorisation, ou pour comparer les modifications sans attendre la prochaine vérification automatique. Il ne contourne ni pause, ni exclusion, ni décision de conflit, ni autorisation de l’espace de travail, ni limite de stockage.

Évitez de sélectionner Synchroniser maintenant plusieurs fois pendant un cycle. Suivez la progression dans **Activité** et consultez **Problèmes** ou le badge des fichiers en échec si le cycle se termine mal.

## Retirer une association

1. Attendez la fin des transferts actifs, ou mettez la paire en pause et consultez Activity.
2. Notez le dossier cloud, le chemin local, le mode et les exclusions au cas où vous devriez la recréer.
3. Conservez une copie distincte des travaux importants et vérifiez les deux côtés.
4. Ouvrez le menu à trois points de la ligne et sélectionnez **Retirer**.
5. Vérifiez que la ligne disparaît, puis confirmez que le dossier local et les fichiers cloud existants sont conservés.

Le retrait supprime l’association de synchronisation enregistrée et son état local. Il ne déclenche aucune suppression globale des fichiers, ni d’un côté ni de l’autre. Si vous ajoutez de nouveau les dossiers, une nouvelle paire et une nouvelle comparaison sont créées. Vérifiez le mode avant de le faire.

## Fermer la fenêtre et quitter l’application

Fermer la fenêtre principale ne met pas la synchronisation en pause. L’application de bureau peut continuer à fonctionner depuis la barre des menus ou la zone de notification. Utilisez **Quitter** pour arrêter le processus. Après l’avoir rouverte, consultez Synchronisation plutôt que de supposer qu’un état temporaire est toujours actif.

Aucun transfert n’a lieu si l’ordinateur est en veille ou éteint, ou si l’application est arrêtée. Pour reprendre, ouvrez l’application et vérifiez l’accès au chemin local et au réseau.

## Résultat attendu

Une paire en pause affiche **En pause** et cesse de démarrer de nouvelles opérations de synchronisation jusqu’à sa reprise. Une paire reprise revient à son cycle normal. Une paire retirée disparaît de la Vue d’ensemble, tandis que les fichiers locaux et cloud existants restent disponibles à leurs emplacements respectifs.

## Limites et restrictions importantes

- La mise en pause n’annule pas un transfert déjà terminé.
- Les fichiers modifiés pendant la pause sont comparés lorsque la paire reprend, selon son mode et sa stratégie de conflit.
- Retirer une paire est différent de supprimer des fichiers. Une suppression effectuée dans Fichiers ou le système d’exploitation peut se propager dans les modes qui transmettent les suppressions.
- Une reprise globale n’accorde pas l’autorisation manquante à un dossier macOS et ne reconnecte pas un lecteur indisponible.
- **Synchroniser maintenant** est une demande d’exécution ; ce n’est pas la preuve que tous les fichiers ont été synchronisés. Consultez Issues et la destination.

## Résolution des problèmes

**La ligne affiche toujours Paused après Resume.** Recherchez une bannière de mise en pause globale, puis utilisez la reprise globale **Reprendre tout**. Si la pause persiste, redémarrez l’application et consultez Issues.

**Fermer la fenêtre n’arrête pas les transferts.** L’application reste active dans la zone de notification ou la barre des menus. Suspendez la synchronisation ou quittez l’application.

**Une paire retirée est réapparue.** Vérifiez que le retrait est terminé et qu’un autre appareil ou une autre paire ne cible pas le même dossier cloud. Redémarrez l’application et consultez Overview.

**Des modifications effectuées pendant la pause ont créé un conflit.** Conservez les deux versions et suivez le guide des conflits. La pause a permis aux deux côtés de diverger ; la reprise n’a pas choisi la modification à supprimer.

**La reprise démarre, mais un fichier manque toujours.** Vérifiez le mode, les exclusions, Issues, les fichiers en échec et le stockage disponible. La reprise lève seulement l’état de pause.

## Foire aux questions

### Le bouton Remove supprime-t-il mes fichiers ?

Non. Il retire la paire et son état de synchronisation enregistré. Les fichiers locaux et cloud sont conservés.

### Fermer la fenêtre suffit-il à mettre la synchronisation en pause ?

Non. Elle peut tourner via la zone de notification ou la barre des menus. Utilisez la pause ou **Quitter**.

### Puis-je mettre en pause un seul espace de travail ?

Utilisez **Tout mettre en pause** pour les paires affichées dans la vue Synchronisation de l’espace de travail actif. Pour une seule paire, utilisez son contrôle.

## Guides associés

- [Configurer la synchronisation sur ordinateur](/desktop/sync-folder)
- [Diagnostiquer la synchronisation](/desktop/sync-issues)
- [Choisir un mode de synchronisation](/desktop/sync-modes)
- [Résoudre les conflits de synchronisation](/desktop/sync-conflicts)
