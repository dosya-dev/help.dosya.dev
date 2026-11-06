---
{
  "articleId": "hc-request-limits",
  "locale": "fr",
  "revision": 1,
  "title": "Types, tailles, nombre et expiration d’une demande de fichiers",
  "summary": "Choisissez les fichiers acceptés, leur destination, la fin des importations et l’organisation des dossiers par personne.",
  "category": "sharing",
  "articleSlug": "request-limits",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Fenêtres actuelles de création et modification de demande, conditions et refus préalables de la page publique, sources web/API et tests ciblés vérifiés le 12/10/2026. Captures issues de données locales isolées de l’API actuelle et de demandes fictives. Vérification des champs d’extension, taille par fichier, nombre total et expiration, des contrôles serveur, dossiers par personne activés par défaut, création du dossier de titre, visibilité et verrouillage complet de destination, et plafonds de stockage de l’espace. L’envoi réel d’e-mails et les gros transferts multipart n’ont pas été testés. Visuels et texte répété relus selon les consignes existantes de ce guide et le sujet de la capture. Migration : apps/help/scripts/rewrite-task-copy.mjs. Aucun changement de comportement produit ni de fichier image.",
  "related": [
    "hc-file-request",
    "hc-request-password",
    "hc-request-recipients",
    "hc-request-upload",
    "hc-storage-usage"
  ],
  "keywords": [
    "limites de demande de fichiers",
    "extensions autorisées",
    "taille maximale par fichier",
    "nombre maximal de fichiers",
    "expiration de demande",
    "dossiers par personne",
    "destination d’importation"
  ],
  "sourceRevision": 2,
  "sourceHash": "1cd58caa872542fbbed21aae46da2ec06a68e456aca73f84ed3f300d8058814d"
}
---
Ouvrez **Demandes de fichiers → Créer une demande**, choisissez **Par lien** ou **Par e-mail**, puis dépliez **Options avancées**. Utilisez **Extensions autorisées** pour les types, **Taille maximale du fichier (Mo)** pour chaque fichier et **Fichiers max.** pour le nombre total de places. La page publique affiche les règles actives avant toute sélection de fichiers.

## Avant de commencer

- Choisissez une destination active et accessible. Un dossier masqué, absent ou en verrouillage complet ne peut recevoir d’importation publique.
- Estimez la taille du plus gros fichier original attendu et le nombre total d’envois. Les importations de test utilisent aussi des places.
- Vérifiez le stockage disponible de l’espace de travail destinataire. Un champ vide ne contourne ni les limites de stockage ni les règles de l’espace.
- Décidez si chaque personne doit avoir son dossier. Cette option est activée par défaut dans les nouvelles demandes.

## Étapes : définissez les règles de la demande

1. Ouvrez **Demandes de fichiers** et sélectionnez **Créer une demande**.
2. Choisissez **Par lien** pour diffuser l’URL vous-même, ou **Par e-mail** pour créer des invitations suivies.
3. Saisissez un titre et un message clairs pour indiquer les fichiers attendus.
4. Réglez **Expire** : **Jamais**, **1 jour**, **7 jours**, **30 jours** ou **90 jours**. Le choix initial est **7 jours**.
5. Choisissez **Destination de l’importation**. Sans dossier sélectionné, le champ affiche **Racine de l’espace de travail**.
6. Gardez **Regrouper les fichiers par personne dans des dossiers distincts** coché pour séparer les envois. Si un titre est saisi, dosya crée un dossier portant ce titre, puis un sous-dossier par personne.
7. Dépliez **Options avancées**.
8. Saisissez des **Extensions autorisées** précédées d’un point et séparées par des virgules, comme `.pdf, .svg, .png`.
9. Renseignez **Taille maximale du fichier (Mo)** pour plafonner chaque fichier.
10. Renseignez **Fichiers max.** pour le nombre total de fichiers dont l’importation est terminée pour la demande.
11. Générez ou envoyez la demande, puis ouvrez sa page publique en navigation privée. Vérifiez les lignes **Accepts**, **Per file** et **Slots**.

