---
{
  "articleId": "hc-s3-verify-large-transfer",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifiez un gros transfert S3 sans risque",
  "summary": "Importez un gros objet en multipart, respectez les limites de parties et d’identifiants, terminez ou abandonnez l’importation, puis vérifiez la taille stockée et l’ETag.",
  "category": "integrations",
  "articleSlug": "s3-verify-large-transfer",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Vérification locale le 14/10/2026 du guide « Vérifiez un gros transfert S3 sans risque » sur l’implémentation publiée : `apps/api/src/lib/s3/operations/create-multipart.ts`, `apps/api/src/lib/s3/operations/upload-part.ts`, `apps/api/src/lib/s3/operations/complete-multipart.ts`, `packages/prod-smoke/src/rclone-config.ts`. La version de production reste desservie par `apps/web/src/router.tsx` et les gestionnaires API associés. Aucun comportement non publié n’est décrit. Correction ciblée de l’unité du seuil vérifiée le 22/10/2026 dans apps/api/src/lib/s3/operations/upload-part.ts : MAX_BUFFERED_PART_BYTES vaut 50 * 1024 * 1024 octets. Le seuil de mise en mémoire tampon est donc de 50 Mio. La date de relecture de l’article complet et les captures conservent leur portée initiale. Aucun transfert distant exécuté.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "s3 vérifier gros transfert",
    "fiabilité de la connexion compatible S3",
    "aide dosya",
    "intégration de stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "663890d6711cc8e34f60ab9dc88369275ba9f5ed16db97a3a78a3fd465722d8c"
}
---
Importez les gros objets S3 en multipart. La configuration rclone testée de dosya bascule à `64Mi`. La passerelle accepte les numéros de partie de 1 à 10 000 et limite chaque partie à 5 Gio.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes pour vérifier un gros transfert S3 sans risque : régler le seuil multipart à 64Mi dans le profil rclone pour forcer le chemin testé. Garder les numéros de partie entre 1 et 10 000, sans dépasser 5 Gio par partie. Terminer l’importation seulement quand chaque partie a un ETag, sinon abandonner. Exécuter HEAD sur l’objet terminé et comparer sa taille : exiger le même nombre d’octets que dans le fichier source et l’ETag." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ce schéma décrit le processus de vérification d’un gros transfert S3 : « Réglez le seuil multipart à 64Mi dans le profil rclone pour forcer le chemin testé », puis « Gardez les numéros de partie entre 1 et 10 000, sans dépasser 5 Gio par partie », « Terminez l’importation seulement quand chaque partie a un ETag, sinon abandonnez » et enfin « Exécutez HEAD sur l’objet terminé et comparez sa taille. Exigez le même nombre d’octets que dans le fichier source et l’ETag ». <a class="workflow-map-full" href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Notez la taille source en octets, le compartiment et la clé de destination, ainsi que les paramètres multipart du client. Gardez assez de stockage libre jusqu’à la fin. Les limites de taille de fichier de l’identifiant et du rôle sont évaluées quand la passerelle connaît le total multipart complet.

Les parties jusqu’à 50 Mio sont mises en mémoire tampon et réessayées à l’écriture dans le stockage. Les plus grandes sont transmises directement, sans pouvoir rejouer leur corps déjà consommé dans la même requête. Le client doit réessayer le numéro de partie en échec. Abandonnez explicitement toute importation multipart inachevée pour libérer ses parties stockées et sa place de transfert simultané.

## Étapes

1. Réglez le seuil multipart sous le plafond de transport en une requête du client. Pour rclone, utilisez la valeur publiée `upload_cutoff = 64Mi`.
2. Lancez l’importation vers le compartiment exact de l’espace de travail et la clé relative à l’ancrage. Notez l’ID d’importation reçu sans exposer les identifiants.
3. Suivez les réponses confirmant l’importation des parties et leurs ETag. Gardez les numéros entre 1 et 10 000 et chaque taille déclarée au plus à 5 Gio.
4. En cas d’échec d’une partie, réessayez le même numéro. Si vous abandonnez le transfert, envoyez AbortMultipartUpload au lieu de le laisser inachevé.
5. Terminez l’importation et exigez une réponse CompleteMultipartUpload réussie. Cette étape revérifie la portée, le rôle, le quota, le verrou de sauvegarde et les limites de taille totale.
6. Avec `HEAD`, comparez le `Content-Length` stocké au nombre d’octets du fichier source, notez l’ETag multipart et téléchargez le contenu ou contrôlez-en un échantillon si une vérification plus poussée est nécessaire.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Référence pour vérifier un gros transfert S3 sans risque : présentation de l’accès dosya compatible S3." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour vérifier un gros transfert S3 sans risque : présentation de l’accès dosya compatible S3. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Un fichier dosya complet apparaît sous la clé demandée avec le nombre d’octets source. L’ETag multipart atteste l’assemblage au format multipart attendu. Ce n’est pas une somme MD5 du fichier entier.

Si la finalisation renvoie **QuotaExceeded**, **EntityTooLarge**, un refus de verrou ou **NoSuchUpload**, ne supposez pas que le fichier est arrivé. Corrigez le blocage, abandonnez toute importation encore active, puis lancez une nouvelle session multipart. La finalisation actuelle applique les limites de taille de fichier de l’identifiant et du rôle, ainsi que le quota. Elle n’applique pas le paramètre `max_file_size_gb` de l’espace de travail.

## Guides associés

- [Connectez des outils compatibles S3](/integrations/s3-connect)
- [Dépannez l’accès S3](/troubleshooting/s3)