---
{
  "articleId": "hc-sftp-disconnect-safely",
  "locale": "fr",
  "revision": 1,
  "title": "Déconnecter un client SFTP en toute sécurité",
  "summary": "Terminez tous les transferts SFTP en file, attendez la réponse finale de fermeture, déconnectez la session, puis retirez ou révoquez la clé API enregistrée en toute sécurité.",
  "category": "integrations",
  "articleSlug": "sftp-disconnect-safely",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/web/src/components/api-keys/api-keys-section.tsx et apps/help/src/content/articles/sftp-connect.md. Aucune session SFTP de production déconnectée ni aucun identifiant révoqué. Correction ciblée vérifiée le 2026-10-23 dans apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts et apps/api/src/lib/kv-cache.ts. Distinction des durées de vie des caches SFTP et de la propagation séparée des caches d’autorisation API ; latence de liste configurable et remplacement de version précisés si applicable. La date de revue complète et les captures gardent leur portée initiale. Aucune action en production.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "déconnecter SFTP en toute sécurité",
    "fiabilité de la connexion SFTP",
    "aide dosya",
    "intégration du stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "e55d92ff90b1fae31d48b3f7164eeacc0d64fcddbbfd2903f061ec5cf13e0c45"
}
---
Atteindre 100 % ne suffit pas à terminer un transfert en toute sécurité. dosya garde l’importation SFTP en mémoire tampon jusqu’à la fermeture du descripteur de fichier par le client. Seule une réponse CLOSE réussie confirme sa validation dans le cloud. Fermer la connexion plus tôt peut ne laisser aucun fichier distant ; interrompre un téléchargement peut laisser une copie locale incomplète.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : attendre la fermeture des transferts en file, fermer les descripteurs SFTP ouverts, retirer l’identifiant enregistré sur l’appareil et révoquer la clé dédiée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : attendre la fermeture des transferts en file, fermer les descripteurs SFTP ouverts, retirer l’identifiant enregistré sur l’appareil et révoquer la clé dédiée. <a class="workflow-map-full" href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

Avant de déconnecter, repérez les importations et téléchargements en cours, ou vérifiez que la file ne contient que des entrées terminées. Une importation peut encore échouer à CLOSE : accès à l’espace modifié, fichier refusé par le stockage ou la politique, erreur API du service. Un téléchargement n’est terminé que lorsque le client local a écrit le nombre d’octets attendu.

## Étapes

1. N’ajoutez plus de travail à la file SFTP. Attendez que chaque transfert requis quitte l’état actif ou de nouvelle tentative. Gardez tout message d’échec citant `close`, `read`, `write` ou les statuts 2, 3 ou 4.
2. Pour une importation, actualisez ou relistez la destination et comparez le nom et la taille distants à la source locale. Pour un téléchargement, comparez la taille locale ou calculez une somme de contrôle locale à comparer à une copie fiable.
3. Fermez les éditeurs distants et les descripteurs de fichier ouverts avant de terminer la session. Dans OpenSSH, utilisez `bye` ; dans un client graphique, utilisez la commande normale de déconnexion au lieu de tuer le processus.
4. Vérifiez l’absence de transfert en file et de session dosya active. Si le client se reconnecte automatiquement, désactivez la synchronisation en arrière-plan du site enregistré ou retirez-le de la liste de démarrage.
5. Retirez le mot de passe `dos_…` du coffre privé d’identifiants du client si cet ordinateur ne doit plus se connecter. Cela n’invalide pas les copies de la même clé API ailleurs.
6. Pour mettre fin à l’accès, ouvrez **Profil → Clés API**, sélectionnez la clé dédiée et choisissez **Révoquer**. Le reçu affiche **Clé révoquée**. SFTP garde les connexions réussies en cache jusqu’à 60 secondes ; l’autorisation API a ses propres caches. Une fois l’invalidation propagée, reconnectez-vous et tentez une opération sans risque pour vérifier le refus. Les 60 secondes ne sont pas une borne totale de révocation.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Présentation SFTP dosya avec les étapes visibles Get API Key, Connect sur le port 2222 et Transfer utilisées avant de terminer la session client." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Présentation SFTP dosya avec les étapes visibles Get API Key, Connect sur le port 2222 et Transfer utilisées avant de terminer la session client. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

Révoquer la clé empêche les opérations ultérieures sans supprimer les fichiers déjà transférés. Terminer une session n’annule pas une modification cloud ayant déjà renvoyé un CLOSE réussi. Vérifiez la destination avant de décider s’il faut nettoyer.

Si la file est bloquée, gardez le nom de l’opération et le message serveur de longueur limitée. dosya convertit le code 403 de l’API en **Permission denied**, le code 404 de l’API en **No such file**, les autres échecs en statut 4. Le texte ressemblant à une clé est masqué ; les messages sont limités à 180 caractères.

## Résultat attendu

Le client n’a plus de descripteur actif ni de transfert en file. Les octets finaux des fichiers requis sont vérifiés et la session est fermée. Un identifiant retiré localement est absent de l’appareil. Une clé révoquée est refusée à une nouvelle connexion ou opération authentifiée après propagation de l’invalidation des caches.

## Guides associés

- [Connecter un client SFTP](/integrations/sftp-connect)
- [Résoudre un problème SFTP](/troubleshooting/sftp)
