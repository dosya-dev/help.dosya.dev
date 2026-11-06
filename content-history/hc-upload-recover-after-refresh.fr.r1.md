---
{
  "articleId": "hc-upload-recover-after-refresh",
  "locale": "fr",
  "revision": 1,
  "title": "Reprenez une importation après actualisation du navigateur",
  "summary": "Reprenez une importation interrompue en resélectionnant le même fichier source, puis vérifiez la copie cloud terminée sans créer de doublon.",
  "category": "uploading",
  "articleSlug": "upload-recover-after-refresh",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées le 2026-10-14 : apps/web/src/lib/upload-persistence.ts, apps/web/src/lib/upload-runner.ts, apps/web/src/stores/uploads.ts, apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-persistence.test.ts, apps/web/src/lib/upload-runner.test.ts, apps/api/src/pages/api/upload/[sessionId]/status.ts, apps/api/src/pages/api/upload/[sessionId]/complete.ts et tests locaux ciblés. Les captures gardent des échantillons isolés et correspondent aux commandes Interrompu et Terminé actuelles. Correction ciblée vérifiée le 2026-10-23 dans apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/web/src/lib/upload-types.ts, apps/web/src/lib/upload-runner.ts et apps/web/src/pages/uploads.tsx. Unités binaires multipart corrigées ; distinction, le cas échéant, entre destination originale d’une ligne conservée et options actuelles des nouvelles lignes. La date de vérification complète et les captures gardent leur périmètre initial. Aucune importation en production effectuée.",
  "related": [
    "hc-failed-upload",
    "hc-upload-states",
    "hc-cancel-upload"
  ],
  "keywords": [
    "reprendre une importation après actualisation",
    "importation interrompue dans le navigateur",
    "resélectionner le fichier à importer",
    "reprendre une importation de fichier cloud",
    "file d’importation dosya"
  ],
  "sourceRevision": 4,
  "sourceHash": "c6cc03e3256353d1da9a713bcd11b111eeb8124482a0594ecf9d2767a2be3fee"
}
---
L’actualisation conserve les métadonnées récentes de la file dans le stockage local. La page ne peut toutefois pas retrouver automatiquement le droit de lire votre source. dosya fait passer les lignes **Importation** ou **Dans la file d’attente** à **Interrompu** et vous demande de sélectionner à nouveau la source. Les lignes terminées, en échec ou annulées gardent leur état final.

La reprise dépend du mode d’envoi. Pour les fichiers de plus de **50 Mio**, l’importation est multipart : dosya demande au serveur quelles parties de **10 Mio** sont arrivées et n’envoie que les manquantes. Une importation plus petite en une requête repart du premier octet après resélection.

## Avant de commencer

- Gardez le fichier source original à son emplacement, sans le renommer ni le modifier.
- Ouvrez dosya avec le compte et l’espace de travail ayant lancé l’importation.
- Vérifiez si le fichier est déjà **Terminé** dans le panneau d’importation ou **File d’importation**. Examinez aussi son dossier prévu dans **Fichiers** : la reprise peut découvrir une session terminée sur le serveur même si la ligne restaurée n’a pas de raccourci direct vers le fichier.
- Si le dossier de destination a été supprimé, verrouillé ou rendu accessible en lecture seule, résolvez ce problème d’accès avant de reprendre.

## Étapes : reprenez l’importation interrompue

1. Revenez à dosya après rechargement et développez le panneau d’importation en bas à droite.
2. Repérez la ligne **Interrompu**. Vérifiez son nom, sa taille et sa destination avant toute sélection.
3. Sélectionnez **Reprendre** sur cette ligne. dosya ouvre le sélecteur de fichiers du navigateur, car l’onglet rechargé ne peut pas récupérer automatiquement un fichier local.
4. Choisissez l’original. Son nom et sa taille en octets doivent correspondre à la ligne interrompue. Si l’un diffère, dosya refuse la sélection pour empêcher un remplacement silencieux par un autre fichier.
5. Gardez la page ouverte pendant que la ligne revient à **Dans la file d’attente**, puis affiche la progression en octets. En multipart, l’état serveur détermine les numéros de parties manquantes : le pourcentage enregistré ne fait pas autorité à lui seul.
6. Attendez **Terminé**. Utilisez **Ouvrir dans Fichiers** si disponible. Sinon, allez dans **Fichiers** et ouvrez vous-même la destination enregistrée. Vérifiez le nom et la taille en octets attendus du fichier cloud.

