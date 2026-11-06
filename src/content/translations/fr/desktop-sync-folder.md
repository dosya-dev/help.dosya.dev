---
{
  "articleId": "hc-desktop-sync-folder",
  "locale": "fr",
  "revision": 1,
  "title": "Configurer un dossier de synchronisation sur ordinateur",
  "summary": "Associez un dossier local à un dossier cloud, vérifiez le mode et les exclusions, puis confirmez qu’un fichier test est arrivé à destination.",
  "category": "desktop",
  "articleSlug": "sync-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification le 2026-10-10 de l’assistant macOS local actuel, de l’association des dossiers et du transfert Protéger et importer sur D1/R2 réels isolés. Octets téléchargés identiques à l’original local. Transport d’importation signé adapté à R2 local, sélection native des dossiers automatisée. Autres modes, suppressions et exclusions vérifiés dans le code source, sans test de bout en bout en production.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-modes",
    "hc-upload-files"
  ],
  "keywords": [
    "dossier de synchronisation",
    "ordinateur",
    "sauvegarde",
    "dossier local",
    "fichiers exclus",
    "mettre en pause",
    "synchroniser maintenant"
  ],
  "sourceRevision": 1,
  "sourceHash": "cb09987dadbf094a8acdfa7c04f5b49cd9a7a5054de62a22589b94911da64b0b"
}
---
Ouvrez **Synchronisation → Ajouter un dossier à synchroniser**, choisissez une destination cloud et un dossier local, puis vérifiez **Mode de synchronisation** et **Avancé** avant de sélectionner **Commencer la synchronisation**. Testez un petit fichier et vérifiez sa copie à destination avant d’ajouter votre dossier principal.

## Avant de commencer

- [Installez l’application de bureau et connectez-vous](/desktop/install-and-sign-in). Sélectionnez l’espace de travail souhaité dans la barre latérale.
- Vérifiez que vous pouvez importer des fichiers vers la destination cloud et que vous disposez d’assez de stockage.
- Créez un petit dossier local de test contenant un fichier texte sans risque. Gardez une copie séparée des fichiers importants pendant la vérification de l’association et du mode.
- Fermez les applications qui réécrivent votre fichier test pendant le premier transfert.
- Consultez les [modes de synchronisation](/desktop/sync-modes). L’assistant utilise actuellement **Protéger et importer** par défaut : les modifications locales sont importées sans supprimer les fichiers cloud.

## Étapes : sélectionner les dossiers

1. **Ouvrez la synchronisation.** Sélectionnez **Synchronisation** dans la barre latérale, puis **Ajouter un dossier à synchroniser** en haut à droite. Si la vue est vide, cette action est aussi proposée dans la zone principale.
2. **Choisissez le dossier cloud.** Dans **Dossiers**, sélectionnez la destination sous **Dossier dans le cloud**. **Racine (tout l’espace de travail)** associe le dossier local à la racine de l’espace de travail. Sélectionnez un dossier précis pour limiter le test. Au besoin, créez-le d’abord dans Files.
3. **Choisissez le dossier local.** Sélectionnez **Parcourir**, choisissez le dossier sur votre ordinateur et validez dans le sélecteur du système. Son chemin doit s’afficher à côté de Parcourir. Pour la sauvegarde, **Quick backup** propose les raccourcis Desktop, Documents, Pictures et Downloads. Ils peuvent inclure bien plus de fichiers qu’un petit dossier de test.
4. **Vérifiez les deux choix.** Confirmez le dossier cloud et le chemin local avant de sélectionner **Continuer**. Si le système demande une autorisation d’accès, accordez-la uniquement pour le dossier à synchroniser.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-folders-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-folders-2026-10-10.webp" alt="Fenêtre Add sync folder : Desktop samples sélectionné sous Cloud folder et chemin du dossier local de test à côté de Browse." width="512" height="562" loading="lazy" decoding="async" />
  </a>
  <figcaption>Sélectionnez la <strong>destination cloud dans la liste du haut</strong>, puis utilisez <strong>Parcourir à côté de Local folder</strong>. Continuer devient disponible une fois le dossier local choisi. <a href="/screenshots/desktop-sync-folders-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : vérifier le mode et les exclusions

1. **Choisissez le mode de synchronisation.** Lisez le sens des transferts et le comportement des suppressions. Pour ce test d’importation, utilisez **Protéger et importer**. Ne choisissez un autre mode que s’il correspond à votre objectif, puis sélectionnez **Continuer**.
2. **Vérifiez Excluded files & folders.** L’étape **Avancé** affiche les motifs à ignorer. Par défaut, ils incluent des éléments de développement et temporaires tels que node_modules, .git, .env, .DS_Store et *.tmp. Un fichier exclu ne sera pas transféré à destination par cette association.
3. **Ne modifiez que le nécessaire.** Saisissez un nom de dossier ou un motif avec caractères génériques, puis sélectionnez **Ajouter** pour l’exclure. La commande de retrait à côté d’un motif supprime cette exclusion. **Rétablir les valeurs par défaut** rétablit la liste par défaut. Retirer une exclusion par défaut peut inclure des fichiers que vous ne souhaitiez pas transférer.
4. **Lisez l’avertissement de dossier volumineux, s’il apparaît.** Un très gros dossier exige de sélectionner **Synchroniser quand même** pour continuer. Vérifiez votre choix et prévoyez du temps, de la bande passante et de l’espace disque.
5. **Lancez l’association.** Sélectionnez **Commencer la synchronisation**. Revenez à **Aperçu** pour suivre l’état du dossier.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Étape Sync mode : Protect and Upload sélectionné parmi les cinq modes de synchronisation disponibles sur ordinateur." width="512" height="676" loading="lazy" decoding="async" />
  </a>
  <figcaption>Le mode sélectionné est mis en évidence. Lisez sa description avant de continuer. <strong>Protéger et importer</strong> est actuellement le mode par défaut. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-advanced-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-advanced-2026-10-10.webp" alt="Étape Advanced de l’assistant de synchronisation : motifs d’exclusion de fichiers et dossiers, champ de saisie et bouton Start syncing." width="512" height="630" loading="lazy" decoding="async" />
  </a>
  <figcaption>Vérifiez les <strong>pastilles d’exclusion</strong> avant de sélectionner <strong>Commencer la synchronisation</strong> en bas à droite. Utilisez Ajouter pour une nouvelle exclusion ou les commandes des pastilles pour en retirer une. <a href="/screenshots/desktop-sync-advanced-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

