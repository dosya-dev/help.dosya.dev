---
{
  "articleId": "hc-first-upload-share",
  "locale": "fr",
  "revision": 1,
  "title": "Effectuez votre première importation et votre premier partage",
  "summary": "Importez un fichier échantillon sans données sensibles, confirmez sa copie cloud terminée, créez un lien de partage adapté et testez l’accès du destinataire avant envoi.",
  "category": "uploading",
  "articleSlug": "first-upload-and-share",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Parcours examiné de bout en bout avec les processus actuels d’importation et de partage vérifiés localement le 2026-10-12. Captures issues de contrôles isolés d’importation terminée et de lien généré. Contrôle ciblé des sources le 2026-10-23 : apps/web/src/pages/uploads.tsx affiche upload.action.selectFiles et upload.action.selectFolder dans la zone de dépôt. Seuls les libellés cités du sélecteur de fichiers et dossiers sont devenus Select files et Select folder. Aucune importation en production effectuée.",
  "related": [
    "hc-upload-files",
    "hc-create-link",
    "hc-password-link",
    "hc-unavailable-link"
  ],
  "keywords": [
    "première importation",
    "partager son premier fichier",
    "importer et partager",
    "tester un lien de partage",
    "vue du destinataire",
    "premiers pas"
  ],
  "sourceRevision": 2,
  "sourceHash": "79b3ae5cabce8b1c871df65217f3bb0a4f27d86f92c820fa9d78cb5d10da50e0"
}
---
Ce parcours rapide mène un fichier échantillon sans données sensibles de votre appareil à un lien testé pour le destinataire. Vérifiez ainsi l’espace de travail, le droit d’importation et le partage avant d’envoyer des documents importants.

## Avant de commencer

- Utilisez un petit fichier échantillon non confidentiel que vous pouvez reconnaître et ouvrir.
- Sélectionnez l’espace de travail voulu et vérifiez son nom au-dessus de la barre latérale.
- Vérifiez que votre rôle autorise les importations et la création de liens de partage.
- Décidez si le destinataire doit télécharger, si un mot de passe est nécessaire et quand le lien doit expirer.
- Testez dans une fenêtre privée pour que votre session connectée ne masque pas les problèmes d’accès.

## Étapes : importez et confirmez l’échantillon

1. Ouvrez **Importations**.
2. Sous **Options d’importation**, confirmez le dossier de destination. **Dossier racine** désigne le premier niveau de l’espace de travail.
3. Sélectionnez **Choisir des fichiers**, choisissez l’échantillon et gardez l’onglet ouvert.
4. Attendez **Terminé** sur la ligne d’importation.
5. Sélectionnez **Voir le fichier** ou **Aller à l’emplacement**.
6. Dans **Fichiers**, confirmez nom, taille et destination. Ouvrez l’échantillon si son format permet l’aperçu.

<figure class="help-screenshot"><a href="/screenshots/upload-completed-2026-10-10.webp"><img src="/screenshots/upload-completed-2026-10-10.webp" alt="File d’importation dosya : échantillon à l’état Terminé avec Voir le fichier pour confirmer la copie cloud complète." width="1160" height="460" loading="lazy" decoding="async" /></a><figcaption>Attendez **Terminé**, puis utilisez **Voir le fichier** ou **Aller à l’emplacement** pour confirmer le résultat stocké avant partage. <a href="/screenshots/upload-completed-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes : créez et testez le lien de partage

1. Depuis le fichier confirmé, choisissez **Partager**, puis **Par lien**.
2. Examinez **Expire dans** et ouvrez **Options avancées** pour un mot de passe, la lecture seule ou une limite de téléchargement si nécessaire.
3. Sélectionnez **Générer le lien**.
4. Copiez toute l’URL sous **Lien de partage créé**.
5. Ouvrez une fenêtre privée et collez l’URL.
6. Vérifiez que la page du destinataire montre le bon fichier et applique le mot de passe ou les autres choix d’accès.
7. Si le test réussit, envoyez le lien. Transmettez le mot de passe séparément quand c’est possible.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Dialogue Lien de partage créé dans dosya : URL générée pour le destinataire, copie et bouton Terminer après création." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Copiez toute l’URL générée, testez-la dans une fenêtre privée déconnectée et choisissez **Terminer** après avoir enregistré le lien. <a href="/screenshots/share-created-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’échantillon apparaît dans **Fichiers** de l’espace de travail voulu. L’URL testée ouvre la bonne page du destinataire sans dépendre de votre session connectée. Le mot de passe, l’expiration, la lecture seule ou la limite de téléchargement configurés s’appliquent.

## Limites et vérifications de sécurité

- **Terminé** confirme l’importation. Sélectionner un fichier ou voir une progression partielle ne le fait pas.
- Un lien public peut être transféré à quelqu’un d’autre. Appliquez seulement les paramètres d’accès adaptés au fichier.
- Votre propre téléchargement de test peut consommer le quota de téléchargement configuré.
- Le mot de passe d’un lien de partage protège la route du destinataire. Il ne transforme pas le stockage ordinaire en chiffrement Vault.
- La disponibilité dépend toujours de l’expiration, de la révocation, des limites de téléchargement, du fichier et des règles de l’espace de travail.

## Dépannage

**L’importation n’atteint jamais Terminé.** Lisez l’erreur de la file et vérifiez connexion, stockage libre, accès à la destination et règles de l’espace de travail. Relancez seulement l’élément en échec si cette action est proposée.

**Partager n’est pas disponible.** Confirmez la fin de l’importation, la présence du fichier dans l’espace actif et le droit de créer des liens de partage. Une règle de l’espace de travail peut aussi désactiver les liens.

**Le test privé demande un accès inattendu.** Revenez aux paramètres du lien et vérifiez si vous avez créé un lien public, un envoi à des destinataires nommés ou un lien protégé par mot de passe.

**Le lien ouvre le mauvais fichier.** Révoquez cette URL dans **Partagé**, revenez au fichier voulu et générez un remplacement. N’envoyez pas l’URL erronée.

**Le test réussit, mais le destinataire ne peut pas ouvrir le lien.** Recopiez l’URL, vérifiez qu’elle est complète et contrôlez son état et son expiration dans **Partagé**. Si elle est protégée, vérifiez que le destinataire a le mot de passe exact par un autre canal.

## Guides associés

- [Importez des fichiers et dossiers](/uploading/files-and-folders)
- [Créez un lien de partage](/sharing/create-link)
- [Ajoutez un mot de passe au lien de partage](/sharing/password-link)
- [Dépannez un lien de partage indisponible](/sharing/unavailable-link)
