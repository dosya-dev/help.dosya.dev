---
{
  "articleId": "hc-link-activity",
  "locale": "fr",
  "revision": 1,
  "title": "Lire les accès et téléchargements d’un lien",
  "summary": "Lisez les statistiques du lien : premières ouvertures, téléchargements, appareils, pays et vérification des destinataires, sans surinterpréter leur identité.",
  "category": "sharing",
  "articleSlug": "link-activity",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Page anglaise Partagé, sources web/API et tests ciblés de statistiques vérifiés le 2026-10-12. Les captures utilisent des données locales isolées, des destinataires et événements fictifs. Confirmés : périodes 7/30/90 jours, déduplication des premières ouvertures par hachage IP, téléchargements non dédupliqués, identifiants visiteurs à huit caractères, pays et user-agent, limite de 5 000 visiteurs, page de 25 événements, horodatages de vérification, absence d’attribution par destinataire, droits du créateur et de consultation de tous les liens, commandes de révocation. Aucun trafic de production généré.",
  "related": [
    "hc-create-link",
    "hc-named-recipients",
    "hc-link-expiry",
    "hc-revoke-link"
  ],
  "keywords": [
    "statistiques de partage",
    "vues du lien",
    "activité de téléchargement",
    "journal d’accès",
    "premières ouvertures",
    "vérification des destinataires",
    "appareil du visiteur",
    "révoquer le lien"
  ],
  "sourceRevision": 1,
  "sourceHash": "473d4d81e1b67c84d2f2b6bf55d5108fbd4759f72d4c35211d728b3b663d8fe2"
}
---
Ouvrez **Partagé**, choisissez un lien et consultez premières ouvertures, téléchargements et événements récents. Ces données prouvent une activité d’envoi, sans fournir un registre complet d’identités. Les visiteurs publics ont un identifiant issu d’un hachage irréversible de l’adresse, et même les événements privés ne sont pas reliés à un destinataire nommé.

## Avant de commencer

- Sélectionnez l’espace de travail où le lien a été créé.
- Votre rôle doit inclure **Voir ses propres liens partagés** pour vos liens ou **Voir tous les liens partagés** pour ceux des collègues. Les restrictions de dossiers et d’éléments masqués s’appliquent.
- Faites un test contrôlé dans un navigateur vierge pour voir comment une action connue apparaît.
- Ne comparez pas directement ces compteurs aux vues du Centre d’aide ou du site web : événements et systèmes diffèrent.

## Ouvrez les statistiques d’un lien

1. Ouvrez **Partagé**.
2. Restez sur **Par moi** et trouvez le lien par nom, statut ou expiration.
3. Sélectionnez la ligne ou le nom de fichier lié.
4. Vérifiez en-tête et URL pour confirmer le lien exact. Deux URL d’un même fichier ont des historiques distincts.
5. Lisez le bilan d’audience, les contrôles et les paramètres d’accès avant le graphique.

<figure class="help-screenshot">
  <a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Statistiques dosya du PDF fictif Launch review : deux invités vérifiés sur trois, graphique des accès dans le temps et contrôles du lien." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>La vue associe visiteurs, premières ouvertures et téléchargements aux paramètres de sécurité actuels. La vérification des destinataires désignés est séparée des événements anonymes. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Agrandir la capture</a>.</figcaption>
</figure>

## Limites de mesure et lecture du graphique

- **Audience** compte les nouveaux visiteurs distincts d’un lien public ou les adresses invitées vérifiées d’un lien restreint.
- **Accès au fil du temps** sépare **Premières ouvertures** et **Téléchargements** par jour. Choisissez **7 j**, **30 j** ou **90 j** pour changer de période.
- Une visite répétée est dédupliquée par l’adresse IP hachée et n’ajoute pas de première ouverture. Le système conserve le hachage, pas l’adresse brute, qu’il ne peut retrouver à partir du hachage.
- Les téléchargements sont comptés séparément et ne prouvent pas un nombre de personnes distinctes. Un visiteur peut en produire plusieurs.
- Les appareils et navigateurs sont déduits du user-agent de la requête. Ils peuvent être incomplets ou trompeurs si le logiciel masque ou modifie cette valeur.
- La répartition des visiteurs est calculée à partir d’au plus 5 000 lignes et signale une troncature due à ce plafond.

Sur un lien restreint, **Invité** affiche chaque adresse et son état de vérification. L’horodatage prouve l’accès à la boîte e-mail à cet instant. Il ne date pas chaque ouverture ultérieure.

## Lisez le journal d’accès

