---
{
  "articleId": "hc-desktop-read-activity-row",
  "locale": "fr",
  "revision": 1,
  "title": "Lire une ligne d’activité de synchronisation sur ordinateur",
  "summary": "Lisez l’activité de synchronisation sur ordinateur : horodatages, noms des paires, messages bruts, temps écoulé en direct et, à part, la vue structurée de progression des transferts.",
  "category": "desktop",
  "articleSlug": "desktop-read-activity-row",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale à partir de apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/index.ts et apps/desktop/src/main/sync/types.ts. Les journaux de synchronisation de production et les données des espaces de travail clients n’ont pas été consultés.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "ordinateur lire ligne d’activité",
    "Diagnostics et détails de récupération sur ordinateur",
    "Aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "4a0dd593a887fb07377f05d01e21ca11e99237924715bd18b0980ca7fccb5587"
}
---
Une ligne de **Synchronisation → Activité** est un message horodaté du moteur, pas un reçu de transfert structuré. Le sens du transfert du fichier, les octets transférés, le pourcentage et le temps restant estimé figurent à part dans **Aperçu** pendant le transfert.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" alt="Quatre panneaux montrent Activity vide, l’heure locale du journal, la colonne dossier distant ou ID de paire, et les champs détaillés des transferts en cours dans Overview." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Consultez **Activité** pour l’heure du journal et l’identité de la paire. Utilisez **Aperçu** pour le sens du transfert, les octets, la vitesse ou le temps restant estimé. <a class="workflow-map-full" href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Avant de commencer**

- Ouvrez **Synchronisation** et repérez la paire ou le dossier distant concerné.
- Gardez à l’esprit qu’**Activité** affiche les entrées récentes du journal global. Changer d’espace de travail ne prouve pas que toutes les lignes visibles appartiennent à l’espace sélectionné.

## Étapes

1. Sélectionnez **Activité**. Si le journal est vide, la page affiche **Aucune activité de synchronisation pour le moment** et **L’activité apparaîtra ici lorsque la synchronisation commencera**.
2. La première colonne affiche l’heure locale, avec heures, minutes et secondes. Elle indique l’heure d’ajout du message par le moteur et ne constitue pas un reçu de fin de transfert côté serveur.
3. La deuxième colonne indique le nom du dossier distant. Si la liste actuelle des paires ne permet pas d’identifier l’ID de paire du journal, dosya affiche les huit premiers caractères de cet ID.
4. Lisez le message brut du moteur dans le reste de la ligne, sans extrapoler. La ligne n’a aucun champ distinct pour le sens du transfert, la progression ou l’état final.
5. Consultez l’en-tête au-dessus du journal pour suivre en direct les paires en cours de synchronisation. Il affiche le dossier distant, `statusText` ou **Synchronisation…**, et la durée écoulée, actualisée chaque seconde.
6. Passez à **Aperçu** pour voir les icônes d’importation ou de téléchargement en cours, les noms de fichiers, les octets transférés, le nombre de fichiers, le pourcentage, les indications de vitesse et le temps restant estimé. Au plus cinq lignes de transferts actifs précèdent une ligne `+N more transferring...`.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Interface vérifiée de Sync Activity sur ordinateur, avec colonnes d’horodatage, d’identifiant de dossier et de message." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Chaque ligne visible du journal contient une heure, un libellé de paire et un message du moteur. Les indicateurs de transfert se trouvent ailleurs. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Une lecture correcte associe une heure et un message brut à une paire, sans inventer de champs structurés. Le moteur conserve jusqu’à 200 entrées de journal. Chaque réponse d’état expose les 50 dernières.

Si la progression semble bloquée, comparez l’en-tête en direct et l’état dans **Aperçu** avant de le signaler. **Activité** peut rester sans nouvelle entrée pendant une longue phase, même si le compteur actualisé chaque seconde confirme que la paire reste active.

## Guides associés

- [Dépanner la synchronisation sur ordinateur](/desktop/sync-issues)
- [Créer un rapport de problème sur ordinateur](/desktop/desktop-problem-report)
