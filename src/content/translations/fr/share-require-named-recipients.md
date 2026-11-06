---
{
  "articleId": "hc-share-require-named-recipients",
  "locale": "fr",
  "revision": 1,
  "title": "Exiger des destinataires désignés pour un partage sensible",
  "summary": "Créez un partage privé de fichier pour des adresses e-mail précises, imposez le code à usage unique et vérifiez que l’URL transmise seule ne donne pas accès au contenu.",
  "category": "sharing",
  "articleSlug": "share-require-named-recipients",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/web/src/components/share-modal.tsx, apps/mobile/src/share/CreateShareSheet.tsx et apps/api/src/lib/share/recipients.ts. Production : aucun partage privé envoyé.",
  "related": [
    "hc-create-link",
    "hc-password-link"
  ],
  "keywords": [
    "partage privé avec destinataires désignés",
    "lien de fichier restreint",
    "vérification e-mail du destinataire",
    "partage sécurisé de fichiers"
  ],
  "sourceRevision": 5,
  "sourceHash": "3c0c2efb3325844dee5f1ba77223ae970b4dde527a5de29ed17ba6bcff2726bb"
}
---
Un lien dosya restreint exige l’URL et l’accès à une boîte e-mail invitée. Utilisez-le pour que transmettre l’adresse n’ouvre pas l’accès à autrui. Le destinataire n’a pas besoin de compte dosya, mais doit valider le code reçu avant que le moindre octet du fichier soit fourni.

<figure class="help-screenshot"><a href="/screenshots/share-require-named-recipients-help-workflow-2026-10-14.webp"><img src="/screenshots/share-require-named-recipients-help-workflow-2026-10-14.webp" alt="Partage privé : adresses destinataires, option Seules ces personnes peuvent l’ouvrir, puis contrôle par code e-mail." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Associez l’URL à sa liste d’adresses invitées, puis exigez la preuve d’accès à la boîte e-mail de chaque personne qui l’ouvre. <a href="/screenshots/share-require-named-recipients-help-workflow-2026-10-14.webp">Agrandir la capture</a>.</figcaption></figure>

## Règles des destinataires

L’expéditeur connecté doit avoir le droit **Créer des liens de partage** pour l’espace de travail de la cible. Un lien accepte au plus 50 adresses uniques. dosya retire les espaces, passe en minuscules, déduplique et refuse les adresses mal formées. Les utilisateurs externes ne peuvent viser les boîtes `dosya.dev` gérées par dosya : **You can't send to dosya.dev email addresses** est renvoyé. Le personnel dont le compte vérifié utilise ce domaine est exempté pour les envois internes.

La restriction existe sur le parcours e-mail : le web propose **Par e-mail** et la case **Seules ces personnes peuvent l’ouvrir.**, le mobile **Envoyer par e-mail** et **Seules ces personnes peuvent l’ouvrir**. Un lien créé dans l’onglet de lien simple est public, sans liste d’invités.

## Étapes

1. Depuis **Fichiers**, ouvrez **Partager** pour un fichier ou dossier. Sur le web, une sélection de fichiers peut aussi former un lot restreint.
2. Choisissez **Par e-mail** sur le web ou **Envoyer par e-mail** sur mobile.
3. Ajoutez toutes les adresses prévues dans **Destinataires** ou **À**. Le web accepte le collage d’adresses séparées par des virgules et la touche Entrée ; le mobile accepte virgules, points-virgules et espaces.
4. Cochez **Seules ces personnes peuvent l’ouvrir.** et vérifiez que l’explication indique un code à usage unique et l’inutilité d’un lien transmis à autrui.
5. Définissez expiration, mot de passe ou règles de téléchargement nécessaires. Avec un mot de passe, les destinataires doivent passer les deux contrôles.
6. Choisissez **Envoyer** sur le web ou **Envoyer à N personnes** sur mobile.
7. Demandez à un destinataire de test inscrit d’ouvrir l’e-mail, de saisir cette même adresse, puis le code à six chiffres actuel.
8. En fenêtre privée distincte, essayez une adresse non inscrite. La réponse doit rester générique, ne jamais révéler si l’adresse est invitée et ne pas exposer le fichier.

<figure class="help-screenshot"><a href="/screenshots/share-links-overview-2026-10-13.webp"><img src="/screenshots/share-links-overview-2026-10-13.webp" alt="Liste des liens partagés, avec icône de personnes pour un lien restreint et nombre de destinataires invités." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Dans Partagé, une icône de personnes et un compteur distinguent le lien à destinataires désignés d’une URL ordinaire au porteur. <a href="/screenshots/share-links-overview-2026-10-13.webp">Agrandir la capture</a>.</figcaption></figure>

## Comprenez le résultat

Tous reçoivent la même adresse, mais font vérifier leur adresse e-mail séparément. **A private link needs at least one recipient email** empêche un lien verrouillé sans destinataire admissible. Au-delà de 50, la réponse est **A share link can have at most 50 recipients**. Le web signale les envois partiels par **Envois réussis : X sur N. Destinataires non joints : ...**. Les destinataires joints gardent l’accès ; les adresses en échec restent dans la liste des invités.

Une personne invitée ayant un compte dosya vérifié voit aussi le partage dans **Partagé → Partagés avec moi**. Cette liste exige la vérification de l’adresse e-mail du compte et ne remplace pas le code de la page de partage.

## Résultat attendu

Les destinataires inscrits valident le code e-mail et ouvrent l’élément protégé. Une personne recevant seulement l’URL transmise ne peut passer ce contrôle avec une adresse absente de la liste.

## Guides associés

- [Créer un lien de partage](/sharing/create-link)
- [Ajouter un mot de passe](/sharing/password-link)