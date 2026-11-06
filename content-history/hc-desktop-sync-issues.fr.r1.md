---
{
  "articleId": "hc-desktop-sync-issues",
  "locale": "fr",
  "revision": 1,
  "title": "Diagnostiquer la synchronisation sur ordinateur avec Problèmes et Activité",
  "summary": "Repérez les erreurs de dossier, les avis et les fichiers en échec. Suivez la progression dans Activité, corrigez la cause, réessayez, puis vérifiez la destination.",
  "category": "desktop",
  "articleSlug": "sync-issues",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification au 2026-10-11 : interface Sync, gestionnaires IPC, registre d’erreurs, Retry du poller réel et code source du rapprochement en file d’attente. Des captures macOS natives sur des environnements API/D1/R2 isolés montrent Issues, Activity et les commandes de fichiers en échec d’Overview. Un vrai EACCES sur un échantillon illisible de 41 octets a créé son entrée d’échec. Après rétablissement des droits, Retry l’a importé et a effacé l’erreur. Les octets téléchargés à destination correspondaient. Les modes manuel et automatique de Keep both se sont aussi terminés sans erreur. Retry pendant un transfert est couvert par des tests SQLite/poller. Reprise réseau, Retry des erreurs de dossier, Clear, Windows/Linux, récupération des droits dans le bac à sable du Mac App Store et production : code examiné ou comportement non vérifié. Les correctifs de bureau associés doivent être livrés avant ces instructions. Visuels et textes répétés vérifiés selon les consignes existantes du guide et le sujet des captures. Migration : apps/help/scripts/rewrite-task-copy.mjs. Aucun comportement produit ni élément d’image modifié.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-desktop-sync-modes",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "synchronisation sur ordinateur",
    "problèmes de synchronisation",
    "activité",
    "fichiers non synchronisés",
    "réessayer",
    "hors ligne",
    "autorisation d’accès au dossier"
  ],
  "sourceRevision": 2,
  "sourceHash": "146c1b5026280002ed7f222bf10a214d7fa82d5e0a2b1a5decbb85ccd172da00"
}
---
Ouvrez **Synchronisation**, vérifiez le dossier concerné dans **Aperçu**, puis consultez **Problèmes** pour les erreurs et avis, et **Activité** pour les opérations récentes. Pour les fichiers en échec, sélectionnez le badge **N files not synced** dans **Aperçu**. Corrigez la cause avant de sélectionner **Réessayer**, puis vérifiez que les fichiers prévus sont arrivés à destination.

## Avant de commencer

- Sélectionnez l’espace de travail de la paire concernée. Notez son dossier cloud, son chemin local et son **Mode** dans **Aperçu**.
- Gardez l’application de bureau ouverte et l’ordinateur éveillé pendant la vérification d’un transfert. Rebranchez tout disque externe utilisé par la paire.
- Conservez une copie distincte des travaux importants avant toute décision de récupération pouvant remplacer ou supprimer un fichier.
- Vérifiez le [sens du mode de synchronisation](/desktop/sync-modes). Une modification locale n’est pas importée avec Pull from Cloud ou Save to Device. Une modification du cloud n’est pas téléchargée avec Push to Cloud ou Protect & Upload.
- Notez le texte de l’erreur avant d’effacer une liste ou de redémarrer. Les noms et chemins peuvent être personnels. Excluez les identifiants et données privées de tout rapport.

## Étapes : repérer les points à examiner

1. **Repérez la paire dans Aperçu.** Sélectionnez **Synchronisation** dans la barre latérale. Vérifiez le dossier cloud et le chemin local, puis **Mode** et **Statut**. **En pause** nécessite une reprise, **Hors ligne** indique un problème de connexion et **En attente** peut signaler une limite temporaire de fréquence des requêtes. **À jour** décrit le cycle actuel du dossier. Cherchez aussi un badge de fichiers en échec.
2. **Ouvrez Problèmes.** Sélectionnez l’onglet **Problèmes**. Une erreur de dossier affiche son message, son chemin, **Réessayer** et **Rapport**. Une demande d’autorisation macOS propose **Resélectionner le dossier** : resélectionnez le dossier local voulu dans le sélecteur du système. Les avis expliquent notamment une surveillance retardée, des fichiers ignorés ou une copie en conflit. Lisez l’avis avant d’agir. Il ne signifie pas forcément que la synchronisation du dossier entier est arrêtée.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-issues-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-sync-issues-verified-2026-10-11.webp" alt="Onglet Sync Issues sur ordinateur : avis de copie en conflit et action Show both versions." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Problèmes</strong> affiche aussi des avis informatifs. Cet exemple signale une copie en conflit conservée. Les commandes des fichiers en échec se trouvent dans **Aperçu**. <a href="/screenshots/desktop-sync-issues-verified-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

