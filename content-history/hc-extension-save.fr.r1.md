---
{
  "articleId": "hc-extension-save",
  "locale": "fr",
  "revision": 1,
  "title": "Enregistrer des images, du texte et des captures depuis le navigateur",
  "summary": "Capturez du texte sélectionné, une image ou la zone visible avec Save to dosya, puis suivez la progression et ouvrez le fichier terminé.",
  "category": "extension",
  "articleSlug": "save-from-browser",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Sélection de texte et capture visible réelles vérifiées dans l’extension Chrome chargée localement avec une API/R2 isolée le 2026-10-10. Le texte stocké contenait l’extrait sélectionné ; la signature PNG et la taille en octets correspondaient à la capture terminée dans la file. Une version temporaire a modifié les origines du service et autorisé l’hôte de la page de test locale. La capture d’image par menu contextuel, les invites de permission et les autres navigateurs ont été examinés dans le code source, sans vérification manuelle en production.",
  "related": [
    "hc-extension-connect",
    "hc-create-link",
    "hc-upload-files"
  ],
  "keywords": [
    "extension navigateur",
    "image web",
    "sélection de texte",
    "capture d’écran",
    "page web",
    "raccourci Cmd Shift S",
    "raccourci Ctrl Shift S",
    "réessayer",
    "enregistrements Recent saves"
  ],
  "sourceRevision": 2,
  "sourceHash": "b88db990d919fde890a0ee66e412712de7c4bc341f21d4d2e9d1ccc7bd37ae2b"
}
---
Ouvrez **Save to dosya**, vérifiez **Saving to**, puis choisissez **Save selection** pour le texte sélectionné ou **Save visible screenshot** pour la zone visible. Pour une image, faites un clic droit et choisissez **Save image to dosya**. Vérifiez **Recent saves** avant de considérer le transfert terminé.

## Avant de commencer

- [Installez et connectez l’extension](/extension/install-and-connect). Vérifiez l’adresse e-mail du compte et l’espace de travail/dossier sous Saving to.
- Ouvrez une page web ordinaire dont vous avez le droit d’enregistrer le contenu. Les paramètres du navigateur, boutiques et certains contenus intégrés ou protégés ne peuvent pas être capturés.
- Gardez une connexion réseau pour terminer l’importation. Un élément en attente n’est pas encore une copie complète dans le cloud.
- Testez d’abord une page sans risque. La capture visible inclut tout ce qui apparaît dans la zone de page, dont les textes privés affichés.

## Enregistrez du texte sélectionné

1. **Sélectionnez le texte sur la page.** Sélectionnez le passage voulu avant d’ouvrir l’extension.
2. **Vérifiez la destination.** Ouvrez Save to dosya et vérifiez Saving to. Choisissez cette ligne pour changer d’espace de travail ou de dossier.
3. **Enregistrez la sélection.** Choisissez **Save selection**. Vous pouvez aussi faire un clic droit sur le texte sélectionné et choisir **Save selection to dosya**.
4. **Suivez le résultat.** Cherchez une ligne de fichier texte dans Recent saves. Son nom vient du titre de page et se termine par .txt.
5. **Ouvrez le fichier terminé.** À l’apparition de la coche verte, choisissez la ligne. Le fichier contient le titre de page, l’URL source et le texte brut sélectionné.

Le texte sélectionné est enregistré sans disposition de page, images ou mise en forme enrichie. Pour conserver l’agencement visuel, faites une capture de la zone concernée.

## Enregistrez une capture de la zone visible

1. **Affichez la zone voulue.** Faites défiler la page jusqu’à la section utile et fermez les menus ou éléments superposés à exclure.
2. **Ouvrez la fenêtre de l’extension.** Revérifiez Saving to, puis choisissez **Save visible screenshot**.
3. **Vérifiez Recent saves.** Attendez la fin de l’importation du fichier PNG. Son nom inclut le titre de page et un horodatage.
4. **Ouvrez et vérifiez l’image.** Choisissez la ligne terminée pour l’ouvrir dans dosya. Vérifiez que la section utile est visible et lisible.

Cette action capture la zone visible de l’onglet actif. Elle ne fait pas défiler la page, ne capture pas la page entière et ne crée pas de copie HTML hors ligne. Pour une page longue, faites défiler vers une autre section et capturez-la séparément.

<figure class="help-screenshot">
  <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">
    <img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Fenêtre Save to dosya connectée : destination de test, commandes Save visible screenshot et Save selection, indication du clic droit pour les images." width="360" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption>La <strong>destination est en haut</strong>. En dessous, choisissez <strong>Save visible screenshot</strong> ou <strong>Save selection</strong>. L’indication pour les images explique l’action distincte par clic droit. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Agrandir la capture d’écran</a>.</figcaption>
</figure>

## Enregistrez une image

