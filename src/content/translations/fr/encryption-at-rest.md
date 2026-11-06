---
{
  "articleId": "hc-encryption-at-rest",
  "locale": "fr",
  "revision": 1,
  "title": "Comprendre le chiffrement au repos et en transit",
  "summary": "Découvrez le chiffrement AES-256 au repos des fichiers ordinaires de dosya, la protection des données en transit et les cas où le chiffrement côté client de Vault répond à vos besoins.",
  "category": "account",
  "articleSlug": "encryption-at-rest",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié le 2026-10-15 à partir de la politique de confidentialité publiée, de src/pages/help.astro, de src/pages/vault.astro, du code source actuel de l’API Vault et de la documentation des protocoles. Cette explication décrit l’architecture. Aucune clé de chiffrement de production ni donnée client n’a été consultée.",
  "related": [
    "hc-vault-overview",
    "hc-vault-setup",
    "hc-sftp-connect",
    "hc-security-notifications"
  ],
  "keywords": [
    "chiffrement du stockage cloud",
    "chiffrement AES-256 au repos",
    "stockage de fichiers chiffrés",
    "importation de fichiers via TLS",
    "sécurité de dosya",
    "chiffrement côté client"
  ],
  "sourceRevision": 1,
  "sourceHash": "d83a296dd00ed4b7db02b5c63d8f0aa9a104003ca70cfc456c5a2f1672b2750c"
}
---
Les fichiers du stockage ordinaire de dosya sont chiffrés sur le service de stockage avec **Chiffrement AES-256 au repos**. Les connexions réseau protègent les données en transit : les services HTTPS exigent **TLS 1.2 ou supérieur** et les clients actuels pris en charge négocient **TLS 1.3**. Les sessions SFTP utilisent **SSH**, et non TLS.

Le chiffrement au repos et le chiffrement côté client répondent à des besoins différents. Les fichiers ordinaires arrivent chez dosya par une connexion chiffrée, puis sont protégés par le chiffrement du stockage côté serveur. **Vault** ajoute le chiffrement côté client : l’appareil chiffre le contenu du Vault avant l’importation, et le service stocke du texte chiffré.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/encryption-at-rest-workflow-map-2026-10-15.webp" data-light-href="/screenshots/encryption-at-rest-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/encryption-at-rest-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/encryption-at-rest-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/encryption-at-rest-workflow-map-2026-10-15.webp" alt="Schéma des périmètres de chiffrement comparant le transport HTTPS ou SSH, le stockage ordinaire chiffré et la protection côté client de Vault." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Choisissez le mode de stockage selon vos besoins : la protection du transport et du stockage côté serveur suffit-elle, ou faut-il d’abord chiffrer le fichier sur votre appareil ? <a class="workflow-map-full" href="/screenshots/encryption-at-rest-workflow-map-2026-10-15.webp" data-light-href="/screenshots/encryption-at-rest-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/encryption-at-rest-workflow-map-2026-10-15-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes : choisissez la protection adaptée

1. Classez le fichier selon sa sensibilité, les besoins de collaboration et de récupération, et les règles de votre organisation.
2. Utilisez le stockage ordinaire si vous avez besoin de l’interface Files habituelle, des aperçus, des intégrations, du partage et de la récupération du compte.
3. Vérifiez que les points d’accès web et API utilisent `https://`. Pour un client SFTP, utilisez `sftp.dosya.dev` via SSH.
4. Utilisez **Vault** si le contenu doit être chiffré sur l’appareil avant de parvenir à dosya et si vous pouvez gérer un mot de passe du Vault et une clé de récupération distincts.
5. Conservez la clé de récupération du Vault en dehors du navigateur utilisé pour vous connecter avant de placer du contenu irremplaçable dans un espace chiffré.
6. Testez le mode choisi avec un fichier non sensible, téléchargez-le avec le client prévu et vérifiez le fichier obtenu avant d’adopter ce processus.

## Ce que protège chaque couche

Le **chiffrement en transit** protège la connexion entre un client et dosya. HTTPS utilise TLS, et SFTP utilise SSH. Cette couche réduit l’exposition sur le réseau, mais s’arrête au service qui reçoit la requête.

Le **chiffrement au repos** protège les fichiers ordinaires stockés en les chiffrant avec AES-256. Cette protection du stockage côté serveur n’est pas un chiffrement de bout en bout. Elle ne bloque pas les accès accordés via votre compte, votre rôle dans l’espace de travail, une intégration, une clé API ou un lien de partage.

Le **chiffrement côté client de Vault** protège le fichier avant son transfert. Le mot de passe du Vault ou la clé de récupération déverrouille l’identité de chiffrement locale. Perdre les deux peut rendre le contenu définitivement illisible. dosya ne peut pas réinitialiser ce mot de passe comme celui du compte.

## Limites pratiques de la protection

- Un lien de partage protégé par mot de passe contrôle l’accès des destinataires à un fichier ordinaire stocké. Il ne le convertit pas en texte chiffré par Vault.
- Une clé API, une connexion WebDAV, une passerelle S3 ou une session SFTP n’accède qu’au contenu ordinaire autorisé par les restrictions du compte, du rôle, de l’espace de travail et de la clé. Ces accès excluent les fichiers Vault.
- Le chiffrement ne protège pas une session déverrouillée si quelqu’un contrôle l’appareil. Verrouillez Vault, déconnectez-vous des appareils partagés, activez l’authentification à deux facteurs et révoquez les sessions inconnues.
- Télécharger un fichier Vault crée une copie locale déchiffrée à l’emplacement choisi. Protégez ou supprimez cette copie de texte en clair selon votre politique de sécurité des appareils.

## Résultat attendu

Vous pouvez nommer la protection à chaque étape, expliquer qui peut déverrouiller le stockage choisi et choisir entre stockage ordinaire et Vault sans confondre chiffrement côté serveur et chiffrement côté client.

## Questions fréquentes

### Tous les fichiers importés sont-ils chiffrés ?

Les fichiers ordinaires sont chiffrés en transit et au repos. Vault ajoute un chiffrement côté client avant l’importation.

### AES-256 au repos équivaut-il au chiffrement de bout en bout ?

Non. AES-256 désigne le chiffrement au repos des fichiers ordinaires stockés. La protection de bout en bout dépend de l’endroit où les données sont chiffrées et de qui détient les clés. Vault est le processus de dosya conçu pour ce niveau de protection renforcé.

### Quel protocole protège le trafic SFTP ?

SFTP utilise SSH. La session n’utilise ni HTTPS ni TLS.

## Guides associés

- [Comprendre dosya Vault](/files/vault-overview)
- [Créer et déverrouiller votre identité Vault](/files/vault-setup)
- [Connecter un client SFTP](/integrations/sftp-connect)
- [Consulter les notifications de sécurité](/account/security-notifications)

