---
{
  "articleId": "hc-vault-setup",
  "locale": "fr",
  "revision": 1,
  "title": "Configurer et déverrouiller dosya Vault",
  "summary": "Créez votre identité Vault chiffrée, gardez la clé de récupération affichée une seule fois, entrez dans Vault, puis verrouillez-le et déverrouillez-le en toute sécurité.",
  "category": "files",
  "articleSlug": "vault-setup",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Configuration initiale de l’identité Vault, dialogue unique de clé de récupération, déverrouillage par mot de passe du Vault et verrouillage manuel vérifiés dans l’application web locale actuelle le 12/10/2026. Clé montrée fictive et isolée. Vérification ciblée du code source le 23/10/2026 : apps/web/src/components/e2ee/unlock-gate.tsx affiche automatiquement SetupCard quand hasIdentity est false. Set up encryption est son CardTitle ; le formulaire utilise common.action.setUp après les deux champs de mot de passe. Distinction titre/action confirmée dans les catalogues web anglais/turc. Date de revue complète initiale conservée ; aucune configuration Vault en production.",
  "related": [
    "hc-vault-overview",
    "hc-vault-files",
    "hc-vault-recovery",
    "hc-two-factor"
  ],
  "keywords": [
    "configuration de Vault",
    "mot de passe du Vault",
    "clé de récupération",
    "déverrouillage de Vault",
    "verrouillage de Vault",
    "identité chiffrée"
  ],
  "sourceRevision": 2,
  "sourceHash": "cec3e0920c19ff63f49876bc3eee9f70a5fec2314dbc29e880c20949099ed3e1"
}
---
La configuration crée l’identité chiffrée qui ouvre vos espaces Vault. Elle exige un mot de passe du Vault distinct et produit une clé de récupération affichée une seule fois durant la configuration.

## Avant de commencer

- Utilisez un appareil de confiance et une session de navigation privée.
- Prévoyez un gestionnaire de mots de passe ou un lieu sûr hors ligne pour la clé de récupération.
- Choisissez un mot de passe du Vault unique à conserver. Celui du compte ne le remplace pas.
- Terminez sans partager ni enregistrer l’écran de la clé de récupération.

## Étapes : créez l’identité Vault

1. Connectez-vous à dosya et ouvrez **Vault**.
2. Lors du premier accès, attendez la fin du contrôle d’identité. Le formulaire apparaît automatiquement sous le titre **Configurer le chiffrement** ; ce titre n’est pas un bouton.
3. Entrez un mot de passe du Vault robuste, puis répétez-le à l’identique.
4. Lisez l’avertissement sur la récupération, puis choisissez **Configurer** sous les champs de mot de passe.
5. Quand **Enregistrer votre clé de récupération** apparaît, copiez la clé entière dans votre gestionnaire de mots de passe ou votre registre sécurisé hors ligne.
6. Vérifiez que la copie est complète avant de choisir **Je l’ai enregistrée**. La configuration ne montre plus cette clé ensuite.

<figure class="help-screenshot"><a href="/screenshots/vault-setup-passphrase-2026-10-12.webp"><img src="/screenshots/vault-setup-passphrase-2026-10-12.webp" alt="Première configuration de dosya Vault : champs du nouveau mot de passe du Vault et de confirmation, et avertissement sur la récupération." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Créez un mot de passe du Vault distinct. dosya ne peut ni le réinitialiser, ni récupérer les fichiers chiffrés si la clé de récupération est aussi perdue. <a href="/screenshots/vault-setup-passphrase-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-key-2026-10-12.webp"><img src="/screenshots/vault-recovery-key-2026-10-12.webp" alt="Dialogue dosya Enregistrer votre clé de récupération : clé fictive, conseils de stockage et bouton de confirmation, affiché une seule fois après configuration." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Enregistrez la clé de récupération avant de fermer ce dialogue unique. La clé visible est fictive et ne déverrouille aucun Vault. Ne publiez ni n’envoyez jamais votre vraie clé. <a href="/screenshots/vault-recovery-key-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes : déverrouillez et verrouillez Vault ensuite

1. Ouvrez **Vault** en étant connecté.
2. Entrez le mot de passe du Vault et choisissez **Déverrouiller**.
3. Travaillez dans l’espace voulu.
4. Ensuite, choisissez la commande de verrouillage. Elle efface la session Vault active en mémoire.
5. Entrez à nouveau le mot de passe du Vault au prochain accès.

## Résultat attendu

Après configuration ou déverrouillage, Vault affiche **Mes espaces** et les espaces **Partagés avec moi** accessibles au compte. Le verrouillage réaffiche l’écran de déverrouillage sans supprimer les données chiffrées.

## Limites et précautions

- La clé de récupération n’apparaît qu’une fois. dosya n’a pas d’écran pour la revoir ensuite.
- Perdre le mot de passe du Vault et la clé de récupération rend les fichiers chiffrés existants illisibles.
- Le remplissage automatique du navigateur peut confondre les mots de passe du compte et du Vault. Vérifiez la valeur avant de valider.
- Les clés actives restent en mémoire pendant la session déverrouillée du navigateur. Verrouillez Vault avant de prêter l’appareil.

## Dépannage

**Les deux mots de passe du Vault diffèrent.** Ressaisissez-les avec soin. Vérifiez la disposition du clavier, les majuscules et les suggestions du gestionnaire de mots de passe.

**La clé de récupération semble incomplète.** Ne fermez pas le dialogue unique. Recopiez-la et vérifiez son début et sa fin à la destination sécurisée.

**Le mot de passe ne déverrouille pas Vault.** Vérifiez qu’il s’agit du mot de passe du Vault, pas de celui du compte dosya. S’il est perdu, passez au déverrouillage par clé de récupération.

**Vault se verrouille après rechargement ou nouvelle session.** Déverrouillez-le. Le stockage ordinaire du navigateur ne conserve pas les clés comme secret réutilisable.

## Guides associés

- [Comprendre dosya Vault](/files/vault-overview)
- [Importer et télécharger des fichiers Vault chiffrés](/files/vault-files)
- [Récupérer l’accès à dosya Vault](/files/vault-recovery)
- [Configurer l’authentification à deux facteurs](/account/two-factor)
