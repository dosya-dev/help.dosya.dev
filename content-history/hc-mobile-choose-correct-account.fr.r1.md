---
{
  "articleId": "hc-mobile-choose-correct-account",
  "locale": "fr",
  "revision": 1,
  "title": "Choisir le bon compte sur mobile",
  "summary": "Vérifiez l’adresse e-mail du compte connecté et l’espace de travail actif sur mobile. Changez de compte sans garder les fichiers en cache, l’état des sauvegardes ni le routage push.",
  "category": "account",
  "articleSlug": "mobile-choose-correct-account",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 2026-10-14 à partir de apps/mobile/app/(tabs)/settings.tsx, apps/mobile/app/profile.tsx, apps/mobile/src/files/WorkspaceSwitcher.tsx, apps/mobile/src/auth/authStore.ts, apps/mobile/src/auth/purge.ts et des tests workspace-store. Aucun changement de compte réel n’a été effectué.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "mobile choisir le bon compte",
    "configuration mobile et détails des autorisations",
    "aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "6105c55d4f89082379e031b5d2d004571e12cfbaa7b72085b94f40d9203ea026"
}
---
Sur mobile, dosya n’utilise qu’un compte connecté à la fois. Vérifiez la fiche du compte et l’espace de travail avant d’importer, d’ouvrir une notification privée ou de configurer la sauvegarde.

<figure class="help-screenshot"><a href="/screenshots/mobile-choose-correct-account-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-choose-correct-account-help-workflow-2026-10-14.webp" alt="Contrôle du compte mobile : adresse e-mail dans les paramètres, choix de l’espace de travail et nouvelle connexion si l’identité est incorrecte." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vérifiez l’identité avant de choisir l’espace de travail où seront effectuées les importations et les sauvegardes. <a href="/screenshots/mobile-choose-correct-account-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Paramètres**. La fiche en haut affiche le nom et l’adresse e-mail actuels. Sélectionnez-la pour ouvrir le **Profil** de ce compte.
2. Sous **Espace**, choisissez **Mes espaces de travail**. Cet écran en lecture seule liste les espaces de travail, le rôle du compte (**Propriétaire**, **Admin**, **Membre** ou **Lecteur**) et sa date d’arrivée.
3. Revenez à un onglet et vérifiez le nom de l’espace de travail en en-tête. Touchez-le pour ouvrir **Espaces de travail** et choisir le bon espace. Ce choix est conservé de façon sécurisée pour les prochains lancements.
4. Si l’adresse e-mail est incorrecte, revenez dans **Paramètres** et choisissez **Se déconnecter**. Aucun sélecteur de compte dans la session ne permet de changer d’identité sans se déconnecter.
5. Sur l’écran **Vous revoilà**, sélectionnez **Continuer avec Google**, **Se connecter avec Apple**, **Continuer avec GitHub**, ou renseignez les champs **E-mail** et **Mot de passe** du bon compte. Le repère **Dernière utilisation** indique la méthode la plus récemment utilisée avec succès sur cet appareil, sans garantir quel compte sera sélectionné auprès du fournisseur.
6. Après l’authentification et l’éventuelle étape à deux facteurs, revérifiez la fiche du compte et la liste des espaces de travail avant de reprendre la sauvegarde ou d’ouvrir des fichiers.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Disponibilité de dosya sur mobile et vérifications de l’identité du compte et de l’espace de travail." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Installez l’application depuis la page mobile tenue à jour avant de vérifier l’identité connectée. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Les changements d’espace de travail et de compte diffèrent. Changer d’espace de travail conserve la session et affiche l’écran **Changement d’espace de travail…** durant deux secondes. Se connecter à un autre compte vide immédiatement le cache de requêtes du compte précédent, puis purge l’espace de travail actif, sa file d’importation, l’historique et les paramètres de sauvegarde, l’état des contacts, l’historique audio, la session Vault, les octets en cache et le lien avec le fournisseur de fichiers de l’app Fichiers d’iOS.

## Résultat attendu

L’adresse e-mail dans **Paramètres**, les entrées sous **Mes espaces de travail** et l’espace de travail en en-tête correspondent à l’identité voulue. Les nouvelles importations et les notifications de tout le compte utilisent désormais cette session.

## Dépannage

**Le fournisseur a choisi la mauvaise identité.** Déconnectez-vous, rouvrez le même fournisseur et utilisez son sélecteur de compte. dosya ne peut pas modifier le choix effectué chez Google, Apple ou GitHub dans sa propre interface.

**Espace de travail introuvable.** Vérifiez d’abord l’adresse e-mail. Actualisez **Mes espaces de travail**. **Impossible de charger vos espaces.** indique que le chargement est impossible. Sélectionnez **Réessayer**. **Aucun espace** signifie que l’API n’en a renvoyé aucun.

**L’ancien contenu apparaît brièvement après un changement de compte.** Cessez d’utiliser l’écran et redémarrez l’application. Les réponses en mémoire sont effacées avant l’accès à la nouvelle session. Les données persistantes du compte sont ensuite supprimées dans la mesure du possible.

## Guides associés

- [Installez l’application mobile vérifiée](/account/mobile-install)
- [Vérifiez les autorisations après un changement de compte](/account/mobile-permissions)
