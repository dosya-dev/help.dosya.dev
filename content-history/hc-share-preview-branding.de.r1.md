---
{
  "articleId": "hc-share-preview-branding",
  "locale": "de",
  "revision": 1,
  "title": "Workspace-Branding für Freigaben in der Vorschau prüfen",
  "summary": "Vergleichen Sie Freigabeseiten für Desktop und Telefon, die gesperrte Empfängeransicht und die echte E-Mail-Vorlage, bevor Sie Workspace-Branding speichern.",
  "category": "sharing",
  "articleSlug": "preview-branding",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Anhand lokaler Vorschauimplementierung und Endpunkttests geprüft: apps/web/src/pages/settings/branding.tsx, apps/web/src/pages/settings/branding-share-preview.tsx, apps/web/src/pages/settings/branding.test.tsx, apps/api/src/pages/api/workspaces/[id]/branding/preview-email.ts, apps/api/src/pages/api/workspaces/[id]/branding/preview-email.unit.test.ts. Die veröffentlichte Produktionsvorschau nicht ausgeführt.",
  "related": [
    "hc-share-branding",
    "hc-create-link"
  ],
  "keywords": [
    "Branding-Vorschau",
    "Vorschau der Freigabeseite",
    "Workspace-Logo",
    "Dateifreigabe"
  ],
  "sourceRevision": 6,
  "sourceHash": "128a9fd3a27293b6555e39e98add0abcbb716ecde9a1aeca145c9a6a8cc1a626"
}
---
Die Branding-Vorschau zeigt die Empfängeransicht, ohne eine Freigabe zu erstellen, E-Mails zu senden oder den Zugriff zu ändern. Mitglieder mit **access_settings** können die lokale Ansicht **Freigabeseite** auch ohne Bearbeitungsrecht öffnen. Berechtigte Bearbeiter können ungespeicherte Änderungen ansehen und die serverseitige Ansicht **E-Mail** anfordern.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/preview-branding-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-branding-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-branding-workflow-map-2026-10-14.webp" alt="Branding-Vorschau mit Freigabeseite- und E-Mail-Tabs, Desktop- und Telefonbreite sowie Testzustand mit Passwortsperre." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie den Entwurf in jedem Tab und bei jeder Breite. Speichern Sie die Änderungen, bevor Sie sie mit einer in einem abgemeldeten Browser geöffneten Freigabe vergleichen. <a class="workflow-map-full" href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/preview-branding-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie im Web **Workspace-Einstellungen → Branding**. Zum Laden benötigen Sie Workspace-Mitgliedschaft und **access_settings**. **Ansehen** bleibt auch verfügbar, wenn `can_edit` false ist: bei ausgelaufenem Tarif, administrativer Sperre oder fehlendem **manage_branding**. Dann stehen gespeicherte Werte in schreibgeschützten Feldern.
2. Legen Sie bei Bearbeitungsrecht **Markenname** und die sechsstellige **Markenfarbe** fest, laden Sie bei Bedarf ein Logo hoch und setzen Sie die nötigen Schalter: **Branding für die Freigabeseite**, **E-Mails mit Branding** und **In dosya speichern ausblenden**. Ohne Bearbeitungsrecht sehen Sie den gespeicherten Formularstand. Ein leerer Name zeigt dosya-Standards, weil unvollständiges Branding für echte Empfänger nicht wirksam wäre.
3. Wählen Sie unter **Vorschau** die Aktion **Ansehen**. Der Dialog heißt **Empfängeransicht** und erklärt: **Beispieldatei und Beispielabsender. Ungespeicherte Änderungen werden dargestellt. Empfänger sehen sie erst nach dem Speichern.**
4. Wählen Sie **Freigabeseite** und wechseln Sie zwischen **Desktop** und **Telefon**. Die Telefonansicht entspricht 390 Pixeln. Prüfen Sie `Q4-report.pdf`, 2,4 MB, den PDF-Dateityp, den Absendernamen, **Download**, **Link kopieren** und, falls nicht ausgeblendet, **In dosya speichern**. Die Simulation verwendet in beiden App-Designs absichtlich die dunklen Darstellungsvorgaben der dosya-Empfängerseite. Nutzen Sie die Breitenwahl statt unterschiedliche helle und dunkle Freigabedesigns zu erwarten.
5. Aktivieren Sie **Passwortgeschützt**. Die gesperrte Vorschau muss **Datei mit Passwortsperre**, Passwortfeld, **Entsperren** und **Kein Konto nötig.** zeigen. Vor dem Entsperren bleiben Dateiname, Größe und Absender verborgen, erlaubte Markendetails sichtbar. Durch Deaktivieren wird die offene Vorschau angezeigt.
6. Wählen Sie **E-Mail**. Anders als die lokale Freigabeseite fordert dieser Tab die Vorschau vom Server an. Dafür benötigen Sie **access_settings**, **manage_branding**, eine bezahlte Branding-Berechtigung und einen Workspace ohne administrative Sperre. Ohne Tarifberechtigung folgt **Branding is available on paid plans.**, bei Sperre **Branding has been disabled for this workspace. Contact support.**, ohne Änderungsrecht **You do not have permission to change branding**. Die Anfrage wartet nach der letzten Entwurfsänderung 400 ms. Währenddessen steht **E-Mail-Vorschau wird erstellt …**, bei Renderfehler **Die E-Mail-Vorschau ließ sich nicht erstellen.**
7. Prüfen Sie E-Mail-Kopf, Logo und Workspace-Namen. Die Markenfarbe gilt nicht für E-Mails; die Vorschau bleibt schwarz-weiß. Die Absenderadresse bleibt `noreply@dosya.dev`. Die Vorschau versendet keine Beispielnachricht.
8. Schließen Sie die Vorschau und korrigieren Sie abgeschnittene Namen, kontrastarme Akzente oder ungeeignete Logos. Öffnen Sie erneut **Ansehen**. Wählen Sie bei gutem Ergebnis **Branding speichern**. Logo-Upload und -Entfernung sind bereits wirksam. Name, Farbe und Schalter müssen Sie speichern.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Workspace-Richtlinien neben der Branding-Vorschau zum Prüfen weiterhin konfigurierter Empfänger-Zugriffsregeln." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie Zugriffsregeln getrennt. Die visuelle Vorschau zeigt Gestaltung, keine Durchsetzung von Passwort, Empfängern, Gültigkeit oder Downloads. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Was die Vorschau nicht belegt