<figure class="help-screenshot">
  <a href="/screenshots/upload-interrupted-resume-2026-10-11.webp">
    <img src="/screenshots/upload-interrupted-resume-2026-10-11.webp" alt="Panneau d’importation dosya : resume-example.txt à l’état Interrompu avec la commande Reprendre." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Après actualisation, développez le panneau d’importation et utilisez <strong>Reprendre</strong> sur la ligne interrompue. <a href="/screenshots/upload-interrupted-resume-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/upload-recovered-2026-10-11.webp">
    <img src="/screenshots/upload-recovered-2026-10-11.webp" alt="Page d’importation dosya : les deux échantillons terminés après reprise de l’importation interrompue." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>La ligne reprise atteint <strong>Terminé</strong> et propose <strong>Voir le fichier</strong> et <strong>Aller à l’emplacement</strong>. <a href="/screenshots/upload-recovered-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

La ligne interrompue reprend après resélection de la bonne source et finit par passer à **Terminé**. Le résultat cloud voulu apparaît en un seul exemplaire dans la destination originale, avec une taille affichée correspondant à celle de la source locale.

## Limites et précisions importantes

- Les navigateurs ne permettent pas à un site de garder un accès illimité à un fichier local après rechargement. Il faut resélectionner la source.
- dosya ne conserve que les **50** dernières lignes de transfert de ce profil de navigateur. Effacer les données du site, utiliser une session privée, changer de navigateur ou de compte peut supprimer ou masquer la ligne de reprise.
- **Réessayer** fonctionne sur un échec seulement si l’onglet détient encore la source. Après rechargement, une ligne **Erreur** conservée garde Réessayer désactivé. Ouvrez **Importations → File d’importation**, choisissez **Tout réessayer** pour passer à **Interrompu**, puis **Reprendre** et resélectionnez l’original correspondant. Une ligne en file ou en cours d’importation lors du rechargement est déjà à l’état Interrompu et permet d’utiliser Reprendre directement.
- Un écart produit **Reprise impossible** avec `Ce fichier ne correspond pas : son nom ou sa taille diffère.` dosya ne calcule pas le hachage de deux fichiers de mêmes nom et taille avant la reprise. Choisissez donc volontairement l’original.
- Ne glissez pas le fichier dans la zone principale à la place de **Reprendre**. Cela lance une importation distincte et peut créer un conflit de nom ou une autre version.
- Les lignes terminées restent après actualisation. Vérifiez **Terminé** avant de relancer un transfert peut-être déjà terminé.
- Reprendre ne contourne pas les règles actuelles. Le stockage, les droits du rôle, une destination supprimée, un déverrouillage de dossier expiré ou un type désormais bloqué peuvent encore arrêter la suite du transfert ou sa finalisation.

## Dépannage

**Reprendre indique que le fichier ne correspond pas.** Sélectionnez l’original avec le même nom et exactement la même taille en octets. Si vous l’avez renommé ou modifié, retirez la ligne interrompue et lancez une nouvelle importation pour traiter explicitement la source modifiée.

**La ligne reste Interrompu après sélection.** Vérifiez que vous avez choisi un fichier, sans fermer le sélecteur. Choisissez à nouveau **Reprendre** et surveillez **Reprise impossible**, qui signale un écart de nom ou de taille.

**L’importation revient à Erreur.** Lisez l’erreur sous le nom du fichier. Vérifiez le stockage de l’espace de travail, le droit d’importation, le dossier de destination et la stabilité réseau avant de réessayer.

**Le fichier cloud existe déjà.** Ouvrez la destination depuis Fichiers et comparez nom, taille et version actuelle. Retirez la ligne interrompue si l’importation voulue est déjà terminée. Ne la reprenez pas seulement pour effacer l’avertissement.

**Vous n’avez plus le fichier source.** Le navigateur ne peut pas terminer l’importation sans ces octets. Retirez la ligne interrompue et récupérez la source sur l’appareil original ou depuis une autre copie fiable.

**Reprendre démarre à zéro pour cent.** C’est normal pour un fichier envoyé en une requête ou une session multipart qui n’est plus récupérable. Gardez l’original intact et laissez le nouveau transfert se terminer.

**La ligne manque après connexion.** Les métadonnées d’importation sont liées au profil de navigateur et au compte qui les ont enregistrées. Revenez à ce navigateur et ce compte. Si la ligne a été effacée ou évincée des 50 dernières, vérifiez Fichiers avant une nouvelle tentative.

## Guides associés

- [Comprenez la progression et les états d’importation](/uploading/progress-and-states)
- [Dépannez une importation en échec](/troubleshooting/failed-upload)
- [Annulez une importation en sécurité](/uploading/cancel-upload)