3. **Vérifiez les fichiers en échec dans Aperçu.** Revenez dans **Aperçu** et sélectionnez **N files not synced** sous l’état du dossier, si ce badge apparaît. La liste déployée indique chaque chemin, la cause et la mention **nouvelle tentative prévue** ou **aucune nouvelle tentative**. **aucune nouvelle tentative** signifie que les tentatives automatiques ont cessé. Vous pouvez toujours réessayer manuellement après avoir corrigé la cause.
<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-failed-files-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-sync-failed-files-verified-2026-10-11.webp" alt="Overview sur ordinateur : liste des fichiers en échec déployée, erreur d’accès à retry-notes.txt, boutons Retry et Clear." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Le badge <strong>1 file not synced</strong> déploie la liste des fichiers en échec. Dans cet exemple, corrigez l’autorisation d’accès locale avant de sélectionner <strong>Réessayer</strong>. <strong>Effacer</strong> retire uniquement l’erreur enregistrée. <a href="/screenshots/desktop-sync-failed-files-verified-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

4. **Suivez la progression et consultez le contexte dans Activité.** Sélectionnez **Activité**. Lisez les messages d’opérations du dossier concerné. Pendant un cycle, un en-tête actualisé en temps réel indique la phase en cours et le temps écoulé. La préparation peut prendre du temps avant l’affichage d’un pourcentage de transfert. **Activité** peut inclure des paires d’autres espaces de travail. Repérez les entrées pertinentes grâce au nom du dossier.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Onglet Sync Activity sur ordinateur : messages d’opérations récentes avec heures et noms de dossiers." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Activité</strong> aide à comprendre les opérations passées et en cours. Associez chaque message à son dossier. Les entrées récentes peuvent concerner plusieurs espaces de travail. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : corriger la cause et réessayer

1. **Corrigez la cause indiquée.** Rétablissez la connexion, rebranchez le disque, fermez l’application qui verrouille un fichier ou corrigez les droits d’accès locaux. Pour une erreur de stockage cloud ou de droits dans l’espace de travail, revenez sous la limite concernée ou demandez l’accès requis à l’administrateur. Pour un téléchargement, vérifiez aussi l’espace libre sur cet ordinateur.
2. **Reprenez une paire volontairement mise en pause.** Dans **Aperçu**, utilisez **Reprendre** sur sa ligne. Le bouton **Reprendre tout** d’un espace de travail reprend ses paires en pause. Si la bannière indique **Sync is paused for all folders**, son action **Reprendre tout** lève la pause globale. Un dossier en attente d’autorisation macOS nécessite toujours **Resélectionner le dossier**.
3. **Utilisez la bonne commande Réessayer.** Pour une erreur de dossier, sélectionnez **Réessayer** sur sa fiche dans **Problèmes**. Pour les fichiers en échec, déployez **N files not synced** dans **Aperçu**, puis sélectionnez **Réessayer** dans cette liste. Une nouvelle tentative est lancée pour tous les fichiers en échec de la paire, y compris ceux marqués **aucune nouvelle tentative**. Ils restent affichés jusqu’à ce que des transferts réussis effacent leurs erreurs.
4. **Laissez le cycle se terminer.** Utilisez **Synchroniser maintenant** sur la ligne si un nouveau cycle est nécessaire après correction. Cette commande demande une exécution, mais n’accorde aucun droit et ne résout aucun conflit. Évitez de l’actionner à répétition pendant un cycle. Consultez **Activité** pour connaître le résultat.
5. **Vérifiez la destination.** Selon le sens de la paire, ouvrez le bon dossier cloud ou local. Vérifiez les noms des fichiers prévus et ouvrez vos copies à destination pour confirmer qu’il s’agit des versions attendues. Pour les fichiers importants, comparez-les aux copies distinctes conservées.

## Résultat attendu

Les fichiers concernés arrivent à destination et leurs entrées d’échec disparaissent. Le dossier retrouve son état normal après le cycle, sans erreur ni conflit pertinent non résolu. Un avis informatif restant peut encore expliquer une limite de la paire.

Vérifiez la destination, pas seulement l’interface. **Sync complete**, **À jour**, une mention **Dernière synchronisation** récente ou une notification de réussite ne prouvent pas à eux seuls que tous les fichiers ont été transférés. Un fichier exclu ne fait pas partie des transferts de la paire.

## Actions à utiliser avec précaution

**Effacer**, dans la liste des fichiers en échec, retire les erreurs enregistrées sans corriger leur cause ni prouver un transfert réussi. Un cycle ultérieur peut tenter à nouveau de transférer ces fichiers. Pour confirmer la reprise, préférez **Réessayer** après avoir corrigé la cause.

