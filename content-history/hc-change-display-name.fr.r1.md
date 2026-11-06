---
{
  "articleId": "hc-change-display-name",
  "locale": "fr",
  "revision": 1,
  "title": "Modifier le nom d’affichage de votre compte",
  "summary": "Modifiez le champ Nom complet pour tous vos espaces de travail, respectez la limite de 80 caractères et vérifiez le nom enregistré sans changer votre adresse e-mail ni votre mot de passe.",
  "category": "account",
  "articleSlug": "change-display-name",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale avec apps/web/src/pages/profile/identity.tsx, apps/api/src/pages/api/me/name.ts, packages/shared/src/validation/policy.ts et apps/api/src/pages/api/me/name.unit.test.ts. Aucune requête n’a atteint les services de production ni un fournisseur d’identité.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "modifier le nom d’affichage",
    "nom complet dosya",
    "nom du profil du compte",
    "compte de stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "a21f275c32bdebad7598a8fc022c1b4fcfdaea8caa1da5bf29edec9c4d3c56ef"
}
---
Votre nom d’affichage dosya correspond au champ **Nom complet** dans **Profil → Identité**. Visible par vos collègues dans tous les espaces de travail, il est modifié partout où ce compte apparaît dès l’enregistrement. Cela ne change ni l’adresse e-mail, ni le mot de passe de connexion, ni la propriété des espaces de travail ou des fichiers.

Les noms acceptent espaces, apostrophes, traits d’union et écritures Unicode. dosya supprime les espaces en début et fin et les caractères de formatage invisibles, normalise le texte enregistré et limite sa longueur à **80 caractères**. Une valeur vide ou composée uniquement de caractères invisibles renvoie **Saisissez un nom**. Un nom trop long renvoie **Name is too long (max 80 chars)**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-light-href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/change-display-name-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/change-display-name-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/change-display-name-workflow-map-2026-10-14.webp" alt="Processus dans Profile Identity pour modifier Full name et enregistrer le nom d’affichage commun à tout le compte." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Modifiez <strong>Nom complet</strong>, enregistrez une fois, puis vérifiez l’en-tête du compte sans modifier <strong>Email address</strong>. <a class="workflow-map-full" href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-light-href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/change-display-name-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Profil → Identité**. Dans la version web compacte, ouvrez **Profil** et choisissez **Identité**.
2. Vérifiez l’adresse e-mail sous le nom actuel pour modifier le bon compte.
3. Dans **Nom complet**, saisissez le nom à afficher pour vos collègues. Le résultat normalisé ne doit pas dépasser 80 caractères.
4. Sélectionnez **Enregistrer** à côté du champ.
5. Attendez la confirmation **Saved — Your name has been updated.**
6. Rechargez **Identité** et ouvrez un espace de travail où un autre membre peut voir le nom de votre compte.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Paramètres Identity avec le champ Full name, le bouton Save et l’adresse e-mail inchangée dans la ligne Email address." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Le champ <strong>Nom complet</strong> définit le nom du compte visible par les autres. La ligne distincte <strong>Email address</strong> conserve l’adresse de connexion et de facturation. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Ce qui change après l’enregistrement

Le nouveau nom est enregistré dans le compte. Les données d’identité en cache pour l’authentification web et mobile sont invalidées. La prochaine lecture de l’identité peut donc renvoyer le nouveau nom dans les différents clients. Les sessions existantes restent connectées.

Le nom d’affichage peut apparaître dans les listes de membres des espaces de travail, les invitations, l’activité de partage ou d’autres vues collaboratives. Propre au compte, il ne peut pas être défini différemment pour chaque espace de travail.

## Dépannage

Si rien ne se passe après avoir sélectionné **Enregistrer**, supprimez le contenu composé uniquement d’espaces. Si un nom est refusé car trop long, réduisez-le à 80 caractères maximum. En cas d’échec de la requête, **Mise à jour impossible** précède le message du serveur, ou **Impossible d’enregistrer la modification.** s’affiche si aucune raison précise n’est disponible.

Si l’ancien nom reste affiché dans une vue ouverte, actualisez-la après la notification de réussite. Si l’adresse e-mail a changé ou qu’un code de vérification est demandé, vous utilisez la commande de changement d’adresse e-mail. Annulez cette procédure avant de continuer.

## Résultat attendu

Le nouveau nom d’affichage apparaît après actualisation et dans les vues collaboratives du compte. L’adresse e-mail de connexion et les sessions actives restent inchangées.

## Guides associés

- [Modifier les paramètres du profil](/account/profile-settings)
- [Vérifier les sessions](/account/sessions)
