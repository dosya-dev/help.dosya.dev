---
{
  "articleId": "hc-activity-inspect-event-details",
  "locale": "fr",
  "revision": 1,
  "title": "Examiner les détails d’un événement d’activité",
  "summary": "Développez une ligne d’activité de l’espace pour lire l’horodatage, la source, le résultat, la ressource, l’appareil et les identifiants disponibles, sans exposer les noms masqués.",
  "category": "workspaces",
  "articleSlug": "activity-inspect-event-details",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 14/10/2026 dans apps/web/src/pages/activity.tsx, apps/api/src/pages/api/activity.ts et packages/test-harness/tests/activity.int.test.ts. Le comportement en production n’a pas été modifié.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles"
  ],
  "keywords": [
    "examiner les détails d’un événement d’activité",
    "journal d’activité de l’espace de travail",
    "aide dosya",
    "stockage cloud d’équipe"
  ],
  "sourceRevision": 5,
  "sourceHash": "20f64e8ef9cbffc5afc868464a6ad5d312f0e346f8a16ef55885dd6ee1bd6d24"
}
---
Une ligne développée apporte le contexte d’enquête. L’API retire les champs et noms de ressources que le lecteur n’a pas le droit de recevoir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" alt="Schéma d’examen en quatre étapes : droits des filtres, date et heure détaillées, champs d’investigation renvoyés et comparaison à l’état actuel de la ressource." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Filtrez les événements, développez la ligne choisie, notez seulement les champs renvoyés par dosya et comparez ces informations à l’état actuel de la ressource sans réécrire le résultat historique. <a class="workflow-map-full" href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Choisissez le bon espace de travail et ouvrez **Journal d’activité**.
- Votre rôle doit accorder **Voir le journal d’activité**. Un membre limité à un dossier ne peut ouvrir cette page globale de l’espace.
- Gardez à portée l’heure approximative, l’auteur, l’action ou le nom de ressource. La page charge 30 lignes à la fois.

## Étapes

1. Utilisez **Catégorie**, **Membre** et **Action** pour réduire la liste. Modifier un filtre ramène en page 1.
2. Choisissez la ligne correspondant à l’auteur, l’heure relative, la description d’action et le nom de ressource visible.
3. Développez-la et lisez **Date**, qui affiche l’horodatage absolu local et le temps écoulé.
4. Notez **Lieu**, **Appareil**, **Client** et **Résultat** seulement s’ils apparaissent. Le client ne reconstitue pas le contexte absent.
5. Copiez la valeur **Ressource** ou **Session** réellement affichée, en gardant les IP et sessions privées.
6. Ouvrez la ressource liée si disponible et comparez son état actuel au résultat enregistré avant de conclure.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Référence « Examiner les détails d’un événement d’activité » : journal d’activité dosya de l’espace, avec filtres de catégorie, membre et action." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Référence « Examiner les détails d’un événement d’activité » : journal d’activité dosya de l’espace, avec filtres de catégorie, membre et action. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Contenu possible d’une ligne développée

**Lieu** combine l’IP source enregistrée et la ville et le pays approximatifs si disponibles. **Appareil** est déduit de la chaîne d’agent utilisateur. **Résultat** peut inclure un motif. Échecs et refus ont aussi un badge visible. Chaque événement ne contient pas tous les champs.

Pour l’événement d’un autre membre, le serveur retire les champs d’investigation sensibles, sauf si le lecteur a les droits d’activité requis. Le nom d’une ressource masquée ou verrouillée peut être omis, mais l’événement reste. Une ligne d’audit consigne le résultat d’une requête : ni instantané de fichier, ni trace de paquets, ni outil de récupération.

## Résultat attendu

L’événement choisi est identifié par auteur, action, heure absolue et contexte autorisé. Les noms ou valeurs d’investigation restreints restent absents. La ressource actuelle est vérifiée séparément.

## Dépannage

**Impossible de charger le journal d’activité.** Vérifiez **Voir le journal d’activité**, faites retirer la restriction de dossier par un administrateur autorisé et utilisez **Réessayer**.

**Aucune activité trouvée.** Choisissez **Réinitialiser**, puis parcourez les pages plus anciennes.

**Le nom de ressource est vide.** Une cible active ou à la corbeille peut être masquée ou dans un dossier verrouillé. Les événements de fichiers/dossiers purgés gardent leur nom enregistré. Les cibles de lien ou groupe non résolues sont retirées par précaution.

## Guides associés

- [Lire l’activité de l’espace de travail](/workspaces/activity)
- [Comprendre les rôles de l’espace](/workspaces/roles)
