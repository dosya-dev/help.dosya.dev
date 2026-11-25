---
{
  "articleId": "hc-storage-usage",
  "locale": "de",
  "revision": 3,
  "title": "Speichernutzung und Ablehnungen aufgrund von Speicherlimits verstehen",
  "summary": "Prüfen Sie den Gesamtspeicher des aktiven Workspaces samt Versionen und Papierkorb. Wählen Sie dann eine sichere Bereinigung oder Kapazitätserweiterung.",
  "category": "uploading",
  "articleSlug": "storage-usage",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-14 anhand von apps/web/src/pages/dashboard.tsx, apps/web/src/components/layout/dashboard-sidebar.tsx, apps/web/src/pages/settings.tsx, apps/api/src/lib/quota.ts, apps/api/src/pages/api/workspaces/[id]/upload-limits.ts, apps/api/src/pages/api/internal/files/purge-trash.ts, apps/api/src/pages/api/internal/files/trim-versions.ts, apps/api/src/lib/plans.ts und zugehörigen Quoten- und Aufbewahrungstests geprüft. Screenshots nutzen isolierte fiktive Testdaten mit 5 GB. Keine produktiven Abrechnungsdaten abgerufen.",
  "related": [
    "hc-free-plan",
    "hc-large-upload",
    "hc-upload-files",
    "hc-version-history",
    "hc-restore-deleted"
  ],
  "keywords": [
    "Speicher voll",
    "Speichernutzung",
    "Kontingent überschritten",
    "Papierkorbspeicher",
    "Versionsspeicher",
    "Workspace-Grenze",
    "Speichergrenze pro Mitglied",
    "freier Speicher"
  ],
  "sourceRevision": 2,
  "sourceHash": "a5b149847355f531a3c404ec83c92ba1f80b5bd1c23514cba5fa01dcf7bb2523"
}
---
Die Speicheranzeige gilt für den aktiven Workspace. Das Kontingent seines Inhabers ist aber ein gemeinsamer Pool aller Workspaces in dessen Inhaberschaft. Neue Daten nimmt der Server nur bei genügend Speicher im Kontopool und im aktiven Workspace an. **Speicher pro Mitglied** kann die Nutzung zusätzlich begrenzen.

Jede aufbewahrte Dateiversion zählt mit voller gespeicherter Größe. Auch Elemente unter **Gelöscht** belegen für die Wiederherstellung weiterhin Speicher. Automatische Papierkorbaufbewahrung: **7 Tage** bei Inhabern mit effektivem Free-Tarif, **30 Tage** bei bezahltem Tarif. Manuelles **Endgültig löschen** beendet die Wiederherstellbarkeit früher.

## Bevor Sie beginnen

- Prüfen Sie den aktiven Workspace-Namen. Ein Wechsel ändert die betrachteten Werte in Seitenleiste und Übersicht.
- Behalten Sie Kopien noch benötigter Daten. Endgültige Löschung und abgelaufene Aufbewahrung lassen sich über die Wiederherstellung nicht rückgängig machen.
- Notieren Sie vor dem Leeren der Zeile den genauen Upload-Fehler.
- Prüfen Sie unter **Abrechnung** Tarif, Zusatzkontingente und Freigaben. Im Quelltext ist der Free-Ersatzwert **5 GB**. Live-Katalog und kontospezifische Kontingente bestimmen Ihre Anzeige.
- Fragen Sie den Inhaber oder einen Admin nach **Obergrenzen**, wenn Sie keine Workspace-Einstellungen sehen können.

## Schritte: Aktiven Workspace prüfen

1. Lesen Sie **Speicher** unten in der Seitenleiste. Die Anzeige zeigt Nutzung und wirksame Gesamtkapazität des aktiven Workspaces.
2. Suchen Sie unter **Übersicht** nach **Belegter Speicher** und **Speicheraufteilung**.
3. Notieren Sie ausdrücklich genannte Werte **in trash**. Gelöschte Elemente sind wiederherstellbar, weil sie weiter Speicher belegen.
4. Vergleichen Sie Kategoriebalken und Gesamtwert. Die Balken gruppieren aktuelle und Papierkorbdaten nach Typ. Ältere aufbewahrte Versionen können den Gesamtwert über den anhand aktueller Dateinamen geschätzten Wert erhöhen.
5. Prüfen Sie bei Team-Workspaces **Team-Nutzung** und Regeln zum Speicher pro Mitglied. Nicht nur Ihre sichtbaren Dateien können den Pool nutzen.

<figure class="help-screenshot">
  <a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="dosya-Dashboard im fiktiven Workspace Storage review: 5 GB belegt, 1 GB im Papierkorb und Balken zur Kategorieaufteilung." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Dieses kontrollierte Beispiel ist mit 5 GB voll und nennt ausdrücklich 1 GB im Papierkorb. Die aufbewahrte ältere Archivversion erklärt die Nutzung über die zwei aktuellen Dateien hinaus. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Grenze hinter der Upload-Ablehnung bestimmen

