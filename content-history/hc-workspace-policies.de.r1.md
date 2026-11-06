---
{
  "articleId": "hc-workspace-policies",
  "locale": "de",
  "revision": 1,
  "title": "Workspace-Obergrenzen und Freigaberichtlinien festlegen",
  "summary": "Legen Sie Upload-, Speicher-, Freigabe- und Zugriffsregeln für einen Workspace fest. Prüfen Sie, wie sie mit Tarif- und Rollengrenzen zusammenwirken.",
  "category": "workspaces",
  "articleSlug": "policies",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelle Einstellungen für Obergrenzen und Sicherheit am 2026-10-12 anhand lokaler aktueller Web-App und API geprüft. Screenshots zeigen isolierte Beispielwerte. Clientübergreifende Durchsetzung anhand aktueller serverseitiger Prüfungen und Tests geprüft.",
  "related": [
    "hc-workspace-roles",
    "hc-storage-usage",
    "hc-password-link"
  ],
  "keywords": [
    "Workspace-Richtlinien",
    "Upload-Obergrenze",
    "Speicherobergrenze",
    "Freigaberichtlinie",
    "Passwort verlangen",
    "Freigabelinks deaktivieren",
    "erlaubte Domain"
  ],
  "sourceRevision": 1,
  "sourceHash": "8e3cbdffe1f4d20212e1230921ec1c206ef5710d8c681067f746f78c97d9fc01"
}
---
Mit Workspace-Richtlinien können befugte Admins engere Grenzen als der Kontotarif setzen. Nutzen Sie **Obergrenzen** für Dateigröße, Speicher und Uploads sowie **Sicherheit** für Freigaben, Sitzungen und Zugriffslisten.

## Vor dem Start

- Wählen Sie den gewünschten Workspace und öffnen Sie **Einstellungen**.
- Sie brauchen die zum Feld gehörende Berechtigung. Meist erfordert Sicherheit **Einstellungen verwalten**; Obergrenzen haben eigene Berechtigungen.
- Notieren Sie die bisherigen Werte.
- Testen Sie Einschränkungen mit einer unkritischen Datei und einem zweiten Testmitglied, bevor Sie sich im Team darauf verlassen.
- Eine Workspace-Richtlinie kann Kontingente senken. Sie schafft weder Speicher noch Funktionen über den Kontotarif hinaus.

## Obergrenzen festlegen

1. Öffnen Sie **Einstellungen → Obergrenzen**.
2. Legen Sie unter **Maximale Upload-Dateigröße** die größte zulässige Einzeldatei fest.
3. Setzen Sie **Speicher pro Mitglied**, wenn ein Mitglied nicht die gesamte Workspace-Zuweisung nutzen soll. Lassen Sie das Feld ohne Mitgliedsgrenze leer.
4. Setzen Sie **Gesamte Workspace-Speicherobergrenze** höchstens auf die verfügbare Workspace-Zuweisung.
5. Regeln Sie mit **Max. Anzahl gleichzeitiger Uploads** die Parallelität der Übertragungen pro Mitglied.
6. Nutzen Sie **Erlaubte Dateitypen** als kommagetrennte Positivliste oder **Gesperrte Dateitypen** zum Sperren einzelner Erweiterungen. Vermeiden Sie widersprüchliche Listen.
7. Speichern Sie jede geänderte Zeile und warten Sie auf ihre Bestätigung.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-hard-limits-2026-10-12.webp"><img src="/screenshots/workspace-policy-hard-limits-2026-10-12.webp" alt="dosya-Workspace-Einstellungen mit maximaler Dateigröße, Speicher pro Mitglied, Gesamtspeicher, gleichzeitigen Uploads und Dateitypregeln." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Obergrenzen begrenzen Uploads und Speicher je Workspace. Prüfen Sie die Einheiten und speichern Sie jede Zeile. <a href="/screenshots/workspace-policy-hard-limits-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Freigabe- und Zugriffsregeln festlegen

