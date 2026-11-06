---
{
  "articleId": "hc-duplicates-troubleshoot-scan",
  "locale": "fr",
  "revision": 1,
  "title": "Dépanner les résultats d’analyse des doublons",
  "summary": "Diagnostiquez les doublons absents ou bloqués grâce à l’état d’analyse, aux règles de correspondance exacte, aux limites de taille des fichiers, aux tentatives et à la visibilité de l’espace de travail.",
  "category": "files",
  "articleSlug": "duplicates-troubleshoot-scan",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification dans apps/api/src/pages/api/duplicates.ts, apps/api/src/pages/api/internal/duplicate-hash-scan.ts, apps/api/src/lib/duplicates/plan.ts, apps/web/src/pages/duplicates.tsx, apps/cron/src/index.ts et apps/cron/wrangler.jsonc le 14/10/2026. Files d’attente de production non examinées.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "dépannage de l’analyse des doublons",
    "nettoyage des fichiers en doublon",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "2c871c0a5dfeda73a717e19614bfc9fae9f513dc1480d4e752b07bed9cd9c911"
}
---
Les doublons n’apparaissent qu’après calcul du hachage des fichiers admissibles. La page peut rester vide pendant l’analyse, ou parce que les fichiers suspects ne sont pas identiques octet par octet.

<figure class="help-screenshot"><a href="/screenshots/duplicates-troubleshoot-scan-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-troubleshoot-scan-help-workflow-2026-10-14.webp" alt="Carte en quatre étapes : ouvrir Doublons, attendre l’analyse, comparer exactement les fichiers suspects et actualiser les résultats." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La carte distingue un retard d’analyse d’un résultat valable où des fichiers ressemblants ne sont pas des doublons exacts. <a href="/screenshots/duplicates-troubleshoot-scan-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Reconnaissez l’état de la page.** Tant que des candidats restent, dosya affiche **Analyse de vos fichiers** et indique que les résultats apparaissent au fil de l’analyse. La page envoie une requête toutes les 15 secondes. Une requête en échec affiche **Impossible de charger les doublons** et **Réessayer**. **Aucun doublon trouvé** ne suffit pas comme preuve : l’analyse des doublons s’active par espace de travail et la page montre le même vide lorsque l’API répond `scan_enabled: false`.

## Étapes

1. Vérifiez l’espace de travail actif et votre périmètre. L’adhésion et l’autorisation `access_files` sont requises ; la restriction de dossier limite les résultats à votre sous-arborescence, et les fichiers masqués sont filtrés.
2. Confirmez l’activation de l’analyse des doublons pour cet espace de travail. Elle est désactivée jusqu’à activation par une personne ayant `change_duplicate_scan`. Sans réglage sur la page, demandez au propriétaire ou à l’assistance d’examiner la réponse `/api/duplicates?workspace_id=...` : `scan_enabled: false` signifie qu’aucun verdict de doublon n’existe encore.
3. Si **Analyse de vos fichiers** apparaît, laissez la page ouverte pour au moins une interrogation de 15 secondes, puis actualisez. Le traitement planifié est réglé toutes les deux minutes : les nouveaux fichiers en file ne démarrent pas forcément aussitôt.
4. Comparez les fichiers suspects au-delà de l’aperçu visuel. Pour former un groupe, les fichiers doivent avoir la même taille en octets et le même hachage de contenu ; des images, exports ou documents similaires aux métadonnées différentes ne sont pas identiques.
5. Vérifiez la taille. Un passage accepte au plus 100 candidats et 384 Mio d’octets. Un fichier au-dessus de 256 Mio est marqué trop grand. Les candidats en échec ne sont plus réessayés après trois tentatives.
6. Au-delà de 100 groupes, seuls les 100 plus grands sont affichés, mais les totaux les couvrent tous. Nettoyer les groupes visibles fait apparaître les suivants.
7. Utilisez **Réessayer** uniquement pour un échec de chargement de page. Réessayer dans le navigateur ne contourne pas les plafonds et ne réarme pas les tentatives de hachage épuisées.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Page Doublons : deux groupes de copies exactes et un total de 55 Mo récupérables." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La capture montre l’état rempli après regroupement par hachage, distinct des états d’analyse et de vide. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Limite actuelle de stockage.** L’analyseur planifié lit les lignes de fichiers D1 prises en charge. Il ne traite pas les espaces de travail dont les fichiers ou files d’objets sont uniquement dans le stockage Durable Object. Un résultat vide peut donc refléter l’implémentation actuelle, pas un contenu unique.

**Informations pour l’assistance.** Notez l’ID d’espace de travail, les ID des fichiers, les tailles en octets, les heures d’importation, la persistance éventuelle de **Analyse de vos fichiers** et l’erreur de chargement exacte. Ne réimportez pas sans cesse de gros fichiers pour déclencher le hachage : cela consomme du stockage sans changer le plafond par fichier.

## Résultat attendu

Les fichiers admissibles identiques octet par octet finissent regroupés, ou l’enquête explique leur absence : analyse désactivée, périmètre, visibilité, taille, tentatives épuisées, stockage non pris en charge ou octets réellement différents.

## Guides associés

- [Interpréter les doublons exacts après analyse](/files/review-duplicates)
- [Récupérer des fichiers après dépannage des doublons](/files/restore-deleted)
