---
{
  "articleId": "hc-workspace-policy-public-links",
  "locale": "fr",
  "revision": 1,
  "title": "Restreindre les liens de partage publics d’un espace de travail",
  "summary": "Bloquez les nouveaux liens de partage publics ou exigez un mot de passe. Fixez les expirations par défaut et maximale, puis vérifiez les URL existantes et les durées réduites sans avertissement.",
  "category": "workspaces",
  "articleSlug": "workspace-policy-public-links",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Vérification locale le 14/10/2026 à partir de apps/web/src/pages/settings.tsx, apps/api/src/lib/share/create.ts, apps/api/src/lib/share/update.ts, apps/api/src/pages/api/workspaces/[id]/settings.ts et apps/api/src/lib/share/create.unit.test.ts. Aucun partage de production modifié.",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "politique de liens publics d’espace de travail",
    "application des politiques d’espace de travail",
    "aide dosya",
    "stockage cloud en équipe"
  ],
  "sourceRevision": 5,
  "sourceHash": "932e6572effce99fe110f6d1df9eee3c5b6c1845a171001b1c860d030f51bee5"
}
---
Les paramètres de sécurité de l’espace de travail régissent les liens de partage nouveaux et modifiés. Bloquer la création ne révoque pas les URL existantes. Examinez et révoquez donc séparément les liens actifs.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" alt="Politique de liens publics en quatre étapes : règle de sécurité, confirmation Paramètres mis à jour, refus exact pour mot de passe obligatoire et examen séparé des anciens liens." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Testez un lien jetable après convergence et traitez les URL existantes séparément. L’obligation de mot de passe renvoie l’erreur d’espace de travail documentée. <a class="workflow-map-full" href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- L’administrateur doit détenir **Accéder aux paramètres** et **Gérer les paramètres**.
- Le testeur doit aussi avoir **Créer des liens de partage** et accès au fichier ou dossier choisi.
- Préparez un élément jetable. La révocation de son URL est irréversible pour ce jeton.

## Étapes

1. Ouvrez **Paramètres de l’espace → Sécurité** dans l’espace de travail voulu.
2. Activez **Désactiver les liens de partage publics** ou **Imposer un mot de passe aux liens de partage**, ou choisissez **Durée maximale avant expiration des liens de partage** et **Expiration par défaut des liens de partage**.
3. Enregistrez la ligne et attendez **Paramètres mis à jour — Le paramètre de sécurité a été enregistré.**
4. Après convergence des caches, ouvrez le partage de l’élément jetable dans la session d’un membre ordinaire.
5. Tentez de créer un lien, puis ouvrez l’URL obtenue en navigation privée pour vérifier le mot de passe et l’expiration effective.
6. Ouvrez **Partagé**, examinez séparément les anciens liens et révoquez ceux qui ne respectent plus la politique.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Illustration des restrictions de liens de partage publics : politiques de partage, de sécurité et d’actions des membres dans un espace de travail dosya." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Illustration des restrictions de liens de partage publics : politiques de partage, de sécurité et d’actions des membres dans un espace de travail dosya. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Comportement des règles

Si la création est désactivée, le serveur indique **Share links are disabled for this workspace**. Si le mot de passe obligatoire manque, le serveur indique **Tous les liens de partage de cet espace de travail exigent un mot de passe.** Les mots de passe de partage doivent compter au moins huit caractères.

L’interface propose Sans limite, 1, 7, 30, 90 ou 365 jours. Le serveur accepte un entier jusqu’à 3 650 jours. Toute durée demandée supérieure est réduite au plafond de l’espace de travail sans avertissement. La valeur par défaut fixe le choix initial et ne doit pas dépasser ce plafond.

## Résultat attendu

Les nouveaux liens suivent la règle enregistrée. Le test de l’URL jetable permet de vérifier le mot de passe et la durée effectifs. Chaque ancien lien à supprimer est révoqué individuellement.

## Dépannage

**You don’t have access to workspace settings.** Le rôle n’a pas **Accéder aux paramètres**.

**You don’t have permission: manage settings.** L’accès à la page ne suffit pas : le rôle doit pouvoir enregistrer les champs de sécurité.

**La durée avant expiration est inférieure à celle choisie.** Le maximum de l’espace de travail réduit les durées sans avertissement. Examinez le lien créé sans vous fier à la saisie du formulaire.

## Guides connexes

- [Définir les politiques d’espace de travail](/workspaces/policies)
- [Choisir les rôles](/workspaces/roles)
