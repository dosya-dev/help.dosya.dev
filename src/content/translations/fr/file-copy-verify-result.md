---
{
  "articleId": "hc-file-copy-verify-result",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier une copie de fichier indépendamment",
  "summary": "Vérifiez la destination, l’aperçu, la taille, l’identité et la paire Live Photo du fichier copié. Confirmez que la source existe encore et que le stockage utilisé a augmenté.",
  "category": "files",
  "articleSlug": "file-copy-verify-result",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification de apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/copy.ts et apps/api/src/lib/repo/file-copy.ts le 2026-10-14. Le stockage de production n’a pas été modifié.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "vérifier le résultat d’une copie de fichier",
    "précautions de déplacement et de copie de fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "2e733aa1d692192305e01514568791c4d4a06a5d8776df56da2b16fcc76a87ad"
}
---
Une copie réussie doit avoir le même contenu que la source, tout en restant un enregistrement de fichier distinct. Vérifiez ces deux points avant de supprimer, renommer, partager ou modifier l’un des éléments.

<figure class="help-screenshot"><a href="/screenshots/file-copy-verify-result-help-workflow-2026-10-14.webp"><img src="/screenshots/file-copy-verify-result-help-workflow-2026-10-14.webp" alt="Schéma en quatre étapes : ouvrir la destination, comparer nom, taille, aperçu et identifiant du fichier, puis confirmer un contenu identique avec une identité distincte." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le schéma présente les vérifications du contenu et de l’identité après la copie d’un fichier. <a href="/screenshots/file-copy-verify-result-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Ce que crée une copie.** Le serveur crée un objet de stockage et un identifiant de fichier, réserve la taille source en octets et définit de nouvelles dates de création et de modification. Il garde les horodatages utiles de la source, le hachage du contenu et son état. L’auteur et le client actuels sont enregistrés comme auteur de l’importation et origine. Les commentaires, les liens de partage et l’identité de la source ne sont pas transférés au nouvel élément.

## Étapes

1. Après **Copier** sur le web, restez dans le dossier actuel et repérez `Copy of {filename}`. D’autres clients API peuvent copier dans un autre dossier, sous le nom d’origine ou un nom explicite.
2. Ouvrez séparément la source et la copie. Comparez le contenu de l’aperçu, le type et la taille exacte affichée en octets. Si votre processus exige une somme de contrôle, utilisez le hachage conservé ou téléchargez et hachez les deux objets.
3. Comparez les identifiants de fichiers dans l’URL ou la réponse API. Ils doivent différer. Voir deux fois le même signifie que vous êtes revenu à la source.
4. Vérifiez que l’original figure encore dans son dossier et que le stockage utilisé dans l’espace de travail a augmenté de toute la taille de l’objet copié.
5. Pour une Live Photo, vérifiez l’image et la vidéo associée. **Copié — Photo copiée, mais impossible de copier la vidéo associée** signifie que la paire n’a été reproduite que partiellement.

**Le nouvel élément est absent.** Actualisez avant de réessayer. La page web indique **Copie impossible — Impossible de copier le fichier.** pour les erreurs serveur détaillées : conflit de nom, source verrouillée, droit `upload_files` insuffisant, destination invisible, confinement, quota insuffisant, objet source manquant ou erreur de copie du stockage. Cherchez un résultat déjà créé pour qu’une réponse tardive ne provoque pas une seconde copie inutile.

**Indépendance après vérification.** Renommer, déplacer ou mettre la copie à la corbeille n’affecte pas le nom, l’emplacement ni la présence de la source. Partager la source séparément ne donne pas automatiquement accès au fichier copié. Sa nouvelle origine et son auteur d’importation décrivent sa création, pas une provenance immuable des octets d’origine.

## Résultat attendu

Les aperçus de la source et de la copie montrent le même contenu. Leurs tailles sont égales et leurs identifiants distincts. La source reste intacte, la copie se gère indépendamment et le quota tient compte de l’objet supplémentaire.

## Guides associés

- [Comprendre la différence entre déplacer et copier](/files/move-and-rename)
- [Suivre la procédure complète de copie d’un fichier](/files/copy-file)
