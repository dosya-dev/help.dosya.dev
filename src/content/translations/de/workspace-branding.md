---
{
  "articleId": "hc-workspace-branding",
  "locale": "de",
  "revision": 1,
  "title": "Workspace-Branding einrichten",
  "summary": "Richten Sie Branding im bezahlten Tarif ein. Prüfen Sie öffentliche Seiten und E-Mails in der Vorschau, Dateigrenzen und endgültige Freigabekennungen.",
  "category": "workspaces",
  "articleSlug": "branding",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Anhand von apps/web/src/pages/settings/branding.tsx, apps/api/src/pages/api/workspaces/[id]/branding.ts, branding/logo.ts, branding/handle.ts, branding/preview-email.ts, apps/api/src/lib/branding/entitlement.ts und Migration 0196 geprüft. Nur lokale Quellprüfung. Keine Produktionsaktion ausgeführt.",
  "related": [
    "hc-share-branding",
    "hc-share-preview-branding"
  ],
  "keywords": [
    "Workspace-Branding",
    "Workspace-Logo",
    "Branding-Einstellungen",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "f0329dea3ed23e40cf999cc4b52b9119b25682db1eed8f674cd3e8e6622b0c27"
}
---
Das Workspace-Branding passt öffentliche Freigabeseiten und Freigabe-E-Mails für Personen außerhalb des Workspace an. Die Funktion gibt es in bezahlten Tarifen. Im Free-Tarif bleibt das dosya-Branding.

Inhaber und Admins können das Branding ändern, da sie **Einstellungen aufrufen** und **Branding-Verwaltung** haben. Eine eigene Rolle braucht beide Berechtigungen. Nur der Workspace-Inhaber kann die endgültige Freigabekennung festlegen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/branding-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/branding-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/branding-workflow-map-2026-10-14.webp" alt="Workspace-Branding: Einrichten öffnen, öffentliche Freigabeseite vorab ansehen und genehmigten Namen, Logo und Farbe speichern." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie vor Speichern die aktuelle Empfängervorschau. Logo-Uploads wirken sofort. Name, Farbe und Schalter warten auf **Branding speichern**. <a class="workflow-map-full" href="/screenshots/branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/branding-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wirkung der Bedienelemente

| Bedienelement | Regel und Empfängeransicht |
| --- | --- |
| **Logo** | Nur PNG, JPEG oder WebP, höchstens 2 MiB (2.097.152 Bytes). Leere Dateien, GIF und SVG werden abgelehnt. Ein erfolgreicher Upload ersetzt das öffentliche Logo sofort. |
| **Markenname** | Vor jedem eigenen Branding erforderlich. Rand-Leerzeichen werden entfernt. Höchstens 48 Zeichen, keine Zeilenumbrüche oder Steuerzeichen. |
| **Markenfarbe** | Optionale sechsstellige Hex-Farbe wie `#B4472E`. Akzent der Freigabeseite; E-Mails bleiben schwarz-weiß. |
| **Freigabeseite und Freigabelinks** | Zeigt Name, Logo und Farbe öffentlich. Nutzt eine festgelegte Kennung in der URL. |
| **E-Mail** | Nutzt den Markennamen in Kopfzeile und Absendername. Die Adresse bleibt `noreply@dosya.dev`. Betreffzeilen nennen weiter dosya.dev. |
| **In dosya speichern ausblenden** | Entfernt die Schaltfläche nur bei aktivem Freigabeseiten-Branding. |


## Schritte

1. Öffnen Sie im richtigen Workspace **Einstellungen → Workspace-Info** und suchen Sie **Branding**.
2. Wählen Sie **Einrichten**. Bei **Branding ist ab Starter verfügbar.** fehlt die Funktion im aktuellen Inhabertarif. Ist **Einrichten** gesperrt, prüfen Sie die Rolle. Kontaktieren Sie bei deaktiviertem Workspace-Branding den Support.
3. Laden Sie ein unkritisches Logo hoch. Prüfen Sie transparente Ränder, Zuschnitt und Kontrast in beiden Designs.
4. Geben Sie **Markenname** und optional **Markenfarbe** ein. Erst mit Namen wirken Logo, Farbe und Empfängerschalter.
5. Wählen Sie **Freigabeseite und Freigabelinks**, **E-Mail** und **In dosya speichern ausblenden** für genehmigte Oberflächen.
6. Öffnen Sie **Vorschau → Ansehen**. Die Freigabevorschau nutzt ungespeicherte Formularwerte. Die echte E-Mail-Vorlage wird nur Ihrem Browser zurückgegeben. Es wird nichts gesendet.
7. Wählen Sie **Branding speichern**. Prüfen Sie einen Testlink abgemeldet aus Empfängersicht.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Workspace-Einstellungen mit aktivem Workspace-Kontext, aus dem die Branding-Einrichtung geöffnet wird." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie vor Branding den aktiven Workspace-Namen. Jeder Workspace speichert eine eigene Identität für Empfänger. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Freigabekennung festlegen

Der Inhaber kann eine 3–30 Zeichen lange Kennung eingeben. Erlaubt sind Kleinbuchstaben, Zahlen und einzelne Bindestriche. Anfang und Ende müssen Buchstabe oder Zahl sein. Reservierte oder belegte Namen sind gesperrt. Pro angemeldetem Konto sind 30 Verfügbarkeitsprüfungen pro Minute erlaubt.

Lesen Sie den Bestätigungsdialog vor **Endgültig festlegen**. Eine festgelegte Kennung ergibt URLs wie `dosya.dev/s/@yourname/…`. Sie lässt sich in der Workspace-UI nicht ändern und wird bei Branding-Entzug nicht freigegeben. Änderungen erfordern Support.

## Fehlerbehebung und Zurücksetzen

- **Verwenden Sie ein PNG-, JPEG- oder WebP-Bild.** Angegebener MIME-Typ oder Dateisignatur ist nicht unterstützt. Exportieren Sie ein neues Rasterbild.
- **Logos dürfen höchstens 2 MB groß sein.** Komprimieren oder verkleinern Sie auf unter 2.097.152 Bytes.
- **Ein Markenname darf höchstens 48 Zeichen haben.** Kürzen Sie den Namen. Rand-Leerzeichen werden beim Speichern entfernt.
- **Use a six-digit hex colour, for example #B4472E.** Geben Sie nach `#` alle sechs Stellen ein.
- **You do not have permission to change branding.** Bitten Sie einen Inhaber um **Einstellungen aufrufen** und **Branding-Verwaltung** oder um die Änderung.
- **Branding is available on paid plans.** Dem effektiven Inhabertarif fehlt `white_label`. Gespeichertes Branding bleibt für ein späteres Upgrade erhalten.
- **Auf dosya zurücksetzen** leert Name und Farbe, entfernt dann das Logo. Die drei Schalter und die endgültige Kennung bleiben. Scheitert danach das Logoentfernen, meldet die UI **Teilweise zurückgesetzt**. Wiederholen Sie das Entfernen.

## Erwartetes Ergebnis

Die gespeicherte Freigabeseite zeigt genehmigten Markennamen, optional Logo und Farbe. Empfänger-E-Mails behalten dosya.dev-Adresse und Betreffregeln. Nach Neuladen der Branding-Seite stehen gespeicherte Werte da. Eine festgelegte Kennung bleibt schreibgeschützt.

## Weitere Anleitungen

- [Freigabe-Branding anpassen](/sharing/custom-branding)
- [Freigabe-Branding vorab ansehen](/sharing/preview-branding)
