---
{
  "articleId": "hc-desktop-sync-conflicts",
  "locale": "fr",
  "revision": 1,
  "title": "Résoudre les conflits de synch. sur ordinateur et garder les deux versions",
  "summary": "Repérez une copie en conflit créée automatiquement, conservez les deux versions si le conflit persiste, puis vérifiez-les avant de choisir celle à garder.",
  "category": "desktop",
  "articleSlug": "sync-conflicts",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources de réconciliation SQLite, de protection de l’historique adopté, de nommage et de résolution des conflits examinées le 2026-10-11. Des essais natifs réels sur macOS, avec API/D1/R2 isolés, ont confirmé une erreur de résolution due à un accès refusé, puis la réussite de Conserver les deux en mode manuel et automatique après un nouveau lancement. Les versions manuelles de 36/46 octets et automatiques de 41/56 octets correspondaient aux copies locales et téléchargées depuis le cloud : une seule copie préservée par original et trois cycles demandés sans erreur après chaque récupération. Choix destructifs, relances pendant des transferts actifs simultanés, autres modes, Windows, Linux et production non testés manuellement. Les correctifs correspondants de l’application de bureau doivent être livrés avant la publication de ces instructions.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes",
    "hc-version-history"
  ],
  "keywords": [
    "conflit de synchronisation",
    "conserver les deux",
    "copie en conflit",
    "conserver la version locale",
    "conserver la version du cloud",
    "synchronisation complète",
    "deux versions"
  ],
  "sourceRevision": 1,
  "sourceHash": "0f38f79dba3f89e24141b0d178a1b6bbe7856f1a312dda43500cc8e7c537de6e"
}
---
Avec **Conserver les deux copies**, l’application de bureau préserve normalement les versions en conflit automatiquement et le signale dans **Synchronisation → Problèmes**. La version locale est renommée en **copie en conflit** datée. La version du cloud reprend le nom d’origine lors d’un cycle suivant. Si une fiche de conflit non résolu reste affichée, sélectionnez **Conserver les deux**, laissez la synchronisation se terminer et vérifiez les deux fichiers avant d’en supprimer un.

## Avant de commencer

- Sélectionnez l’espace de travail et la paire contenant le fichier concerné. Vérifiez le dossier cloud, le chemin local et le **Mode** dans **Synchronisation → Aperçu**.
- Ces étapes utilisent **Synchronisation complète**, qui transfère les modifications dans les deux sens. Les [modes unidirectionnels](/desktop/sync-modes) suivent d’autres règles de transfert. Ne changez pas le mode d’une paire pour tenter de résoudre un conflit en premier lieu.
- Fermez le fichier dans les applications susceptibles de continuer à l’enregistrer pendant la résolution. Demandez aux autres collaborateurs de terminer leurs modifications avant de choisir une version finale.
- Gardez des copies séparées des versions importantes avant toute action pouvant en remplacer ou en supprimer une. En cas de doute, conservez les deux.
- Laissez l’application de bureau ouverte, avec le disque concerné connecté et un réseau fonctionnel, pour permettre l’importation de la copie renommée et le téléchargement de l’original.

## Origine d’un conflit

Un conflit peut survenir si le même fichier change sur cet ordinateur et dans le cloud avant que chaque côté ait reçu la modification de l’autre. Il peut aussi survenir si le même chemin existe des deux côtés sans historique de synchronisation commun.

Pour une nouvelle paire en Synchronisation complète, l’assistant propose par défaut **Conserver les deux copies** sous **Résolution des conflits**. Les paires existantes gardent leur règle enregistrée. **Conserver la dernière modification** peut choisir une version selon les dates de modification, sans toujours créer de seconde copie. Une date plus récente ne prouve pas que la version contient le travail souhaité.

## Étapes : trouvez une copie en conflit conservée automatiquement

