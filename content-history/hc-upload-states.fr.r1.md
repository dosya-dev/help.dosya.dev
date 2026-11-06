---
{
  "articleId": "hc-upload-states",
  "locale": "fr",
  "revision": 1,
  "title": "Comprendre la progression et les états d’importation",
  "summary": "Comprenez les états Dans la file d’attente, Importation, Terminé, Erreur, Interrompu et Annulé, puis choisissez l’action adaptée au transfert.",
  "category": "uploading",
  "articleSlug": "progress-and-states",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources locales vérifiées le 2026-10-14 : apps/web/src/lib/upload-types.ts, apps/web/src/stores/uploads.ts, apps/web/src/lib/upload-scheduler.ts, apps/web/src/lib/upload-runner.ts, apps/web/src/lib/upload-persistence.ts, apps/web/src/lib/upload-concurrency.ts, apps/web/src/components/uploads/upload-dock.tsx et apps/web/src/pages/uploads.tsx. Vérification des six états web, des libellés et actions par ligne, de la progression active pondérée par les octets, du réglage par défaut de trois fichiers et du plafond utilisateur de cinq, de la réduction selon le plafond de l’espace de travail, de l’attente de trois secondes en cas de transferts simultanés excessifs, de l’effacement des éléments terminés et de la restauration de l’état après rechargement. Les deux visuels inspectés restent inchangés.",
  "related": [
    "hc-upload-files",
    "hc-large-upload",
    "hc-failed-upload",
    "hc-cancel-upload"
  ],
  "keywords": [
    "progression de l’importation",
    "état de l’importation",
    "importation en attente",
    "importation",
    "terminé",
    "erreur",
    "interrompu",
    "annulé",
    "reprendre",
    "réessayer"
  ],
  "sourceRevision": 2,
  "sourceHash": "1c4239a40a93b30e538e4305a4c5319d65bcd7aaacf9310d77f6cd5d0e2dd2c1"
}
---
Appuyez-vous sur l’état de l’importation pour agir : **Dans la file d’attente** indique l’attente d’un créneau de transfert, **Importation** un transfert en cours, **Terminé** sa fin, **Erreur** une cause à corriger, **Interrompu** une source d’origine à resélectionner et **Annulé** un arrêt volontaire.

La file web dosya utilise **Interrompu**, et non « En pause », quand un transfert perd sa source dans le navigateur après un rechargement ou une interruption similaire. Suivez le libellé et l’action affichés dans votre application. Les commandes peuvent différer sur ordinateur ou mobile.

## Avant de commencer

- Ouvrez **Importations** dans l’espace de travail actif et dépliez la petite liste d’importation en bas à droite si elle est repliée.
- Identifiez le nom exact du fichier et sa destination. Des noms semblables peuvent correspondre à des tentatives distinctes.
- Gardez le fichier source disponible et inchangé jusqu’à la vérification de **Terminé** dans Fichiers.
- N’effacez pas une ligne en erreur, interrompue ou annulée avant d’avoir noté son message et vérifié la destination.

## Étapes : lisez l’état actuel

1. Repérez le fichier dans **File d’importation** ou dans la liste d’importation en bas à droite.
2. Retrouvez **Dans la file d’attente**, **Importation**, **Terminé**, **Erreur**, **Interrompu** ou **Annulé** dans le tableau ci-dessous.
3. Lisez ensemble le nom, les octets transférés, le pourcentage et le message. Le pourcentage d’un titre comme **Importation : 1/6 · 43 %** est calculé à partir des octets des éléments actifs, pas d’une simple moyenne de toutes les lignes.
4. Utilisez seulement l’action de la ligne : attendez, ou choisissez Annuler, Réessayer, Reprendre, Voir le fichier ou Aller à l’emplacement.
5. Après une action de récupération, attendez **Terminé** et examinez le fichier stocké.

