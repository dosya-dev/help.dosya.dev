---
{
  "articleId": "hc-mobile-signin",
  "locale": "fr",
  "revision": 1,
  "title": "Se connecter à dosya sur mobile",
  "summary": "Connectez-vous sur iPhone ou Android avec un mot de passe, Google, GitHub ou Apple, terminez les vérifications requises, puis vérifiez que vous êtes dans le bon espace de travail.",
  "category": "account",
  "articleSlug": "mobile-sign-in",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées le 2026-10-14 : apps/mobile/app/(auth)/login.tsx, apps/mobile/src/ui/AuthProviders.tsx, apps/mobile/src/auth/authStore.ts, apps/mobile/src/auth/tokenStore.ts, apps/mobile/src/api/client.ts, apps/api/src/pages/api/auth/mobile/login.ts et apps/api/src/lib/auth-login.ts. Aucun iPhone physique, aucun appareil Android, aucune version distribuée en boutique ni aucun compte de production n’a été utilisé pour cet examen.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-two-factor-signin",
    "hc-sessions"
  ],
  "keywords": [
    "connexion mobile dosya",
    "connexion au stockage cloud sur iPhone",
    "connexion au partage de fichiers Android",
    "authentification à deux facteurs sur mobile",
    "espace de travail dosya"
  ],
  "sourceRevision": 6,
  "sourceHash": "cc6698e1b7e40b4dc1936621e4263fd0fb1ad6a0358bdb76b6e3ec4ddfbee87d"
}
---
L’application mobile dosya permet de se connecter avec une adresse e-mail et un mot de passe, Google, GitHub ou Apple. Sur iPhone, **Se connecter avec Apple** ouvre le panneau natif d’Apple. Sur Android, elle passe par le navigateur. Google et GitHub utilisent le navigateur sur les deux plateformes. Ces options fonctionnent sous iOS 15.1 ou version ultérieure et Android 7.0 ou version ultérieure.

Votre rôle dans un espace de travail ne limite pas l’authentification. Votre appartenance détermine les espaces de travail et les fichiers visibles une fois la session ouverte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-sign-in-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-sign-in-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-sign-in-workflow-map-2026-10-14.webp" alt="Schéma de connexion mobile : identifiants, éventuelle authentification à deux facteurs et vérification de l’espace de travail." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Utilisez le facteur d’authentification demandé, terminez la vérification de sécurité si elle s’affiche, puis vérifiez l’espace de travail avant de modifier des fichiers. <a class="workflow-map-full" href="/screenshots/mobile-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-sign-in-workflow-map-2026-10-14-dark.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Installez dosya depuis la source indiquée pour votre plateforme dans le guide d’installation.
- Préparez l’adresse e-mail et le mot de passe du compte, ou assurez-vous d’avoir accès à l’identité Google, GitHub ou Apple associée.
- Si l’authentification à deux facteurs est activée, gardez à disposition l’application d’authentification, la boîte de réception e-mail ou un code de récupération inutilisé.
- Connectez le téléphone à Internet. Un démarrage hors ligne peut restaurer une session enregistrée, mais une nouvelle connexion doit communiquer avec l’API.

## Étapes