<figure class="help-screenshot">
  <a href="/screenshots/request-advanced-limits-2026-10-12.webp"><img src="/screenshots/request-advanced-limits-2026-10-12.webp" alt="Demande de collecte d’éléments de marque : options avancées avec extensions PDF, SVG et PNG, taille maximale de 50 Mo et plafond de 12 fichiers." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Vérifiez ensemble les extensions, la taille par fichier et le nombre total. L’option de dossier par personne règle l’organisation, pas l’acceptation. <a href="/screenshots/request-advanced-limits-2026-10-12.webp">Ouvrir la capture en grand</a>.</figcaption>
</figure>

## Effet de chaque limite

**Extensions autorisées** compare l’extension finale du nom sans tenir compte de la casse. Si une liste est définie, un fichier sans extension échoue au contrôle du navigateur. Renommer l’extension ne convertit pas le contenu.

**Taille maximale du fichier (Mo)** s’applique à un seul fichier, pas au volume du transfert entier. Le navigateur refuse un fichier préparé trop volumineux avant l’importation, et l’API le contrôle à nouveau avant stockage.

**Fichiers max.** compte les importations terminées de la demande. La page publique soustrait le nombre déjà importé et affiche les places restantes. Une fois toutes les places prises, elle ferme la zone de dépôt et indique que la demande est pleine.

**Expire** définit l’échéance à partir de la création ou de la modification. Après cette date, la page publique refuse les fichiers. **Jamais** retire seulement cette échéance : révocation, stockage et autres contrôles s’appliquent toujours.

## Dossiers par personne et destination

Si les dossiers par personne sont activés, dosya choisit leur nom à partir du nom saisi, de l’adresse d’invitation vérifiée, de l’adresse e-mail saisie, du dossier déposé ou d’un code invité généré. Si deux personnes choisissent le même nom, le code distingue leurs dossiers.

Le choix du dossier respecte les limites de l’espace de travail. Un membre limité à un dossier reste dans sa sous-arborescence. Une demande ne peut viser un dossier en verrouillage complet, même si le créateur l’a déverrouillé temporairement dans sa session.

## Résultat attendu

La page publique affiche les règles actives. Les fichiers acceptés peuvent être préparés et envoyés. Les extensions refusées et les fichiers trop gros, vides ou au-delà des places restantes sont signalés avant transfert. Les fichiers importés arrivent à la destination choisie, dans des dossiers par personne si l’option est active.

## Limites et effets des modifications

- Un champ avancé vide n’ajoute aucune restriction propre à la demande pour ce champ.
- Zéro retire la limite de taille ou de nombre lors d’une modification dans les commandes actuelles. L’API refuse les valeurs négatives ou non finies.
- Une modification s’applique aux envois suivants. Elle ne réécrit ni ne retire les fichiers déjà reçus.
- Les limites ne réservent pas de stockage. Une autre importation ou une règle de l’espace peut consommer la capacité avant la fin d’un envoi.

## Dépannage

**Un fichier valide est refusé.** Comparez son extension finale aux puces affichées. Exportez-le dans un format accepté au lieu de simplement le renommer.

**Toutes les places sont prises.** Ouvrez le détail et vérifiez les importations terminées. Relevez **Fichiers max.** ou créez une autre demande pour recevoir plus de fichiers.

**Le fichier respecte la demande mais échoue.** Vérifiez le stockage de l’espace, les verrouillages de dossiers et l’état du service. La taille n’est qu’un des contrôles d’importation.

**La destination ne peut pas être choisie.** Vérifiez que le dossier existe, est visible pour votre rôle et sans verrouillage complet. Au besoin, choisissez un autre dossier accessible.

## Questions fréquentes

### Le nombre maximal de fichiers est-il fixé par personne ?

Non. C’est le total de fichiers reçus pour la demande, toutes personnes confondues.

### La taille maximale par fichier s’applique-t-elle au lot entier ?

Non. Elle s’applique à chaque fichier séparément.

### Puis-je modifier les limites après avoir envoyé le lien ?

Oui, tant que vous pouvez gérer la demande. Retestez la même URL publique après enregistrement : les nouvelles importations suivent les règles actualisées.

## Guides associés

- [Demandes de fichiers](/sharing/file-request)
- [Ajouter un mot de passe à la demande](/sharing/request-password)
- [Inviter des personnes et suivre leurs importations](/sharing/request-recipients)
- [Terminer une importation par demande](/sharing/request-upload)
- [Comprendre l’utilisation du stockage](/uploading/storage-usage)