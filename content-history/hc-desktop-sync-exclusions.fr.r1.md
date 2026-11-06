---
{
  "articleId": "hc-desktop-sync-exclusions",
  "locale": "fr",
  "revision": 1,
  "title": "Exclure des fichiers et dossiers de la synchronisation sur ordinateur",
  "summary": "Vérifiez les exclusions par défaut, ajoutez des noms exacts ou des motifs avec jokers pris en charge avant de créer la paire, puis vérifiez qu’un élément correspondant est ignoré.",
  "category": "desktop",
  "articleSlug": "sync-exclusions",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du 2026-10-12 de l’assistant de bureau, des règles d’exclusion communes à l’analyse et à la surveillance, de la validation IPC et des motifs par défaut. Capture de l’étape Avancé issue de l’application macOS locale. Noms exacts, jokers de suffixe et de préfixe, chemins absolus ancrés à la racine : code et tests unitaires examinés, sans effectuer un nouveau test de transfert avec exclusion de bout en bout en production. Visuel et textes répétés vérifiés selon les consignes existantes du guide et le sujet de la capture. Migration : apps/help/scripts/rewrite-task-copy.mjs. Aucun comportement du produit ni aucune ressource image modifiés.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-desktop-sync-modes",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "exclusions de synchronisation sur ordinateur",
    "motif d’exclusion",
    "exclure un dossier",
    "nom node_modules",
    "caractère joker",
    "fichiers de cache"
  ],
  "sourceRevision": 2,
  "sourceHash": "5bb5f72af2aacbc080b990b13f03433ba56528121ed351363775d645d920c30a"
}
---
Configurez les exclusions à l’étape **Avancé** lors de l’ajout d’un dossier à synchroniser. La liste, enregistrée pour cette paire, s’applique à l’analyse initiale et à la surveillance ultérieure. Un élément correspondant est ignoré : la paire ne l’importe, ne le télécharge ni ne le supprime.

## Avant de commencer

- Vérifiez que vous pouvez omettre l’élément des deux côtés de la paire sans risque. Les exclusions s’appliquent à la paire, quel que soit le sens de transfert prévu par un mode pris en charge.
- Utilisez d’abord un dossier de test jetable. Placez-y un fichier correspondant au motif et un autre au nom proche pour vérifier la limite d’occurrence.
- Vérifiez les valeurs par défaut affichées. L’assistant propose des noms courants liés au développement, au système et aux fichiers temporaires. Chaque valeur affichée peut être retirée.
- Si une copie existe déjà dans dosya, conservez-la ou gérez-la séparément. L’ajout d’une exclusion ne supprime pas un fichier existant dans le cloud.

## Étapes : ajouter des exclusions à la création d’une paire

1. Ouvrez **Synchronisation** et sélectionnez **Ajouter un dossier à synchroniser**.
2. Choisissez les dossiers dans le cloud et en local, puis sélectionnez **Continuer**.
3. Choisissez le mode de synchronisation et le traitement des conflits, puis passez à **Avancé**.
4. Vérifiez chaque entrée sous **Fichiers et dossiers exclus**.
5. Saisissez un motif pris en charge et sélectionnez **Ajouter**. Répétez pour chaque motif.
6. N’utilisez la commande de suppression d’une valeur par défaut que si vous souhaitez inclure volontairement les éléments concernés. **Rétablir les valeurs par défaut** rétablit la liste initiale.
7. Sélectionnez **Commencer la synchronisation**, puis vérifiez **Activité** et les deux dossiers : recherchez les occurrences et les noms proches.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-advanced-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-advanced-2026-10-10.webp" alt="Étape Advanced de l’assistant de synchronisation, motifs de fichiers et dossiers exclus, champ de saisie, Reset to defaults et Start syncing." width="512" height="630" loading="lazy" decoding="async" />
  </a>
  <figcaption>La liste d’exclusions est visible avant le démarrage de la paire. Ajoutez un motif à la fois. Ne retirez une entrée que si vous souhaitez inclure les fichiers correspondants. <a href="/screenshots/desktop-sync-advanced-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Formes de motifs prises en charge

| Motif | Éléments correspondants |
| --- | --- |
| `node_modules` | Fichier ou dossier portant exactement ce nom, quelle que soit sa profondeur. Un dossier ignoré l’est avec sa sous-arborescence |
| `.env` | Fichier ou dossier portant exactement ce nom, quelle que soit sa profondeur |
| `*.log` | Noms se terminant par `.log` |
| `test_*` | Noms commençant par `test_` |
| `/bin` | Ce seul chemin absolu exact, pas un dossier de projet nommé `bin` |

