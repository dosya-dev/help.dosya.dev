---
{
  "articleId": "hc-request-change-destination",
  "locale": "fr",
  "revision": 1,
  "title": "Changer le dossier de destination d’une demande de fichiers",
  "summary": "Dirigez les prochaines importations d’une demande de fichiers vers un autre dossier de l’espace, sans déplacer l’existant. Vérifiez les droits, le périmètre, le verrouillage et la visibilité.",
  "category": "sharing",
  "articleSlug": "request-change-destination",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié dans apps/web/src/components/file-request-edit-dialog.tsx, apps/api/src/pages/api/file-requests/[id].ts, apps/api/src/lib/access/manage-own.ts, apps/api/src/pages/api/upload-request/[token]/upload.ts et apps/api/src/pages/api/upload-request/[token]/multipart/init.ts. Le comportement en production n’a pas été testé.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "changer la destination d’une demande",
    "commandes du propriétaire d’une demande de fichiers",
    "aide dosya",
    "partage de fichiers"
  ],
  "sourceRevision": 5,
  "sourceHash": "96f287920da01bc4a058d8041deaae71e1124cba57b80d4f2ff712535d10c470"
}
---
Modifier la **Destination de l’importation** redirige les fichiers acceptés après l’enregistrement. dosya ne déplace pas les envois déjà stockés. Une demande peut donc avoir des fichiers anciens dans le premier dossier et des fichiers récents dans le nouveau.

<figure class="help-screenshot"><a href="/screenshots/request-change-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/request-change-destination-help-workflow-2026-10-14.webp" alt="Changement de destination : formulaire de modification, choix du dossier, enregistrement et vérification d’une importation future." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Changez la destination des prochains envois et vérifiez-la avec une importation sans risque. Les fichiers précédents restent à leur emplacement. <a href="/screenshots/request-change-destination-help-workflow-2026-10-14.webp">Ouvrir la capture en grand</a>.</figcaption></figure>

## Disponibilité et droits

Le sélecteur de destination est disponible dans l’application web. Les applications de bureau et mobile permettent de modifier le titre et le message, mais leurs écrans de demande ne proposent pas ce sélecteur.

Il faut pouvoir gérer la demande et disposer de **Importer**. **Voir tous les liens partagés** permet de gérer toutes les demandes. **Voir ses propres liens partagés** ne le permet que si le membre connecté les a créées. Les Propriétaires et Admins gèrent normalement tous les partages, les Membres leurs propres demandes, et les Lecteurs aucune. Le point de terminaison de changement de destination n’impose aucun forfait payant distinct.

Un membre limité à un dossier ne peut sélectionner qu’un dossier actif et visible de sa sous-arborescence autorisée. Choisir la racine de l’espace renvoie à son ancrage, sans sortir de ce périmètre.

## Étapes

1. Dans l’application web, ouvrez **Demandes de fichiers**. Repérez la demande par son titre, son statut et sa date de création.
2. Choisissez **Modifier**, puis ouvrez **Destination de l’importation**.
3. Sélectionnez le nouveau dossier. Choisissez **Racine de l’espace de travail** seulement si les prochains envois doivent arriver à la racine. Pour un membre limité à un dossier, cette racine est son ancrage assigné.
4. Vérifiez que le dossier est actif, visible pour votre rôle et sans verrouillage complet. Ne le supprimez ni ne le verrouillez tant que la demande est ouverte.
5. Sélectionnez **Enregistrer**. Sur le web, l’enregistrement réussi affiche **Demande mise à jour**, puis **Vos modifications ont été enregistrées.**
6. Envoyez un petit fichier test non sensible par le lien existant. Retrouvez-le dans le nouveau dossier avant de demander aux destinataires de continuer.
7. Vérifiez séparément l’ancien dossier pour les envois précédents. Déplacez-les manuellement uniquement si vos règles d’accès et de conservation le permettent.

<figure class="help-screenshot"><a href="/screenshots/file-request-overview-2026-10-13.webp"><img src="/screenshots/file-request-overview-2026-10-13.webp" alt="Liste des demandes pour choisir la bonne demande active avant de rediriger les prochains fichiers acceptés." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vérifiez bien la ligne de la demande avant modification : le même lien public continue de fonctionner après le changement de dossier de réception. <a href="/screenshots/file-request-overview-2026-10-13.webp">Ouvrir la capture en grand</a>.</figcaption></figure>

## Comportement des dossiers après enregistrement

L’URL publique, les URL destinataires, le titre, le message, le mot de passe, l’expiration, les extensions, la taille et le nombre maximal de fichiers restent inchangés. dosya n’envoie pas d’e-mail pour ce changement. Les personnes qui importent voient normalement l’espace et les consignes, pas le chemin interne des dossiers du propriétaire.

Si **Regrouper les fichiers par personne dans des dossiers distincts** était activé, les futurs dossiers par personne sont créés sous la nouvelle destination. Cette modification ne les fusionne pas avec les dossiers par personne de l’ancien emplacement.

Les importations terminées restent liées à leurs fichiers existants dans l’espace de travail. Le détail côté propriétaire peut donc lister des fichiers stockés à différents endroits. Resélectionnez l’ancien dossier pour rétablir la destination des futurs fichiers. Cela n’annule jamais une importation terminée.

## Résultat attendu

La demande garde son adresse publique et reçoit le prochain fichier valide dans le nouveau dossier. Les envois précédents restent en place. Aucun avis automatique de ce changement de destination interne n’est envoyé aux destinataires.

## Dépannage

**Le sélecteur manque.** Ouvrez dosya dans un navigateur web. Les éditeurs de demandes de bureau et mobiles proposent actuellement **Modifier le titre et le message**, sans choix de dossier.

**L’enregistrement renvoie « You don't have upload permission in this workspace. »** Demandez à un administrateur de l’espace de vous accorder **Importer**, ou à un gestionnaire admissible d’effectuer le changement. Le droit de gérer les partages ne suffit pas à modifier la destination.

**dosya signale « Folder not found in workspace. »** Le dossier peut avoir été supprimé, appartenir à un autre espace, être masqué pour votre rôle ou sortir de votre sous-arborescence. Choisissez un dossier visible dans votre périmètre.

**L’API renvoie `folder_locked`.** Un verrouillage complet du dossier bloque tout nouveau contenu. Déverrouillez-le ou choisissez une destination déverrouillée avant la prochaine importation.

**Une nouvelle importation reste dans l’ancien dossier.** Rouvrez **Modifier la demande**, vérifiez que la destination enregistrée est correcte et que l’importation s’est terminée après la modification. Tout fichier accepté avant l’enregistrement reste dans l’ancien dossier.

## Guides associés

- [Créer une demande de fichiers](/sharing/file-request)
- [Gérer une demande de fichiers](/sharing/manage-file-request)