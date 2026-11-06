---
{
  "articleId": "hc-mobile-change-phone",
  "locale": "fr",
  "revision": 1,
  "title": "Changer de téléphone sans perdre vos copies dans le cloud",
  "summary": "Vérifiez la fin des importations sur l’ancien téléphone, révoquez sa session, connectez-vous sur le nouveau et rétablissez les paramètres de sauvegarde locaux sans doublons.",
  "category": "account",
  "articleSlug": "mobile-change-phone",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées le 2026-10-14 : apps/mobile/app/(tabs)/backup.tsx, apps/mobile/app/backup-settings.tsx, apps/mobile/src/backup/settings.ts, apps/mobile/src/backup/ledger.ts, apps/mobile/src/backup/orchestrator.ts, apps/mobile/app/sessions.tsx, apps/mobile/src/auth/purge.ts et l’API des sessions. Aucun changement de téléphone réel ni espace de travail de production n’a été testé.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-sessions",
    "hc-review-duplicates"
  ],
  "keywords": [
    "changer de téléphone sauvegarde cloud",
    "transférer dosya sur un nouvel iPhone",
    "migration sauvegarde photos Android",
    "conserver les photos dans le cloud",
    "révoquer la session de l’ancien téléphone"
  ],
  "sourceRevision": 6,
  "sourceHash": "8fde6408d82a3226a1ba65ac73408e7861daa5094167ea64429349c1ae5373aa"
}
---
Les fichiers reçus dans un espace de travail dosya appartiennent au compte, pas au téléphone qui les a importés. Le nouveau téléphone y accède après connexion. La file d’importation, le registre de sauvegarde, les autorisations, les dossiers sélectionnés et les réglages de sauvegarde de l’ancien appareil sont locaux. Ils ne prouvent pas que le serveur a reçu tous les éléments.

Terminez les vérifications avant d’effacer ou de céder l’ancien téléphone. Supprimer un original local jamais reçu dans **Sauvegardés** peut être irréversible sans autre copie.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-change-phone-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-change-phone-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" alt="Processus de changement de téléphone : fin de sauvegarde, vérification du cloud, configuration du nouvel appareil et révocation de l’ancienne session." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez d’abord les copies distantes, configurez soigneusement la nouvelle photothèque et ne révoquez la session de l’ancien téléphone qu’une fois le nouveau opérationnel. <a class="workflow-map-full" href="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-change-phone-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Gardez les deux téléphones allumés et connectés jusqu’à la vérification des fichiers importants du cloud depuis un autre client connecté au compte.
- Sur l’ancien téléphone, ouvrez **Sauvegarde** et levez toute pause liée au stockage, au réseau, aux autorisations ou à l’appartenance à l’espace de travail signalée par le moteur.
- Laissez **Supprimer les originaux après sauvegarde** désactivé pendant ces vérifications, sauf si vous comprenez la demande de confirmation de suppression du système d’exploitation et souhaitez déjà y répondre.
- Identifiez le compte dosya et l’espace de travail recevant les sauvegardes. Un autre compte ou un espace au nom similaire affiche d’autres fichiers.

## Étapes

