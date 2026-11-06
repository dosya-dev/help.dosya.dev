---
{
  "articleId": "hc-workspace-storage-member-quota",
  "locale": "fr",
  "revision": 1,
  "title": "Réagir au quota atteint lors de l’importation d’un membre",
  "summary": "Diagnostiquez le refus lié au stockage attribué à un membre, comparez les capacités de l’espace de travail et du compte, puis libérez du stockage ou relevez la bonne limite avant de réessayer.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-member-quota",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Examen local le 2026-10-14 de apps/web/src/pages/settings.tsx, apps/api/src/lib/quota.ts, apps/api/src/lib/upload/measured-quota.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/repo/repo-d1/gates.ts, apps/api/src/lib/workspace-do/repo/gates.ts et apps/api/src/lib/files/purge.ts. Aucune importation de production relancée.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "quota de stockage par membre d’espace de travail",
    "réglages du stockage d’espace de travail",
    "aide dosya",
    "stockage cloud en équipe"
  ],
  "sourceRevision": 5,
  "sourceHash": "3ba92472ac6c45b6fc2408a92be80048a9dc6b0edc0ed7a3ae07e2a579a317de"
}
---
**Stockage par membre** mesure les octets attribués à une personne qui importe et peut la bloquer même si l’espace de travail affiche encore de la place. Cette limite est indépendante du plafond total de l’espace.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" alt="Quota par membre en quatre étapes : règle commune à l’espace, réduction immédiate de l’usage actif par la corbeille, effet de la purge sur les totaux et un nouvel essai." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mise à la corbeille réduit aussitôt le total actif attribué à la personne. Le stockage de l’espace de travail et du compte reste consommé jusqu’à la purge irréversible. <a class="workflow-map-full" href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Notez taille du fichier, espace de travail actif, compte qui importe et message d’erreur complet.
- L’éditeur de paramètres exige **Accéder aux paramètres** et **Modifier le stockage par membre**.
- Mettre un fichier à la corbeille le retire du total actif du membre. Il reste compté dans le stockage de l’espace et du compte jusqu’à la purge définitive, irréversible.

## Étapes

1. Vérifiez que l’importation indique **You’ve reached your _N_ GB per-member storage limit**, et non un message d’espace de travail ou de compte.
2. Ouvrez **Paramètres de l’espace → Plafonds** et lisez **Stockage par membre** et **Plafond total de stockage de l’espace de travail**.
3. Comparez les octets attribués au membre, augmentés de la taille du fichier entrant, à sa limite avec 1 Go = 1 073 741 824 octets.
4. Mettez à la corbeille les fichiers jetables attribués à cette personne pour réduire son total, ou enregistrez une valeur par membre supérieure autorisée.
5. Réessayez après mise à jour des lignes actives ou de la limite. Purgez définitivement la corbeille seulement si le plafond de l’espace ou du compte exige aussi de la place.
6. Relancez uniquement l’importation refusée et vérifiez qu’elle aboutit sans dépasser les droits restants du propriétaire de l’espace.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Quota atteint à l’importation d’un membre : détail du stockage dosya avec capacités utilisées et disponibles de l’espace de travail." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Quota atteint à l’importation d’un membre : détail du stockage dosya avec capacités utilisées et disponibles de l’espace de travail. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Interaction des limites

La limite par membre ne peut dépasser le stockage du forfait du propriétaire ni contourner le plafond total de l’espace de travail. L’importation doit respecter les contrôles d’identifiant, rôle, fichier, membre, espace et compte.

La réservation finale fondée sur les octets mesurés est atomique : deux écritures simultanées ne peuvent prendre la même capacité restante de l’espace de travail. Un nouvel essai réussi augmente le stockage utilisé du nombre d’octets validés.

## Résultat attendu

Le nouvel essai contrôlé réussit si l’usage actif attribué au membre et le nouveau fichier respectent sa limite et les deux plafonds de stockage globaux. La mise à la corbeille peut lever le blocage lié à la limite du membre, mais l’usage sous les plafonds globaux reste inchangé jusqu’à la purge.

## Dépannage

**Le même message par membre persiste.** Vérifiez que les fichiers mis à la corbeille ont été importés par ce membre et ne sont plus actifs. Ceux d’une autre personne ne réduisent pas son total attribué.

**L’erreur devient une limite d’espace ou de compte.** Le blocage lié à la limite du membre est levé, mais la corbeille compte encore dans ces totaux globaux. Purgez définitivement le contenu jetable ou relevez le plafond atteint.

**Un seul client échoue.** Vérifiez sa taille maximale de fichier propre à l’identifiant et les limites d’utilisation du rôle.

## Guides associés

- [Examiner la répartition du stockage](/workspaces/storage-allocation)
- [Comprendre l’utilisation du stockage](/uploading/storage-usage)