1. Öffnen Sie **Einstellungen → Sicherheit**.
2. Aktivieren Sie **Öffentliche Freigabelinks deaktivieren**, um neue Freigabelinks zu verhindern.
3. Aktivieren Sie **Passwort für Freigabelinks verlangen**, wenn jeder neue Link ein Passwort braucht.
4. Begrenzen Sie die Gültigkeit mit **Max. Gültigkeit von Freigabelinks**. **Standardgültigkeit von Freigabelinks** wählt nur einen Wert vor, den befugte Ersteller innerhalb der Obergrenze ändern dürfen.
5. Setzen Sie bei Bedarf **Automatische Abmeldung nach** und **Downloads pro Stunde**.
6. Pflegen Sie IP-, Länder- und erlaubte E-Mail-Domain-Listen sorgfältig. Eine falsche Positivliste kann berechtigte Mitglieder aussperren.
7. Speichern Sie. Testen Sie mit einem Mitglied ohne Inhaberschaft je eine erlaubte und bewusst verweigerte Aktion.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="dosya-Workspace-Sicherheitseinstellungen: öffentliche Links deaktivieren, Freigabepasswörter verlangen und Upload-Herkunft erfassen." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Sicherheitsrichtlinien regeln Linkerstellung und weiteren Zugriff. Die maximale Gültigkeit ist eine Obergrenze. Die Standardgültigkeit ist nur die Vorauswahl. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Gespeicherte Werte bleiben nach Neuladen sichtbar. Neue Aktionen über einer Obergrenze oder entgegen einer Regel werden mit Begründung abgelehnt. Für bestehende Mitglieder gelten Rolle, Ordnerumfang, Workspace-Richtlinien und Kontotarif gemeinsam.

## Grenzen und Zusammenspiel

- Für Uploads gilt die kleinste zutreffende Tarif-, Workspace-, Rollen-, Zugangsdaten- und Anfragegrenze.
- Deaktivierte Freigabelinks verhindern neue Links. Verwalten Sie bestehende gesondert.
- Die Passwortpflicht gilt bei Linkerstellung. Sie macht normalen Speicher nicht zur Vault-Verschlüsselung.
- Erlaubte E-Mail-Domains betreffen den Beitritt. Sie ändern keine Adressen vorhandener Mitglieder.
- VPNs, Proxys und Firmengateways können IP- und Länderregeln beeinflussen.
- Bei API-Einstellungen ohne aktuelle UI ist keine Durchsetzung anzunehmen.

## Fehlerbehebung

**Ein Mitglied sieht eine kleinere Grenze als im Tarif beworben.** Vergleichen Sie Tarifkontingent, Workspace-Obergrenzen, Rollenbedingungen und konkrete Upload- oder Dateianfragegrenze. Die kleinste gilt.

**Freigaben lassen sich nicht erstellen.** Prüfen Sie **Öffentliche Freigabelinks deaktivieren**, Rolle und Ordnerumfang des Mitglieds.

**Die gewünschte Linkgültigkeit ist nicht möglich.** Das Workspace-Maximum kürzt längere Werte. Wählen Sie eine kürzere Dauer oder lassen Sie einen befugten Admin die Obergrenze prüfen.

**Eine berechtigte Person kann nicht beitreten.** Prüfen Sie erlaubte E-Mail-Domains und Mitgliedergrenze. Erweitern Sie dafür keine anderen Rollenberechtigungen.

**Eine Richtlinie hat das Testkonto ausgesperrt.** Setzen Sie sie aus einer Inhaber- oder befugten Adminsitzung zurück. Sichern Sie genaue Meldung und Feldnamen für privaten Support.

## Weitere Anleitungen

- [Integrierte und benutzerdefinierte Workspace-Rollen wählen](/workspaces/roles)
- [Speichernutzung und abgelehnte Kontingentprüfungen verstehen](/uploading/storage-usage)
- [Freigabelink mit Passwort schützen](/sharing/password-link)