1. Ouvrez dosya. Après une installation déjà utilisée, l’application affiche **Vous revoilà** avec **E-mail**, **Mot de passe**, **Mot de passe oublié ?** et **Log In**.
2. Pour vous connecter par mot de passe, saisissez l’adresse e-mail complète et le mot de passe, puis appuyez sur **Log In**. L’application retire les espaces en début et fin d’adresse et uniformise sa casse avant l’envoi.
3. Vous pouvez aussi choisir **Continuer avec Google**, **Continuer avec GitHub** ou **Se connecter avec Apple**. Terminez la procédure du fournisseur, puis revenez dans dosya. Le dernier fournisseur utilisé porte le badge **Dernière utilisation** sur ce téléphone.
4. Si le compte exige un autre facteur, dosya ouvre **Authentification à deux facteurs**. Saisissez le code reçu par e-mail ou fourni par l’application d’authentification, ou appuyez sur **Utiliser un code de récupération**, puis sur **Vérifier**.
5. Une fois la session ouverte, sélectionnez **Paramètres** et vérifiez le nom et l’adresse e-mail sur la fiche du compte.
6. Ouvrez **Fichiers** et lisez le nom de l’espace de travail dans son en-tête. Changez d’espace de travail si les fichiers voulus se trouvent ailleurs.
7. Ouvrez un dossier connu et non sensible. Vérifiez que son contenu correspond au compte et à l’espace de travail sélectionnés avant d’activer la sauvegarde ou d’importer quoi que ce soit.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Cartes de disponibilité de dosya sur mobile pour les installations sur iPhone et Android prises en charge." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Vous pouvez utiliser le même compte dosya dans les applications iPhone et Android prises en charge. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

dosya affiche les onglets de la session, **Paramètres** affiche l’identité voulue et **Fichiers** présente un espace de travail appartenant à ce compte. Une nouvelle session mobile apparaît aussi sous **Profil → Sessions**. Le jeton d’accès est valable une heure. Il est renouvelé à l’aide d’un identifiant de session qui peut rester valide jusqu’à 60 jours, sauf révocation.

## Sécurité et fonctionnement des sessions

- Une connexion réussie enregistre les deux jetons et le dernier profil connu dans le stockage sécurisé du système. Sur iPhone, les tâches en arrière-plan peuvent lire le jeton après le premier déverrouillage suivant un redémarrage.
- Si le jeton d’accès expire, l’application réessaie via la session de renouvellement enregistrée. Une panne réseau ou une erreur serveur n’efface pas à elle seule l’identifiant.
- L’action explicite **Se déconnecter** révoque la session mobile sur le serveur s’il est joignable, supprime les jetons locaux, efface les données du compte en cache et déconnecte l’application.
- Les connexions par mot de passe et OAuth imposent la méthode d’authentification à deux facteurs (2FA) du compte. Terminer la procédure d’un fournisseur ne permet pas de la contourner.
- L’accès aux photos, l’autorisation des notifications push et les choix de sauvegarde sont des paramètres de l’appareil. La connexion ne les autorise pas à votre insu.

## Résolution des problèmes

**L’application affiche « Email and password are required. »** Remplissez les deux champs. Un mot de passe vide ou une adresse e-mail composée d’espaces est refusé avant l’authentification.

**Le message « Invalid email or password. » s’affiche.** Ressaisissez l’adresse e-mail et le mot de passe, ou utilisez **Mot de passe oublié ?**. Évitez les essais répétés : les échecs sur un réseau déclenchent des blocages réseau de 15 minutes et d’une heure. 20 échecs consécutifs peuvent bloquer le compte pendant 24 heures.

**Le message « Please verify your email before signing in. » s’affiche.** Terminez la procédure de vérification de cette adresse e-mail, puis revenez à **Vous revoilà**.

**dosya affiche « Network request failed. »** Vérifiez la connexion, puis réessayez. L’application n’a reçu aucune réponse de l’API. Ce message ne signifie pas que vos identifiants ont été refusés.

**Le rappel du fournisseur est refusé.** Si l’application affiche **Ce lien de connexion ne provient pas de cette application. Réessayez de vous connecter.**, relancez la procédure de ce fournisseur depuis dosya au lieu de rouvrir un ancien lien.

**Les mauvais fichiers s’affichent après la connexion.** Vérifiez d’abord la fiche du compte, puis l’en-tête de l’espace de travail. Changer d’espace de travail n’est pas la même chose que changer de compte.

## Guides associés

- [Installez l’application mobile dosya](/account/mobile-install)
- [Connectez-vous avec deux facteurs sur mobile](/account/mobile-two-factor-signin)
- [Vérifiez et révoquez les sessions](/account/sessions)