1. **Ouvrez Synchronisation → Problèmes.** Repérez l’avis du dossier concerné. Un avis indiquant que les deux versions ont été conservées signifie que l’application a traité le conflit sans attendre de choix manuel. Il peut apparaître sans fiche proposant des boutons de résolution.
2. **Sélectionnez Show both versions.** Le dossier local de synchronisation s’ouvre. Vous pouvez aussi y accéder via **Aperçu → menu à trois points de la ligne → Open folder**. À côté du fichier d’origine, cherchez un nom contenant **conflict copy**, une date, une heure et le nom de l’appareil.
3. **Laissez le cycle suivant se terminer.** La version locale ayant été renommée, le nom d’origine peut manquer temporairement. En Synchronisation complète, la version du cloud est téléchargée à ce chemin lors d’un cycle suivant. Consultez **Activité** ou utilisez **Synchroniser maintenant** sur la ligne pour lancer un nouveau cycle si nécessaire. Si un transfert reste incomplet, cherchez les fichiers en échec dans Aperçu.
4. **Vérifiez les deux versions.** Ouvrez vos fichiers et vérifiez les modifications de chacun. La copie en conflit datée correspond à la version locale au moment du renommage. Le fichier au nom d’origine reçoit la version du cloud. Vérifiez que les deux fichiers figurent aussi dans le dossier cloud prévu avant de compter sur les copies conservées à cette destination.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-conflict-copies-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-conflict-copies-verified-2026-10-11.webp" alt="Processus de résolution des conflits de synchronisation : fichier original et copie en conflit nommée séparément." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>L’exemple de liste Files montre le <strong>fichier d’origine et sa copie en conflit datée</strong>. Vérifiez les deux versions et les problèmes restants dans Problèmes avant d’en supprimer une. <a href="/screenshots/desktop-conflict-copies-verified-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/desktop-conflict-notice-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-conflict-notice-verified-2026-10-11.webp" alt="Écran Issues sur ordinateur : avis Show both versions après conservation automatique des versions, sans fiche de conflit non résolu." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Après la conservation automatique, <strong>Show both versions</strong> ouvre le dossier local. L’avis peut rester après la résolution du conflit. Vérifiez aussi Aperçu et les copies à destination. <a href="/screenshots/desktop-conflict-notice-verified-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : conservez les deux versions d’un conflit non résolu

1. **Repérez la fiche de conflit dans Problèmes.** Vérifiez que son nom de fichier et son chemin local correspondent à la paire concernée. Elle présente les détails **Local** et **Distant**, et trois boutons : **Conserver la version locale**, **Conserver la version du cloud** et **Conserver les deux**. Local désigne cet ordinateur, Distant la version du cloud.
2. **Vérifiez l’accès au dossier local.** Reconnectez son disque et corrigez toute erreur d’accès. Si la copie automatique n’a pas pu être créée, corrigez la cause avant de réessayer. Les tailles et heures affichées aident à identifier les versions, sans prouver laquelle doit être retenue.
3. **Sélectionnez Conserver les deux.** La version locale est préservée sous un nom distinct de copie en conflit, puis importée. En Synchronisation complète, laissez un cycle suivant rétablir la version du cloud sous le nom d’origine. Ne choisissez pas Conserver la version locale ou Conserver la version du cloud simplement pour faire disparaître la fiche.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-conflict-choices-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-conflict-choices-verified-2026-10-11.webp" alt="Fiche de conflit de synchronisation non résolu sur ordinateur : détails Local et Remote, boutons Keep local, Keep remote et Keep both." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Pour un conflit non résolu, <strong>Keep both</strong> conserve une copie séparée au lieu de choisir une version pour remplacer l’autre. Vérifiez les fichiers obtenus après cette action. <a href="/screenshots/desktop-conflict-choices-verified-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

4. **Confirmez le résultat.** Revenez dans Aperçu et Activité, laissez les transferts se terminer, puis vérifiez les dossiers local et cloud. La fiche doit disparaître après la résolution du conflit. Vérifiez que les deux versions sont présentes et contiennent les modifications attendues. Une notification **Conflit résolu** ne suffit pas à le prouver.

## Résultat attendu

Une fois la Synchronisation complète terminée, le dossier contient la version du cloud sous son nom d’origine et la version locale sous un nom comme `notes (conflict copy 2026-10-11 09-30-00 from My Computer).txt`. La date, l’heure et le nom de l’appareil varient. L’extension du fichier est conservée. Un suffixe numéroté supplémentaire peut distinguer les copies créées au même moment.

Les deux versions doivent être aux destinations prévues, sans conflit non résolu ni entrée de fichier en échec pour leurs transferts. Un avis de copie en conflit peut rester après la disparition de la fiche de conflit. Ouvrez et vérifiez vos copies avant de considérer la récupération comme terminée.

## Choisissez une version finale après avoir préservé les deux

Pour comparer ou combiner les versions, suspendez la paire dans Aperçu pendant que vous travaillez sur vos copies. Sauvegardez séparément les deux originaux, puis créez la version souhaitée dans l’application adaptée. Réactivez la paire lorsque vous êtes prêt à transférer les modifications obtenues, puis vérifiez à nouveau la copie du cloud.

Supprimer une copie en conflit est facultatif. En Synchronisation complète, supprimer un fichier local peut supprimer son équivalent dans le cloud, et inversement. Gardez les deux jusqu’à ce que vous ayez vérifié la version finale et n’ayez plus besoin de l’autre copie.

## Rôle des autres boutons

**Conserver la version locale** envoie la version locale actuelle pour remplacer celle du cloud. Utilisez ce bouton uniquement après avoir confirmé que cet ordinateur contient la version souhaitée. Aucune copie en conflit séparée n’est conservée automatiquement.

**Conserver la version du cloud** choisit la version du cloud. Cette action peut supprimer le fichier local suivi avant de télécharger la version du cloud. L’application tente d’abord d’utiliser la corbeille du système, mais peut supprimer définitivement le fichier si elle est indisponible. Si la version locale compte, gardez-en une copie séparée avant de choisir cette action.