Die Freigabeseite bildet die Empfängeransicht lokal im Browser nach. Der Tab E-Mail wird vom Server gerendert und ist berechtigten Bearbeitern vorbehalten. Keine der Ansichten erzeugt Zugriffsereignisse, versendet E-Mails, ändert Branding-Einstellungen, prüft echte Linktoken oder bestätigt die Zustellung ins Postfach. Feste Beispieldaten zeigen auch nicht, wie ungewöhnlich lange echte Dateinamen passen.

## Nach Speichern prüfen

Erstellen oder nutzen Sie einen nicht vertraulichen aktiven Link. Öffnen Sie ihn abgemeldet und vergleichen Sie Workspace-Name, Logo, Akzent, Schaltflächen und Sperrzustand mit dem Entwurf. Für E-Mail-Branding senden Sie die Testfreigabe an eine eigene Adresse und prüfen Sie Kopf, Absendername und `noreply@dosya.dev`. Dieser echte Vergleich zeigt, ob gespeicherte Werte, Berechtigung und Empfängerzustellung übereinstimmen.

## Erwartetes Ergebnis

Beide Vorschautabs zeigen den aktuellen Entwurf ohne Inhaltsversand oder Workspace-Änderung. Nach **Branding speichern** nutzen erlaubte Empfängeransichten diesen Entwurf. Ihre Zugriffsprüfungen bleiben unabhängig.

## Weitere Anleitungen

- [Branding von Freigabeseiten anpassen](/sharing/custom-branding)
- [Freigabelink erstellen](/sharing/create-link)
- [Freigabelink-Analyse lesen](/sharing/analytics)