1. Lesen Sie die ganze Fehlermeldung der Upload-Zeile unter **Uploads → Upload-Warteschlange**.
2. Bei ausgeschöpfter Tarifkapazität **across all your workspaces** prüfen Sie alle eigenen Workspaces. Ein fast leerer aktiver Workspace kann durch Nutzung an anderer Stelle kontoweit blockiert sein.
3. Nennt die Meldung **this workspace** und eine Speichergrenze, bitten Sie den Inhaber oder einen Admin um Prüfung von **Einstellungen → Obergrenzen → Gesamte Workspace-Speicherobergrenze**.
4. Bei einer Mitgliedergrenze prüfen Sie **Speicher pro Mitglied** und wer die aufbewahrten Daten hochgeladen hat.
5. Bei maximaler Dateigröße oder gesperrtem Typ hilft Speicherbereinigung nicht. Beachten Sie stattdessen die genannte Regel.
6. Wiederholen Sie nach Anpassung der zutreffenden Grenze einmal den Upload aus der Fehlerzeile, solange das Original verfügbar ist.

<figure class="help-screenshot">
  <a href="/screenshots/storage-quota-error-2026-10-12.webp"><img src="/screenshots/storage-quota-error-2026-10-12.webp" alt="dosya-Upload-Warteschlange mit genauer kontoweiter Speicherablehnung für fiktives new-export-ZIP im vollen 5 GB-Konto." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Der Fehler nennt die kontoweite Grenze: <strong>5 GB of 5 GB across all your workspaces</strong>. Lesen Sie die aktuelle Meldung. Vorgeschlagener Tarif und Werte können sich ändern. <a href="/screenshots/storage-quota-error-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Speicher sicher freigeben

1. **Aktuelle Dateien prüfen.** Laden Sie gemäß Aufbewahrungsrichtlinie benötigte Daten herunter oder sichern Sie sie anders.
2. **Versionsverlauf prüfen.** Wählen Sie im Dateimenü **Versionsverlauf**. Standardmäßig bleiben höchstens **10 Versionen pro Datei**, sofern keine andere positive Obergrenze oder unbegrenzte Aufbewahrung eingestellt ist. Versionen im Free-Tarif älter als **7 Tage** kommen zusätzlich für Bereinigung infrage. Die neueste Version bleibt immer erhalten.
3. **Gelöscht prüfen.** Öffnen Sie **Dateien → Gelöscht**. Normales Löschen verschob diese Elemente in den Papierkorb und gab den belegten Speicher nicht frei.
4. **Versehentlich Gelöschtes vor der Bereinigung wiederherstellen.** Die Wiederherstellung benötigt kein zusätzliches Kontingent, weil Papierkorbdaten weiter zählen.
5. **Nur geprüfte Elemente endgültig löschen.** Nutzen Sie für gewählte Papierkorbeinträge **Endgültig löschen**, wenn sofortige Entfernung gewünscht ist. Die Bereinigung entfernt gespeicherte Versionen und gibt deren gemessene Bytes frei. dosya kann dies nicht rückgängig machen.
6. Laden Sie die Workspace-Werte nach Abschluss neu. Müssen Daten bleiben, erweitern Sie die Kapazität oder bitten Sie den Inhaber um Änderung einer engeren Workspace-Zuteilung, statt zu löschen.

<figure class="help-screenshot">
  <a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="dosya-Dialog Version history mit aufbewahrten Versionen einer Beispieldatei samt Nummern, Größen und Aktionen." width="400" height="560" loading="lazy" decoding="async" /></a>
  <figcaption>Prüfen Sie aufbewahrte Versionen vor der Bereinigung. Die neueste Datei und alle gemäß Richtlinie aufbewahrten älteren Versionen belegen Speicher. <a href="/screenshots/file-versions-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Sie können aktuelle Workspace-Dateien, aufbewahrte Versionen und Papierkorb mit dem Speicherwert abgleichen. Dann erkennen Sie, ob Kontokapazität, Workspace-Grenze, Mitgliedergrenze oder eine andere Dateiregel den Upload blockiert.

Nach erfolgreicher endgültiger Bereinigung oder Kapazitätsänderung wächst die relevante Reserve und zulässige Uploads können starten. Normale Downloads bleiben eventuell möglich, weil Lesen vorhandener Dateien keine gespeicherten Bytes hinzufügt.

## Einschränkungen und Speicherberechnung

- Das Tarifkontingent des Inhabers gilt kontoweit für dessen Workspaces. Eine ausdrückliche Workspace-Grenze schränkt die Nutzung zusätzlich ein. Sie schafft keinen zusätzlichen Tarifspeicher und reserviert keine Bytes gegenüber anderen Workspaces.
- Jede aufbewahrte Version zählt. Neue Versionen addieren ihre gesamte Größe, nicht nur die Differenz zur vorigen.
- Im Papierkorb liegende Dateien und Ordner zählen bis zur endgültigen Bereinigung. Ihre Wiederherstellung braucht so keine inzwischen anderweitig genutzte Kapazität.
- Die geplante Aufbewahrungsbereinigung entfernt Versionen im Free-Tarif, die älter als 7 Tage sind, und behält immer die neueste Version. Papierkorbeinträge kommen nach 7 Tagen auf Free oder 30 Tagen bei bezahlten Tarifen infrage. Der tägliche Auftrag garantiert keine minutengenaue Löschung.
- Workspace-Speicherhinweise und Quotenzeilen können bis zu **60 Sekunden** gecacht sein. Laden Sie nach abgeschlossener Bereinigung neu und lösen Sie währenddessen keine doppelten Bereinigungen aus.
- Vorschau-Caches und Übertragungsfragmente sind technische Details. Nutzen Sie den im Produkt angezeigten Speicherwert und den genauen Ablehnungstext statt einer bloßen Schätzung anhand von Dateinamen.
- Speicherkapazität ist von täglichen Übertragungs- oder Anfragekontingenten getrennt. Free-Protokoll- und Freigabelink-Grenzen können Übertragungen ohne vollen Speicher pausieren.

