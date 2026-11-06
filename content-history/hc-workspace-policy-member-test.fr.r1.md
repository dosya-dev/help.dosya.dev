---
{
  "articleId": "hc-workspace-policy-member-test",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier une règle modifiée depuis un compte membre ordinaire",
  "summary": "Testez une règle d’espace de travail depuis un compte membre ordinaire, notez le refus ou succès exact et distinguez les effets du rôle, de la page, du périmètre et du cache.",
  "category": "workspaces",
  "articleSlug": "workspace-policy-member-test",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Examen local le 2026-10-14 de apps/web/src/pages/settings.tsx, apps/web/src/pages/role-create.tsx, apps/api/src/pages/api/workspaces/[id]/settings.ts, apps/api/src/lib/kv-cache.ts et packages/test-harness/tests/roles-enforcement.int.test.ts. Aucun paramètre de production modifié.",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "tester les règles d’espace de travail avec un membre",
    "application des règles d’espace de travail",
    "aide dosya",
    "stockage cloud en équipe"
  ],
  "sourceRevision": 5,
  "sourceHash": "f210504dceff0c67ef343f038d1f0b0e64f9961abf4dd468e2b663065f85f124"
}
---
Validez les règles avec un compte sans droits administratifs : l’accès du propriétaire peut masquer des refus d’autorisation. Testez une opération contrôlée après propagation du réglage ou du changement de rôle.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14.webp" alt="Test des règles avec un membre en quatre étapes : confirmation exacte, rôle et périmètre effectifs, propagation de 60 secondes et résultat d’une action capturé." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Modifiez une règle, attendez Paramètres mis à jour, Rôle mis à jour ou Plafond actualisé, puis capturez un résultat représentatif dans la session du membre. <a class="workflow-map-full" href="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Notez le rôle du membre, son ancrage de dossier, l’espace de travail actif, l’interface cliente et la règle modifiée.
- Utilisez du contenu jetable dont l’importation, le partage, le renommage ou la suppression ne peut affecter autrui.
- Prévoyez un bref décalage des caches de paramètres et d’adhésions entre les unités d’exécution distribuées.

## Étapes

1. Avec un compte administrateur autorisé, modifiez une règle ou un droit et attendez sa confirmation : **Paramètres mis à jour**, **Rôle mis à jour** ou **Plafond actualisé — Le plafond a été enregistré.**
2. Dans **Équipe**, vérifiez le rôle du membre test et **Tout l’espace de travail** ou le nom du dossier.
3. Attendez environ 60 secondes, puis rechargez l’onglet web du membre ou reconnectez le client du protocole.
4. Vérifiez que le membre agit dans le bon espace de travail et peut ouvrir la page nécessaire au test.
5. Effectuez une seule action représentative et capturez le résultat visible ou l’erreur serveur exacte sans multiplier les essais.
6. Comparez le résultat à la règle, au droit du rôle, au périmètre du dossier et aux conditions d’horaires, d’IP ou d’utilisation actives.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Vérification depuis un compte membre ordinaire : règles d’espace de travail dosya pour le partage, la sécurité et les actions des membres." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Vérification depuis un compte membre ordinaire : règles d’espace de travail dosya pour le partage, la sécurité et les actions des membres. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Interprétez un refus

**You don’t have access to …** signale un contrôle d’accès à une page. **You don’t have permission …** désigne le droit requis pour l’opération. Une ressource absente peut relever d’une restriction de dossier ou d’un contenu masqué. Quota, extension, mot de passe, expiration des liens, horaires, IP et limite de fréquence des requêtes font l’objet de contrôles distincts.

Modifier plusieurs réglages à la fois rend le résultat ambigu. Rétablissez la configuration de test après l’essai. Durcir ensuite une règle n’annule pas les actions déjà effectuées.

## Résultat attendu

Le membre ordinaire obtient exactement l’autorisation ou le refus prévu par l’unique règle modifiée. Le compte rendu inclut espace de travail, rôle, périmètre, client, heure et message.

## Dépannage

**Le résultat correspond à l’ancien réglage.** Attendez une minute, rechargez ou reconnectez-vous, puis lancez une requête.

**L’entrée de navigation manque.** Vérifiez le droit **Access …** correspondant avant celui de l’action.

**Le test web passe, mais un protocole échoue.** Vérifiez **Utiliser WebDAV**, **Utiliser la passerelle S3** ou **Accès SFTP**, ainsi que les conditions d’IP appliquées par la passerelle.

## Guides associés

- [Définir les règles d’espace de travail](/workspaces/policies)
- [Choisir les rôles](/workspaces/roles)
