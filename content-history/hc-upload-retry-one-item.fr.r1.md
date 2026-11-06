---
{
  "articleId": "hc-upload-retry-one-item",
  "locale": "fr",
  "revision": 1,
  "title": "Relancez une seule importation en échec",
  "summary": "Relancez une ligne en échec tant que ses octets restent dans l’onglet. Après rechargement, resélectionnez un fichier de mêmes nom et taille pour préserver les éléments terminés.",
  "category": "uploading",
  "articleSlug": "upload-retry-one-item",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-15. Le comportement en production n’a pas été testé pour cette révision. Vérification dans : apps/web/src/pages/uploads.tsx, apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-runner.ts, apps/web/src/stores/uploads.ts, apps/api/src/pages/api/upload/init.ts.",
  "related": [
    "hc-failed-upload",
    "hc-cancel-upload"
  ],
  "keywords": [
    "relancer un seul élément importé",
    "détails de reprise d’importation",
    "aide dosya",
    "importation de fichiers"
  ],
  "sourceRevision": 5,
  "sourceHash": "ccbe6972e79352dc91a464f40d7d929b7235b0d2f6f1b10b98b976ab048cac17"
}
---
Utilisez **Réessayer** sur la ligne d’un élément à l’état **Erreur** tant que l’onglet conserve les octets du fichier. Seule cette ligne est remise en file. Les lignes terminées restent intactes et l’ancienne erreur disparaît pendant la tentative. **Tout réessayer** est une action distincte sur le lot.

Après rechargement, une ligne **Erreur** garde cet état, mais n’a plus les octets du fichier : Réessayer est désactivé sur sa ligne. **Tout réessayer** traite toutes les lignes Erreur. Celles sans octets deviennent **Interrompu**, les autres sont remises en file. C’est alors seulement que **Reprendre** apparaît sur chaque ligne interrompue. Une session multipart conserve les parties suivies par le serveur. Une importation par PUT unique repart de zéro.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-retry-one-item-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" alt="Relance en quatre étapes : erreur, correction, Tout réessayer après rechargement passant les lignes sans octets à Interrompu, puis vérification de Reprendre sur une seule ligne." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Corrigez d’abord la cause. Après rechargement, utilisez <strong>Tout réessayer</strong> pour passer d’Erreur à Interrompu, puis <strong>Reprendre</strong> seulement sur la ligne voulue. <a class="workflow-map-full" href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Développez **File d’importation** et lisez tout le message de la ligne en échec avant de décider qu’une nouvelle tentative peut réussir.
2. Corrigez la cause : rétablissez la connexion, libérez du stockage, donnez au fichier une extension autorisée, déverrouillez la destination ou obtenez le droit requis.
3. Si la ligne propose encore **Réessayer**, appuyez une fois sur sa commande. C’est la seule façon d’isoler une ligne Erreur avant un rechargement.
4. Si Réessayer est désactivé après rechargement, choisissez **Tout réessayer** en sachant que toutes les lignes Erreur sont concernées. Celles sans octets deviennent **Interrompu**. Choisissez ensuite **Reprendre** sur la ligne voulue et sélectionnez un fichier local de même nom et de même taille en octets.
5. Refusez un fichier ressemblant qui déclenche **Ce fichier ne correspond pas : son nom ou sa taille diffère.** Suivez la ligne reprise passant par **Dans la file d’attente** puis une progression en pourcentage, pendant que les lignes terminées restent **Terminé**.
6. Quand la ligne atteint **Terminé**, choisissez **Voir le fichier** ou **Aller à l’emplacement** et comparez le nom de destination et la taille affichée à ceux de la source.

<figure class="help-screenshot"><a href="/screenshots/upload-error-retry-2026-10-11.webp"><img src="/screenshots/upload-error-retry-2026-10-11.webp" alt="File d’importation dosya : recovery-example.txt en Erreur après une erreur réseau, avec l’action Réessayer à côté." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>La commande <strong>Réessayer</strong> à côté du fichier en échec permet d’isoler une seule tentative de reprise. <a href="/screenshots/upload-error-retry-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Réessayer sur une ligne remet seulement l’échec choisi en file. Après rechargement, la reprise par lot peut remettre en file tous les échecs ayant encore leurs octets et placer les autres à l’état Interrompu. Reprendre agit ensuite sur une seule ligne choisie. Une tentative réussie atteint **Terminé** sans relancer les transferts déjà terminés.

Le client attend automatiquement trois secondes et réessaie jusqu’à cinq fois après un refus lié aux transferts simultanés de l’espace de travail, avant de signaler une erreur. Ne cliquez pas plusieurs fois sur Réessayer pendant cette attente. Annuler stoppe les requêtes actives et marque la ligne **Annulé**. Retirer efface seulement l’entrée de la file. Une relance de même nom peut encore créer une version si un élément actif de ce nom existe maintenant dans la destination.

## Guides associés

- [Dépannez une importation en échec](/troubleshooting/failed-upload)
- [Annulez une importation en sécurité](/uploading/cancel-upload)
