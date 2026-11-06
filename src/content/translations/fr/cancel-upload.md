---
{
  "articleId": "hc-cancel-upload",
  "locale": "fr",
  "revision": 1,
  "title": "Annulez une importation en toute sécurité",
  "summary": "Arrêtez l’importation souhaitée, en attente ou en cours, vérifiez les autres transferts et recherchez une copie complète dans Fichiers.",
  "category": "uploading",
  "articleSlug": "cancel-upload",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées le 2026-10-14 dans apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-runner.ts, apps/web/src/stores/uploads.ts, apps/web/src/lib/upload-persistence.ts, apps/api/src/pages/api/upload/[sessionId].ts, apps/api/src/lib/upload/stale-multiparts.ts, avec les tests ciblés d’annulation, de persistance et de sessions multiparties inactives. Les captures montrent des transferts fictifs. Le délai de nettoyage en production n’a pas été mesuré. Correction ciblée du délai d’inactivité vérifiée le 2026-10-23 dans apps/api/src/lib/upload/stale-multiparts.ts et apps/api/src/lib/repo/repo-d1/sessions.ts : le nettoyage des sessions multiparties devient possible après 24 heures sans activité selon updated_at. Les écritures de parties, les refus et les demandes de finalisation actualisent cette activité. Le seuil de 10 minutes pour une session jamais démarrée et le nettoyage de secours du compartiment après 7 jours restent inchangés. La date de révision de l’article complet et les captures conservent leur portée initiale. Aucun nettoyage ni aucune importation n’a été exécuté en production.",
  "related": [
    "hc-upload-states",
    "hc-upload-files",
    "hc-large-upload",
    "hc-failed-upload"
  ],
  "keywords": [
    "annuler une importation",
    "arrêter une importation",
    "annulé",
    "file d’attente des importations",
    "importation partielle",
    "fichier complet",
    "effacer l’historique des importations"
  ],
  "sourceRevision": 3,
  "sourceHash": "f59e78f4cc36a2ec01bcfecb089d5790d575fde60ea3fb22d84d9e34f09918b7"
}
---
Annulez une importation à l’état **Dans la file d’attente** ou **Importation** dans la liste en bas à droite. La croix X affiche l’infobulle **Annuler**. Un clic droit sur la ligne propose **Annuler l’importation**. Ces deux actions sont immédiates, sans confirmation. Vérifiez donc d’abord le nom du fichier.

Annuler une tentative ne supprime pas un fichier déjà à l’état **Terminé** et n’annule pas les autres lignes. Après l’annulation, vérifiez dans **Fichiers** ce qui est réellement stocké.

## Avant de commencer

- Vérifiez l’espace de travail actif et la destination souhaitée.
- Lisez le nom exact, la taille et l’état du fichier. Des noms proches peuvent désigner une ancienne copie complète et une nouvelle tentative.
- Gardez le fichier source pour pouvoir l’importer plus tard. L’annulation supprime la référence du navigateur à cette source. La commande **Reprendre** n’est alors plus disponible sur cette ligne.
- Laissez les importations nécessaires se poursuivre. L’annulation vise uniquement la ligne sélectionnée : choisissez-la avec soin.

## Étapes : annulez l’importation souhaitée

1. Développez la liste des importations en bas à droite de l’application web.
2. Repérez la bonne ligne. Un élément en cours affiche sa progression et une croix X. Un élément en attente peut aussi être annulé avant son démarrage.
3. Sélectionnez la croix X nommée **Annuler**, ou faites un clic droit sur cette ligne et choisissez **Annuler l’importation**.
4. L’action est immédiate. L’interface web actuelle ne demande pas de confirmation.
5. Vérifiez que la ligne passe à **Annulé**. Les autres lignes en cours, en attente ou terminées doivent conserver leur état.

<figure class="help-screenshot">
  <a href="/screenshots/upload-cancel-control-2026-10-12.webp"><img src="/screenshots/upload-cancel-control-2026-10-12.webp" alt="Liste des importations dosya : archive en cours sélectionnée, avec l’action Cancel upload dans son menu contextuel." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Vérifiez le nom du fichier avant de choisir <strong>Cancel upload</strong>. L’application web actuelle ne demande pas de confirmation. L’archive et l’image terminée sont des données fictives de test local. <a href="/screenshots/upload-cancel-control-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : vérifiez le résultat

1. Vérifiez que la ligne souhaitée indique **Annulé**. Si elle affiche encore **Importation**, assurez-vous d’avoir utilisé la commande de cette ligne.
2. Contrôlez les autres transferts. Une ligne terminée doit rester à l’état **Terminé**. Un autre fichier en cours ou en attente doit poursuivre son importation selon son état.
3. Ouvrez **Fichiers** et vérifiez la destination souhaitée. L’annulation arrête les requêtes du navigateur, mais un fichier dont l’importation vient de se terminer peut déjà être enregistré comme complet.
4. Si un fichier du même nom existe, comparez sa taille, sa date de modification, ses versions ou son contenu. Il peut s’agir d’une ancienne copie complète, et non de la tentative annulée.
5. Si vous avez toujours besoin du fichier annulé et que vous n’avez vérifié aucune copie complète, relancez une importation à partir de l’original inchangé.

<figure class="help-screenshot">
  <a href="/screenshots/upload-canceled-result-2026-10-12.webp"><img src="/screenshots/upload-canceled-result-2026-10-12.webp" alt="Liste des importations dosya après annulation : archive marquée Canceled et image distincte toujours marquée Done." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>L’archive sélectionnée affiche <strong>Canceled</strong>, tandis que l’image distincte reste <strong>Done</strong>. L’annulation s’applique à un seul transfert. Vérifiez dans **Fichiers** quels fichiers complets sont présents. <a href="/screenshots/upload-canceled-result-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : consultez **Fichiers** avant de vider la liste