Le menu à trois points de la ligne contient **Ouvrir le dossier** et **Retirer**. **Retirer** arrête la paire et efface son association enregistrée et son état de synchronisation. Les fichiers locaux et cloud restent en place. Retirer puis recréer une paire lance une nouvelle comparaison. Faites-le uniquement pour reconstruire volontairement l’association, après avoir noté la destination, le mode et les exclusions, et conservé les copies importantes.

Si **Aperçu** vous interroge sur des fichiers disparus localement, rebranchez ou retrouvez d’abord le disque ou dossier voulu. **Conserver les copies dans le cloud** refuse la suppression cloud en attente. **Supprimer également du cloud** l’autorise et déplace les fichiers concernés vers la corbeille du cloud. N’utilisez pas cette suppression pour écarter une demande inexpliquée.

## Limites

**Problèmes** ne recense pas tous les fichiers en échec. Son badge ne compte pas non plus chaque avis ou demande d’autorisation. Vérifiez le badge des fichiers en échec dans **Aperçu**, même si **Problèmes** indique **Aucun problème**.

**Activité** affiche les messages récents de synchronisation, pas un historique permanent complet. L’état actuel contient les 50 dernières entrées, toutes paires confondues. La liste d’une paire affiche jusqu’à 200 erreurs récentes, mais le total peut être supérieur. **Réessayer** couvre les fichiers en échec de la paire, même ceux absents de la liste affichée.

Le mode choisi, les exclusions et les droits régissent toujours les transferts après une nouvelle tentative. Ce guide couvre la synchronisation ordinaire des dossiers. Vault suit un processus distinct. La demande d’accès du Mac App Store est propre à la version macOS en bac à sable.

## Dépannage

**Le dossier est Hors ligne.** Rétablissez la connexion et gardez l’application ouverte. La synchronisation vérifie la disponibilité du réseau et reprend dès qu’il est disponible. Si **Activité** signale une maintenance, attendez que le service soit disponible. Recréer la paire ne rétablit pas la connexion.

**La ligne indique En attente.** Une limite de fréquence des requêtes peut suspendre les demandes. Attendez la fin du délai. Le moteur programme lui-même la reprise. Réessayer à répétition ne lève pas cette limite.

**Problèmes indique Aucun problème, mais un fichier manque.** Vérifiez le badge des fichiers en échec dans **Aperçu**, l’espace de travail actif, le mode et le chemin local. Cherchez une éventuelle exclusion, puis vérifiez la destination attendue.

**Réessayer fonctionne, mais l’erreur revient.** Relisez la cause : elle peut persister. Une tentative manuelle réactive les tentatives automatiques, sans modifier les limites de stockage ni les droits.

**Activité affiche surtout un autre dossier.** Plusieurs espaces de travail peuvent y figurer. Repérez le nom du dossier de la paire à diagnostiquer et vérifiez l’espace de travail sélectionné dans **Aperçu**.

**L’état de synchronisation ne s’affiche pas.** **Aperçu** propose **Réessayer** si le moteur de synchronisation est injoignable. Utilisez cette action, puis redémarrez l’application de bureau si l’état reste indisponible. Notez d’abord toute erreur visible.

**La cause reste introuvable.** Sélectionnez **Rapport** sur l’erreur de dossier ou ouvrez **Aide → Signaler un problème…**. Décrivez le sens attendu, le dossier, l’erreur et vos essais. Examinez les options de capture et de diagnostic avant de sélectionner **Envoyer le rapport**. Le journal récent facultatif inclut les noms de fichiers. Il est désactivé par défaut. La capture est prise lors de l’envoi : n’affichez que ce que vous souhaitez partager.

## Questions fréquentes

### Pourquoi un dossier À jour contient-il des fichiers non synchronisés ?

L’état de la ligne et la liste des erreurs par fichier décrivent deux choses différentes. Un cycle peut se terminer avec des fichiers encore en échec. Ouvrez la liste via le badge et vérifiez ces fichiers un par un.

### Réessayer inclut-il les fichiers marqués aucune nouvelle tentative ?

Oui. **Réessayer**, dans la liste, lance une nouvelle tentative pour les fichiers en échec de la paire, même ceux marqués **aucune nouvelle tentative**. Corrigez d’abord la cause.

### Effacer supprime-t-il les fichiers en échec ?

Non. La liste d’erreurs est vidée. Les fichiers restent en place. Un cycle ultérieur peut retenter leur transfert.

### Changer de mode de synchronisation pour retrouver un fichier manquant ?

Vérifiez d’abord que le mode actuel correspond au sens voulu. Modifier l’association peut changer les mises à jour et suppressions effectuées. Diagnostiquez les erreurs et exclusions avant de décider de créer une autre paire.

## Guides associés

- [Configurer la synchronisation sur ordinateur](/desktop/sync-folder)
- [Choisir un mode de synchronisation sur ordinateur](/desktop/sync-modes)
- [Résoudre les conflits et conserver les deux copies sur ordinateur](/desktop/sync-conflicts)
