---
{
  "articleId": "hc-workspace-member-removal",
  "locale": "fr",
  "revision": 1,
  "title": "Retirer un membre, quitter ou supprimer un espace de travail",
  "summary": "Choisissez l’action de départ adaptée : retirer un autre membre, quitter l’espace de travail, transférer la propriété ou suivre le processus de suppression protégé.",
  "category": "workspaces",
  "articleSlug": "member-removal",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Boîte de retrait de membre de la page Équipe, actions sensibles des paramètres et composant de suppression protégée de l’espace de travail examinés dans l’application web et l’API locales actuelles le 12/10/2026. Captures avec données isolées. Aucune action destructive soumise en production.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "retirer un membre",
    "quitter un espace de travail",
    "supprimer un espace de travail",
    "transférer la propriété",
    "suppression d’espace de travail"
  ],
  "sourceRevision": 1,
  "sourceHash": "bc47a65ca7c82ee87c1b625557873d381b24ffbb949342392358dc8246f35220"
}
---
Choisissez l’action selon la personne qui doit partir et le maintien ou non de l’espace de travail. Retirer un membre conserve l’espace. Le quitter retire votre propre accès. Supprimer l’espace efface définitivement ses fichiers et données associées après un processus de confirmation protégé.

Si vous possédez l’espace de travail et voulez seulement partir, transférez d’abord sa propriété à un autre membre.

## Avant de commencer

- Sélectionnez le bon espace de travail et vérifiez son nom.
- Examinez les importations actives, intégrations, liens de partage et demandes de fichiers détenus ou utilisés par la personne qui part.
- Déterminez si un autre membre doit recevoir un autre rôle, la propriété ou un accès aux dossiers avant le départ.
- Exportez ou déplacez ce qui doit rester disponible avant de supprimer l’espace de travail.
- Consignez le contexte actuel à l’aide du journal d’activité si le changement fait partie d’un contrôle des accès.

## Étapes : retirer un autre membre

1. Ouvrez **Équipe** et trouvez la personne sous **Membres**.
2. Vérifiez son adresse e-mail, son rôle et son périmètre de dossiers.
3. Sélectionnez la commande de retrait à droite de sa ligne.
4. Dans **Retirer un membre**, vérifiez son nom et l’avertissement de perte immédiate d’accès.
5. Sélectionnez **Retirer**.
6. Vérifiez que la personne n’apparaît plus sous **Membres**.
7. Examinez les intégrations, clés API, demandes de fichiers en attente ou responsabilités de propriétaire liées, qui peuvent nécessiter un traitement séparé.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-remove-member-dialog-2026-10-12.webp">
    <img src="/screenshots/workspace-remove-member-dialog-2026-10-12.webp" alt="Confirmation Retirer un membre de dosya pour Maya Chen, avertissant de la perte immédiate d’accès à l’espace de travail." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Vérifiez le membre nommé avant de sélectionner Retirer. Il perd immédiatement l’accès à l’espace de travail. <a href="/screenshots/workspace-remove-member-dialog-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption>
</figure>

Il faut **Gérer les rôles** pour retirer un autre membre non propriétaire. Le propriétaire ne peut être retiré depuis Équipe.

## Étapes : quitter un espace de travail

1. Ouvrez **Paramètres** pour l’espace de travail.
2. Dans la navigation des paramètres, sélectionnez **Actions sensibles**.
3. Trouvez **Quitter l’espace de travail** et sélectionnez **Quitter**.
4. Lisez la confirmation de perte immédiate d’accès à tous les fichiers de l’espace.
5. Sélectionnez encore **Quitter** pour confirmer.

Le propriétaire doit transférer la propriété avant de partir. Si l’espace de travail doit plutôt disparaître, ne suivez le processus de suppression qu’après examen de ses effets définitifs.

## Étapes : transférer la propriété

1. En tant que propriétaire actuel, ouvrez **Paramètres → Actions sensibles**.
2. Sélectionnez **Transférer** près de **Transférer la propriété**.
3. Choisissez un membre existant non propriétaire.
4. Confirmez le transfert.
5. Rechargez les paramètres. Vérifiez que la personne choisie est propriétaire et que votre compte a désormais un rôle de membre ordinaire.
6. Ne quittez l’espace de travail qu’après confirmation du transfert.

## Étapes : supprimer un espace de travail

