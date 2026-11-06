---
{
  "articleId": "hc-mobile-contacts-restore-duplicates",
  "locale": "fr",
  "revision": 1,
  "title": "Éviter les doublons de contacts à la restauration",
  "summary": "Évitez les doublons en vérifiant le VCF et le téléphone avant de restaurer. dosya ajoute actuellement chaque fiche, sans aperçu, fusion ni déduplication.",
  "category": "files",
  "articleSlug": "mobile-contacts-restore-duplicates",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources examinées localement le 2026-10-14 : apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/restoreContacts.ts, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts. Le comportement en production n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "restauration contacts mobile doublons",
    "Processus avancés de contacts mobiles",
    "Aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "14b61fe210632caad131cb846197a3d37d406e2a60cf03192d973392bbc24c7f"
}
---
La restauration dosya n’a ni aperçu des doublons, ni règle de correspondance, ni fusion, ni option pour ignorer les contacts existants. Elle analyse chaque fiche du VCF et appelle pour chacune l’API système d’ajout de contact.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" alt="Processus pour éviter les doublons : examen préalable, avertissement d’absence de fusion, une seule restauration, nombres du résultat et nettoyage sur le téléphone." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus pour éviter les doublons : examinez le VCF et le carnet d’adresses actuel, restaurez une fois, lisez les nombres exacts et nettoyez dans Contacts. dosya ne déduplique pas. <a class="workflow-map-full" href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Restaurer deux fois le même fichier peut créer une seconde copie de chaque contact. Une restauration partielle peut réussir certains ajouts et en manquer d’autres. Relancer aussitôt tout le fichier peut donc créer des doublons des ajouts réussis.

## Étapes

1. Ouvrez le VCF dans dosya et utilisez **Afficher _N_ contacts** pour examiner le nombre, les noms, les numéros de téléphone et les adresses e-mail.
2. Comparez quelques fiches distinctives avec Contacts sur le téléphone avant de commencer.
3. Vérifiez l’espace de travail actif et le VCF voulu. Sinon, l’écran Contacts choisit automatiquement la sauvegarde la plus récente.
4. Touchez **Restaurer la dernière sauvegarde** ou **Plus** → **Restaurer sur le téléphone** une seule fois.
5. Notez le résultat exact **Contacts ajoutés : _N_ ; échecs : _M_** avant de décider si une action supplémentaire est sûre.
6. Utilisez les outils de doublons de Contacts sur le téléphone pour examiner et fusionner les ajouts. dosya ne peut ni annuler ni fusionner le lot.

### En cas d’échec partiel

Les contacts sont traités successivement. Chaque ajout réussi reste sur le téléphone. Un échec augmente le compteur d’échecs, puis le traitement passe à la fiche suivante. Il n’y a ni transaction ni annulation automatique.

Avant de relancer, identifiez les fiches apparues dans Contacts et celles qui manquent. Si la cause était un refus d’autorisation, accordez d’abord l’accès. Répéter la restauration sans vérifier les ajouts réussis peut multiplier les fiches.

### Limites de la comparaison

La sauvegarde stocke les noms, numéros de téléphone, adresses e-mail et libellés. Elle ne contient pas d’identifiant de contact dosya durable prouvant que deux fiches désignent la même personne. Fusionner automatiquement des noms proches aux numéros différents n’est donc pas sûr.

## Résultat attendu

Chaque fiche analysable que dosya peut ajouter devient un nouveau contact du téléphone. Le message indique les réussites et les échecs. Les contacts existants restent intacts, mais des doublons sont possibles : examinez-les ou fusionnez-les avec les outils Contacts du téléphone.

## Guides associés

- [Sauvegarder les contacts](/files/contacts-backup)
- [Restaurer les contacts](/files/contacts-restore)
