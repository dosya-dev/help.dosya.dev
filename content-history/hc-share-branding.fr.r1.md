---
{
  "articleId": "hc-share-branding",
  "locale": "fr",
  "revision": 1,
  "title": "Personnaliser l’identité visuelle des pages de partage",
  "summary": "Ajoutez le logo, le nom, la couleur et l’identifiant permanent de l’espace de travail, puis choisissez ce que les destinataires voient sur les pages de partage et dans les e-mails.",
  "category": "sharing",
  "articleSlug": "custom-branding",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié dans les sources locales de l’interface d’identité visuelle, des droits, de l’identifiant, du logo, des modèles d’e-mail et des tests API : apps/web/src/pages/settings/branding.tsx ; apps/api/src/pages/api/workspaces/[id]/branding.ts ; apps/api/src/pages/api/workspaces/[id]/branding/logo.ts ; apps/api/src/pages/api/workspaces/[id]/branding/handle.ts ; apps/api/src/lib/branding/entitlement.ts ; apps/api/src/lib/branding/handle.ts. Cette procédure n’a pas été vérifiée en production.",
  "related": [
    "hc-share-preview-branding",
    "hc-create-link"
  ],
  "keywords": [
    "identité visuelle du partage",
    "logo personnalisé",
    "couleurs de la page de partage",
    "partage de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "cfa46a0f94c190fa069b11993944087875e490c6c8179f1871b89131ae38b2f7"
}
---
L’identité visuelle de l’espace de travail ajoute un nom, un logo, une couleur et un identifiant permanent aux partages. Mot de passe, expiration, destinataires nommés et réglages de téléchargement régissent toujours l’accès.

L’identité visuelle est disponible avec Starter et les forfaits payants supérieurs. Pour la modifier, il faut **access_settings** et **manage_branding**. Un rôle personnalisé n’ayant qu’un de ces droits ne peut enregistrer ni importer. Seul le propriétaire peut réserver l’identifiant de partage de l’espace.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/custom-branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/custom-branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/custom-branding-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/custom-branding-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/custom-branding-workflow-map-2026-10-14.webp" alt="Processus d’identité visuelle de l’espace : importation du logo, nom, couleur, options pour les destinataires, identifiant permanent, aperçu et enregistrement." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Définissez l’identité visuelle, choisissez où l’afficher aux destinataires, vérifiez l’aperçu, puis enregistrez les textes et les options. <a class="workflow-map-full" href="/screenshots/custom-branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/custom-branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/custom-branding-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en grand</a>.</figcaption></figure>

## Étapes

1. Dans l’application web, ouvrez **Paramètres de l’espace → Identité visuelle**. Un membre en lecture seule voit les valeurs enregistrées et le message **Vous pouvez consulter ces paramètres, mais votre rôle ne permet pas de les modifier.** Si l’identité visuelle est révoquée pour l’espace, le message est **L’identité visuelle est désactivée pour cet espace de travail. Vos réglages figurent ci-dessous mais ne peuvent pas être modifiés. Contactez l’assistance pour en connaître la raison.**
2. Sous **Logo**, choisissez **Importer**. Utilisez un fichier PNG, JPEG ou WebP de 2 Mio au plus. dosya refuse les SVG avec **Les logos SVG ne sont pas acceptés. Exportez votre logo en image PNG, JPEG ou WebP.**, les formats non pris en charge avec **Utilisez une image PNG, JPEG ou WebP.**, les fichiers vides avec **That file is empty.** et les images trop volumineuses avec **Les logos ne doivent pas dépasser 2 Mo.** L’importation s’applique aussitôt et remplace l’identifiant public du logo précédent, sans attendre l’enregistrement final.
3. Saisissez le **Nom de marque**. Indispensable pour afficher l’identité visuelle aux destinataires, il accepte au plus 48 caractères, sans saut de ligne ni caractère de contrôle. Les messages de validation sont **Le nom de marque ne peut pas dépasser 48 caractères.** et **Le nom de marque ne peut contenir ni saut de ligne ni caractère de contrôle.** Sans nom enregistré, les partages et e-mails gardent la présentation dosya, même si un logo ou une couleur est défini.
4. Réglez la **Couleur de marque** avec six chiffres hexadécimaux précédés de `#`, par exemple `#B4472E`. Le champ indique **Utilisez une couleur hexadécimale à six chiffres commençant par #.** Cette couleur s’applique à la page de partage. Les e-mails personnalisés restent en noir et blanc.
5. Configurez **Page et liens de partage**. **Personnaliser la page de partage** active le nom, le logo, la couleur et l’identifiant réservé de l’espace. **Masquer le bouton Enregistrer dans dosya** masque cette action uniquement si la personnalisation de la page est activée. Les commandes **Download** et **Copy link** restent visibles.
6. Sous **E-mail**, activez **Personnaliser l’e-mail** pour utiliser le nom et le logo dans les e-mails de partage. Le nom affiché de l’expéditeur change, mais l’adresse reste `noreply@dosya.dev`. L’objet dépend de l’expéditeur et des éléments partagés, par exemple **Firat shared a file with you: Q4-report.pdf**. L’identité visuelle ne change pas sa composition.
7. Si l’espace n’a pas d’identifiant, saisissez 3 à 30 lettres ASCII minuscules, chiffres ou traits d’union simples sous **Identifiant de partage**. Commencez et terminez par une lettre ou un chiffre, sans traits d’union consécutifs ni mot réservé. La disponibilité est vérifiée après 400 ms : **Vérification…**, puis **Cet identifiant est disponible.** si l’identifiant peut être réservé.
8. Sélectionnez **Réserver l’identifiant**, lisez **Réserver cet identifiant ?**, puis choisissez **Réserver définitivement**. Seul le propriétaire peut le réserver. L’interface ne permet pas de le modifier et il reste réservé si l’identité visuelle ou l’espace est désactivé. Pour le changer, contactez l’assistance. Les refus possibles incluent **Only the workspace owner can claim a share handle.**, **That handle is taken. Pick another.** et **This workspace already has a share handle. Contact support to change it.**
9. Examinez le brouillon avec **Aperçu → Voir**, puis sélectionnez **Enregistrer l’identité visuelle**. L’enregistrement des paramètres affiche **Enregistré — Votre identité visuelle a été mise à jour.** Si la requête ne peut aboutir, dosya affiche **Impossible d’enregistrer** avec le motif de l’API ou **Impossible de joindre le serveur. Réessayez.**

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Paramètres de sécurité confirmant que le partage personnalisé respecte les règles d’accès actives de l’espace de travail." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>L’identité visuelle ne remplace pas les droits de l’espace de travail ni les protections du lien qui régissent l’accès des destinataires. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Ouvrir la capture en grand</a>.</figcaption></figure>

## Vérifiez l’identité visuelle enregistrée

Ouvrez une URL de partage non confidentiel dans un navigateur déconnecté. Vérifiez le nom et le logo éventuel, la lisibilité des commandes avec la couleur choisie, la présence de `@handle` dans l’URL si l’identité visuelle est active, et la demande de mot de passe ou de code à usage unique des liens protégés.

À l’expiration du forfait payant, l’identité visuelle cesse de s’appliquer, mais ses valeurs sont conservées. Un forfait admissible les rétablit sans nouvelle importation. Une révocation par un administrateur masque aussi l’identité visuelle et interdit sa modification.

## Retirez ou réinitialisez l’identité visuelle

**Retirer**, sous Logo, s’applique aussitôt. **Rétablir l’identité visuelle de dosya → Réinitialiser** efface le nom, la couleur et le logo, mais conserve les trois options d’identité visuelle et l’identifiant permanent. Aucune annulation n’est possible. En cas d’erreur, ressaisissez le nom et importez un nouveau logo. En cas de réussite, vous voyez **Réinitialisation effectuée — Votre nom, votre couleur et votre logo ont été effacés.** Si la suppression de l’objet échoue après l’effacement des champs de texte, l’interface affiche **Réinitialisation partielle — Votre nom et votre couleur ont été effacés, mais le logo n’a pas pu être retiré.**

## Résultat attendu

Les URL de partage actives, nouvelles ou existantes, affichent la présentation enregistrée tant que l’espace y a droit et que l’identité visuelle est activée. Les restrictions d’accès, les octets des fichiers et les copies déjà téléchargées restent inchangés.

## Guides associés

- [Prévisualiser l’identité visuelle de l’espace](/sharing/preview-branding)
- [Créer un lien de partage](/sharing/create-link)
- [Auditer un envoi sensible](/sharing/audit-delivery)