1. Notez les erreurs ou les états dont vous avez encore besoin.
2. Vérifiez les fichiers terminés avec **Voir le fichier**, **Aller à l’emplacement** ou **Fichiers**.
3. Utilisez **Effacer les éléments terminés** sur la page d’importation, ou **Effacer** dans le panneau inférieur, uniquement pour effacer les lignes sans transfert actif. Ces commandes retirent les entrées terminées, en erreur ou annulées, mais conservent celles en attente, en cours ou interrompues.
4. Supprimez un fichier complet non souhaité depuis **Fichiers**, avec l’action habituelle de suppression. Effacer sa ligne d’importation ne supprime pas le fichier stocké.

## Résultat attendu

La tentative choisie, en cours ou en attente, passe à l’état **Annulé**. Les autres transferts conservent leur état. **Fichiers** contient uniquement les copies dont l’importation s’est achevée indépendamment de cette tentative. Si vous avez encore besoin du fichier annulé, relancez l’importation depuis l’original après avoir recherché une copie complète existante.

## Limites et fonctionnement du nettoyage

- **Annuler** interrompt toutes les requêtes de transfert de données actives pour ce fichier, y compris les parties envoyées en parallèle. Les autres lignes ont leurs propres requêtes et continuent.
- Un fichier déjà **Terminé** est complet : la commande d’annulation du transfert ne permet pas de revenir en arrière. Pour le supprimer, passez par **Fichiers**.
- La présence ou l’absence d’une ligne dans la liste ne constitue pas un inventaire du stockage. Vérifiez **Fichiers**, les versions et la corbeille si nécessaire.
- Les parties d’une importation inachevée ne constituent pas un fichier complet dans le cloud et sont nettoyées séparément. Une session dont la première partie n’est jamais arrivée devient inactive après **10 minutes**. Une session multipartie démarrée peut être nettoyée par l’application après **24 heures** sans activité. Les parties, les refus et les demandes de finalisation peuvent actualiser l’heure de cette activité. Le cycle de vie de **7 jours** du compartiment assure le nettoyage de secours. Ces délais ne garantissent pas une baisse immédiate de l’utilisation affichée au tableau de bord.
- Effacer l’historique ne change que l’affichage local. Cela n’annule aucun transfert actif, ne supprime aucun fichier complet et ne prouve pas que les données partielles ont été nettoyées.
- L’annulation est irréversible pour cette tentative. Si vous avez encore besoin du contenu, relancez une importation après avoir vérifié qu’aucune copie complète ni nouvelle version non souhaitée n’existe déjà.

## Dépannage

**J’ai annulé le mauvais fichier.** Gardez l’original et vérifiez immédiatement **Fichiers**. Si la tentative choisie n’était pas terminée, ajoutez à nouveau cet original. Ne relancez pas les autres lignes à l’état **Terminé**.

**Le fichier apparaît encore dans Fichiers.** Son importation a pu se terminer avant l’annulation, ou il peut s’agir d’une ancienne copie du même nom. Comparez sa taille, sa date, ses versions et son contenu. Pour supprimer un fichier complet vérifié, utilisez la commande de suppression dans **Fichiers**.

**L’espace de stockage disponible n’a pas changé immédiatement.** Le nettoyage des parties terminées et la mise à jour des compteurs d’utilisation peuvent se faire séparément. Vérifiez d’abord **Fichiers** et la corbeille, puis actualisez après l’arrêt des transferts. Si l’espace utilisé reste inexpliqué après le délai d’inactivité indiqué, contactez l’assistance avec l’heure d’annulation et la taille approximative.

**La ligne Annulé a disparu après Effacer.** Cette commande retire l’historique des transferts de l’affichage. Vérifiez le résultat dans **Fichiers**. S’il n’existe aucune copie complète et que le fichier reste nécessaire, relancez son importation.

**La commande Annuler n’est pas proposée.** Un élément **Terminé** est complet. Une ligne **Erreur**, **Interrompu** ou **Annulé** ne transfère rien. Utilisez la commande disponible : **Réessayer**, **Reprendre** ou **Retirer**.

**Une autre importation s’est aussi arrêtée.** Vérifiez son état et son message. Une perte de connexion ou la fermeture de la page peut interrompre plusieurs lignes, même si l’annulation ne vise qu’un transfert.

## Questions fréquentes

### Puis-je annuler une importation sans arrêter les autres ?

Oui. L’annulation vise la ligne choisie. Vérifiez que les autres continuent ou restent à l’état **Terminé** après l’action.

### Un fichier incomplet est-il conservé après l’annulation ?

L’état **Annulé** ne prouve pas qu’un fichier utilisable existe dans le cloud. Vérifiez **Fichiers** : l’importation peut se terminer juste avant votre clic. Les parties inachevées de l’importation multipart sont nettoyées séparément et ne figurent pas comme fichier complet.

### Puis-je annuler un fichier marqué Terminé ?

Non. **Terminé** indique une importation achevée. Consultez ou supprimez le fichier dans **Fichiers**.

### Puis-je reprendre une importation annulée ?

Non. **Reprendre** concerne une tentative à l’état **Interrompu**. Si vous avez encore besoin du fichier annulé, relancez son importation depuis l’original.

## Guides associés

- [Comprendre la progression et les états des transferts](/uploading/progress-and-states)
- [Importer des fichiers et des dossiers](/uploading/files-and-folders)
- [Importer de gros fichiers selon l’espace de stockage disponible](/uploading/large-files)
- [Résoudre un problème d’importation](/troubleshooting/failed-upload)
