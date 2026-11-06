---
{
  "articleId": "hc-hide-folder",
  "locale": "fr",
  "revision": 1,
  "title": "Masquer un dossier pour des rôles choisis",
  "summary": "Masquez un dossier pour tous, certains utilisateurs ou rôles ; comprenez la visibilité héritée, les droits, les limites de cibles et la récupération.",
  "category": "files",
  "articleSlug": "hide-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local le 2026-10-14 avec apps/web/src/components/hide-modal.tsx, apps/api/src/pages/api/folders/[id]/hide.ts, apps/api/src/lib/hidden/decide.ts et apps/api/src/lib/hidden/rest-gate.ts. Le comportement en production n’a pas été testé ; cette révision attend sa publication.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "masquer un dossier",
    "protection des fichiers et dossiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "8dc162bded539959b803e96ba2c7e150bb61a7b114360192e8fde761801b281d"
}
---
Le masquage change qui peut découvrir le dossier et ses descendants. Il est distinct du verrouillage : aucun mot de passe n’est créé et le dossier reste utilisable par les lecteurs auxquels il n’est pas masqué.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/hide-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/hide-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/hide-folder-workflow-map-2026-10-14.webp" alt="Schéma clair en quatre étapes : masquer le dossier, choisir un rôle, vérifier avec un membre et actualiser." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma du processus montre l’action de masquage du dossier, le choix de rôle, le test d’un membre autorisé et la réouverture après modification. <a class="workflow-map-full" href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/hide-folder-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Modes disponibles**

Le dialogue **Hide folder** propose **Visible**, **Masqué pour tout le monde**, **Masqué pour des utilisateurs spécifiques** et **Masqué pour des rôles spécifiques**. Les modes ciblés acceptent au plus 200 utilisateurs ou rôles. Le choix de votre propre utilisateur ou rôle est désactivé pour ne pas masquer volontairement le dossier à votre identité actuelle. Le droit **Masquer des fichiers et dossiers** est requis ; sinon, l’API renvoie **You don't have permission to hide folders**.

## Étapes

1. Dans **Fichiers**, vérifiez le chemin exact et listez les personnes ou rôles qui doivent perdre la visibilité. Les descendants héritent de la règle.
2. Ouvrez le menu du dossier et choisissez le masquage. Sélectionnez le mode le plus restreint répondant au besoin.
3. Pour un mode ciblé, choisissez au moins un utilisateur ou rôle. Si la sélection est vide, le formulaire affiche **Sélectionnez au moins un utilisateur.** ou **Sélectionnez au moins un rôle.** ; l’API peut renvoyer **You must select at least one user** ou **You must select at least one role**.
4. Choisissez **Valider**. La notification actuelle utilise **Fichier masqué** et **Ce fichier est désormais masqué.**, même pour un dossier.
5. Connectez-vous comme membre concerné, puis comme membre non concerné. Actualisez **Fichiers**, la recherche, la carte et la navigation directe pour vérifier les deux résultats.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Dialogue de verrou dosya : Déverrouillé, Lecture seule et Mot de passe, distincts du masquage." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Le dialogue de verrou illustré est un contrôle distinct : le masquage change la découverte ; ces choix de verrou régissent l’utilisation du contenu accessible. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Visibilité et récupération**

Les membres concernés peuvent recevoir **Folder not found** sans explication, pour ne pas révéler le nom du dossier masqué. Les personnes ayant le droit privilégié sur les éléments masqués voient toujours le contenu protégé. Les modes de verrouillage, les racines attribuées et les rôles d’espace restent applicables indépendamment pour ceux qui le voient.

Le masquage est réversible. Un gestionnaire autorisé peut rouvrir le dialogue, choisir **Visible**, appliquer et demander au membre d’actualiser. L’action ne met rien à la corbeille et n’efface aucun octet, mais une règle trop large peut retirer immédiatement toute une arborescence des listes et de la navigation des membres visés.

## Résultat attendu

Le dossier et ses descendants disparaissent uniquement pour le public choisi, restent visibles pour les lecteurs autorisés et réapparaissent après choix de Visible et actualisation des clients.

## Guides associés

- [Verrouiller et masquer les fichiers](/files/lock-and-hide)
- [Règles de l’espace de travail](/workspaces/policies)