Les motifs sont de simples règles de nommage, pas un langage complet d’expressions régulières. Un joker au milieu, comme `foo*bar`, est transmis au composant de surveillance des fichiers. Mais l’analyse initiale ne reconnaît que les noms exacts, `*.suffix`, `prefix*` et les chemins absolus exacts. Utilisez les formes documentées pour un résultat cohérent entre l’analyse initiale et la surveillance ultérieure.

## Vérifier qu’un motif est correct

Pour `*.log`, créez `excluded.log` et `included.log.txt` dans le dossier local de test. Après le premier cycle, le fichier `.log` doit être absent de la destination cloud, mais le fichier portant un nom proche doit y figurer. Consultez **Activité** pour savoir pourquoi le fichier a été ignoré, si dosya consigne cette raison.

Pour une règle comme `cache`, placez un fichier sans importance dans `cache/` et un autre dans `cache-copy/`. Le dossier exact `cache` et sa sous-arborescence sont ignorés. `cache-copy` doit rester admissible au transfert.

## Limites et fichiers existants

Une exclusion définit les éléments que cette paire prend en compte pour le transfert. Elle ne supprime pas une copie déjà dans le cloud et ne la masque pas rétroactivement dans Files. Gérez l’élément cloud existant séparément, après avoir confirmé que vous n’en avez plus besoin.

La vue Overview actuelle ne permet pas de modifier la liste d’exclusions enregistrée. Pour la changer, mettez la paire en pause, notez son mode et ses destinations, supprimez-la, puis recréez-la avec la liste voulue. Les fichiers locaux et cloud restent en place après sa suppression, mais la nouvelle paire effectue une nouvelle comparaison.

## Éléments techniques toujours ignorés

Le moteur ignore toujours ses marqueurs temporaires de synchronisation, les fichiers de verrouillage transitoires d’Office ou d’éditeurs, les sauvegardes d’éditeurs finissant par `~`, les fichiers annexes AppleDouble de macOS et les racines virtuelles `/proc`, `/sys`, `/dev` et `/run`. Ces protections ne sont pas des préférences modifiables.

## Résultat attendu

L’occurrence correspondante reste exclue des transferts de la paire, tandis que celle au nom proche est transférée normalement. La paire termine son cycle sans traiter l’exclusion comme un fichier en échec.

## Dépannage

**Un motif a exclu trop d’éléments.** Comparez-le aux formes prises en charge et testez précisément une occurrence au nom proche. Conservez les copies importantes, puis supprimez la paire et recréez-la avec un motif plus restrictif.

**Un fichier correspondant existe déjà dans le cloud.** L’exclusion ne l’a pas supprimé. Il a été importé avant la règle, par une autre voie ou appartient à une autre paire. Consultez Activité et gérez cette copie séparément.

**Un fichier n’a pas été ignoré.** Vérifiez que le motif était présent avant de sélectionner **Commencer la synchronisation** et que le fichier se trouve dans le dossier local de cette paire. Vérifiez les majuscules et minuscules et utilisez une forme de motif documentée.

**J’ai retiré une valeur par défaut, mais l’élément reste ignoré.** Certains éléments transitoires ou du système virtuel sont toujours ignorés par sécurité. Pour les autres noms, vérifiez qu’aucun autre motif de la liste ne correspond aussi à cette occurrence.

**Je dois modifier une liste enregistrée.** Notez le dossier cloud, le chemin local et le mode de la paire. Mettez-la en pause et supprimez-la, puis recréez-la avec les exclusions corrigées.

## Questions fréquentes

### Une exclusion supprime-t-elle les fichiers déjà dans dosya ?

Non. Elle exclut les éléments correspondants des futurs transferts de cette paire. Les fichiers cloud existants restent en place tant qu’ils ne sont pas gérés séparément.

### Peut-on exclure un chemin système absolu sans exclure les dossiers de projet du même nom ?

Oui. Une barre oblique initiale cible le chemin absolu exact. `/bin` ne correspond pas à une occurrence du dossier `bin` d’un projet.

### Les exclusions sont-elles une politique de sauvegarde ?

Non. Elles définissent les transferts de la paire. Gardez une sauvegarde séparée des fichiers importants, y compris ceux que vous excluez volontairement.

## Guides associés

- [Configurer la synchronisation](/desktop/sync-folder)
- [Choisir un mode de synchronisation](/desktop/sync-modes)
- [Diagnostiquer la synchronisation avec Issues et Activité](/desktop/sync-issues)
