---
{
  "articleId": "hc-workspace-activity",
  "locale": "fr",
  "revision": 1,
  "title": "Lire l’activité de l’espace de travail et les détails d’audit",
  "summary": "Filtrez le journal d’activité de l’espace de travail, dépliez un événement et comprenez les champs d’investigation, enregistrements et noms visibles pour votre rôle.",
  "category": "workspaces",
  "articleSlug": "activity",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Page Activité actuelle, filtres, pagination, détails dépliés et contrôles de visibilité vérifiés le 12/10/2026 avec l’application web locale actuelle, l’API et les tests de visibilité. Les captures utilisent des événements représentatifs isolés.",
  "related": [
    "hc-link-activity",
    "hc-workspace-folder-access",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "journal d’activité",
    "journal d’audit",
    "historique de l’espace de travail",
    "filtres",
    "IP source",
    "ID de requête"
  ],
  "sourceRevision": 1,
  "sourceHash": "5cbf58bad2efdb4d9a5d54eb847740113e9aeb77527a6708d5581f794ed80ca5"
}
---
Le journal d’activité de l’espace de travail aide un membre autorisé à savoir qui a fait quoi, sur quelle ressource, quand et, si l’information existe, d’où venait la requête. Utilisez-le pour examiner des changements inattendus, confirmer une tâche administrative ou préciser une demande d’assistance.

Le petit panneau **Activité récente** d’Équipe affiche quelques événements. Ouvrez **Activité** pour les filtres, la pagination et les détails dépliables.

## Avant de commencer

- Sélectionnez l’espace de travail à examiner.
- Votre rôle doit avoir **Voir le journal d’activité** et accès à la page Activité.
- Un membre limité à un dossier ne peut pas ouvrir le journal d’activité de tout l’espace de travail.
- Notez l’heure approximative, le membre, le nom de ressource ou l’action recherchés.
- L’activité atteste les requêtes enregistrées. Elle ne remplace pas la vérification de l’état actuel du fichier, du membre ou du lien.

## Étapes : trouvez un événement

1. Ouvrez **Activité** dans la navigation de l’espace de travail, ou le lien **Tout** près d’un panneau d’activité du tableau de bord.
2. Vérifiez le nombre total d’activités sous **Journal d’activité**.
3. Ouvrez **Catégorie** et sélectionnez un ou plusieurs domaines : fichiers, partage, équipe ou authentification, par exemple.
4. Ouvrez **Membre** pour limiter les résultats à un ou plusieurs auteurs.
5. Ouvrez **Action** pour choisir des types d’événements précis. Une catégorie limite les actions disponibles.
6. Examinez les lignes obtenues. Chacune indique l’auteur, l’action, la ressource et le temps écoulé lorsque ces informations existent.
7. Utilisez les commandes en bas de page pour parcourir les événements plus anciens.
8. Choisissez **Réinitialiser** pour revenir à la vue complète.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-activity-log-2026-10-12.webp">
    <img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Journal d’activité dosya avec filtres Catégorie, Membre et Action, événements d’espace de travail et commandes de pagination." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Combinez les filtres Catégorie, Membre et Action, puis parcourez les pages pour consulter les anciens enregistrements. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : examinez les détails

1. Sélectionnez une ligne d’activité pour la déplier.
2. Lisez **Date** pour l’horodatage absolu et le temps écoulé.
3. Examinez **Lieu** si l’IP source et le lieu approximatif sont disponibles.
4. Consultez **Appareil** pour le navigateur et le système d’exploitation identifiés.
5. Vérifiez **Client** pour distinguer le web des intégrations et protocoles pris en charge.
6. Consultez **Résultat** : réussite, échec ou refus.
7. Examinez les identifiants **Ressource**, **Demande** et **Session** affichés. Ils aident l’assistance privée à retrouver les enregistrements liés.
8. Sélectionnez à nouveau la ligne pour la replier.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-activity-details-2026-10-12.webp">
    <img src="/screenshots/workspace-activity-details-2026-10-12.webp" alt="Événement d’activité de l’espace de travail dosya déplié : date, IP source et lieu, appareil, client, résultat, ressource et session." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Dépliez une ligne pour voir le contexte enregistré. Joignez les identifiants de requête ou de session affichés à une demande d’assistance privée. <a href="/screenshots/workspace-activity-details-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

Le journal présente les activités autorisées pour votre rôle, les plus récentes d’abord. Les filtres actualisent le nombre de résultats, et la pagination donne accès aux anciennes lignes. Déplier une ligne révèle le contexte enregistré pour cet événement.

Un badge de refus ou d’échec indique que la requête n’a pas abouti. Comparez l’événement à l’état actuel de la ressource avant de déterminer ce qui a changé.

## Limites et confidentialité

- Tous les événements ne contiennent pas chaque détail. IP source, lieu, appareil, ID de requête ou de session peuvent manquer.
- Le lieu approximatif est déduit du contexte. Il peut correspondre à un VPN, un proxy, une passerelle d’entreprise ou un opérateur mobile.
- Le nom d’une ressource est caché si vous ne pouvez pas ouvrir le fichier ou le dossier correspondant.
- Sans tous les droits d’activité, un membre peut ne voir que des résumés limités sur d’autres pages.
- Un membre limité à un dossier ne peut pas utiliser la page d’activité complète de l’espace de travail.
- Le journal enregistre les actions prises en charge par le produit : ce n’est ni une trace réseau en direct ni un historique du contenu des fichiers.
- Les durées relatives évoluent avec le temps. Pour une enquête, utilisez l’horodatage absolu affiché dans les détails.

## Dépannage

**L’activité est indisponible.** Votre rôle n’a pas **Voir le journal d’activité**, l’accès à la page est bloqué ou le membre est limité à un dossier. Demandez au propriétaire de vérifier le rôle et le périmètre.

**Aucun événement ne correspond aux filtres.** Réinitialisez-les, élargissez la période en parcourant les anciennes pages et vérifiez que l’action appartient à la catégorie choisie.

**Le nom d’une ressource manque.** Elle a peut-être été supprimée, ou vos droits actuels interdisent l’affichage de son nom. Utilisez le type d’événement, l’horodatage et l’identifiant sans tenter de contourner cette limite.

**Le lieu semble erroné.** Les lieux d’origine sont approximatifs et indiquent souvent la sortie du réseau. Comparez l’IP, l’appareil et la session aux habitudes d’accès connues.

**Un événement mérite examen.** Conservez l’horodatage, l’auteur, l’action, le résultat, la ressource, les ID de requête et de session. Transmettez-les à l’[assistance privée](https://app.dosya.dev/support). Ne publiez pas d’informations sensibles sur les IP ou sessions.

## Questions fréquentes

### Puis-je filtrer par plusieurs membres ou catégories ?

Oui. Les menus acceptent plusieurs sélections. Leur combinaison active détermine les résultats.

### Une connexion refusée signifie-t-elle que le compte a été consulté ?

Non. Un résultat d’échec ou de refus signifie que cette tentative enregistrée n’a pas abouti. Si elle est inconnue, examinez les événements voisins et les sessions actives.

### L’activité peut-elle restaurer un fichier ou un membre supprimé ?

Non. Elle enregistre le contexte. Utilisez le processus de récupération ou de gestion adapté à la ressource actuelle.

## Guides associés

- [Savoir qui a ouvert ou téléchargé un lien de partage](/sharing/link-activity)
- [Limiter un membre à un dossier](/workspaces/folder-access)
- [Retirer un membre, quitter ou supprimer un espace de travail](/workspaces/member-removal)