1. **Repérez l’image sur sa page.** Faites un clic droit sur l’image elle-même, pas sur une zone vide.
2. **Choisissez la commande de l’extension.** Choisissez **Save image to dosya** dans le menu contextuel. Certains navigateurs regroupent les commandes sous le nom de l’extension.
3. **Examinez toute demande de permission de site.** Une image bloquée peut nécessiter l’accès à son site source. Ouvrez l’extension et utilisez sa bannière de permission si proposée, puis réessayez. Si le site bloque toujours l’enregistrement, l’extension ne peut pas contourner cette restriction.
4. **Vérifiez la ligne terminée.** Ouvrez la fenêtre, confirmez le fichier dans Recent saves et ouvrez-le dans dosya.

La destination choisie dans Saving to vaut aussi pour cette commande. Les images sont enregistrées en fichiers distincts, pas en raccourcis vers la page.

## Raccourci clavier

Utilisez **Command + Shift + S** sur macOS ou **Ctrl + Shift + S** ailleurs. Le raccourci enregistre le texte sélectionné s’il y en a ; sinon, il capture la zone visible. Annulez la sélection si vous souhaitez capturer l’image de la page.

Si un autre outil ou le navigateur utilise ce raccourci, consultez les paramètres des raccourcis d’extension ou utilisez les boutons de la fenêtre. Modifier le raccourci ne change pas la destination.

## Résultat attendu

Recent saves affiche le nom et la destination avec une coche verte pour l’élément terminé. Choisissez sa ligne pour **Open in dosya**, ou **Open dosya** au-dessus de la liste, puis accédez au même dossier. Vérifiez le texte ou l’image enregistré avant de fermer la page source.

La liste présente l’activité récente de l’extension, pas l’inventaire complet du stockage. Une animation ou notification peut accompagner un enregistrement ; le fichier terminé en confirme réellement la réussite.

<figure class="help-screenshot">
  <a href="/screenshots/extension-saved-2026-10-10.webp">
    <img src="/screenshots/extension-saved-2026-10-10.webp" alt="Recent saves affiche une capture PNG et le fichier texte Help guide samples terminés, chacun avec une coche verte." width="360" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption>Les éléments terminés ont une <strong>coche verte à droite</strong>. Choisissez un nom de fichier pour l’ouvrir dans dosya et le vérifier. L’icône de lien à côté lance le partage. <a href="/screenshots/extension-saved-2026-10-10.webp">Agrandir la capture d’écran</a>.</figcaption>
</figure>

## Partagez un enregistrement terminé

L’icône de lien près d’une ligne terminée ouvre une boîte de partage. Vérifiez l’expiration et générez le lien en connaissance de cause : cela crée un lien de partage accessible aux destinataires, au lieu de copier l’adresse de consultation du fichier du compte connecté. Consultez le [guide du partage](/sharing/create-link) pour choisir accès et expiration.

## Limites

Chaque capture est limitée à 50 Mio ; le message indique 50 MB. La sélection de texte est limitée à un million de caractères. Au-delà, elle est tronquée : choisissez un passage plus court si vous devez le conserver intégralement.

Les pages web ordinaires fonctionnent généralement, mais certaines pages protégées et images d’une autre origine peuvent être bloquées. L’extension enregistre images, sélections et captures visibles ; elle n’exporte pas une page entière en HTML ou PDF. Les fichiers vont dans le stockage ordinaire, séparé de Vault.

## Dépannage

**Select some text first.** Sélectionnez un passage sur la page active, puis réessayez Save selection. Ouvrir la fenêtre sans sélection n’en crée pas.

**This page cannot be captured.** Essayez une page web ordinaire. Les paramètres du navigateur, boutiques d’extensions et autres pages protégées peuvent refuser l’accès.

**Un enregistrement attend ou a échoué.** Vérifiez le message dans Recent saves, le réseau, la connexion au compte, les droits de destination et le stockage. Corrigez la cause, puis choisissez **Retry now** près de la ligne. Certaines opérations en échec temporaire sont relancées automatiquement.

**Une image est bloquée.** Examinez la bannière de permission du site source et réessayez après autorisation. Si l’URL de l’image d’origine ne fonctionne plus, revenez à sa page et faites une nouvelle capture.

**Le fichier est dans le mauvais dossier.** Vérifiez Saving to. Le modifier concerne la destination des nouvelles captures ; cela ne déplace pas celles déjà capturées ou en attente. Déplacez le fichier terminé dans dosya au besoin.

**Une partie de la page manque.** Faites défiler jusqu’à la rendre visible et capturez-la. Save visible screenshot couvre une seule zone visible.

## Questions fréquentes

### Le raccourci fait-il toujours une capture d’écran ?

Non. Il enregistre le texte sélectionné s’il y en a ; sinon, il capture la zone visible.

### Le texte conserve-t-il sa mise en forme ?

Un fichier texte brut est créé avec le titre de page, l’URL source et la sélection.

### Une capture en attente est-elle déjà dans le cloud ?

Attendez la fin de l’importation et vérifiez le fichier. Une capture en attente doit encore être importée avec succès.

## Guides associés

- [Installer et connecter Save to dosya](/extension/install-and-connect)
- [Créer un lien de partage](/sharing/create-link)
- [Importer des fichiers et des dossiers](/uploading/files-and-folders)