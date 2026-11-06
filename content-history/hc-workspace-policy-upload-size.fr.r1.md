---
{
  "articleId": "hc-workspace-policy-upload-size",
  "locale": "fr",
  "revision": 1,
  "title": "Définir la taille maximale d’importation d’un espace de travail",
  "summary": "Fixez la taille maximale d’un fichier importé, comprenez l’application en Gio selon les méthodes d’importation et testez la limite sans risquer les données de production.",
  "category": "workspaces",
  "articleSlug": "workspace-policy-upload-size",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Vérifié localement le 14/10/2026 : apps/web/src/pages/settings.tsx, apps/api/src/pages/api/workspaces/[id]/settings.ts, upload-limits.ts, lib/upload/extension-policy.ts, init-gates.ts, measured-quota.ts et leurs tests de limites. Aucun réglage ni importation tenté en production.",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "politique de taille d’importation d’espace de travail",
    "application des politiques d’espace de travail",
    "taille maximale d’un fichier à importer",
    "stockage cloud en équipe"
  ],
  "sourceRevision": 5,
  "sourceHash": "58c3fe2660de6a62b62a31aee59aee8e2e4c81a9afb61972e3eee622a120e6a1"
}
---
**Taille maximale d’un fichier à importer** est le plafond d’un fichier pour tout l’espace de travail. Il s’applique indépendamment du stockage du compte, du plafond total de l’espace, du stockage par membre, des importations simultanées et des limites d’un identifiant API.

La valeur affichée en GB (Go) est appliquée en octets binaires : un GB saisi vaut 1 073 741 824 octets. Cette règle accepte un fichier exactement au plafond et refuse un octet de plus.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-upload-size-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-policy-upload-size-help-workflow-2026-10-14.webp" alt="Politique de taille d’importation : saisie d’un maximum entier en Go pour l’espace de travail, puis tests de fichiers en dessous et au-dessus." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Enregistrez **Taille maximale d’un fichier à importer**, puis vérifiez la limite avec des fichiers jetables dont vous connaissez la taille exacte en octets. <a href="/screenshots/workspace-policy-upload-size-help-workflow-2026-10-14.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Droits et règles de valeur

Les rôles intégrés Propriétaire et Admin peuvent modifier ce champ. Un rôle personnalisé exige **Accéder aux paramètres** et **Modifier la taille maximale des fichiers**. Les membres sans droit de modification peuvent néanmoins lire la limite d’importation applicable avant d’envoyer des fichiers.

Pour une politique pratique, utilisez un entier d’au moins 1 Go. L’API arrondit les paramètres de stockage en Go entiers, accepte un champ vide pour lever ce plafond et refuse une valeur dépassant le stockage effectif auquel le propriétaire a droit. Les valeurs négatives ou non numériques sont rejetées. Saisir `0` crée une limite de zéro octet et bloque tout fichier non vide. Videz plutôt le champ pour ne pas fixer de plafond par fichier dans l’espace de travail.

Le serveur contrôle la taille déclarée avant d’ouvrir une importation reprenable, puis les octets réellement reçus à la fin. Sous-déclarer un fichier ne contourne pas la règle. Ce contrôle commun couvre les sessions d’importation ordinaires et les réceptions dont les octets sont mesurés, dont les lots, la synchronisation et l’importation distante. Un client ou protocole peut imposer une limite moindre.

## Étapes

1. Passez dans l’espace de travail concerné, puis ouvrez **Paramètres → Plafonds**.
2. Repérez **Taille maximale d’un fichier à importer**. Vérifiez le suffixe **GB** (Go) et que vous ne modifiez ni **Stockage par membre** ni **Plafond total de stockage de l’espace de travail**.
3. Saisissez la valeur approuvée en Go entiers. Ne dépassez pas la capacité du forfait affichée pour le droit de stockage effectif du propriétaire.
4. Sélectionnez l’icône Enregistrer près de la ligne. La confirmation indique **Plafond actualisé** et **Le plafond a été enregistré.**
5. Actualisez **Paramètres → Plafonds** et vérifiez que le nombre est conservé.
6. Importez un fichier jetable nettement sous la limite. Vérifiez la fin de l’importation et sa taille exacte en octets.
7. Essayez un second fichier jetable plus grand que `configured GB × 1,073,741,824`. Le serveur doit le refuser avec le message de limite de taille de l’espace, sans publier de fichier terminé.
8. Supprimez le fichier de test accepté et videz la corbeille pour libérer ses octets du stockage comptabilisé si nécessaire.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Paramètres Plafonds : ligne Taille maximale d’un fichier à importer et commande Enregistrer propre au champ." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Le maximum par fichier a son propre droit et sa commande Enregistrer. Le modifier n’augmente ni la capacité du compte ni le total de l’espace de travail. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Ce que reçoivent les utilisateurs et les clients

- Les réponses préalables exposent `max_file_size_gb` aux membres authentifiés de l’espace de travail pour avertir avant l’envoi.
- Un fichier dépassant la limite est refusé avec le message **Le fichier dépasse la taille maximale de … Go pour cet espace de travail.**
- Une limite d’octets plus stricte liée à un identifiant peut d’abord entraîner son propre refus HTTP 413. Les deux règles doivent être respectées.
- Le corps multipart doit aussi correspondre à la taille déclarée à l’initialisation. S’il est trop grand, le serveur peut renvoyer **Upload body is larger than the file_size declared at init**.
- La route dédiée aux petits lots a un plafond de transport indépendant de 5 Mio par fichier et peut indiquer **File too large for batch**, même si le réglage de l’espace est supérieur.

Baisser cette valeur ne redimensionne ni ne supprime les fichiers existants et versions terminées. La nouvelle limite régit les ajouts d’octets suivants, dont une nouvelle version importée sous un nom de fichier existant.

## Dépannage

**You don't have permission: change max file size.** Demandez à un propriétaire d’accorder ce droit précis et l’accès à la page Paramètres, ou faites enregistrer la règle par un administrateur autorisé.

**max_file_size_gb must be a positive number or empty.** Retirez texte et valeurs négatives. Saisissez un entier en Go ou laissez vide pour ne fixer aucun maximum par fichier propre à l’espace de travail.

**max file size gb cannot exceed your plan's … GB storage limit. Upgrade your plan for more.** Réduisez la valeur au plafond du forfait indiqué en Go. Aucun fichier ne peut dépasser tout le droit de stockage effectif.

**Un fichier apparemment sous la limite est refusé.** Vérifiez ses octets réels, pas la taille arrondie du système, puis les limites de l’identifiant, du forfait, du stockage total de l’espace, du membre, des extensions et de la route par lots.

**La confirmation d’enregistrement n’apparaît pas.** L’interface indique **Couldn't save** et conserve la valeur serveur précédente. Rechargez Paramètres avant de vous fier au nombre modifié.

## Résultat attendu

Le maximum enregistré en Go entiers persiste après actualisation. Un fichier de test sous le plafond d’octets ou exactement à celui-ci peut passer cette règle. Un fichier trop gros est refusé avant de devenir un élément terminé de l’espace de travail. Aucun fichier existant n’est supprimé par le changement de paramètres.

## Guides connexes

- [Définir les politiques d’espace de travail](/workspaces/policies)
- [Choisir les rôles](/workspaces/roles)
