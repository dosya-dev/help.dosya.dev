---
{
  "articleId": "hc-mobile-activity-open",
  "locale": "fr",
  "revision": 1,
  "title": "Consulter l’activité de l’espace de travail sur mobile",
  "summary": "Consultez le journal d’audit de l’espace de travail sur mobile : accès selon vos droits, détails des événements, pagination par 30 lignes et filtrage pour préserver la confidentialité.",
  "category": "account",
  "articleSlug": "mobile-activity-open",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 2026-10-14 avec apps/mobile/app/activity.tsx, apps/mobile/src/activity/ActivityEntry.tsx, apps/mobile/src/activity/api.ts, apps/api/src/pages/api/activity.ts et apps/api/src/lib/paging.ts. Aucun espace de travail ni enregistrement d’audit de production n’a été consulté.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "consulter activité mobile",
    "Activité et notifications sur mobile",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "d3d0b094fd3d8630494108b20aeda258e889a232ffe9d2fc786e1f2e412bd302"
}
---
Utilisez **Activité** pour savoir qui a effectué une action dans l’espace de travail, sur quelle ressource et quand. Ce flux couvre tout l’espace de travail et exige `view_activity`. Ce n’est pas un journal personnel de l’appareil.

<figure class="help-screenshot"><a href="/screenshots/mobile-activity-open-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-activity-open-help-workflow-2026-10-14.webp" alt="Processus sur mobile : choix de l’espace de travail, pagination des événements et détails d’audit dépliés." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Dépliez un événement pour consulter sur place les champs accessibles à votre rôle actuel. <a href="/screenshots/mobile-activity-open-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Vérifiez le nom de l’espace de travail dans l’en-tête mobile. S’il est incorrect, ouvrez le sélecteur d’espace de travail et choisissez le bon avant de continuer.
2. Ouvrez **Paramètres → Activité**. L’en-tête affiche d’abord **Chargement…**, puis le total : **1 activity** ou **N activities**.
3. Lisez chaque ligne : auteur, action, ressource, temps écoulé et éventuels badges (résultat autre qu’un succès, source mobile/CLI, ancien et nouveau noms, e-mail, nombre de fichiers ou identité « pour le compte de »).
4. Touchez la ligne pour la déplier sur place. Les champs disponibles sont **Date**, **Lieu**, **Appareil**, **Client**, **Résultat**, **Ressource**, **Compte** et **Session**. **Date** indique la date et l’heure locales exactes et le temps écoulé.
5. Choisissez **Charger les anciennes** pour charger la page suivante. L’application mobile demande **30 lignes d’audit par page**. Le serveur en accepte 10–100, mais cet écran utilise la valeur par défaut.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Présentation de la disponibilité de l’application mobile dosya, avec des lignes d’audit d’espace de travail dépliables." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Dans la version publiée de l’application mobile, les membres autorisés accèdent à **Activité** depuis **Paramètres**. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Les propriétaires et administrateurs peuvent recevoir les détails d’investigation des autres membres. Les autres rôles autorisés voient tous leurs propres champs, mais l’API retire ceux des autres membres : IP source, appareil/agent utilisateur, lieu, session, ID de requête et métadonnées non approuvées. Les noms des fichiers ou dossiers que vous ne pouvez pas ouvrir sont aussi retirés. Ce filtrage de confidentialité s’applique sur le serveur, pas seulement dans l’interface du téléphone.

## Résultat attendu

L’événement le plus récent auquel vous avez accès apparaît en premier. Déplier une ligne ne révèle que les détails accessibles à ce compte. Un espace de travail inutilisé affiche **Aucune activité pour le moment.**

## Dépannage

**Vous voyez « Not a member. »** L’espace de travail a peut-être été supprimé, vous n’en êtes plus membre ou votre compte est limité à un dossier. Sélectionnez un autre espace de travail valide ou demandez au propriétaire de vérifier votre appartenance.

**Un nom de ressource ou un champ d’investigation manque.** Cela peut être voulu. Le nom des ressources masquées, verrouillées ou inaccessibles est omis. Sauf pour les propriétaires et administrateurs, le contexte sensible des requêtes d’un autre membre n’est pas transmis.

**Une erreur a interrompu la pagination.** La liste conserve les pages déjà chargées. Rétablissez la connexion et appuyez sur **Réessayer** sous **Chargement impossible. Réessayez.**

## Guides associés

- [Vérifier l’accès mobile avant de consulter les audits](/account/mobile-permissions)
- [Rechercher la cause des notifications d’activité manquantes](/troubleshooting/notifications)
