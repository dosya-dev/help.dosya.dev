---
{
  "articleId": "hc-share-branding",
  "locale": "de",
  "revision": 1,
  "title": "Branding von Freigabeseiten anpassen",
  "summary": "Ergänzen Sie Workspace-Logo, Name, Farbe und feste Freigabekennung. Legen Sie genau fest, welche Markendetails Empfänger auf Freigabeseiten und in E-Mails sehen.",
  "category": "sharing",
  "articleSlug": "custom-branding",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Anhand lokaler Quellen für Branding-UI, Berechtigung, Freigabekennung, Logo, E-Mail-Vorlage und API-Tests geprüft: apps/web/src/pages/settings/branding.tsx, apps/api/src/pages/api/workspaces/[id]/branding.ts, apps/api/src/pages/api/workspaces/[id]/branding/logo.ts, apps/api/src/pages/api/workspaces/[id]/branding/handle.ts, apps/api/src/lib/branding/entitlement.ts, apps/api/src/lib/branding/handle.ts. Produktionsverhalten dieses Branding-Verfahrens nicht geprüft.",
  "related": [
    "hc-share-preview-branding",
    "hc-create-link"
  ],
  "keywords": [
    "Branding für Freigaben",
    "eigenes Logo",
    "Farben auf Freigabeseiten",
    "Dateifreigabe"
  ],
  "sourceRevision": 6,
  "sourceHash": "cfa46a0f94c190fa069b11993944087875e490c6c8179f1871b89131ae38b2f7"
}
---
Workspace-Branding ergänzt Name, Logo, Farbe und feste Freigabekennung auf Freigaben für Empfänger. Passwort, Gültigkeit, benannte Empfänger und Download-Regeln bestimmen weiter den Zugriff.

Branding ist ab dem bezahlten Tarif Starter verfügbar. Für Änderungen benötigen Sie **access_settings** und **manage_branding**. Eine benutzerdefinierte Rolle mit nur einer dieser Berechtigungen kann weder speichern noch hochladen. Nur der Inhaber darf die Workspace-Freigabekennung festlegen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/custom-branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/custom-branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/custom-branding-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/custom-branding-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/custom-branding-workflow-map-2026-10-14.webp" alt="Workspace-Branding einrichten: Logo hochladen, Name und Farbe setzen, Empfängeroptionen und feste Freigabekennung wählen, Vorschau öffnen und speichern." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Legen Sie zuerst die Gestaltung fest und wählen Sie, wo Empfänger sie sehen. Prüfen Sie die Vorschau und speichern Sie Text- und Schalteränderungen. <a class="workflow-map-full" href="/screenshots/custom-branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/custom-branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/custom-branding-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie im Web **Workspace-Einstellungen → Branding**. Leseberechtigte Mitglieder sehen gespeicherte Werte und **Sie können diese Einstellungen ansehen, aber Ihre Rolle erlaubt keine Änderungen.** Ein administrativ gesperrter Workspace zeigt dagegen **Branding ist für diesen Workspace deaktiviert. Ihre Werte stehen unten, lassen sich aber nicht ändern. Wenden Sie sich an den Support, um den Grund zu erfahren.**
2. Wählen Sie unter **Logo** die Aktion **Hochladen**. Nutzen Sie PNG, JPEG oder WebP bis 2 MiB. SVG meldet **SVG-Logos werden nicht akzeptiert. Exportieren Sie Ihr Logo als PNG-, JPEG- oder WebP-Bild.**, falscher Typ **Verwenden Sie ein PNG-, JPEG- oder WebP-Bild.**, eine leere Datei **That file is empty.** und Übergröße **Logos dürfen höchstens 2 MB groß sein.** Der Upload wird sofort wirksam und ersetzt die bisherige öffentliche Logo-ID; Sie müssen nicht auf Speichern warten.
3. Geben Sie **Markenname** ein. Erst ein gespeicherter Name macht Branding für Empfänger wirksam. Er darf höchstens 48 Zeichen und keine Zeilenumbrüche oder Steuerzeichen enthalten. Meldungen dazu: **Ein Markenname darf höchstens 48 Zeichen haben.** und **Ein Markenname darf keine Zeilenumbrüche oder Steuerzeichen enthalten.** Ohne gespeicherten Namen verwenden Freigaben und E-Mails weiterhin die dosya-Standards, auch wenn Farbe oder Logo festgelegt sind.
4. Setzen Sie **Markenfarbe** als sechsstelligen Hexwert mit `#`, etwa `#B4472E`. Das Feld meldet **Verwenden Sie eine sechsstellige Hex-Farbe, die mit # beginnt.** Die Akzentfarbe gilt auf der Freigabeseite. E-Mails mit Branding bleiben schwarz-weiß.
5. Unter **Freigabeseite und Freigabelinks** aktiviert **Branding für die Freigabeseite** Name, Logo, Akzent und die festgelegte Kennung. **In dosya speichern ausblenden** entfernt die Empfängeraktion nur bei aktivem Freigabeseiten-Branding. **Download** und **Copy link** bleiben sichtbar.
6. Aktivieren Sie unter **E-Mail** die Option **E-Mails mit Branding** für Namen und Logo in Zustellmails. Der sichtbare Absendername ändert sich; gesendet wird weiterhin von `noreply@dosya.dev`. Der Betreff entsteht aus Absender und Inhalt, etwa **Firat shared a file with you: Q4-report.pdf**. Branding ersetzt diese Betreffregel nicht.
7. Hat der Workspace noch keine Kennung, geben Sie unter **Freigabekennung** 3–30 ASCII-Kleinbuchstaben, Ziffern oder einzelne Bindestriche ein. Anfang und Ende müssen Buchstabe oder Ziffer sein. Doppelte Bindestriche und reservierte Wörter sind unzulässig. Nach 400 ms wird geprüft. Es erscheint zuerst **Prüfung läuft…**, bei Verfügbarkeit **Diese Kennung ist verfügbar.**
8. Wählen Sie **Kennung festlegen**, prüfen Sie **Diese Kennung festlegen?** und wählen Sie **Endgültig festlegen**. Nur der Inhaber darf das. Die Kennung lässt sich über die Benutzeroberfläche nicht ändern und bleibt auch dann reserviert, wenn Branding oder der Workspace später deaktiviert werden. Wenden Sie sich an den Support, wenn Sie sie ändern müssen. Mögliche Ablehnungen: **Only the workspace owner can claim a share handle.**, **That handle is taken. Pick another.** und **This workspace already has a share handle. Contact support to change it.**
9. Prüfen Sie den Entwurf mit **Vorschau → Ansehen** und wählen Sie **Branding speichern**. Erfolg meldet **Gespeichert — Ihr Branding wurde aktualisiert.**. Kann die Anfrage nicht abschließen, folgt **Nicht gespeichert.** mit API-Grund oder **Der Server war nicht erreichbar. Versuchen Sie es erneut.**

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Workspace-Sicherheitsreferenz zur Prüfung, dass Freigaben mit Branding den aktiven Zugriffsregeln weiter folgen." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Branding ersetzt weder Workspace-Berechtigungen noch die Linkprüfungen, die den Empfängerzugriff regeln. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Gespeichertes Branding prüfen