1. Sur l’ancien appareil, ouvrez **Sauvegarde**. Attendez la fin de l’analyse et des importations. Dans la dernière activité, vérifiez les nombres affichés sous **Sauvegardés**, **already backed up**, **Échec** et **skipped large**.
2. Ouvrez plusieurs fichiers récents et importants depuis l’application web ou un autre client dosya fiable. Vérifiez les noms, les aperçus et l’espace de travail prévu, pas seulement le pourcentage d’achèvement.
3. Installez dosya sur le nouveau téléphone via le canal pris en charge pour sa plateforme. Connectez-vous au même compte. Effectuez l’authentification à deux facteurs si elle est demandée.
4. Dans **Fichiers**, sélectionnez l’espace de travail d’origine et ouvrez les mêmes fichiers. Le contenu du cloud doit être accessible avant d’autoriser l’accès aux photos sur le nouveau téléphone.
5. Ouvrez **Sauvegarde** et choisissez l’accès aux photos du nouvel appareil. La photothèque, les albums ou la sélection de photos accessibles peuvent différer de ceux de l’ancien appareil.
6. Ouvrez **Paramètres → Sauvegarde**. Rétablissez au besoin **Photos**, **Vidéos**, **Dossiers de l’appareil**, **À partir de**, **Ignorer les fichiers volumineux**, **Sauvegarde auto**, **Wi-Fi uniquement**, **En charge uniquement** et les espaces de travail de destination. Ces paramètres ne suivent pas le compte.
7. Lancez une petite sauvegarde manuelle et examinez son activité. dosya compare les empreintes des fichiers dans chaque espace de travail de destination. Tout fichier déjà présent est comptabilisé comme **already backed up** et associé sans renvoyer les données.
8. Quand le nouveau téléphone permet de parcourir et de sauvegarder les fichiers, ouvrez **Paramètres**, touchez la fiche du compte avec nom et adresse e-mail, puis **Sessions**. Repérez l’ancienne session mobile par le nom de l’appareil et sa dernière activité. Utilisez son icône de déconnexion. La ligne actuelle porte **Cet appareil** et ne permet pas de révoquer sa propre session.
9. Si vous avez encore l’ancien téléphone, utilisez-y aussi **Paramètres → Se déconnecter**. N’effacez l’appareil qu’après les vérifications dans le cloud et le nettoyage des sessions.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Plateformes disponibles pour installer dosya sur un nouvel iPhone ou téléphone Android." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Installez la version adaptée à la plateforme du nouveau téléphone, puis réutilisez le compte dosya vérifié. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le nouveau téléphone ouvre les fichiers du cloud vérifiés, utilise des autorisations et réglages de sauvegarde revus, et dispose de sa propre session mobile. L’ancien perd tout accès ultérieur au compte après révocation de sa session. Les fichiers côté serveur restent dans leurs espaces de travail tout au long du processus.

## Ce qui ne se transfère pas automatiquement

- Le registre et l’historique de sauvegarde par espace de travail restent sur le téléphone. Le nouvel appareil détermine ce qui est sauvegardé en analysant sa photothèque et en vérifiant les empreintes auprès du serveur.
- Miniatures en cache, données des fichiers téléchargés, importations préparées, état de sauvegarde des contacts, espace de travail actif et éléments en attente restent locaux.
- Le réglage du verrouillage biométrique s’applique à l’appareil. Configurez-le sur le nouveau téléphone. Désinstaller l’ancienne application ou effacer l’ancien téléphone supprime son réglage local.
- Les autorisations de photos et de notifications dépendent de chaque installation du système. Celles d’un téléphone ne donnent aucun accès à l’autre.
- Révoquer une session bloque cet identifiant sans supprimer le compte ni le stockage cloud. **Se déconnecter des autres appareils** supprime toutes les autres sessions de navigateur et mobiles, mais garde connecté le téléphone qui effectue l’action.

## Dépannage

**Des photos récentes manquent dans le cloud.** Sur l’ancien téléphone, examinez les tâches en échec, ignorées ou en attente. Ne l’effacez pas tant qu’un autre client ne peut pas ouvrir les éléments manquants.

**La nouvelle analyse trouve des milliers de fichiers à traiter.** Revérifiez **À partir de**, les types de médias et les dossiers de l’appareil avant de continuer. Il est normal d’avoir un nouveau registre local. La comparaison des empreintes côté serveur évite de réimporter le contenu existant vérifié.

**Un doublon apparaît malgré tout.** La source peut avoir changé, perdu des données lisibles ou abouti dans un autre espace de travail. Comparez la taille du fichier et sa destination, puis examinez les doublons au lieu de supprimer à l’aveugle.

**L’ancien téléphone ouvre encore le contenu en cache.** Révoquer sa session à distance bloque les requêtes authentifiées au serveur. Effacez l’appareil ou désinstallez l’application pour supprimer les données déjà stockées dans le cache local.

## Guides associés

- [Suivre la progression des sauvegardes mobiles](/files/mobile-backup-progress)
- [Examiner et révoquer les sessions](/account/sessions)
- [Examiner les fichiers en double](/files/review-duplicates)
