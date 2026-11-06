---
{
  "articleId": "hc-s3-endpoint-region",
  "locale": "fr",
  "revision": 1,
  "title": "Définir le point d’accès et la région d’un client S3",
  "summary": "Configurez le client S3 : point d’accès dosya exact, région de signature us-east-1, adressage par chemin, compartiment d’espace de travail et identifiants affichés une seule fois.",
  "category": "integrations",
  "articleSlug": "s3-endpoint-region",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Guide « Définir le point d’accès et la région d’un client S3 » vérifié localement le 14/10/2026 dans le code publié : `apps/web/src/components/api-keys/api-keys-section.tsx`, `apps/api/src/pages/api/me/api-keys/s3-credentials.ts`, `apps/web/src/lib/integrations.ts`, `packages/prod-smoke/src/lanes/s3.ts`. L’interface de production reste routée par `apps/web/src/router.tsx` et les gestionnaires API correspondants. Aucun comportement non publié n’est décrit.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "point d’accès et région S3",
    "processus des clients de protocole",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "f1f555a6fd12f833865536ea57845157e74b37346d92811015404c374c095045"
}
---
Créez des identifiants S3 depuis une clé API dosya existante, puis configurez les valeurs exactes de passerelle affichées dans la boîte de dialogue publiée. Le secret S3 n’est plus récupérable après sa fermeture.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-endpoint-region-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" alt="Processus en quatre étapes pour définir le point d’accès et la région S3 : activer S3 dans les paramètres de clé API, avec la restriction Passerelle S3. Copier l’ID d’accès et le secret affiché une fois, les garder avant fermeture. Configurer /s3, us-east-1 et l’adressage par chemin. Lister un préfixe autorisé par la portée API et le rôle du membre." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma suit la configuration du point d’accès et de la région S3 : activer S3 dans les paramètres de clé API avec la restriction Passerelle S3, copier l’ID d’accès et le secret affiché une fois et les garder avant fermeture, configurer /s3 et us-east-1 avec l’adressage par chemin, puis lister un préfixe autorisé par la portée API et le rôle du membre. <a class="workflow-map-full" href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Dans **Profil → Clés API**, utilisez une clé sans restriction de protocoles ou incluant **Passerelle S3**. Une clé restreinte à un espace de travail exige aussi une adhésion actuelle et un rôle autorisant S3. Une clé expirée ne peut pas être activée.

Choisissez **Read only**, **Importation uniquement** ou **Accès total** selon la tâche et limitez si possible l’espace de travail ou le dossier. Un ancrage de dossier devient la racine S3 visible par cet identifiant.

## Étapes

1. Développez la ligne de clé API voulue et choisissez **Activer** dans sa section S3. Si nécessaire, créez une clé incluant **Passerelle S3** dans les restrictions de protocole.
2. Dans **Identifiants S3**, copiez **Identifiant de clé d’accès** et **Clé d’accès secrète** dans un profil client protégé avant de fermer.
3. Réglez **Point d’accès** sur `https://api.dosya.dev/s3` et **Région** sur `us-east-1`, exactement comme affiché.
4. Activez l’adressage par chemin et utilisez l’ID exact d’espace de travail comme nom de compartiment.
5. Listez sans modification un compartiment ou préfixe autorisé par la portée et le rôle. Une clé d’importation seule ne peut pas lister les fichiers existants.
6. Confirmez l’espace de travail prévu et une clé d’objet connue et autorisée dans la liste, puis retirez les identifiants de l’historique du terminal ou des fichiers temporaires.

## Résultat attendu

Le client atteint dosya via AWS Signature V4 à `/s3/{workspace-id}/…`. La clé d’accès reste visible dans la ligne de clé API. Rouvrir **Identifiants S3** indique que le secret n’est pas récupérable et qu’il faut une nouvelle clé API pour le renouveler.

Si **Activer** manque, vérifiez la restriction de protocole et l’expiration. Le serveur refuse de créer des identifiants S3 pour une clé excluant S3, expirée, liée à une adhésion perdue à un espace de travail ou à un rôle sans accès S3.

## Guides associés

- [Se connecter avec WebDAV](/integrations/webdav)
- [Restreindre l’accès aux protocoles](/developers/api-key-protocols)
