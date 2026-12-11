---
{
  "articleId": "hc-api-key",
  "locale": "fr",
  "revision": 2,
  "title": "Créer et gérer une clé API",
  "summary": "Générez une clé dans le profil, choisissez ses droits et restrictions, enregistrez-la pendant son affichage, puis remplacez-la ou révoquez-la au besoin.",
  "category": "developers",
  "articleSlug": "api-key",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Code source examiné le 14/10/2026. Éléments vérifiés : apps/web/src/pages/profile/api.tsx ; apps/web/src/components/api-keys/create-key-dialog.tsx ; apps/web/src/components/api-keys/api-keys-section.tsx ; apps/web/src/lib/api-keys.ts ; apps/web/src/lib/api-keys.test.ts ; apps/web/src/lib/usage-units.ts ; apps/api/src/pages/api/me/api-keys/index.ts ; apps/api/src/pages/api/me/api-keys/index.refusal.unit.test.ts ; apps/api/src/pages/api/me/api-keys/[id].ts ; apps/api/src/pages/api/me/api-keys/s3-credentials.ts ; apps/api/src/pages/api/me/api-keys/s3-credentials.unit.test.ts ; apps/api/src/lib/api-key-limits.ts ; apps/api/src/lib/api-key-limits.unit.test.ts ; apps/api/src/lib/access/write-validation.ts ; apps/api/src/lib/access/rest-scope.ts ; apps/api/src/lib/access/conditions.ts ; apps/api/src/lib/usage/plan-limits.ts ; apps/api/src/middleware.ts ; apps/api/src/lib/auth-guards.ts ; apps/api/src/pages/api/workspaces/index.ts ; apps/api/src/lib/files/download-grant-core.ts ; apps/api/src/lib/upload/finalize-session.ts ; apps/api/src/lib/usage/durable-object.ts ; apps/api/src/lib/access/rest-scope.unit.test.ts ; apps/api/src/lib/access/write-validation.unit.test.ts ; apps/api/src/lib/usage/plan-limits.unit.test.ts ; apps/api/src/lib/usage/durable-object.daily.unit.test.ts. Contrats du dépôt et tests vérifiés localement, sans requête ni identifiant de production.",
  "related": [
    "hc-sessions"
  ],
  "keywords": [
    "clé API",
    "jeton",
    "développeur",
    "portée",
    "WebDAV",
    "S3",
    "révoquer",
    "intégration"
  ],
  "sourceRevision": 3,
  "sourceHash": "c6cc58dd2651c04a13d5e529fa81cfddaec1be507e455e5737e233c1aebf29e0"
}
---
Ouvrez **Profil → Clés API**, sélectionnez **Créer une clé API**, nommez-la et choisissez ses droits. Vérifiez **Restrictions et expiration** avant de sélectionner **Générer la clé**, puis copiez la clé tant que la boîte de dialogue reste ouverte. La clé complète n’est affichée qu’une fois.

## Avant de commencer

- Connectez-vous au compte que l’intégration doit utiliser. Les clés API se gèrent dans le profil du compte et peuvent être limitées à un espace de travail.
- Vérifiez le protocole et les droits requis par l’outil. Créez une clé distincte par outil pour l’identifier et la révoquer séparément.
- Préparez un stockage privé des identifiants pour la clé. Ne la placez pas dans un dépôt public, une capture partagée ou un message d’assistance.
- Pour restreindre l’accès à un espace de travail ou un dossier, vérifiez votre appartenance à cet espace et identifiez le dossier que l’intégration doit atteindre.

## Étapes : générer et enregistrer une clé

