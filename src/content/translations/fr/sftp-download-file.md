---
{
  "articleId": "hc-sftp-download-file",
  "locale": "fr",
  "revision": 1,
  "title": "Téléchargez un fichier par SFTP",
  "summary": "Téléchargez un fichier dosya par SFTP, vérifiez les octets ou la somme de contrôle en local et comprenez les lectures par décalage, les droits et les chemins périmés.",
  "category": "integrations",
  "articleSlug": "sftp-download-file",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Revue locale des sources le 14/10/2026 : apps/ftp-server/src/sftp.ts, apps/ftp-server/src/vfs.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/block-cache.ts et packages/test-harness/tests/sftp.int.test.ts. Aucun objet téléchargé en production.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "téléchargement de fichier SFTP",
    "opérations du client SFTP",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "ec2badf29d6a0232f95ea9a453c1f0e8b8f0020fe8b3dbebebecf0a6d5706ea5"
}
---
SFTP dosya accepte les lectures ordinaires et par décalage. Sous 64 Mio, les fichiers sont lus en mémoire. Dès 64 Mio, des requêtes de plages bornées sont utilisées : un gros téléchargement peut démarrer plus lentement ou avoir un autre débit. SFTP ne plafonne pas la taille des téléchargements, mais les limites de rôle, de clé, de trafic sortant et de simultanéité peuvent bloquer la requête.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-download-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-download-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : noter le chemin distant et la taille, télécharger dans un nouveau chemin local, comparer les octets et les empreintes SHA-256, puis reprendre seulement un fichier inchangé." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : noter le chemin distant et la taille, télécharger dans un nouveau chemin local, comparer les octets et les empreintes SHA-256, puis reprendre seulement un fichier inchangé. <a class="workflow-map-full" href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-download-file-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Utilisez une clé API **Read only** ou **Accès total** autorisant SFTP et l’espace de travail voulu. Le nom d’utilisateur doit correspondre exactement à l’adresse e-mail du propriétaire, casse comprise. À `/`, choisissez un nom d’espace de travail listé ou son identifiant lisible avant de viser ses dossiers.

## Étapes

1. Connectez-vous à `sftp.dosya.dev`, port `2222`, lancez `ls` et entrez dans l’espace de travail du fichier. Notez le chemin distant et la taille donnée par `stat` ou la liste client.
2. Choisissez une nouvelle destination locale pour éviter de confondre une ancienne copie partielle avec cet essai. Dans OpenSSH, utilisez `get "remote-name.ext" "./remote-name.ext"`. Un client graphique peut utiliser **Télécharger**.
3. Attendez la fin sans réponse `read failed`, **Permission denied** ni **No such file**. Un chemin absent est revérifié une fois si le cache de dossiers signalait une absence.
4. Comparez le nombre d’octets locaux à la taille indiquée dans la liste distante. Pour vérifier l’intégrité, calculez l’empreinte SHA-256 du fichier téléchargé et comparez-la à une somme fiable ou à celle d’une copie source vérifiée séparément.
5. Si le transfert s’arrête et que le fichier distant est inchangé, reprenez avec un client lisant par décalage. Repartez de zéro si le nom, la taille ou la version courante ont changé pendant l’interruption.
6. Ouvrez le fichier local terminé, puis relistez le dossier distant. Gardez le journal et l’opération exacte si un second téléchargement renvoie d’autres octets. SFTP ne fournit ni shell ni commande de hachage serveur.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Vue SFTP dosya : la carte Transfer montre put et get, dont l’action get de téléchargement." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vue SFTP dosya : la carte Transfer montre put et get, dont l’action get de téléchargement. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Permission denied** peut indiquer un rôle d’espace de travail sans accès SFTP ou téléchargement. **No such file** couvre un chemin absent ou masqué. Un fichier remplacé peut rendre obsolète un identifiant en cache : la passerelle actualise le chemin une fois si l’ancien objet renvoie 404. Les lectures limitées suivent `Retry-After`, jusqu’à trois reprises. Les requêtes GET sont retentées au plus deux fois en cas d’erreurs réseau passagères ou d’erreurs 500/502/504.

Un téléchargement réussi ne crée qu’une copie locale. Il ne supprime, ne partage ni ne modifie le fichier dosya distant. Une suppression locale n’affecte le stockage cloud que si le client envoie séparément une suppression distante.

## Résultat attendu

Un fichier local complet existe à la destination choisie. Sa taille correspond à la liste distante actuelle et toute somme de contrôle utilise les octets réellement téléchargés. L’original reste dans le même espace de travail et le même dossier dosya.

## Guides associés

- [Connectez un client SFTP](/integrations/sftp-connect)
- [Connectez SFTP avec une clé restreinte](/integrations/sftp-restricted-key)