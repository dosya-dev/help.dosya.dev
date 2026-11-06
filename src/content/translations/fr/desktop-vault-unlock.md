---
{
  "articleId": "hc-desktop-vault-unlock",
  "locale": "fr",
  "revision": 1,
  "title": "Déverrouiller Vault dans l’application de bureau",
  "summary": "Déverrouillez Vault (mot de passe du Vault ou clé de récupération de 32 octets), comprenez la gestion locale des clés et évitez destruction et réinitialisation irréversibles sur ordinateur.",
  "category": "desktop",
  "articleSlug": "desktop-vault-unlock",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement avec apps/desktop/src/renderer/components/vault/UnlockGate.tsx, apps/desktop/src/renderer/lib/vault/store.ts, packages/e2ee-client/src/session.ts et apps/api/src/pages/api/e2ee/oprf-evaluate.ts. Le comportement en production n’a pas été testé et aucune action de production n’a été effectuée.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "déverrouillage de Vault sur ordinateur",
    "Vault dans l’application de bureau",
    "assistance dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "06d4ab08bd6c5440302a3328230ed4b9a07d53c38e4af91c2d3b39e09361a874"
}
---
Le déverrouillage reconstruit la session de chiffrement sur cet ordinateur. dosya ne reçoit jamais le mot de passe du Vault brut : le client l’aveugle pour un échange OPRF vérifié, applique Argon2id localement et déchiffre les clés d’identité privées uniquement en mémoire.

<figure class="help-screenshot"><a href="/screenshots/desktop-vault-unlock-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vault-unlock-help-workflow-2026-10-14.webp" alt="Processus de déverrouillage de Vault sur ordinateur : mot de passe du Vault, clé de récupération et navigateur d’espaces chiffrés déverrouillé." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Utilisez le mot de passe du Vault ou la clé de récupération à usage unique enregistrée lors de la configuration. <a href="/screenshots/desktop-vault-unlock-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Connectez-vous au bon compte dosya et gardez une connexion Internet pour l’enregistrement d’identité et l’échange de renforcement du mot de passe.
- Utilisez le mot de passe de chiffrement du Vault, qui peut différer du mot de passe du compte. Le mot de passe du compte est demandé uniquement pour **Détruire le Vault et recommencer**.
- Si vous n’avez plus le mot de passe du Vault, retrouvez la clé de récupération de 32 octets affichée une fois lors de la configuration, sous forme de 64 caractères hexadécimaux. Les espaces, tirets et retours à la ligne ajoutés lors de son enregistrement sont ignorés.

## Étapes

1. Ouvrez **Vault** dans la barre latérale. Attendez la vérification d’une identité chiffrée pour ce compte.
2. Dans **Déverrouiller le Vault**, saisissez **Votre mot de passe du Vault**, puis cliquez sur **Déverrouiller**. Le contrôle affiche **Déverrouillage…** pendant la dérivation locale des clés.
3. Pour utiliser la récupération, sélectionnez **Utiliser la clé de récupération**, collez la valeur dans **Clé de récupération**, puis cliquez sur **Déverrouiller**. Sélectionnez **Utiliser le mot de passe du Vault** pour revenir en arrière.
4. Lorsque le navigateur Vault s’affiche, vérifiez que l’en-tête indique **Chiffré de bout en bout** et que vos espaces commencent à se charger.
5. Sélectionnez **Verrouiller** lorsque vous quittez l’ordinateur. Le verrouillage supprime de la mémoire de l’application la session active, l’espace ouvert, les entrées de dossiers et la liste des membres.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Vue d’ensemble de la sécurité de Vault : données d’identité chiffrées stockées à distance et clés déverrouillées sur l’appareil local." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Le service stocke les données d’identité enveloppées ; les clés privées déverrouillées restent dans le moteur de chiffrement de l’application de bureau. <a href="/screenshots/vault-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Erreurs et délai entre les tentatives

- **Couldn’t check encryption status** laisse l’identité inconnue et propose **Réessayer**. Ne choisissez jamais la configuration : remplacer les clés d’identité rendrait orphelines les données chiffrées.
- Un mot de passe du Vault incorrect produit **Mot de passe du Vault incorrect ou identité introuvable.** Une valeur de récupération incorrecte produit **Impossible de déverrouiller votre Vault avec cette clé.** Ces messages ne révèlent volontairement aucun détail cryptographique interne.
- **Le déverrouillage par clé de récupération n’est pas encore disponible dans cette version. Réessayez après la prochaine mise à jour.** Mettez à jour l’application de bureau avant de réessayer.
- Le point de terminaison OPRF authentifié applique une limite de fréquence des requêtes de 10 évaluations par compte sur une fenêtre glissante de 3 600 secondes dans une instance isolée ; il ne s’agit pas d’un compteur distribué à l’échelle mondiale. Si une requête renvoie **Too many requests**, cessez d’essayer des valeurs au hasard et respectez le délai indiqué par **Retry-After** ou **X-RateLimit-Reset**, ou utilisez la clé de récupération enregistrée.

## Réinitialisation en dernier recours

Utilisez **Détruire le Vault et recommencer** uniquement si vous avez perdu définitivement les deux méthodes de déverrouillage. La boîte de dialogue exige le **Mot de passe du compte** du compte dosya et la confirmation **I understand my encrypted files cannot be recovered after this**. Un compte avec une application d’authentification 2FA nécessite un **Code à deux facteurs** ; le champ accepte jusqu’à 10 caractères sans espace, même si son texte indicatif indique **Code à 6 chiffres**. L’authentification à deux facteurs par code e-mail ne peut pas terminer cette réauthentification en une seule demande et renvoie **Destroying a vault is not available on accounts using email codes for two-factor authentication. Switch to an authenticator app in your security settings, then try again.**

Un clic sur **Détruire mon Vault** supprime l’identité Vault de ce compte, les autorisations scellées et les lignes d’adhésion. Cette action conserve les têtes d’espaces de travail, les index de dossiers, les manifestes, les blocs chiffrés et le journal des membres afin que les membres restants d’un espace partagé conservent leurs données. L’ancien texte chiffré devient définitivement illisible pour ce compte ; une nouvelle configuration crée des clés sans lien avec les précédentes et ne peut pas rétablir l’accès antérieur.

## Résultat attendu

Un mot de passe du Vault ou une clé de récupération valide déverrouille la session. Seuls les espaces dont le compte peut déchiffrer les clés s’affichent. Les tentatives infructueuses maintiennent Vault verrouillé. La destruction de l’identité est la seule procédure irréversible décrite ici et ne doit jamais servir au dépannage courant.

## Guides associés

- [Comprendre Vault](/files/vault-overview)
- [Récupérer Vault](/files/vault-recovery)