1. **Trouvez les clés API.** Ouvrez le **Menu du compte** de l’avatar, sélectionnez **Profil**, puis **Clés API** dans la navigation du profil. Vous pouvez aussi ouvrir directement [Clés API](https://app.dosya.dev/profile/api).
2. **Ouvrez le formulaire.** Sélectionnez **Créer une clé API** dans la barre au-dessus de la liste.
3. **Nommez son usage.** Dans **À quoi sert-elle ?**, saisissez un nom reconnaissable, par exemple l’outil et son usage. Le nom identifie la clé, mais n’est pas l’identifiant secret. Il est limité à **64 caractères**.
4. **Choisissez ses droits.** Sous **Que peut-elle faire ?**, choisissez **Lecture seule**, **Importation uniquement**, **Sauvegarde** ou **Accès total**. **Lecture seule** permet de lister et télécharger. **Importation uniquement** autorise les transactions d’importation et la création de dossiers ; elle ne peut pas lister, télécharger ou supprimer les fichiers existants, et refuse toute importation qui remplacerait un fichier actif. **Sauvegarde** lit, importe et ajoute de nouvelles versions des fichiers existants, mais ne peut ni supprimer, ni renommer, ni déplacer, ni partager. **Accès total** est l’option la plus permissive. Le formulaire présélectionne **Accès total** : faites un choix explicite.
5. **Vérifiez les restrictions.** Ouvrez **Restrictions et expiration**. Les options ci-dessous limitent la clé aux protocoles, espace de travail, adresses, horaires et usages voulus. Un formulaire neuf sans restriction commence aussi par **Tout le compte**, **Tous les protocoles** et **N’expire jamais**.
6. **Lisez le résumé.** Comparez la description en bas du formulaire à l’usage prévu. Confirmez le périmètre, les droits et l’expiration.
7. **Générez l’identifiant.** Sélectionnez **Générer la clé**. Si la création réussit, une boîte de dialogue intitulée **La clé … est prête**, avec le nom de la clé, affiche la clé complète.
8. **Enregistrez-la avant de fermer.** Utilisez **Copier** à côté de la clé affichée, stockez-la en privé et saisissez-la dans les paramètres d’identifiants de l’outil. Ne sélectionnez **Terminer** qu’après l’avoir enregistrée. Fermer la boîte de dialogue met fin à cet affichage de la clé complète.

<figure class="help-screenshot">
  <a href="/screenshots/api-key-permission-2026-12-11.webp">
    <img src="/screenshots/api-key-permission-2026-12-11.webp" alt="Formulaire de clé API avec un nom d’exemple. Le repère 1 indique le droit Lecture seule sélectionné." width="580" height="737" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Choisissez **Lecture seule** si l’outil doit seulement lister et télécharger les fichiers. Vérifiez le résumé avant d’ajouter des restrictions. <a href="/screenshots/api-key-permission-2026-12-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Choisir les restrictions adaptées à l’outil

Le formulaire développé regroupe les options par question :

- **Quel périmètre d’accès ?** Sous **Protocoles**, choisissez **Tous les protocoles** ou **Uniquement les protocoles choisis**. Dans le second cas, cochez au moins un protocole : **API REST**, **WebDAV**, **SFTP** ou **Passerelle S3**. Sans case cochée, le formulaire omet la restriction et autorise tous les protocoles. Sélectionnez le protocole requis avant de générer la clé. Choisissez un **Espace** pour remplacer **Tout le compte** par un seul espace de travail. Ensuite, **Choisir un dossier…** peut limiter l’accès à un dossier et ses descendants. Confirmez avec **Sélectionner un dossier**.
- **D’où peut-elle être utilisée ?** Ajoutez des adresses ou plages CIDR séparées par des virgules sous **Plages IP autorisées**, ou activez **Uniquement pendant une plage horaire hebdomadaire** et choisissez le fuseau, les jours et les heures de **Début** et de **Fin**.
- **Combien peut-elle utiliser ?** Renseignez au besoin **Appels par minute**, **Téléchargement par jour (Go)**, **Taille maximale du fichier (Mo)** ou **Transferts simultanés**. Un champ vide n’ajoute aucune limite propre à la clé, sans remplacer les limites du forfait ou du service applicables.
- **Quand doit-elle cesser de fonctionner ?** Choisissez **N’expire jamais**, **Expire dans 30 jours** ou **Expire dans 90 jours**.

Avant d’enregistrer, retenez deux contraintes : une clé limitée à un dossier ne fonctionne que via WebDAV ou la passerelle S3, et une liste d’IP autorisées empêche son usage avec SFTP. Lisez les explications du formulaire en combinant ces options.

<figure class="help-screenshot">
  <a href="/screenshots/api-key-restrictions-2026-10-10.webp">
    <img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Restrictions de clé API limitées aux protocoles choisis. Le repère 1 indique l’API REST cochée et le repère 2 l’expiration dans 30 jours." width="582" height="867" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Cet exemple autorise uniquement l’API REST. <strong>2.</strong> La clé expire dans 30 jours. Vérifiez ces choix avant de sélectionner **Générer la clé**. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

La nouvelle clé apparaît dans la liste **Clés API**. Sa ligne indique **Autorisation**, **Protocoles**, **Périmètre d’accès** et **Dernière utilisation**, avec l’expiration si applicable. La liste affiche un identifiant partiel au lieu de l’identifiant secret complet.

Configurez l’outil pour le protocole choisi et essayez l’opération prévue. Une clé peut être créée correctement mais refusée pour une opération si ses droits, son périmètre ou ses conditions d’accès ne conviennent pas.

<figure class="help-screenshot">
  <a href="/screenshots/api-key-listed-2026-10-10.webp">
    <img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Liste des clés API après création. Le repère 1 montre la clé d’exemple : identifiant partiel, droit Lecture seule, protocole API REST et date d’expiration." width="1160" height="750" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> La clé enregistrée apparaît avec ses droits, son protocole et son expiration. Le secret complet n’est pas affiché ici. <a href="/screenshots/api-key-listed-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Examiner, remplacer ou révoquer une clé

Utilisez **Rechercher par nom ou préfixe** et le filtre de droits pour trouver une clé. Développez sa ligne avec le bouton à droite pour voir **Configuration**, **Protections** et **Actions**.

Les clés ne sont pas modifiables après création. **Dupliquer les paramètres** ouvre un formulaire avec plusieurs paramètres existants préremplis. Vérifiez-les : l’expiration est réglée sur **N’expire jamais** et les limites d’usage sont vides. Redéfinissez expiration et limites avant de générer la clé. Générez et enregistrez le remplacement, mettez l’outil à jour, puis révoquez l’ancien identifiant au moment voulu.

Pour révoquer une clé, développez sa ligne, sélectionnez **Révoquer**, vérifiez la confirmation et sélectionnez encore **Révoquer**. C’est irréversible. Les outils utilisant encore cette clé seront refusés. Cocher plusieurs lignes donne aussi accès à **Révoquer** pour les clés choisies.

## Identifiants S3

Un jeton API et une paire d’identifiants S3 ont des paramètres distincts. Si la clé autorise **Passerelle S3**, développez sa ligne et sélectionnez **Activer** à côté de **Identifiants S3**. La boîte de dialogue fournit **Identifiant de clé d’accès**, **Clé d’accès secrète**, **Point d’accès** et **Région** pour un client compatible S3.

Enregistrez le secret avant de sélectionner **Terminer**. **Actif · afficher** peut réafficher les autres détails S3, mais pas récupérer le secret. Une clé expirée ne peut pas activer S3, et une clé qui l’exclut affiche **Non autorisé**.


## Plafonds du compte et messages d’erreur exacts

Le forfait gratuit autorise **3 clés API par utilisateur** sur tout le compte. Les autres forfaits restent plafonnés à **20 au total**. Les clés expirées comptent jusqu’à leur révocation. Une restriction d’espace de travail change l’accès, pas le décompte. Le forfait gratuit permet de générer des clés. Désigner un espace de travail exige d’en être membre.

| Réponse de création | Solution |
| --- | --- |
| `Name is required` | Renseignez **À quoi sert-elle ?** avec un nom non vide. |
| `Name must be 64 characters or less` | Raccourcissez le nom. Sa modification ne change pas la sécurité du jeton. |
| `Maximum of 20 API keys reached` | Révoquez un identifiant inutilisé avant d’en générer un autre. |
| `The free plan allows 3 API keys. Delete one or upgrade for more.` | Examinez toute la liste, y compris les clés expirées. |
| `Not a member of that workspace` | Choisissez un espace de travail dont vous êtes membre. Créer une clé ne vous y inscrit pas. |
| `Folder not found in that workspace` | Rouvrez le sélecteur dans l’espace de travail choisi et sélectionnez un dossier existant. |
| `Invalid IP/CIDR entry: "…"` | Corrigez l’adresse ou le sous-réseau cité sans supprimer la restriction d’accès voulue. |

Le plafond de 20 clés est vérifié avant celui du forfait gratuit. Une clé créée peut être refusée à l’usage : protocole, conditions d’adresse/d’heure, ancrage de dossier, portée d’opération et restriction à un espace de travail sont vérifiés avant de comptabiliser la requête. Le rôle reste une limite supplémentaire, même avec **Accès total**.

## Unités et expiration qui affectent l’intégration

**Téléchargement par jour (Go)** et **Taille maximale du fichier (Mo)** utilisent la base 1024 : 1 Go vaut **1 073 741 824 octets** et 1 Mo **1 048 576 octets**. Les requêtes et transferts simultanés se comptent. Les limites d’usage enregistrées exigent des entiers positifs : zéro ne signifie pas un usage illimité. Laissez un champ facultatif vide pour n’ajouter aucune limite propre à la clé. Les contraintes du forfait et de l’espace de travail restent applicables.

**Expire dans 30 jours** et **Expire dans 90 jours** partent de la création, pas de la première utilisation. **N’expire jamais** ne fixe aucune expiration. L’identifiant est utilisable dès sa création réussie : stockez-le et configurez-le avant d’activer une tâche. Considérez l’expiration affichée comme l’heure d’arrêt, sans compter sur un cache d’authentification encore actif pour prolonger l’accès.

Pour REST, la plus stricte des limites explicites de clé et de forfait contrôle les requêtes, le nombre de transferts simultanés et les octets téléchargés. WebDAV, S3 et SFTP n’appliquent pas les plafonds du forfait aux requêtes ni aux transferts simultanés, mais les limites explicites d’identifiant s’appliquent. Les plafonds d’octets téléchargés concernent tous les protocoles. Une URL de téléchargement signée débite la taille du fichier dès son émission, même si elle n’est jamais utilisée. Les compteurs quotidiens repartent à zéro à **minuit UTC**. La plage horaire hebdomadaire suit le fuseau choisi.

## Utiliser et vérifier le jeton

Pour un client REST, envoyez `Authorization: Bearer` suivi du jeton `dos_` complet. Un identifiant **Lecture seule** peut faire cette requête sans effet dommageable. Un identifiant **Importation uniquement** ne peut pas lister les espaces de travail :

```bash
# DOSYA_API_KEY must already be supplied privately by your secret store.
curl --fail-with-body --silent --show-error \
  'https://api.dosya.dev/api/workspaces' \
  -H "Authorization: Bearer $DOSYA_API_KEY"
```

Vérifiez HTTP 200 et le tableau `workspaces` pour le compte prévu. Une restriction à un espace de travail limite ce tableau à l’espace choisi. Pour un identifiant d’importation, testez plutôt l’importation d’un petit fichier et vérifiez l’ID renvoyé : l’état de session est autorisé, mais pas la liste des fichiers ordinaires.

Un **401** avec `Invalid or expired API key` indique un jeton invalide, expiré ou révoqué. Un **403** citant `api surface` indique que l’API REST est exclue. Un message citant la portée de l’identifiant, la méthode et le chemin indique que l’opération exige d’autres droits : élargir l’accès aux espaces de travail n’y remédie pas. Un **429** fournit `Retry-After` en secondes. Un **503** temporaire à l’authentification demande de réessayer après cinq secondes et ne signifie pas que la clé est perdue.

La gestion des clés API exige votre session de compte connectée. Un jeton au porteur ne peut créer, lister ni révoquer d’autres clés via les routes du profil. Cela protège les autres identifiants, même si la clé présentée dispose du droit **Accès total**.

## Limites et dépannage

La clé API complète et le secret S3 ne sont pas récupérables plus tard. En cas de perte, créez des identifiants de remplacement et révoquez l’ancienne clé au besoin. L’identifiant partiel de la liste ne peut pas authentifier un outil.

Si **Générer la clé** échoue, vérifiez le nom et le message d’erreur. Au plafond de clés du compte, supprimez une clé inutile ou examinez votre forfait avant d’en créer une autre. Les clés expirées restent dans la liste : incluez-les dans le décompte.

Si un outil est refusé, vérifiez **Autorisation**, **Protocoles**, **Périmètre d’accès**, l’expiration, les IP autorisées et les horaires. Une clé limitée à un dossier ne fonctionne pas via l’API REST ou SFTP. Un client SFTP ne fonctionne pas avec une clé limitée par IP. Vérifiez le besoin réel avant d’élargir l’accès pour résoudre ces erreurs.

Pour un problème persistant d’identifiant, contactez [l’assistance privée](https://app.dosya.dev/support). Donnez le nom de la clé, le protocole et l’erreur, sans clé complète, en-têtes d’autorisation, secret S3 ni commandes générées contenant des identifiants.

## Questions fréquentes

### Puis-je revoir la clé complète après avoir sélectionné **Terminer** ?

Non. Le jeton complet n’est affiché qu’à la création. Si vous ne l’avez pas enregistré, créez une nouvelle clé, mettez l’intégration à jour et révoquez l’ancienne clé inutilisée.

### **Dupliquer les paramètres** conserve-t-il toutes les restrictions ?

Non. Vérifiez le formulaire de remplacement : les limites d’usage sont vides et l’expiration est réglée sur **N’expire jamais**. Réglez ces options avant de générer le remplacement.

### Révoquer les sessions révoque-t-il aussi les clés API ?

Les clés API se gèrent séparément. Révoquez la clé sur cette page pour empêcher l’intégration de s’authentifier. Utilisez **Profil → Sessions** pour examiner les navigateurs et applications connectés.

## Guides associés

- [Examiner les sessions actives](/account/sessions)
- [Voir le tutoriel existant sur les clés API](https://dosya.dev/tutorials/create-an-api-key/)
- [Voir le tutoriel existant sur WebDAV](https://dosya.dev/tutorials/mount-your-storage-with-webdav/)