L’association apparaît dans **Aperçu** avec le dossier cloud, le chemin local, **Mode**, **Statut** et **Dernière synchronisation**. Pour le test d’importation, attendez la fin de l’activité, puis ouvrez le même dossier cloud dans Files ou l’application web. Vérifiez le nom du fichier test, téléchargez-le et comparez-le à l’original.

Vérifiez aussi **Problèmes** et les messages par fichier. Une ligne peut afficher **À jour** tout en signalant un fichier non synchronisé. Ce statut seul ne prouve pas que tous les fichiers sont arrivés à destination.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-result-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-result-2026-10-10.webp" alt="Vue Sync Overview : association Desktop samples en mode Protect and Upload, statut Synced et heure récente sous Last synced." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>L’association enregistrée affiche son <strong>mode, son statut et l’heure de dernière synchronisation</strong>. Ce transfert test a aussi été vérifié en téléchargeant le fichier de destination. Faites de même pour votre première association. <a href="/screenshots/desktop-sync-result-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Mettre en pause, reprendre ou arrêter une association

Utilisez la pause ou la reprise sur la ligne du dossier. **Tout mettre en pause** arrête tous les transferts. Reprenez-les dès que vous êtes prêt. **Synchroniser maintenant** demande un nouveau cycle de synchronisation pour cette ligne.

Ouvrez le menu à trois points de la ligne pour accéder à **Ouvrir le dossier** et **Retirer**. Retirer arrête l’association et efface sa configuration de synchronisation, sans supprimer les fichiers locaux ou cloud existants. Vérifiez l’arrêt des transferts avant de modifier le lien entre les deux dossiers.

## Limites

Le mode choisi régit le sens des transferts, les mises à jour et les suppressions. Protéger et importer conserve dans le cloud les fichiers supprimés en local, mais les modifications locales peuvent encore mettre à jour les versions cloud. Ce n’est ni une archive immuable ni un remplacement d’une sauvegarde séparée.

Les transferts dépendent du fonctionnement de l’application de bureau et de l’ordinateur. Veille, perte de réseau, disques externes inaccessibles, synchronisation en pause, limites de stockage ou changements d’autorisations peuvent les retarder. Les éléments exclus et dossiers système virtuels non pris en charge sont ignorés. Vault utilise un processus distinct.

## Dépannage

**Continuer est désactivé.** Choisissez un dossier local via Parcourir et validez votre choix. Vérifiez que son chemin apparaît à côté de Parcourir.

**Un fichier manque dans le dossier cloud.** Vérifiez l’espace de travail, la destination, le mode, les motifs d’exclusion et Problèmes. Vérifiez que le fichier local est dans le dossier choisi, et non à côté.

**La nouvelle association est absente ou ne démarre pas.** Actualisez la vue Synchronisation, vérifiez l’espace de travail et les éventuelles pauses, puis redémarrez l’application au besoin. Lors de ce test local, il a fallu redémarrer l’application pour que le moteur lance les transferts de la première association. N’ajoutez pas plusieurs fois la même association pendant la vérification de son enregistrement.

**Les transferts restent bloqués.** Vérifiez la connexion, le stockage et l’accès au disque local. Utilisez Synchroniser maintenant après correction. Transmettez le mode, le texte d’erreur et le nom du fichier test à [l’assistance](https://dosya.dev/contact/), sans identifiants ni contenu de fichiers privés.

**Il me faut un autre mode ou d’autres exclusions.** La vue Aperçu actuelle ne permet pas de modifier ces paramètres enregistrés. Mettez l’association en pause, retirez-la, puis recréez-la avec les choix voulus. Vérifiez d’abord les fichiers des deux côtés : recréer l’association lance une nouvelle comparaison.

## Questions fréquentes

### Retirer supprime-t-il mes fichiers ?

L’association de synchronisation est retirée. Les fichiers locaux et cloud restent.

### Pourquoi un fichier exclu est-il absent ?

Les chemins correspondant aux exclusions sont ignorés. Vérifiez-les dans Avancé lors de la création de l’association.

### Puis-je choisir un espace de travail entier comme destination ?

Oui, via Racine (tout l’espace de travail). Un dossier dédié est plus facile à vérifier pour un premier test.

## Guides associés

- [Installer l’application de bureau et se connecter](/desktop/install-and-sign-in)
- [Choisir un mode de synchronisation sur ordinateur](/desktop/sync-modes)
- [Importer des fichiers et des dossiers](/uploading/files-and-folders)