Öffnen Sie eine nicht vertrauliche URL im abgemeldeten Browser. Prüfen Sie Namen, optionales Logo und lesbare Bedienelemente mit der Akzentfarbe. Bei aktivem Freigabeseiten-Branding muss `@handle` in der URL stehen. Gesperrte Links müssen weiter Passwort oder Einmalcode verlangen.

Ein ausgelaufener bezahlter Tarif unterdrückt Branding, behält aber die gespeicherten Werte. Ein Tarif mit entsprechender Berechtigung stellt es ohne erneuten Upload wieder her. Eine administrative Sperre unterdrückt Branding ebenfalls und verhindert Änderungen.

## Branding entfernen oder zurücksetzen

**Entfernen** unter Logo wirkt sofort. **Auf dosya zurücksetzen → Zurücksetzen** leert Name, Farbe und Logo. Die drei Branding-Schalter und feste Kennung bleiben gleich. Es gibt kein Rückgängigmachen. Tragen Sie nach versehentlichem Reset Namen neu ein und laden Sie ein Logo hoch. Erfolg meldet **Zurückgesetzt — Ihr Markenname, Ihre Farbe und Ihr Logo wurden entfernt.**. Scheitert Objektlöschung nach geleerten Textfeldern, folgt **Teilweise zurückgesetzt — Ihr Markenname und Ihre Farbe wurden entfernt, das Logo ließ sich jedoch nicht entfernen.**

## Erwartetes Ergebnis

Neue und bestehende aktive URLs zeigen das gespeicherte Branding, solange der Workspace dafür berechtigt und Branding aktiviert ist. Zugriffsregeln, Dateibytes und bereits heruntergeladene Kopien bleiben unverändert.

## Weitere Anleitungen

- [Workspace-Branding als Vorschau prüfen](/sharing/preview-branding)
- [Freigabelink erstellen](/sharing/create-link)
- [Vertrauliche Zustellung prüfen](/sharing/audit-delivery)
