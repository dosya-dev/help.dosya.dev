---
{
  "articleId": "hc-workspace-policies",
  "locale": "fr",
  "revision": 1,
  "title": "Définir les limites et règles de partage d’un espace de travail",
  "summary": "Configurez les règles d’importation, de stockage, de partage et d’accès d’un espace de travail, puis voyez leur combinaison avec les limites du forfait et des rôles.",
  "category": "workspaces",
  "articleSlug": "policies",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Plafonds et paramètres de sécurité actuels examinés dans l’application web et l’API locales le 12/10/2026. Captures avec réglages représentatifs isolés. Application des règles entre clients vérifiée dans les contrôles serveur et tests actuels.",
  "related": [
    "hc-workspace-roles",
    "hc-storage-usage",
    "hc-password-link"
  ],
  "keywords": [
    "politiques d’espace de travail",
    "limite d’importation",
    "plafond de stockage",
    "politique de partage",
    "imposer un mot de passe",
    "désactiver les liens de partage",
    "domaine autorisé"
  ],
  "sourceRevision": 1,
  "sourceHash": "8e3cbdffe1f4d20212e1230921ec1c206ef5710d8c681067f746f78c97d9fc01"
}
---
Les politiques d’espace de travail permettent à un administrateur autorisé de fixer un cadre plus strict que le forfait du compte. Utilisez **Plafonds** pour la taille des fichiers, le stockage et les importations, et **Sécurité** pour le partage, les sessions et les listes d’accès.

## Avant de commencer

- Sélectionnez l’espace de travail voulu et ouvrez **Paramètres**.
- Il faut l’autorisation indiquée par le réglage. La plupart des contrôles de sécurité exigent **Gérer les paramètres**. Les plafonds ont des droits dédiés.
- Notez les valeurs actuelles avant de les changer.
- Testez les restrictions avec un fichier sans risque et un second membre de test avant de vous y fier pour une équipe.
- Une politique d’espace de travail peut réduire un quota. Elle ne crée ni stockage ni capacités au-delà du forfait du compte.

## Étapes : configurer les plafonds

1. Ouvrez **Paramètres → Plafonds**.
2. Réglez **Taille maximale d’un fichier à importer** sur la taille du plus gros fichier que l’espace doit accepter.
3. Réglez **Stockage par membre** si un membre ne doit pas consommer tout le stockage attribué à l’espace de travail. Laissez le champ vide si aucun plafond par membre n’est nécessaire.
4. Fixez **Plafond total de stockage de l’espace de travail** au niveau du stockage attribué à l’espace ou en dessous.
5. Réglez **Nombre maximal d’importations simultanées** pour contrôler le nombre de transferts simultanés par membre.
6. Dans **Types de fichiers autorisés**, séparez les types autorisés par des virgules, ou utilisez **Types de fichiers bloqués** pour refuser certaines extensions. Évitez les listes contradictoires.
7. Enregistrez chaque ligne modifiée et attendez sa confirmation.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-hard-limits-2026-10-12.webp"><img src="/screenshots/workspace-policy-hard-limits-2026-10-12.webp" alt="Paramètres d’espace de travail dosya : taille maximale des fichiers, stockage par membre et total, importations simultanées et types de fichiers." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Les plafonds limitent les importations et le stockage propres à l’espace de travail. Vérifiez les unités, puis enregistrez chaque ligne. <a href="/screenshots/workspace-policy-hard-limits-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes : définir les règles de partage et d’accès

1. Ouvrez **Paramètres → Sécurité**.
2. Activez **Désactiver les liens de partage publics** pour empêcher la création de liens de partage dans l’espace de travail.
3. Activez **Imposer un mot de passe aux liens de partage** pour exiger un mot de passe à chaque nouveau lien.
4. Choisissez **Durée maximale avant expiration des liens de partage** pour plafonner la durée des liens. **Expiration par défaut des liens de partage** ne fait que présélectionner une valeur, modifiable sans le dépasser par une personne autorisée à partager.
5. Réglez **Délai d’inactivité** et **Limite de fréquence des téléchargements** si nécessaire.
6. Gérez avec soin les listes d’IP, de pays et de domaines e-mail autorisés. Une erreur peut bloquer des membres légitimes.
7. Enregistrez, puis testez une action autorisée et une volontairement refusée avec un membre de test non propriétaire.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Paramètres Sécurité de l’espace de travail dosya : désactiver les liens publics, imposer des mots de passe de partage et enregistrer l’origine des importations." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Les politiques de sécurité régissent la création de liens et d’autres comportements d’accès. L’expiration maximale est un plafond. L’expiration par défaut n’est que le choix initial. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Les valeurs enregistrées restent visibles après rechargement. Les nouvelles actions dépassant un plafond ou enfreignant une règle sont refusées avec une explication. Les membres existants ne gardent que l’accès permis par leur rôle, leur périmètre de dossiers, les politiques de l’espace et le forfait.

## Limites et interactions

- La limite d’importation effective est la plus basse des limites applicables du forfait, de l’espace de travail, du rôle, de l’identifiant et de la demande.
- Désactiver les liens de partage bloque leur création. Gérez les liens existants séparément.
- Imposer un mot de passe concerne la création de liens de partage, sans transformer le stockage ordinaire en chiffrement Vault.
- Les domaines e-mail autorisés régissent l’adhésion, sans réécrire les adresses e-mail des membres existants.
- VPN, mandataires et passerelles d’entreprise peuvent influer sur les règles d’IP et de pays.
- Ne présumez pas de l’application des paramètres présents dans l’API mais absents de l’interface actuelle.

## Dépannage

**Le membre voit une limite inférieure à celle du forfait.** Comparez le quota du forfait aux plafonds de l’espace de travail, aux conditions du rôle et à la limite de l’importation ou de la demande de fichiers. La plus basse s’applique.

**Le partage ne peut être créé.** Vérifiez **Désactiver les liens de partage publics**, le rôle du membre et son périmètre de dossiers.

**Le lien refuse l’expiration demandée.** Les durées plus longues sont ramenées au maximum de l’espace de travail. Choisissez une durée moindre ou faites examiner le plafond par un administrateur autorisé.

**Une personne légitime ne peut adhérer.** Vérifiez les domaines e-mail autorisés et le plafond de membres. Ne réduisez pas des restrictions de rôle sans rapport pour contourner le problème.

**Une politique a bloqué un compte de test.** Annulez-la depuis la session du propriétaire ou d’un administrateur autorisé. Gardez l’erreur et le nom du réglage exacts pour un envoi privé à l’assistance.

## Guides connexes

- [Choisir des rôles intégrés et personnalisés d’espace de travail](/workspaces/roles)
- [Comprendre le stockage utilisé et les refus de quota](/uploading/storage-usage)
- [Protéger un lien de partage par mot de passe](/sharing/password-link)
