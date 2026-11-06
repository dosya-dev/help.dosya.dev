---
{
  "articleId": "hc-workspace-region-routing",
  "locale": "fr",
  "revision": 1,
  "title": "Comprendre la région de stockage et le routage d’un espace de travail",
  "summary": "Vérifiez l’emplacement choisi à la création de l’espace de travail, comprenez le placement régional et le routage, puis migrez les données en toute sécurité si un autre emplacement est requis.",
  "category": "workspaces",
  "articleSlug": "region-and-routing",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Vérifié localement le 14/10/2026 : apps/web/src/pages/create-workspace.tsx, settings.tsx, apps/api/src/pages/api/regions.ts, workspaces/index.ts, workspaces/[id]/index.ts, lib/workspace/region.ts, lib/workspace-do/location.ts et leurs tests. Aucune requête de production.",
  "related": [
    "hc-create-workspace-region",
    "hc-switch-workspaces"
  ],
  "keywords": [
    "région de stockage",
    "emplacement des données",
    "routage des transferts",
    "stockage cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "e9bc894eb1ca3e5d5244831e358bc674c23c52c706440454ba1341b13f8bc2ba"
}
---
L’**Emplacement** se choisit à la création de l’espace de travail. dosya utilise cette valeur enregistrée pour placer le service de l’espace et choisir le compartiment objet régional approuvé. Les importations ne peuvent remplacer cet emplacement fichier par fichier.

L’emplacement de l’espace de travail est fixe. Un chemin réseau plus rapide, un point de présence proche, une adresse de protocole ou le lieu d’importation ne le modifie pas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/region-and-routing-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/region-and-routing-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" alt="Examen de l’emplacement de l’espace de travail : choix immuable à la création, valeur actuelle des paramètres et plan de copie vérifié vers un autre emplacement." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lisez l’Emplacement enregistré dans Informations sur l’espace de travail. Si vos besoins changent, créez un espace de destination et vérifiez ses copies avant de supprimer les données source. <a class="workflow-map-full" href="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/region-and-routing-workflow-map-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Choix de l’emplacement

Le formulaire de création charge le catalogue actuel et présélectionne un emplacement d’après le pays ou continent de la requête. Sans catalogue, le formulaire reste utilisable et le serveur choisit une suggestion. Sans information géographique, l’emplacement de repli est Sydney (`ap-southeast-2`). Un code envoyé non reconnu est refusé avec **Unknown location**.

Le catalogue propose actuellement 46 villes d’Amérique du Nord et du Sud, d’Europe, d’Asie-Pacifique, du Moyen-Orient et d’Afrique. Le nom de ville est le choix présenté au créateur. Plusieurs noms peuvent correspondre au même compartiment régional ou indice de placement du service. Neuf choix d’États membres de l’UE utilisent sa juridiction. Londres et Istanbul figurent dans le catalogue européen, sans cette association à la juridiction de l’UE.

<figure class="help-screenshot"><a href="/screenshots/workspace-location-picker-2026-10-12.webp"><img src="/screenshots/workspace-location-picker-2026-10-12.webp" alt="Sélecteur Emplacement de Créer un espace de travail, avec une ville choisie avant l’envoi de l’emplacement définitif." width="448" height="780" loading="lazy" decoding="async" /></a><figcaption>Le sélecteur Emplacement apparaît à la création : l’espace de travail ne pourra pas être réaffecté ensuite. <a href="/screenshots/workspace-location-picker-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Passez dans l’espace de travail dont vous devez vérifier l’emplacement.
2. Ouvrez **Paramètres → Informations sur l’espace de travail** et lisez la ligne **Emplacement** non modifiable. Elle affiche la ville et, s’il diffère, le code régional enregistré entre parenthèses.
3. Comparez cette valeur à la région retenue par votre organisation pour ses données. Ne déduisez pas l’emplacement de stockage de la latence, de la géolocalisation IP ou de l’adresse d’une intégration.
4. Si l’emplacement convient, gardez-le. Aucune commande Enregistrer ne permet de le modifier.
5. S’il faut un autre emplacement, ouvrez **Créer un espace de travail**, choisissez l’**Emplacement** de destination et fixez, au besoin, un plafond de stockage dans la capacité non attribuée du compte.
6. Copiez ou importez un échantillon contrôlé dans le nouvel espace. Vérifiez nom, taille exacte en octets, contenu et espace de destination choisi avant de déplacer toutes les données.
7. Sous **Destination access**, recréez au besoin adhésions, identifiants API, liens de partage, demandes de fichiers et cibles d’automatisation. Ces entrées propres à un espace ne deviennent pas des ressources de destination par la seule copie des octets.
8. Gardez la source jusqu’au rapprochement du nombre de fichiers et d’octets et à l’utilisation des nouveaux liens par les destinataires ou intégrations. Supprimer l’espace source efface définitivement ses fichiers restants, versions, corbeille, partages et membres.

## Détails du routage sans effet sur l’emplacement

- La position approximative de la personne qui importe peut être enregistrée comme métadonnée d’origine si le réglage de l’espace de travail est actif. Elle est sans rapport avec le placement des objets.
- Le navigateur importe et télécharge via des URL d’objets signées de courte durée pour le compartiment attribué à l’espace. La requête peut traverser le réseau Cloudflare sans modifier le choix enregistré.
- Les clients compatibles S3 utilisent leur région de signature et adresse de passerelle documentées. Cette configuration ne prouve pas un déplacement de l’espace.
- Une copie dans le même espace conserve sa région dans les métadonnées des fichiers. Un espace de destination écrit de nouvelles entrées selon son propre placement.

## Erreurs et résolution

**Location is fixed when a workspace is created.** Le serveur renvoie HTTP 409 à toute modification de `default_region`. Aucun rôle ni droit ne peut y déroger. Créez un espace de travail à l’emplacement requis et effectuez une migration vérifiée.

**Couldn't load the list of locations. Try again.** Relancez la requête du catalogue. S’il reste indisponible, la création peut continuer sans choix manuel et le serveur retiendra sa suggestion géographique actuelle.

**Choisissez un emplacement pour cet espace de travail.** Le sélecteur est chargé, mais aucun choix n’est fait. Choisissez la ville approuvée avant l’envoi.

**Il reste seulement … Go non attribués dans votre forfait.** Le plafond facultatif de destination dépasse l’espace restant en Go entiers. Réduisez-le, baissez celui d’un autre espace dont vous êtes propriétaire ou ajoutez du stockage.

**Free plan allows a maximum of 3 workspaces. Upgrade to create more.** Le choix régional ne dépend pas du forfait. Mais à trois espaces possédés, un propriétaire au forfait gratuit doit mettre à niveau son forfait ou réduire ce nombre avant de créer l’espace de destination.

## Résultat attendu

Informations sur l’espace de travail garde le même emplacement immuable après actualisation. Si une migration était requise, l’espace de destination affiche son choix distinct. Les copies vérifiées y restent accessibles avant tout nettoyage irréversible de la source.

## Guides connexes

- [Créer un espace de travail et choisir l’emplacement](/workspaces/create-and-choose-region)
- [Changer d’espace de travail](/account/switch-workspaces)