1. En tant que propriétaire, ouvrez **Paramètres → Actions sensibles**.
2. Sélectionnez **Supprimer** près de **Supprimer l’espace de travail**.
3. Examinez l’aperçu de suppression : nom de l’espace de travail, nombres de fichiers, dossiers et membres touchés, ainsi que stockage concerné.
4. Levez chaque blocage. S’il reste d’autres membres, retirez-les ou réglez la propriété. Un compte doit conserver au moins un espace de travail.
5. Continuez pour demander le code à six chiffres par e-mail.
6. Saisissez le code envoyé à l’adresse e-mail du propriétaire. Il expire après 15 minutes.
7. Retapez exactement le nom de l’espace de travail.
8. Soumettez la suppression finale et attendez la fin ou la confirmation de nettoyage en attente.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-danger-zone-2026-10-12.webp">
    <img src="/screenshots/workspace-danger-zone-2026-10-12.webp" alt="Actions sensibles des paramètres dosya : Transférer la propriété, Quitter l’espace de travail et Supprimer l’espace de travail." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Choisissez Transférer, Quitter ou Supprimer selon le résultat voulu. La suppression de l’espace de travail ajoute un processus distinct d’examen, de vérification par e-mail et de confirmation du nom exact. <a href="/screenshots/workspace-danger-zone-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

Après retrait ou départ, le compte sortant ne peut plus ouvrir l’espace de travail. L’espace et les membres restants continuent d’exister.

Après transfert, le membre choisi devient propriétaire. L’ancien propriétaire conserve un rôle de membre ordinaire jusqu’à son départ ou son retrait.

Une fois la suppression acceptée, l’espace de travail devient indisponible. Son nettoyage physique peut se poursuivre en arrière-plan. Ses fichiers, dossiers, membres, liens de partage, demandes de fichiers, commentaires et historiques de versions sont définitivement supprimés.

## Limites et effets irréversibles

- Retirer un membre ne supprime pas l’espace de travail.
- Le propriétaire ne peut être retiré ni rétrogradé par les commandes de membres d’Équipe.
- Il doit transférer la propriété avant de partir.
- La suppression de l’espace de travail est définitive. L’assistance ne peut restaurer les fichiers supprimés.
- La présence d’autres membres bloque la suppression jusqu’à leur retrait ou au transfert approprié de propriété.
- Un compte ne peut supprimer son seul espace de travail. Créez-en d’abord un autre.
- Le code de suppression est envoyé au propriétaire et expire après 15 minutes.
- La confirmation finale exige le nom exact de l’espace de travail en respectant la casse.
- Révoquer une invitation diffère du retrait d’un membre ayant accepté.

## Dépannage

**La commande de retrait manque.** Votre rôle n’a pas **Gérer les rôles**, la ligne est la vôtre ou la cible est le propriétaire.

**Je suis propriétaire et ne peux partir.** Transférez d’abord la propriété à un membre actuel. Sans membre adapté, si les données doivent être détruites, examinez les conditions de suppression.

**Des membres bloquent la suppression.** Revenez dans Équipe et retirez les autres membres, ou transférez la propriété si une autre personne doit garder l’espace de travail.

**Mon seul espace de travail ne peut être supprimé.** Créez-en d’abord un autre. Un compte doit toujours avoir au moins un espace de travail.

**L’e-mail de suppression n’est pas arrivé.** Vérifiez l’adresse e-mail du compte propriétaire et les messages filtrés. Demandez un nouveau code après la tentative actuelle. Ne demandez jamais à quelqu’un de publier son code dans un canal public.

**Le nom final ne correspond pas.** Copiez le nom dans l’aperçu de suppression et saisissez-le exactement, majuscules et espaces compris.

## Questions fréquentes

### Retirer un membre supprime-t-il les fichiers qu’il a importés ?

Le retrait d’un membre agit sur l’accès, sans supprimer l’espace de travail. Examinez les besoins de propriété et de conservation de ses fichiers et intégrations avant de le retirer.

### Peut-on annuler son départ d’un espace de travail ?

Vous ne pouvez l’annuler vous-même. Un membre ayant le droit d’inviter doit vous réinviter, dans les limites et selon les politiques de l’espace de travail.

### L’assistance peut-elle restaurer un espace de travail supprimé ?

Non. Le processus précise que ni vous ni l’assistance dosya ne pouvez récupérer les fichiers.

## Guides connexes

- [Lire l’activité et les détails d’audit de l’espace de travail](/workspaces/activity)
- [Choisir des rôles intégrés et personnalisés d’espace de travail](/workspaces/roles)
- [Inviter des personnes dans un espace de travail](/workspaces/invite-team)
