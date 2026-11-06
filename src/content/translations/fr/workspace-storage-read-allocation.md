---
{
  "articleId": "hc-workspace-storage-read-allocation",
  "locale": "fr",
  "revision": 1,
  "title": "Lire le stockage attribué à l’espace de travail",
  "summary": "Interprétez le stockage utilisé, total et libre de l’espace de travail. Distinguez plafond strict et capacité disponible du compte, sans prendre le stockage attribué pour une réserve.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-read-allocation",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Vérifié localement le 14/10/2026 : apps/api/src/lib/quota.ts, pages/api/workspaces/index.ts, workspaces/[id]/index.ts, workspaces/[id]/upload-limits.ts, apps/web/src/components/layout/dashboard-sidebar.tsx et tests des vues de stockage. Aucune requête de production.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "lire le stockage attribué à l’espace de travail",
    "contrôles du stockage de l’espace de travail",
    "quota de stockage d’espace de travail",
    "stockage cloud en équipe"
  ],
  "sourceRevision": 5,
  "sourceHash": "593d49f7dd8ac1a51439946a1c73bc1ab4625410306303f11a1741630f20cce5"
}
---
Le sélecteur d’espace de travail résume le stockage qui tient réellement dans chaque espace. Lisez ensemble **Utilisé**, **Total** et **Libre** : le plafond de l’espace et la réserve du compte propriétaire s’appliquent simultanément.

Un plafond ne réserve pas d’octets. **Libre** est le minimum entre la capacité restante sous ce plafond et le droit restant sur tout le compte propriétaire. Les autres espaces de travail peuvent donc le réduire sans changement dans cet espace.

<figure class="help-screenshot"><a href="/screenshots/workspace-storage-read-allocation-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-storage-read-allocation-help-workflow-2026-10-14.webp" alt="Lecture du stockage d’espace de travail : octets utilisés, total affiché, espace libre effectif et capacité restante du compte partagée entre les espaces du propriétaire." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La ligne **… libres sur …** du sélecteur indique ce qui peut être importé. Consultez ensuite Plafonds pour savoir si le total vient d’un plafond de l’espace de travail. <a href="/screenshots/workspace-storage-read-allocation-help-workflow-2026-10-14.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Calcul des valeurs

| Champ | Calcul |
| --- | --- |
| **Utilisé** | Octets imputés à cet espace de travail, jamais négatifs. La corbeille compte jusqu’à son vidage définitif. |
| **Total** | Plafond explicite de l’espace en octets s’il existe, sinon droit de stockage effectif du compte propriétaire. |
| **Libre** | `max(0, min(total − workspace used, account limit − usage across all owned workspaces))`. |
| **plafond** | **Plafond total de stockage de l’espace de travail** × 1 073 741 824 octets, ou absent si l’espace n’est pas plafonné. |
| **usage du compte** | Somme des compteurs de stockage utilisé de tous les espaces possédés par le même compte. |

L’interface affiche des unités binaires : 1 Mo vaut 1 048 576 octets, 1 Go vaut 1 073 741 824 octets et 1 To vaut 1 099 511 627 776 octets. Dès 1 Go, l’affichage est arrondi. Utilisez donc les tailles exactes en octets pour tester une limite proche.

## Étapes

1. Ouvrez le sélecteur d’espace de travail et repérez l’espace voulu par son nom et son icône.
2. Notez sa ligne **… libres sur …**. La première valeur est l’espace libre effectif, la seconde le total de l’espace défini ci-dessus.
3. Passez dans cet espace et ouvrez **Paramètres → Plafonds** si votre rôle détient **Accéder aux paramètres**.
4. Lisez **Plafond total de stockage de l’espace de travail**. Avec un champ vide, le total correspond au droit du propriétaire. Il ne signifie pas zéro octet.
5. Comparez la **capacité restante sous le plafond de l’espace** au droit restant sur tout le compte propriétaire. La plus petite valeur explique l’espace libre effectif du sélecteur.
6. Vérifiez **Stockage par membre** si un importateur est bloqué malgré de l’espace libre. Cette règle distincte compte les octets existants du membre et le fichier entrant.
7. Pour une automatisation ou un client personnalisé, lisez la réponse des limites d’importation de l’espace. `storage_remaining_bytes` n’est qu’une indication : son cache de quota peut dater de 60 secondes. Le serveur d’importation tranche selon les octets mesurés.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Détail dosya distinguant le stockage utilisé dans l’espace de travail du droit de stockage restant sur tout le compte du propriétaire." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La capacité restante du compte est partagée entre tous les espaces de travail possédés. Le plafond d’un espace ne régit que les écritures dans celui-ci. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Exemples

Un compte a 100 Go au total et 80 Go utilisés dans ses espaces. L’espace de travail A a un plafond de 50 Go et utilise 20 Go. Son plafond laisse 30 Go, mais le compte 20 Go. L’espace A affiche donc 20 Go libres.

Un compte a 500 Go au total et 100 Go utilisés. L’espace de travail B a un plafond de 25 Go et utilise 24 Go. Il reste 400 Go au compte, mais 1 Go à l’espace. Celui-ci affiche donc 1 Go libre.

Mettre un fichier de 5 Go dans la corbeille ne change pas aussitôt le compteur utilisé. Supprimer définitivement ce contenu de la corbeille libère du stockage. Le déplacer dans un autre espace de travail du même compte peut changer les deux compteurs d’espace, mais ne réduit pas l’usage total du compte.

## Comprendre les valeurs inattendues

**L’espace paraît vide, mais presque plein.** Un autre espace de travail du même compte consomme le droit partagé. Ouvrez le Tableau de bord de l’espace du compte pour repérer l’usage des espaces possédés.

**Le total est un nombre rond inférieur au forfait.** Un **Plafond total de stockage de l’espace de travail** explicite est actif. Seule une personne détenant **Accéder aux paramètres** et **Modifier le plafond total de stockage** peut le modifier.

**L’importateur atteint une limite malgré l’espace libre.** Examinez **Stockage par membre**, **Taille maximale d’un fichier à importer**, les règles d’extension et les limites de l’identifiant. Le chiffre de stockage ne couvre que les capacités totales du compte et de l’espace de travail.

**La valeur ne reflète pas un transfert récent.** Actualisez après sa stabilisation. Les octets restants du contrôle préalable peuvent dater de 60 secondes, selon le cache. Le contrôle de fin mesure les octets réels avant de les enregistrer.

## Résultat attendu

La valeur libre notée correspond à la plus petite capacité restante applicable, sans devenir négative. Avant de changer les paramètres, vous pouvez expliquer si l’importation est limitée par le plafond de l’espace de travail, la réserve partagée du propriétaire ou une règle par membre ou fichier.

## Guides connexes

- [Examiner le stockage attribué](/workspaces/storage-allocation)
- [Comprendre le stockage utilisé](/uploading/storage-usage)
