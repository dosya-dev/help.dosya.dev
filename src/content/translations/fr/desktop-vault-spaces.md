---
{
  "articleId": "hc-desktop-vault-spaces",
  "locale": "fr",
  "revision": 1,
  "title": "Parcourir les espaces Vault sur ordinateur",
  "summary": "Trouvez les espaces Vault associés à l’espace de travail actif, distinguez vos espaces des espaces partagés et ouvrez en toute sécurité les arborescences de dossiers chiffrées sur ordinateur.",
  "category": "desktop",
  "articleSlug": "desktop-vault-spaces",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement avec apps/desktop/src/renderer/components/vault/VaultBrowser.tsx, VaultSpaces.tsx, apps/desktop/src/renderer/lib/vault/store.ts et apps/api/src/pages/api/e2ee/my-workspaces.ts. Le comportement en production n’a pas été testé et aucune action en production n’a été effectuée.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "espaces Vault sur ordinateur",
    "Vault dans l’application de bureau",
    "Aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "2a6645559ece7b0e766423781270d870b5b061258177f9f8ca0fe42ad7c6be53"
}
---
Les espaces Vault sont des conteneurs chiffrés de bout en bout dans l’application de bureau. La liste dépend de votre compte connecté : **Mes espaces** affiche les espaces que vous avez créés pour l’espace de travail de stockage actif, et **Partagés avec moi** affiche les espaces chiffrés auxquels un autre utilisateur de dosya vous a donné accès.

<figure class="help-screenshot"><a href="/screenshots/desktop-vault-spaces-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vault-spaces-help-workflow-2026-10-14.webp" alt="Processus Vault sur ordinateur montrant Mes espaces, Partagés avec moi, un espace sélectionné et le fil d’Ariane de son dossier chiffré." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Choisissez le bon espace Vault avant de suivre le fil d’Ariane de son dossier chiffré. <a href="/screenshots/desktop-vault-spaces-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Connectez-vous à l’application de bureau dosya et sélectionnez l’espace de travail de stockage pour consulter vos espaces. Vault est disponible pour les comptes connectés sans activation d’un forfait distinct.
- Déverrouillez **Vault** avec votre mot de passe du Vault ou votre clé de récupération. Le navigateur d’espaces est masqué tant que Vault est verrouillé.
- Attendez la fin de la première actualisation. Un élément partagé récemment peut d’abord s’afficher comme **Espace partagé** pendant que le client déchiffre son vrai nom en arrière-plan.

## Étapes

1. Sélectionnez **Vault** dans la barre latérale de l’application de bureau. L’en-tête déverrouillé doit afficher **Chiffré de bout en bout** et un bouton **Verrouiller**.
2. Dans **Mes espaces**, choisissez l’espace associé à l’espace de travail de stockage actif. Les espaces hérités sans association d’espace de travail enregistrée apparaissent également ici.
3. Utilisez **Partagés avec moi** pour accéder à un espace auquel un autre membre vous a donné accès. Ces espaces restent visibles lorsque vous changez d’espace de travail de stockage actif, car l’autorisation est liée à votre compte.
4. Ouvrez une carte de dossier portant le libellé **Dossier chiffré**. Utilisez le fil d’Ariane en haut du navigateur pour revenir à la racine de l’espace ou à un dossier précédent.
5. Vérifiez que les noms des fichiers et des dossiers correspondent à l’espace voulu avant d’importer, de télécharger ou d’ouvrir **Membres**.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Vue d’ensemble de dosya Vault illustrant le chiffrement côté client et le stockage chiffré sur le service." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vault chiffre le contenu des fichiers sur l’appareil avant que dosya ne les stocke. <a href="/screenshots/vault-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Fonctionnement de la sélection d’un espace

L’ouverture d’un espace vérifie son historique d’appartenance signé, déchiffre son index localement, puis charge le dossier racine. Le serveur ne renvoie que les identifiants des espaces auxquels le compte connecté appartient actuellement. Un espace créé sur cet appareil est conservé comme enregistrement du fondateur approuvé localement ; un espace découvert ou partagé est ouvert avec une vérification de confiance à la première utilisation.

Le menu des espaces se réduit automatiquement lorsque la fenêtre mesure 1 000 pixels de large ou moins. Au-delà, utilisez le contrôle **Réduire** ou **Développer** ; cette préférence est enregistrée uniquement sur cet ordinateur.

## Si un espace est introuvable ou ne s’ouvre pas

- **Impossible de vérifier les espaces partagés.** Vérifiez que la session de l’application de bureau est en ligne, puis verrouillez et déverrouillez Vault pour redemander la liste des espaces auxquels le compte appartient.
- **Impossible d’ouvrir l’espace.** Ne recréez pas l’espace. Réessayez après avoir vérifié la connectivité et l’appartenance ; la création d’un autre espace produit un conteneur chiffré différent.
- Après la révocation, un ancien membre ne voit plus l’espace dans les résultats de découverte. Demandez à un membre disposant de l’autorisation requise dans l’espace de travail de vous accorder à nouveau l’accès.
- Au changement de compte, le client efface de la mémoire les noms des espaces, l’espace actif, les membres et la clé de récupération à usage unique du compte précédent avant de charger le compte suivant.

## Résultat attendu

L’espace choisi s’ouvre à sa racine chiffrée, son vrai nom remplace tout libellé temporaire et le navigateur affiche uniquement les éléments déchiffrés pour cet espace. Le simple fait de parcourir un espace n’importe rien, ne supprime rien, ne renomme rien et ne modifie pas l’appartenance.

## Guides associés

- [Comprendre Vault](/files/vault-overview)
- [Récupérer Vault](/files/vault-recovery)
