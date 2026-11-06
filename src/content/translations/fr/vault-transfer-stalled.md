---
{
  "articleId": "hc-vault-transfer-stalled",
  "locale": "fr",
  "revision": 1,
  "title": "Diagnostiquer un transfert Vault bloqué",
  "summary": "Diagnostiquez les importations et téléchargements Vault bloqués, tenez compte du traitement en mémoire et des fichiers successifs, puis réessayez sans dupliquer les fichiers déjà transférés.",
  "category": "files",
  "articleSlug": "vault-transfer-stalled",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification dans apps/web/src/stores/e2ee.ts, apps/web/src/components/e2ee/unlock-gate.tsx, apps/web/src/components/e2ee/encrypted-browser.tsx et packages/e2ee-client/src/file.ts le 14/10/2026. Comportement en production non interrogé ; révision en attente de publication. Vérification ciblée du code source le 23/10/2026 : fileDeps dans apps/web/src/stores/e2ee.ts capture les références session/espace pour chaque importation ou téléchargement asynchrone. Le verrouillage efface les références actives du moteur/magasin sans signal d’annulation ; distinction entre verrouillage et annulation garantie du transfert. Date de revue complète initiale conservée ; aucune action Vault en production.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "transfert Vault bloqué",
    "récupération et diagnostic Vault",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "65bc8c4cb4f22292e193f4d1909feef619d22c339191b344424e2da56121ce77"
}
---
Vault affiche un seul état occupé commun, sans progression par fichier. Chaque fichier choisi est lu dans la mémoire du navigateur, puis chiffré et importé successivement. Le dossier s’actualise avant une unique notification de réussite ou d’échec.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" alt="Carte en quatre étapes adaptée au thème : attendre pendant que Vault est occupé, vérifier la connexion et le stockage, lire l’erreur exacte et réessayer un fichier." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La carte reflète le transfert actuel avec un seul état occupé, sans inventer de file d’attente. <a class="workflow-map-full" href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Gardez l’onglet Vault ouvert tant que le squelette de chargement est affiché. Recharger ou effacer les données du site peut interrompre l’opération, sans file de reprise. Verrouiller efface la session active de l’interface, sans garantir l’annulation : une tâche détenant déjà son état de chiffrement ou une requête en cours peut aboutir. Déverrouillez et actualisez la destination avant de réessayer.
2. Pour plusieurs fichiers, laissez finir les premiers avant de supposer le dernier bloqué. `uploadFiles` traite la sélection fichier par fichier et n’annonce la réussite qu’après actualisation du dossier.
3. Vérifiez la connexion du navigateur, le stockage de l’espace de travail actif, la politique d’importation et le rattachement de l’espace Vault à un espace de travail existant. En cas de refus pour périmètre requis, le magasin web le rattache à l’espace de travail actif et réessaie une fois.
4. Lisez l’erreur Vault rouge et la notification. Les erreurs d’importation affichent **Échec de l’import** avec l’action **Signalement** ; celles de téléchargement affichent **Téléchargement impossible**. Les messages par défaut sont `Impossible d’importer le fichier.` et `Impossible de télécharger le fichier.`
5. Actualisez le dossier avant de réessayer. L’opération précédente peut être validée malgré l’échec de la dernière actualisation ou notification : vérifiez si le nom de fichier existe déjà.
6. Réessayez un petit fichier ou un téléchargement à la fois. Vault découpe le texte en clair en blocs de 4 Mio maximum, mais le magasin web garde le fichier sélectionné ou le téléchargement reconstitué en mémoire.

**Gestion des opérations concurrentes.** Le client chiffré peut sceller à nouveau et retenter la validation d’un fichier jusqu’à cinq fois lors d’une rotation de clé d’espace de travail. Si cet espace change sans cesse, une erreur peut finir par survenir plutôt qu’une attente infinie.

**Aucune garantie en arrière-plan.** Le parcours Vault du navigateur ne promet pas de poursuivre le transfert après fermeture de l’onglet ou mise en veille. Pour de gros fichiers, gardez le navigateur actif et évitez la pression mémoire de nombreux onglets simultanés.

## Résultat attendu

L’élément réessayé apparaît une seule fois dans le dossier chiffré actualisé ou produit une erreur précise visible à signaler. Ne vous fiez pas à un pourcentage de progression ou à une file de reprise que l’interface Vault actuelle ne fournit pas.

## Guides associés

- [Récupérer et rouvrir une identité Vault](/files/vault-recovery)
- [Dépanner le déverrouillage par mot de passe du Vault ou clé de récupération](/troubleshooting/vault-unlock)
