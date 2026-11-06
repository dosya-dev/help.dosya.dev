---
{
  "articleId": "hc-mobile-vault-browse-space",
  "locale": "fr",
  "revision": 1,
  "title": "Parcourir un espace Vault sur mobile",
  "summary": "Retrouvez vos propres espaces Vault ou les espaces partagés avec vous sur mobile, ouvrez les dossiers chiffrés et résolvez les erreurs de nom, d’autorisation ou de liste de dossier.",
  "category": "files",
  "articleSlug": "mobile-vault-browse-space",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources examinées localement : apps/mobile/app/(tabs)/vault/index.tsx, apps/mobile/app/(tabs)/vault/space/[id]/[folderId].tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/engine.ts et apps/api/src/pages/api/e2ee/my-workspaces.ts. Comportement en production non testé pendant cette mise à jour documentaire.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "parcourir un espace Vault mobile",
    "Vault dans l’application mobile",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "8ac93b5911a3566e7c7f584589938bf7e18f8661d0da991f2214faa7f784945b"
}
---
Un espace Vault est une arborescence de fichiers chiffrée de bout en bout. La découverte renvoie les identifiants d’espaces de l’appelant et les métadonnées d’affichage `globalWorkspaceId` et `createdByMe` en clair. Les noms de dossiers et de fichiers, les tailles, les manifestes et les contenus restent chiffrés et sont ouverts sur le téléphone.

<figure class="help-screenshot"><a href="/screenshots/mobile-vault-browse-space-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-vault-browse-space-help-workflow-2026-10-14.webp" alt="Vault mobile sépare Mes espaces de Partagés avec moi avant l’ouverture d’un espace." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Choisissez l’espace dans la section correspondant à son mode d’attribution à votre compte. <a href="/screenshots/mobile-vault-browse-space-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Connectez-vous, choisissez l’espace de travail dosya voulu dans l’en-tête et déverrouillez **Vault** sur ce téléphone.
- Pour parcourir un espace, votre compte doit en être membre actuel et disposer d’une autorisation scellée valide pour sa clé. L’adhésion Vault est distincte du rôle des fichiers ordinaires.
- **Mes espaces** utilise les champs en clair `createdByMe` et `globalWorkspaceId` de découverte pour afficher vos espaces du stockage sélectionné, plus les anciens espaces ou ceux temporairement sans rattachement. **Partagés avec moi** contient les espaces découverts dont le périmètre a été créé par un autre compte.
- L’espace de travail de stockage et son forfait déterminent où sont comptés les octets de l’espace. Parcourir des éléments chiffrés existants ne consomme pas plus de stockage.

## Étapes

1. Ouvrez **Vault** et attendez la découverte. Un espace peut d’abord s’appeler **Espace** ou **Espace partagé**, suivi de six caractères de son identifiant, pendant la résolution de son nom chiffré.
2. Sous **Mes espaces** ou **Partagés avec moi**, touchez l’espace voulu. L’application ouvre l’autorisation de sa clé avant de rejoindre la racine.
3. Vérifiez le nom de l’espace dans l’en-tête racine. Les dossiers précèdent les fichiers. Chaque type est trié alphabétiquement sans tenir compte de la casse.
4. Touchez la **ligne nommée du dossier** pour y entrer. Revenir au parent efface les anciennes lignes avant de charger la bonne liste, empêchant d’ouvrir des éléments périmés avec le mauvais identifiant de dossier.
5. Utilisez la commande plus de la ligne pour **Enregistrer sur l’appareil** un fichier ou **Supprimer** un élément. **+** propose **Importer des photos ou des vidéos**, **Importer un fichier** et **Nouveau dossier**.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Vue d’ensemble de Vault dosya pour entrer dans un espace chiffré et parcourir son dossier racine." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Revenez à la vue d’ensemble si le changement d’espace ou l’actualisation de la liste échoue. <a href="/screenshots/vault-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le dossier choisi affiche ses éléments déchiffrés sans exposer les noms ni le contenu au service dosya. Ouvrir les dossiers est en lecture seule. Enregistrer crée une copie externe en clair. **Supprimer** est une opération Vault distincte, confirmée et irréversible.

## Dépannage

**Vous voyez « Impossible de vérifier la liste des espaces. »** La découverte des espaces a échoué. Gardez Vault déverrouillé, rétablissez la connexion et revenez à l’onglet Vault pour la relancer.

**Vous voyez « Impossible d’ouvrir l’espace. »** L’autorisation peut être absente, périmée, révoquée ou illisible avec cette identité. Revenez à **Vault**, actualisez la session du compte et, pour un espace partagé, faites confirmer votre adhésion par un membre actuel.

**Vous voyez « Impossible de charger ce dossier. »** L’espace s’est ouvert, mais pas son index de dossiers chiffré. Réessayez sur une connexion stable. Ne créez pas un dossier de même nom pour récupérer l’accès : ce serait un autre dossier chiffré.

**L’espace manque dans Mes espaces.** Vérifiez l’espace de travail de stockage actif. Les espaces partagés restent sous **Partagés avec moi**. Votre espace rattaché à un autre espace de travail est volontairement exclu de **Mes espaces**.

**Le panneau de verrouillage remplace la liste.** Cinq minutes en arrière-plan, **Verrouiller**, une déconnexion ou un changement de compte ont terminé la session. Déverrouillez sur place : l’écran rouvre l’espace et recharge le dossier actuel.

## Guides associés

- [Configurer Vault](/files/vault-setup)
- [Gérer les membres de Vault](/files/vault-member-access)
