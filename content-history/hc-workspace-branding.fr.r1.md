---
{
  "articleId": "hc-workspace-branding",
  "locale": "fr",
  "revision": 1,
  "title": "Configurer l’identité visuelle d’un espace de travail",
  "summary": "Configurez l’identité visuelle d’un espace au forfait payant, prévisualisez pages et e-mails de partage et vérifiez les limites des images et les règles de l’identifiant permanent.",
  "category": "workspaces",
  "articleSlug": "branding",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Examen de apps/web/src/pages/settings/branding.tsx, apps/api/src/pages/api/workspaces/[id]/branding.ts, branding/logo.ts, branding/handle.ts, branding/preview-email.ts, apps/api/src/lib/branding/entitlement.ts et de la migration 0196. Cette revue des sources locales n’a effectué aucune action en production.",
  "related": [
    "hc-share-branding",
    "hc-share-preview-branding"
  ],
  "keywords": [
    "identité visuelle d’espace de travail",
    "logo d’espace de travail",
    "paramètres de marque",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "f0329dea3ed23e40cf999cc4b52b9119b25682db1eed8f674cd3e8e6622b0c27"
}
---
L’identité visuelle d’un espace de travail modifie ses pages publiques de partage et ses e-mails de notification de partage. Elle est disponible avec les forfaits payants. Le forfait gratuit conserve l’identité visuelle de dosya.

Les rôles intégrés Propriétaire et Admin peuvent modifier l’identité visuelle grâce à **Accéder aux paramètres** et **Gérer l’identité visuelle**. Un rôle personnalisé exige les deux droits. Seul le propriétaire de l’espace de travail peut réserver l’identifiant de partage permanent.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/branding-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/branding-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/branding-workflow-map-2026-10-14.webp" alt="Configuration de l’identité visuelle d’un espace de travail, de Configurer à l’aperçu du partage public et à l’enregistrement du nom, du logo et de la couleur approuvés." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Consultez l’aperçu du destinataire avant d’enregistrer. Le logo est importé aussitôt ; nom, couleur et réglages d’activation attendent **Enregistrer l’identité visuelle**. <a class="workflow-map-full" href="/screenshots/branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/branding-workflow-map-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Effet de chaque réglage

| Réglage | Règle et résultat pour le destinataire |
| --- | --- |
| **Logo** | PNG, JPEG ou WebP uniquement, au plus 2 Mio (2 097 152 octets). Fichiers vides, GIF et SVG refusés. L’importation réussie remplace aussitôt le logo public. |
| **Nom de marque** | Obligatoire pour afficher toute identité visuelle personnalisée. Espaces aux extrémités retirés, 48 caractères au plus, sans saut de ligne ni caractère de contrôle. |
| **Couleur de marque** | Valeur hexadécimale facultative à six chiffres, comme `#B4472E`. Elle colore la page de partage ; l’e-mail reste en noir et blanc. |
| **Page et liens de partage** | Affiche nom, logo et couleur sur la page publique et utilise l’identifiant réservé dans l’URL. |
| **E-mail** | Utilise le nom de marque dans l’en-tête et le nom d’affichage de l’expéditeur. L’adresse reste `noreply@dosya.dev` et les objets mentionnent toujours dosya.dev. |
| **Masquer le bouton Enregistrer dans dosya** | Retire ce bouton seulement si l’identité visuelle de la page de partage est activée. |

## Étapes

1. Dans l’espace de travail voulu, ouvrez **Paramètres → Informations sur l’espace de travail** et trouvez **Identité visuelle**.
2. Sélectionnez **Configurer**. Si la ligne indique **L’identité visuelle est disponible avec le forfait Starter et les forfaits supérieurs.**, le forfait actuel du propriétaire n’inclut pas cette fonction. Si **Configurer** est désactivé, vérifiez le rôle ou contactez l’assistance si l’espace indique que l’identité visuelle a été désactivée.
3. Importez un logo non confidentiel. Vérifiez dans l’aperçu les marges transparentes, le recadrage et le contraste dans les deux thèmes.
4. Saisissez **Nom de marque** et éventuellement **Couleur de marque**. Un nom est requis avant que le logo, la couleur ou les réglages destinés aux destinataires prennent effet.
5. Choisissez **Page et liens de partage**, **E-mail** et **Masquer le bouton Enregistrer dans dosya** selon les usages approuvés par l’organisation.
6. Ouvrez **Aperçu → Voir**. L’aperçu du partage utilise le formulaire non enregistré. Celui de l’e-mail utilise le vrai modèle mais reste dans votre navigateur, sans envoi de message.
7. Sélectionnez **Enregistrer l’identité visuelle**, puis ouvrez un partage jetable dans une fenêtre déconnectée pour vérifier la vue du destinataire.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Paramètres de l’espace de travail actif, où s’ouvre la configuration de l’identité visuelle." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Vérifiez le nom de l’espace actif avant d’ouvrir Identité visuelle : chaque espace conserve sa propre identité présentée aux destinataires. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Réservez un identifiant de partage

Le propriétaire peut saisir un identifiant de 3 à 30 caractères : lettres minuscules, chiffres et tirets simples, avec une lettre ou un chiffre aux deux extrémités. Les noms réservés ou déjà pris sont exclus. La disponibilité peut être vérifiée 30 fois par minute et par utilisateur connecté.

Lisez la confirmation avant de choisir **Réserver définitivement**. L’identifiant réservé donne des URL de forme `dosya.dev/s/@yourname/…`. Il n’est ni modifiable dans l’interface de l’espace de travail ni libéré lors de la révocation de l’identité visuelle. Seule l’assistance peut le changer.

## Dépannage et réinitialisation

- **Utilisez une image PNG, JPEG ou WebP.** Le type MIME déclaré ou la signature du fichier n’est pas pris en charge. Exportez une nouvelle image matricielle.
- **Les logos ne doivent pas dépasser 2 Mo.** Compressez ou redimensionnez la source sous 2 097 152 octets.
- **Le nom de marque ne peut pas dépasser 48 caractères.** Raccourcissez le nom affiché. Les espaces aux extrémités sont retirés à l’enregistrement.
- **Use a six-digit hex colour, for example #B4472E.** Saisissez les six chiffres après `#`.
- **You do not have permission to change branding.** Demandez à un propriétaire d’accorder **Accéder aux paramètres** et **Gérer l’identité visuelle**, ou d’effectuer le changement.
- **Branding is available on paid plans.** Le forfait effectif du propriétaire n’inclut pas `white_label`. L’identité visuelle enregistrée reste disponible pour une future mise à niveau.
- **Rétablir l’identité visuelle de dosya** efface nom et couleur, puis retire le logo. Les trois réglages d’activation et l’identifiant permanent restent inchangés. Si le retrait du logo échoue après l’effacement du texte, l’interface affiche **Réinitialisation partielle** pour vous permettre de le retenter.

## Résultat attendu

La page de partage enregistrée affiche le nom de marque approuvé, le logo facultatif et la couleur. Les e-mails conservent l’adresse et les conventions d’objet dosya.dev. Recharger la page d’identité visuelle affiche les valeurs enregistrées. L’identifiant réservé reste en lecture seule.

## Guides associés

- [Personnaliser l’identité visuelle](/sharing/custom-branding)
- [Aperçu de l’identité visuelle des partages](/sharing/preview-branding)