1. Descendez jusqu’à **Journal d’accès**.
2. Utilisez **Tout**, **Ouvertures** ou **Téléchargements** pour filtrer les événements chargés.
3. Lisez ensemble **Date**, **Événement**, **Visiteur**, **Pays** et **Appareil**.
4. L’identifiant du visiteur à huit caractères est un repère opaque de regroupement, hachage abrégé sans identifiant de compte ni IP récupérable.
5. Un tiret dans Pays indique un événement non localisable en périphérie ou antérieur à la collecte des pays.
6. La réponse charge au plus 25 événements récents et indique leur nombre total.

<figure class="help-screenshot">
  <a href="/screenshots/share-access-log-2026-10-12.webp"><img src="/screenshots/share-access-log-2026-10-12.webp" alt="Journal dosya d’événements fictifs d’ouverture et de téléchargement, avec identifiants hachés, codes pays et appareils." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Le journal confirme ouvertures et téléchargements, avec un contexte général du client. Les lignes n’identifient aucune personne nommée. <a href="/screenshots/share-access-log-2026-10-12.webp">Agrandir la capture</a>.</figcaption>
</figure>

## Faites un test contrôlé

1. Notez les totaux actuels de premières ouvertures et téléchargements.
2. Ouvrez l’URL exacte en nouvelle fenêtre privée ou sur un autre réseau que vous contrôlez.
3. Passez les contrôles d’adresse e-mail ou de mot de passe.
4. Ouvrez le fichier, puis téléchargez-le une fois si cela est autorisé.
5. Actualisez les statistiques. La première ouverture peut apparaître sous environ une minute ; le téléchargement doit être distinct.
6. Comparez identifiant, heure, pays et appareil au test, en tenant compte du proxy, du VPN et du user-agent du navigateur.

Les ouvertures répétées d’une même adresse hachée n’augmentent plus le compteur. Trois actualisations manuelles peuvent donc produire une seule première ouverture.

## Révoquez en cas d’activité inattendue

Si le lien apparaît à un endroit imprévu ou si l’activité inquiète, choisissez **Révoquer** en haut, lisez la confirmation et révoquez. L’URL cesse de fonctionner. Les statistiques restent consultables, mais la révocation ne supprime aucune copie déjà téléchargée.

## Résultat attendu

La page montre le statut, la sécurité, la chronologie des premières ouvertures, les téléchargements, le contexte général du client et, pour les liens restreints, la vérification des destinataires. Elle explique les limites de mesure pour ne pas en faire la preuve de l’action d’une personne.

## Dépannage

**Une ouverture connue n’augmente pas le compteur.** Cette adresse hachée peut avoir déjà ouvert le lien, l’écriture peut être en cours, ou une migration temporaire de l’espace de travail peut avoir omis une statistique pour ne pas bloquer le destinataire.

**Plus de téléchargements que de visiteurs.** Ils ne sont pas dédupliqués par personne. Un visiteur peut télécharger plusieurs fois.

**Pays absent ou surprenant.** Il vient du réseau en périphérie au moment de l’événement. VPN, passerelles d’entreprise et données absentes peuvent le modifier ou le masquer.

**Invités vérifiés, mais événements anonymes sur un lien privé.** C’est normal. La liste enregistre qui a validé le code. Les événements n’ont pas de colonne destinataire et ne sont pas attribuables à une adresse invitée.

**Les chiffres diffèrent du Centre d’aide.** Les statistiques de partage suivent une URL d’envoi. Le Centre d’aide compte les visites des pages de documentation dans un autre système. Définitions et déduplication sont indépendantes.

## Questions fréquentes

### Vues et téléchargements identifient-ils une personne ?

Non. Un visiteur public a un identifiant d’adresse hachée. Les événements restreints ne sont pas reliés à un destinataire nommé. La vérification est présentée séparément.

### Pourquoi actualiser n’ajoute-t-il pas une vue ?

Les vues mesurent les premières ouvertures par adresse hachée. Les visites répétées d’une même adresse sont dédupliquées.

### Peut-on garder l’historique après révocation ?

Oui. Les membres autorisés de l’espace de travail gardent accès aux statistiques, tandis que l’URL publique répond qu’elle est révoquée.

## Guides associés

- [Créer un lien de partage](/sharing/create-link)
- [Partager avec des destinataires e-mail désignés](/sharing/named-recipients)
- [Définir et vérifier l’expiration d’un lien](/sharing/link-expiry)
- [Révoquer un lien de partage](/sharing/revoke-link)