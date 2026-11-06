---
{
  "articleId": "hc-api-key-full-access",
  "locale": "fr",
  "revision": 1,
  "title": "Créer une clé API à accès total en toute sécurité",
  "summary": "Créez une clé Accès total aux limites explicites d’accès, de protocole, d’origine, d’usage et de durée. Testez la modification requise et une limite configurée.",
  "category": "developers",
  "articleSlug": "api-key-full-access",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 15/10/2026 à partir de apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/kv-cache.ts, apps/api/src/lib/kv-defer.ts et apps/api/src/middleware.ts. Le processus Accès total révisé reste à vérifier en production.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "clé API accès total",
    "opérations des clés API",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "0a8f282a19dc24e0e504a47534ff19d0a733fe6616060f4f491c41909529f3ee"
}
---
**Accès total** autorise toutes les catégories d’opérations autrement accessibles à l’identifiant. Le rôle du membre du compte et chaque protection configurée continuent de s’appliquer.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-full-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-full-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" alt="Quatre vues : choix d’Accès total, absence de restriction IP pour SFTP et activation d’identifiants S3 distincts, test des opérations requises et vérification d’une limite configurée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre vues : choix d’Accès total, absence de restriction IP pour SFTP et activation d’identifiants S3 distincts, test des opérations requises et vérification d’une limite configurée. <a class="workflow-map-full" href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-full-access-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Déterminez si Accès total est nécessaire

L’interface décrit ce droit ainsi : **Tout ce que votre compte peut faire : lire, importer, déplacer et supprimer.** Choisissez-le si le client doit renommer, déplacer, créer des partages ou supprimer des éléments. Pour un client de lecture ou de rapports, ou une tâche d’importation seule, choisissez des droits plus restreints.

## Étapes

1. Ouvrez **Profil → Clés API**, appuyez sur **Créer une clé API** et donnez un nom lié à l’usage dans **À quoi sert-elle ?**.
2. Sous **Que peut-elle faire ?**, sélectionnez **Accès total** et lisez le badge **le plus permissif** avant de continuer.
3. Ouvrez **Restrictions et expiration**, ne choisissez que les protocoles utilisés et limitez la clé à un espace de travail si l’accès à tout le compte est inutile.
4. Réglez les plages IP autorisées, les horaires, les plafonds d’usage et une expiration à 30 ou 90 jours si ces contrôles conviennent au client. N’ajoutez pas de plage IP à une clé devant utiliser SFTP.
5. Appuyez sur **Générer la clé** et enregistrez la valeur `dos_…` affichée une seule fois. Pour S3, dépliez la ligne, choisissez **Activer** sous **Identifiants S3** et enregistrez l’identifiant de clé d’accès distinct, le secret affiché une seule fois, le point de terminaison et la région avant le test.
6. Tentez de franchir sans risque une limite configurée, par exemple un protocole exclu ou un autre espace de travail. Exigez un refus avant d’autoriser l’accès aux données de production.

## Droits effectifs

Accès total respecte le rôle du membre, la politique de l’espace de travail, les restrictions d’espace ou de dossier, les données masquées ou verrouillées, les protocoles, les conditions IP ou horaires, les plafonds d’usage et du forfait, et les verrous de sauvegarde. Chaque règle applicable limite la requête.

L’ancrage de dossier ne vaut que pour WebDAV et S3. Pour gérer via REST, limitez la clé à un espace de travail sans ancrage de dossier. Une clé limitée par IP ne peut utiliser SFTP : le proxy ne peut vérifier l’adresse source. Les clés ne sont pas modifiables après création. **Dupliquer les paramètres** crée un nouveau secret pour changer les restrictions.

La valeur `dos_…` n’apparaît que dans la boîte **La clé … est prête**, et le secret S3 qu’à l’activation de ses identifiants. La révocation supprime définitivement la ligne de la clé et programme l’invalidation des caches REST et S3. Un résultat d’authentification en cache peut subsister cinq minutes : arrêtez le client et vérifiez le refus de chaque ancien identifiant avant de considérer l’accès comme coupé.

## Résultat attendu

L’identifiant effectue la modification de gestion et la lecture précises requises par son client. L’accès reste refusé pour l’espace de travail, le protocole, l’origine ou la plage horaire volontairement exclus.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence « Clé API à accès total en toute sécurité » : aperçu de l’API REST dosya et liens Get API Key et View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence « Clé API à accès total en toute sécurité » : aperçu de l’API REST dosya et liens Get API Key et View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Guides associés

- [Créer une clé API](/developers/api-key)
- [Choisir les droits des clés](/developers/api-key-scopes)
