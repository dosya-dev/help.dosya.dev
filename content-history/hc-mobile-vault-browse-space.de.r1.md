---
{
  "articleId": "hc-mobile-vault-browse-space",
  "locale": "de",
  "revision": 1,
  "title": "Vault-Bereich auf dem Mobilgerät durchsuchen",
  "summary": "Finden Sie eigene und freigegebene Vault-Bereiche. Öffnen Sie verschlüsselte Ordner sicher und beheben Sie Fehler beim Laden von Namen, Bereichsschlüssel-Freigaben oder Ordnerlisten.",
  "category": "files",
  "articleSlug": "mobile-vault-browse-space",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/mobile/app/(tabs)/vault/index.tsx, apps/mobile/app/(tabs)/vault/space/[id]/[folderId].tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/engine.ts und apps/api/src/pages/api/e2ee/my-workspaces.ts geprüft. Das Produktivverhalten wurde bei dieser Dokumentationsänderung nicht getestet.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "Vault-Bereich mobil durchsuchen",
    "Vault in der mobilen App",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "8ac93b5911a3566e7c7f584589938bf7e18f8661d0da991f2214faa7f784945b"
}
---
Ein Vault-Bereich ist ein Ende-zu-Ende-verschlüsselter Dateibaum. Die Erkennung liefert Bereichs-IDs des aufrufenden Kontos sowie unverschlüsselte Anzeigemetadaten `globalWorkspaceId` und `createdByMe`. Ordner- und Dateinamen, Größen, Manifeste und Inhalte bleiben verschlüsselte Datensätze, die das Telefon lokal öffnet.

<figure class="help-screenshot"><a href="/screenshots/mobile-vault-browse-space-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-vault-browse-space-help-workflow-2026-10-14.webp" alt="Mobile Vault-Ansicht mit My Spaces und Shared with me vor dem Öffnen eines Bereichs." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Wählen Sie den Bereich in dem Abschnitt, der beschreibt, wie Ihr Konto Zugriff erhielt. <a href="/screenshots/mobile-vault-browse-space-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Melden Sie sich an, wählen Sie in der Kopfzeile den gewünschten Workspace und entsperren Sie **Vault** auf diesem Telefon.
- Ihr Konto muss aktuelles Bereichsmitglied sein und eine gültige verschlüsselte Bereichsschlüssel-Freigabe besitzen. Diese Mitgliedschaft ist von Rollen für gewöhnliche Workspace-Dateien getrennt.
- **Meine Bereiche** nutzt die unverschlüsselten Felder `createdByMe` und `globalWorkspaceId`, um eigene Bereiche des gewählten Speicher-Workspace sowie ältere oder vorübergehend unzugeordnete Bereiche zu zeigen. **Für mich freigegeben** enthält erkannte Einträge, deren zugeordneter Ersteller ein anderes Konto ist.
- Speicher-Workspace und Tarif bestimmen, wo Bereichsdaten angerechnet werden. Das Durchsuchen vorhandener verschlüsselter Einträge verbraucht keinen zusätzlichen Speicher.

## Schritte

1. Öffnen Sie **Vault** und warten Sie auf die Bereichserkennung. Neue Namen können zunächst als **Bereich** oder **Geteilter Bereich** mit sechs ID-Zeichen erscheinen, während das Telefon den verschlüsselten Namen auflöst.
2. Wählen Sie unter **Meine Bereiche** oder **Für mich freigegeben** den Bereich. Vor dem Wechsel zum Stammordner öffnet die App dessen Bereichsschlüssel-Freigabe.
3. Prüfen Sie oben den Bereichsnamen. Ordner stehen vor Dateien; innerhalb jeder Art werden Namen alphabetisch ohne Beachtung der Groß-/Kleinschreibung sortiert.
4. Öffnen Sie eine benannte **Ordnerzeile**. Beim Zurückkehren zum übergeordneten Ordner werden alte Zeilen vor dem Laden geleert, damit veraltete Einträge nicht mit der falschen Ordner-ID geöffnet werden.
5. Über die Mehr-Aktion der Zeile erreichen Sie **Auf Gerät speichern** für Dateien oder **Löschen** für Einträge. **+** bietet **Fotos oder Videos hochladen**, **Datei hochladen** und **Neuer Ordner**.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Vault-Übersicht zum Öffnen eines verschlüsselten Bereichs und seines Stammordners." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die Übersicht ist der sichere Rückkehrpunkt, wenn Bereichswechsel oder Neuladen der Liste scheitern. <a href="/screenshots/vault-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der gewählte Ordner zeigt entschlüsselte Einträge, ohne Namen oder Inhalte an den dosya-Dienst offenzulegen. Das Öffnen von Ordnern ist ein reiner Lesevorgang. Speichern erzeugt eine externe Klartextkopie. **Löschen** ist eine separate bestätigte, nicht rückgängig zu machende Vault-Aktion.

## Fehlerbehebung

**Sie sehen „Bereiche ließen sich nicht prüfen.“** Die Bereichserkennung scheiterte. Lassen Sie Vault entsperrt, stellen Sie die Verbindung wieder her und öffnen Sie den Vault-Tab erneut zur Wiederholung.

**Sie sehen „Der Bereich ließ sich nicht öffnen.“** Die Freigabe kann fehlen, veraltet, widerrufen oder für diese Identität unlesbar sein. Kehren Sie zu **Vault** zurück und erneuern Sie die Kontositzung. Lassen Sie bei geteilten Bereichen die Mitgliedschaft von einem aktuellen Mitglied prüfen.

**Sie sehen „Der Ordner ließ sich nicht laden.“** Der Bereich ist offen, sein verschlüsselter Ordnerindex aber nicht. Versuchen Sie es bei stabiler Verbindung erneut. Erstellen Sie zur Wiederherstellung keinen gleichnamigen Ersatzordner: Dies wäre ein anderer verschlüsselter Ordner.

**Der Bereich fehlt unter Meine Bereiche.** Prüfen Sie den aktiven Speicher-Workspace. Geteilte Bereiche bleiben unter **Für mich freigegeben**. Eigene Bereiche eines anderen Workspace werden aus der aktuellen Liste **Meine Bereiche** bewusst ausgefiltert.

**Die Sperransicht ersetzt die Ordnerliste.** Fünf Minuten im Hintergrund, **Sperren**, Abmelden oder Kontowechsel haben die Sitzung beendet. Entsperren Sie Vault direkt dort. Die Ansicht öffnet den Bereich erneut und lädt den aktuellen Ordner neu.

## Weitere Anleitungen

- [Vault einrichten](/files/vault-setup)
- [Vault-Mitglieder verwalten](/files/vault-member-access)
