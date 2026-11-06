---
{
  "articleId": "hc-upload-resume-after-network",
  "locale": "fr",
  "revision": 1,
  "title": "Reprenez une importation après une coupure réseau",
  "summary": "Récupérez une importation cloud interrompue par le réseau en réessayant dans le même onglet ou en resélectionnant la source originale après rechargement.",
  "category": "uploading",
  "articleSlug": "upload-resume-after-network",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 : apps/web/src/lib/upload-runner.ts, apps/web/src/lib/upload-persistence.ts, apps/web/src/stores/uploads.ts, apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-runner.test.ts, apps/web/src/lib/upload-persistence.test.ts, apps/api/src/lib/upload/body-pipeline.ts et apps/api/src/pages/api/upload/[sessionId]/status.ts. Vérifications : traitement d’Erreur réseau, conservation d’Erreur après rechargement, restauration des lignes en file/en cours à Interrompu, Tout réessayer sans objet File conservé, validation exacte du nom et de la taille par Reprendre, seuil multipart de 50 Mio, réutilisation des parties de 10 Mio, redémarrage des requêtes uniques, lignes de sessions terminées sans raccourcis vers les fichiers et éléments annulés. Capture existante de la ligne en échec examinée, aucun visuel modifié.",
  "related": [
    "hc-failed-upload",
    "hc-upload-recover-after-refresh",
    "hc-cancel-upload"
  ],
  "keywords": [
    "reprendre une importation après coupure réseau",
    "relancer une importation cloud en échec",
    "importation de fichier interrompue par le réseau",
    "file d’importation dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "84323685f19f91a038267a3cb695ce4c6f14f4d94767fda2ff61de9da68c803c"
}
---
Un transfert en échec peut afficher **Erreur réseau** sous une ligne **Erreur**. Si l’onglet détient encore la source, **Réessayer** remet cette ligne en file. Le rechargement garde une ligne **Erreur** en échec, mais retire ses octets. Choisissez **Tout réessayer** pour la passer à **Interrompu**, puis **Reprendre** pour resélectionner la source. Une ligne encore **Dans la file d’attente** ou **Importation** au rechargement devient immédiatement **Interrompu**.

## Avant de commencer

- Gardez les mêmes nom et taille pour le fichier original. Reprendre refuse une autre sélection avec **Ce fichier ne correspond pas : son nom ou sa taille diffère.**
- Confirmez l’espace de travail et la destination de la ligne. Réessayer ne déplace pas l’importation dans le dossier actuellement ouvert.
- Rétablissez une connexion stable avant de choisir une action. Des relances répétées ne réparent pas un réseau indisponible.

## Étapes : reprenez l’importation après une coupure réseau

1. Ouvrez **Importations** ou développez la liste d’importations en bas à droite.
2. Identifiez la ligne en échec par le nom du fichier, la taille, l’espace de travail et la destination. Notez l’erreur avant toute modification.
3. Rétablissez la connexion et vérifiez que le problème **Erreur réseau** est résolu en chargeant une page normalement.
4. Si l’onglet est resté ouvert et que **Réessayer** est actif sur la ligne **Erreur**, choisissez cette action. dosya efface l’ancienne erreur et remet le même élément à **Dans la file d’attente**.
5. Après rechargement, une ligne en échec reste normalement **Erreur**, avec Réessayer désactivé. Examinez tous les échecs, puis choisissez **Tout réessayer**. Les lignes sans source conservée passent à **Interrompu** et gardent leur ancienne erreur comme référence.
6. Choisissez **Reprendre** sur la ligne **Interrompu** concernée, sélectionnez l’original intact et confirmez le sélecteur. Une ligne en file ou en cours d’importation au rechargement peut démarrer ici, car la restauration l’a déjà marquée Interrompu.
7. Suivez le passage à **Dans la file d’attente** ou **Importation**. Attendez **Terminé**, puis utilisez **Voir le fichier** ou **Aller à l’emplacement** pour examiner le résultat stocké.

<figure class="help-screenshot"><a href="/screenshots/upload-error-retry-2026-10-11.webp"><img src="/screenshots/upload-error-retry-2026-10-11.webp" alt="Page d’importation dosya : recovery-example.txt à l’état Erreur après Erreur réseau, avec Réessayer disponible sur sa ligne." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption><strong>Erreur réseau</strong> apparaît sous le fichier concerné. Rétablissez la connexion, puis choisissez <strong>Réessayer</strong> sur sa ligne. <a href="/screenshots/upload-error-retry-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Relancez d’abord un seul élément concerné. **Tout réessayer** remet en file seulement les lignes dont les fichiers sont encore dans l’onglet. Les lignes rechargées passent à **Interrompu** pour que vous resélectionniez leurs sources.

## Résultat attendu

La ligne originale atteint **Terminé** et un fichier apparaît dans sa destination initiale. Au-delà de 50 Mio, le transfert multipart utilise des parties de 10 Mio et peut réutiliser celles que le serveur signale encore comme importées. Jusqu’à 50 Mio inclus, la requête unique repart de zéro après resélection.

Si le serveur indique qu’une session reprise est déjà terminée, la ligne passe à **Terminé** sans réimporter. Elle peut manquer d’un raccourci direct **Voir le fichier** ou **Aller à l’emplacement**. Ouvrez **Fichiers** et vérifiez manuellement la destination enregistrée.

## Limites et précisions importantes

- Réessayer poursuit le même élément de la file. Déposer le fichier dans la zone principale crée un autre élément et peut produire un doublon ou un conflit de nom.
- Au-delà de 50 Mio, les fichiers utilisent des parties multipart de 10 Mio et peuvent reprendre depuis celles encore signalées par le serveur. Reprendre lit l’état serveur sans se fier au pourcentage du navigateur.
- Jusqu’à 50 Mio inclus, les fichiers utilisent une seule requête sans parties réutilisables. La reprise relance donc la requête depuis zéro.
- Reprendre valide seulement le nom et la taille à la sélection. Gardez la source intacte : un autre fichier peut partager ces valeurs.
- Un rechargement garde au plus les 50 derniers enregistrements de file de ce navigateur, avec les métadonnées, pas le contenu local.
- dosya avertit avant fermeture ou rechargement si des lignes sont **Dans la file d’attente** ou **Importation**. L’arrêt du navigateur ou de l’appareil peut tout de même les interrompre.
- Une ligne volontairement placée à l’état **Annulé** ne peut pas reprendre. Vérifiez Fichiers, puis lancez une nouvelle importation si aucune copie terminée n’existe.

## Dépannage

**Réessayer est désactivé après rechargement.** La ligne reste bien **Erreur**, mais le navigateur n’a plus les octets du fichier source. Choisissez **Tout réessayer** pour la passer à **Interrompu**, puis **Reprendre** et resélectionnez l’original avec les mêmes nom et taille.

**La ligne est déjà Interrompu après rechargement.** Elle était en file ou en cours d’importation au rechargement. Sélectionnez directement **Reprendre**. **Tout réessayer** sert seulement à placer les lignes Erreur conservées en attente de reprise.

**Reprendre indique que le fichier ne correspond pas.** Sélectionnez l’original avec son nom et sa taille initiale en octets. Si la source a été modifiée ou remplacée, gardez la ligne interrompue comme référence et lancez volontairement une nouvelle importation.

**La ligne échoue à nouveau immédiatement.** Copiez le nouveau message. Les échecs de stockage, extension, droit, verrou de destination et limite de l’espace de travail exigent de corriger la cause indiquée avant une autre relance réseau.

**Deux lignes concernent le même fichier.** Ne relancez pas les deux sans cesse. Vérifiez si une copie est arrivée dans Fichiers, annulez la tentative active inutile et gardez la ligne dont la destination est correcte.

## Guides associés

- [Dépannez une importation en échec](/troubleshooting/failed-upload)
- [Reprenez après actualisation du navigateur](/uploading/upload-recover-after-refresh)
- [Annulez une importation](/uploading/cancel-upload)