## Fehlerbehebung

**Der Gesamtwert in der Übersicht ist größer als meine aktuellen Dateien.** Prüfen Sie aufbewahrte Versionen, Gelöscht, andere Teammitglieder und Dateikategorien. Versionen und Papierkorb können erklären, warum Daten Speicher belegen, obwohl sie in der aktiven Dateiliste nicht sichtbar sind.

**Gelöschte Dateien senken die Speichernutzung nicht.** Normales **Löschen** verschiebt die Dateien nach Gelöscht. Dort zählen sie weiter. Nutzen Sie **Endgültig löschen** erst nach Prüfung und warten Sie die Quoten-Cache-Zeit ab, bevor Sie einen veralteten Zähler annehmen.

**Der aktive Workspace ist leer, aber der Fehler nennt alle Workspaces.** Der Inhabertarif gilt gemeinsam für alle eigenen Workspaces. Öffnen Sie diese nacheinander und prüfen Sie Speicher, Versionen und Papierkorb.

**Downloads gehen, Uploads nicht.** Downloads lesen vorhandene Objekte. Uploads brauchen neue Kapazität und müssen die Workspace-Richtlinienprüfungen bestehen. Lesen Sie die begrenzende Bedingung im Upload-Fehler.

**Die Datei ist kleiner als der angezeigte freie Speicher, wird aber abgelehnt.** Prüfen Sie die kontoweite Reserve, die Workspace-Gesamtgrenze, den Mitgliederspeicher, die maximale Dateigröße und die Dateitypregeln. Die kleinste geltende Reserve zählt.

**Nach endgültiger Löschung stimmt der Wert noch nicht.** Laden Sie nach Abschluss einmal neu und prüfen Sie den aktiven Workspace. Notieren Sie Zeitpunkt, Workspace, gelöschte Elemente und aktuelle Werte. [Kontaktieren Sie den Support](/troubleshooting/contact-support), ohne private Dateiinhalte zu senden.

**Die Ablehnung nennt eine Workspace-Grenze.** Der genaue Text lautet `This workspace has a N GB storage limit and this doesn't fit.` Inhaber oder Mitglieder mit der Rollenberechtigung **Gesamte Speicherobergrenze ändern** können den Wert nur innerhalb des noch nicht zugeteilten Inhaberkontingents anheben.

**Die Meldung nennt alle Ihre Workspaces.** Das bezeichnet den Pool des Inhaberkontos. Das Löschen im aktiven Workspace hilft. Daten in anderen eigenen Workspaces nutzen jedoch samt Versionen und Inhalten unter Gelöscht dasselbe Kontingent.

## Häufige Fragen

### Zählen alte Versionen zum Speicher?

Ja. Jede aufbewahrte Version zählt mit voller gespeicherter Größe bis zur Versionsbereinigung oder endgültigen Dateilöschung.

### Zählen gelöschte Dateien zum Speicher?

Ja, solange sie unter Gelöscht liegen. Ihre Bytes werden bei endgültiger Bereinigung frei, durch eine berechtigte Aktion oder den geltenden Aufbewahrungsprozess.

### Warum kann ich herunterladen, aber nicht mehr hochladen?

Herunterladen liest gespeicherte Daten. Hochladen fügt Bytes hinzu und wird bei Überschreitung von Konto-, Workspace-, Mitglieder- oder Dateiregeln abgelehnt.

### Braucht die Wiederherstellung gelöschter Dateien freien Speicher?

Nein. Die Wiederherstellung benötigt keine zusätzliche Speicherreservierung, weil die Datei im Papierkorb weiterhin zum belegten Speicher gezählt wurde.

### Wann zählen gelöschte Daten nicht mehr?

Sobald eine berechtigte endgültige Bereinigung die gemessene Nutzung ändert oder die geplante Aufbewahrungsbereinigung ein zulässiges Element löscht. Das bloße Verschieben einer Datei nach Gelöscht senkt den Wert nicht.

## Verwandte Anleitungen

- [Free-Tarifkontingente verstehen](/account/free-plan-allowances)
- [Große Dateien bei verfügbarem Speicher hochladen](/uploading/large-files)
- [Dateien und Ordner hochladen](/uploading/files-and-folders)
- [Versionsverlauf nutzen](/files/version-history)
- [Gelöschte Dateien oder Ordner wiederherstellen](/files/restore-deleted)