| État web | Signification | Action adaptée |
| --- | --- | --- |
| **Dans la file d’attente** | L’élément attend le planificateur, un créneau de transfert ou la fin d’une attente liée aux transferts simultanés. | Gardez l’onglet ouvert et laissez les lignes actives finir. |
| **Importation** | dosya transfère le fichier. Pourcentage, octets et débit peuvent évoluer. | Gardez l’onglet et l’appareil actifs. Annulez seulement pour arrêter cette tentative. |
| **Terminé** | Le service a terminé cette importation. | Utilisez **Voir le fichier** ou **Aller à l’emplacement**, puis vérifiez la copie à destination. |
| **Erreur** | La tentative a échoué pour la cause indiquée. | Lisez et corrigez la cause, puis utilisez **Réessayer** si la source est encore disponible. |
| **Interrompu** | La ligne conservée n’a plus d’accès direct à sa source dans le navigateur, souvent après rechargement. | Choisissez **Reprendre** et sélectionnez à nouveau le fichier d’origine inchangé. |
| **Annulé** | Un utilisateur a arrêté cette tentative et le navigateur a oublié la référence à la source. | Cherchez une copie terminée dans Fichiers. Créez une nouvelle ligne si le fichier est encore nécessaire. |

<figure class="help-screenshot">
  <a href="/screenshots/upload-transfer-states-2026-10-12.webp"><img src="/screenshots/upload-transfer-states-2026-10-12.webp" alt="Page d’importation dosya : exemples fictifs de transferts en cours, en attente, terminés, en erreur, interrompus et annulés." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>L’interface web actuelle distingue six états. Lisez le nom et le message de chaque fichier avant de choisir Réessayer, Reprendre ou Annuler. Tous les exemples de cette capture proviennent de données locales contrôlées. <a href="/screenshots/upload-transfer-states-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : suivez un lot en cours

1. Laissez les lignes **Importation** avancer tant que leurs octets ou leur pourcentage évoluent.
2. Laissez les lignes **Dans la file d’attente** attendre les transferts actifs. **Options d’importation → Importations simultanées** vaut 3 par défaut et propose 1 à 5. Cette valeur est réduite automatiquement si le plafond de l’espace de travail est inférieur.
3. Vous pouvez consulter une autre page dans dosya : la liste en bas à droite reste disponible. Gardez l’onglet ouvert et évitez de recharger pendant les transferts.
4. Si le serveur indique des importations déjà en cours dans l’espace de travail, la file web attend 3 secondes et réessaie, jusqu’à cinq fois, avant d’afficher une erreur. Laissez la ligne en attente pendant ce délai contrôlé.
5. Si une ligne passe à **Erreur**, lisez son message. Les autres fichiers peuvent continuer : ne les relancez pas automatiquement.
6. Si un rechargement laisse une ligne **Interrompu**, choisissez **Reprendre** et sélectionnez sur votre appareil le fichier de même nom et de même taille. Ce contrôle aide à retrouver la source, sans prouver que son contenu est identique.
7. Attendez que chaque ligne requise soit **Terminé** ou présente une exception clairement comprise.

## Étapes : confirmez la fin du transfert

1. Choisissez **Voir le fichier** à côté d’une ligne Terminé, ou **Aller à l’emplacement** pour son dossier.
2. Vérifiez l’espace de travail actif, le dossier, le nom et la taille dans **Fichiers**.
3. Ouvrez ou téléchargez le fichier **Terminé** et effectuez les contrôles d’intégrité exigés par votre processus.
4. Utilisez **Effacer les éléments terminés** après vérification. Cela range l’historique de la file sans supprimer les fichiers importés.

<figure class="help-screenshot">
  <a href="/screenshots/upload-completed-2026-10-10.webp"><img src="/screenshots/upload-completed-2026-10-10.webp" alt="Ligne terminée de la file d’importation dosya, avec les actions de consultation du fichier et d’accès à son emplacement pour vérification." width="1160" height="460" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Terminé</strong> est le résultat de transfert attendu. Utilisez les actions de destination pour vérifier le fichier réellement stocké avant d’effacer la ligne. <a href="/screenshots/upload-completed-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

