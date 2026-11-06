---
{
  "articleId": "hc-workspace-policy-required-expiry",
  "locale": "fr",
  "revision": 1,
  "title": "Imposer une expiration aux liens de partage de l’espace de travail",
  "summary": "Fixez une durée maximale aux liens de partage de l’espace de travail. Testez la réduction des durées excessives ou du choix Jamais, et distinguez plafond et expiration par défaut.",
  "category": "workspaces",
  "articleSlug": "workspace-policy-required-expiry",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Texte et comportement vérifiés dans apps/web/src/pages/settings.tsx, components/share-modal.tsx, apps/api/src/pages/api/workspaces/[id]/settings.ts, lib/share/expiry.ts, create.ts, update.ts et les tests liés. Examen limité au dépôt, sans modification de politique en production.",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "expiration obligatoire dans l’espace de travail",
    "application des politiques d’espace de travail",
    "politique d’expiration des liens de partage",
    "stockage cloud en équipe"
  ],
  "sourceRevision": 5,
  "sourceHash": "403893c8b2768d366aa93ba1054e21e20b74387475fa97943ed0d61075fef702"
}
---
dosya impose l’expiration par **Durée maximale avant expiration des liens de partage**. Dès qu’une durée positive est définie, un nouveau lien ne peut être permanent. Le choix d’une date plus lointaine ou de **Jamais** est ramené au maximum de l’espace de travail sans avertissement.

Ce plafond diffère du réglage **Expiration par défaut des liens de partage**. La valeur par défaut est présélectionnée et modifiable par la personne qui partage. Le maximum est la limite finale côté serveur.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-required-expiry-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-policy-required-expiry-help-workflow-2026-10-14.webp" alt="Politique d’expiration des liens de partage : fixer le maximum de l’espace de travail et vérifier qu’un nouveau lien réglé sur Jamais est ramené à cette limite." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Choisissez une valeur positive pour **Durée maximale avant expiration des liens de partage**, enregistrez, puis examinez l’expiration réelle renvoyée pour un lien jetable. <a href="/screenshots/workspace-policy-required-expiry-help-workflow-2026-10-14.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Commandes disponibles

Les paramètres proposent ces maximums : **Sans limite**, **1 jour**, **7 jours**, **30 jours**, **90 jours** et **1 an**. **Sans limite** lève le plafond de l’espace de travail sans rendre les liens permanents : la boîte de partage démarre toujours sur son choix par défaut.

**Expiration par défaut des liens de partage** propose **7 jours (par défaut)**, **1 jour**, **7 jours**, **30 jours**, **90 jours** et **1 an**. Sans valeur par défaut de l’espace de travail, la boîte web démarre sur 7 jours. La valeur enregistrée doit être un entier de 1 à 3 650 jours, sans dépasser le maximum de l’espace.

Les rôles intégrés Propriétaire et Admin peuvent modifier les deux champs. Un rôle personnalisé exige **Accéder aux paramètres** et **Gérer les paramètres**. Le service commun de partage applique le plafond aux liens de fichiers, dossiers, ensembles et liens créés par e-mail.

## Étapes

1. Activez l’espace de travail voulu et ouvrez **Paramètres → Sécurité**.
2. Repérez **Durée maximale avant expiration des liens de partage**, décrit par **Limiter la durée de validité des liens de partage.**
3. Choisissez la plus longue durée permise par votre organisation, puis la commande Enregistrer voisine.
4. Réglez **Expiration par défaut des liens de partage** au plafond ou en dessous. La valeur par défaut guide le partage courant : ce n’est pas la limite imposée.
5. Ouvrez un fichier non confidentiel et créez un partage jetable. Dans **Expire dans**, choisissez volontairement **Jamais** ou une date dépassant le maximum.
6. Terminez le partage et examinez son expiration réelle dans Partagé ou les statistiques du lien. L’horodatage renvoyé doit être au plus `creation time + maximum days`.
7. Modifiez ce lien jetable et essayez une autre expiration excessive. La même règle limite la modification d’expiration, en conservant le jeton du lien.
8. Après avoir noté le résultat, sélectionnez **Révoquer** pour le lien de test. Un lien révoqué ne peut plus être modifié.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Paramètres Sécurité de l’espace : Durée maximale avant expiration des liens de partage et Expiration par défaut des liens de partage sur deux lignes." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Le maximum impose un plafond. La valeur par défaut voisine ne détermine que le choix initial de la boîte de partage. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Calcul du délai et liens existants

Le maximum se calcule à la création du lien ou à la modification de son expiration. Un plafond de 7 jours vaut l’heure Unix actuelle plus 7 × 86 400 secondes. Une date d’expiration doit aussi être à au moins 60 secondes et au plus 3 650 jours du moment présent.

Enregistrer un nouveau maximum ne modifie pas les liens restés intacts. Un lien existant permanent ou de longue durée conserve son horodatage jusqu’à modification de son expiration, révocation ou expiration par ailleurs. Auditez séparément les liens actuels en durcissant la politique de l’espace de travail.

Les créateurs au forfait gratuit ont déjà un plafond de sept jours au titre de l’utilisation raisonnable, même si le champ de l’espace de travail indique **Sans limite**. Si les deux règles s’appliquent, l’expiration la plus proche l’emporte.

Les destinataires n’utilisent le lien que jusqu’à l’expiration finale enregistrée, pas jusqu’à la date excessive demandée. La réduction étant silencieuse, examinez toute réponse de création réussie. Sa réussite seule ne prouve pas le maintien de la date demandée.

## Dépannage

**You don't have permission: manage settings.** Obtenez l’accès à la page Paramètres et **Gérer les paramètres**, ou demandez à un Propriétaire/Admin d’appliquer le plafond.

**default share expiry cannot be longer than this workspace's share link cap of … days.** Ramenez la valeur par défaut au plafond ou en dessous, ou relevez d’abord le maximum.

**default share expiry days must be a whole number between 1 and 3650, or empty for no default.** Utilisez un choix prédéfini ou effacez la valeur par défaut. Le maximum de l’espace de travail reste indépendant.

**Expiry must be at least a minute in the future.** Choisissez une date plus lointaine. Un décalage d’horloge client/serveur peut invalider une date presque immédiate.

**L’expiration est limitée à 3 650 jours à compter d’aujourd’hui.** Choisissez une date antérieure. Le plafond absolu de 10 ans vaut si **Durée maximale avant expiration des liens de partage** indique **Sans limite**.

**Un ancien lien indique encore Jamais.** Le maximum n’est pas rétroactif. Modifiez son expiration selon la politique ou révoquez-le et recréez-le.

## Résultat attendu

Tout nouveau lien de l’espace de travail expire au plus tard au maximum configuré, même en choisissant **Jamais**. La valeur par défaut reste une préférence initiale visible. Les anciens liens sont traités explicitement, sans supposer leur modification.

## Guides connexes

- [Définir les politiques d’espace de travail](/workspaces/policies)
- [Choisir les rôles](/workspaces/roles)