Ces choix ne fusionnent pas les modifications. Si une version a déjà été remplacée, cherchez une version antérieure dans l’[historique des versions](/files/version-history). Les limites de disponibilité et de conservation s’appliquent. Ne supposez pas que toute version remplacée est récupérable.

## Limites

Conserver les deux préserve les versions sans déterminer laquelle est correcte. Pour terminer les transferts, il faut suffisamment de stockage cloud et d’espace disque local, ainsi que les autorisations requises. Si la copie ou l’importation échoue, un conflit peut persister ou réapparaître.

Les tailles et indications de temps relatif de la fiche aident à identifier les versions. Les heures dépendent des horloges, du traitement des horodatages et du dernier état de synchronisation connu. Ne vous fiez pas à ces seules indications pour écarter une version.

Le processus de téléchargement sous le nom d’origine décrit ici concerne la Synchronisation complète. Les modes d’importation seule et de téléchargement seul diffèrent : Conserver les deux ne transforme pas une paire unidirectionnelle en miroir bidirectionnel. Ce guide concerne les dossiers ordinaires, pas Vault.

## Dépannage

**Je vois Show both versions, mais pas de bouton Conserver les deux.** La règle par défaut peut résoudre le conflit automatiquement. Ouvrez le dossier depuis l’avis et vérifiez les copies obtenues.

**Le nom du fichier d’origine manque après Conserver les deux.** La version locale a été renommée. Laissez l’application ouverte pour le cycle suivant de Synchronisation complète. Consultez Activité et les fichiers en échec dans Aperçu. Ne supprimez pas la copie renommée en attendant.

**Le conflit revient après un message de réussite.** Vérifiez les fichiers et la liste des fichiers en échec. Si une copie en conflit datée existe déjà, gardez-la et vérifiez son transfert avant de choisir à nouveau Conserver les deux. Une copie peut être créée avant l’échec de son importation. Répéter ce choix peut donc toucher un autre fichier désormais situé à l’emplacement d’origine. Rétablissez l’accès au dossier, la connexion ou l’espace de stockage disponible, puis utilisez les commandes de récupération des fichiers en échec pour terminer le transfert de la copie préservée. Si aucune copie n’a été créée et que la version locale d’origine existe encore, réessayez de résoudre le conflit après avoir corrigé la cause. De nouvelles modifications de l’un ou l’autre côté peuvent aussi créer un autre conflit.

**Je ne trouve pas la copie en conflit.** Ouvrez le chemin local exact indiqué pour la paire, pas un autre dossier du même nom. Cherchez **conflict copy** dans le nom du fichier et vérifiez le dossier cloud prévu. Consultez [Problèmes et Activité](/desktop/sync-issues) pour diagnostiquer un transfert incomplet.

**De nouvelles copies en conflit continuent d’apparaître.** Évitez les modifications simultanées des deux côtés pendant la résolution. Coordonnez-vous avec les collaborateurs, suspendez la paire pour combiner vos copies, puis réactivez-la lorsque la version finale est prête. Si de nouvelles copies apparaissent sans autre modification, suspendez la paire et utilisez **Aide → Signaler un problème…** pour signaler le nom du fichier, le mode et les messages pertinents de Problèmes/Activité avant de supprimer des copies.

**Une modification a été remplacée sans création de copie.** La paire utilise peut-être Conserver la dernière modification. Consultez l’historique des versions disponible et préservez la version actuelle avant d’en restaurer une ancienne. Ne recréez pas la paire pour tenter d’annuler l’opération.

## Questions fréquentes

### La version locale garde-t-elle le nom du fichier d’origine ?

Avec Conserver les deux, le moteur de synchronisation actuel de l’application de bureau renomme la version locale en copie en conflit. En Synchronisation complète, la version du cloud reprend le nom d’origine lors d’un cycle suivant.

### Conserver les deux combine-t-il les modifications ?

Non. Les fichiers restent séparés pour vous permettre de comparer ou de combiner vos versions dans l’application adaptée.

### Faut-il supprimer la copie supplémentaire ?

Non, vous pouvez garder les deux. Avant d’en supprimer une, vérifiez les règles de suppression du mode choisi. Gardez une sauvegarde séparée si cette version vous est encore utile.

### Chaque conflit a-t-il une fiche avec trois boutons ?

Non. Conserver les deux copies traite normalement le conflit automatiquement et laisse un avis. Si le conflit persiste, une fiche propose les choix manuels.

## Guides associés

- [Diagnostiquer la synchronisation sur ordinateur avec Problèmes et Activité](/desktop/sync-issues)
- [Choisir un mode de synchronisation sur ordinateur](/desktop/sync-modes)
- [Utiliser l’historique des versions et restaurer une version antérieure](/files/version-history)