Vous distinguez un fichier en attente, en cours de transfert, terminé, en erreur, récupérable ou arrêté volontairement. Vous utilisez l’action de la ligne concernée et vérifiez l’élément Terminé à destination, sans relancer tout le lot.

## Limites de l’affichage de progression

- La progression concerne la tentative de transfert actuelle. Elle ne remplace pas la vérification du fichier à destination.
- Pourcentage, octets transférés et débit peuvent être actualisés à des intervalles différents. Une valeur momentanément stable ne suffit pas à conclure à un échec.
- Le titre du lot résume plusieurs fichiers. Il peut indiquer une importation active pendant qu’une autre ligne attend, est terminée ou en erreur.
- Le navigateur garde au plus les 50 dernières lignes. **Effacer les éléments terminés** retire les lignes terminées, en erreur et annulées, en gardant celles en attente, en cours d’importation et interrompues.
- Les applications web, sur ordinateur et mobiles peuvent avoir des dispositions ou libellés différents. Ces instructions décrivent l’application web anglaise actuelle.

## Dépannage

**Un fichier reste Dans la file d’attente après la fin des autres.** Vérifiez chaque ligne active et la limite de transferts simultanés de l’espace de travail. Un refus temporaire peut écarter l’élément de la file exécutable durant 3 secondes. Après cinq nouveaux essais contrôlés infructueux, la ligne passe à Erreur.

**Le pourcentage n’a pas évolué.** Vérifiez si les octets ou le débit changent et si la connexion est disponible. Laissez à la requête active le temps de finir sa partie en cours. Si la ligne passe à Erreur, analysez son message plutôt que d’ajouter un doublon.

**La page indique Erreur.** Corrigez la cause indiquée : réseau, stockage, autorisation, destination ou type de fichier, puis choisissez Réessayer. Consultez [Dépanner une importation en échec](/troubleshooting/failed-upload).

**La page indique Interrompu.** Dépliez la liste d’importation en bas à droite et choisissez Reprendre. Sélectionnez à nouveau le fichier d’origine inchangé. Le [guide de reprise après une coupure réseau](/uploading/upload-resume-after-network) précise quand dosya réutilise les parties précédentes ou recommence.

**La page indique Annulé, mais j’ai encore besoin du fichier.** Vérifiez d’abord Fichiers. Sans copie terminée, ajoutez à nouveau la source pour une nouvelle importation. Une tentative annulée ne propose pas Reprendre.

**La ligne indique Terminé, mais je ne trouve pas le fichier.** Utilisez **Voir le fichier** ou **Aller à l’emplacement** et vérifiez l’espace de travail. L’importation garde la destination choisie à l’ajout de cette tentative. Changer de dossier ensuite affecte les nouveaux éléments.

## Questions fréquentes

### Puis-je consulter une autre page dosya pendant une importation ?

Oui. Les importations de la liste globale peuvent continuer pendant la navigation dans l’application web. Gardez l’onglet ouvert et l’appareil éveillé.

### Pourquoi une importation attend-elle quand un autre fichier semble terminé ?

La requête précédente peut encore libérer son créneau, un autre élément être actif, ou l’espace de travail imposer moins de transferts simultanés. Examinez toutes les lignes et attendez une courte transition avant de conclure à un blocage.

### Interrompu et Annulé signifient-ils la même chose ?

Non. Interrompu peut proposer **Reprendre** après resélection de l’original. Annulé indique un arrêt volontaire : lancez une nouvelle importation s’il n’existe aucune copie terminée.

## Guides associés

- [Importer des fichiers et des dossiers](/uploading/files-and-folders)
- [Importer des fichiers volumineux avec le stockage disponible](/uploading/large-files)
- [Dépanner une importation en échec](/troubleshooting/failed-upload)
- [Annuler une importation sans risque](/uploading/cancel-upload)
