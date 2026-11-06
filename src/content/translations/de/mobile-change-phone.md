---
{
  "articleId": "hc-mobile-change-phone",
  "locale": "de",
  "revision": 1,
  "title": "Telefon wechseln, ohne Cloud-Kopien zu verlieren",
  "summary": "Prüfen Sie abgeschlossene Uploads des alten Telefons, widerrufen Sie seine Sitzung, melden Sie sich am Ersatzgerät an und richten Sie lokale Sicherungseinstellungen ohne Duplikate neu ein.",
  "category": "account",
  "articleSlug": "mobile-change-phone",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand der Quellen apps/mobile/app/(tabs)/backup.tsx, apps/mobile/app/backup-settings.tsx, apps/mobile/src/backup/settings.ts, apps/mobile/src/backup/ledger.ts, apps/mobile/src/backup/orchestrator.ts, apps/mobile/app/sessions.tsx, apps/mobile/src/auth/purge.ts und der Sitzungs-API geprüft. Kein echter Telefonumzug und kein produktiver Workspace getestet.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-sessions",
    "hc-review-duplicates"
  ],
  "keywords": [
    "Telefonwechsel mit Cloud-Sicherung",
    "Dosya auf neues iPhone übertragen",
    "Android-Fotosicherung umziehen",
    "Cloud-Fotos behalten",
    "Sitzung des alten Telefons widerrufen"
  ],
  "sourceRevision": 6,
  "sourceHash": "8fde6408d82a3226a1ba65ac73408e7861daa5094167ea64429349c1ae5373aa"
}
---
Dateien, die einen Dosya-Workspace erreicht haben, gehören zum Konto, nicht zum hochladenden Telefon. Nach der Anmeldung kann das Ersatzgerät diese Cloud-Kopien öffnen. Upload-Warteschlange, Sicherungsregister, Berechtigungen, gewählte Ordner und Sicherungsschalter des alten Geräts sind lokal. Sie belegen nicht, dass jeder Eintrag den Server erreicht hat.

Prüfen Sie alles vor dem Löschen oder der Inzahlunggabe des alten Telefons. Das Löschen eines lokalen Originals ohne Status **Gesichert** kann unumkehrbar sein, wenn keine weitere Kopie existiert.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-change-phone-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-change-phone-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" alt="Telefonwechsel mit Sicherungsabschluss, Cloud-Prüfung, Einrichtung des neuen Geräts und Widerruf der alten Sitzung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie zuerst die entfernten Kopien und richten Sie die neue Mediathek bewusst ein. Widerrufen Sie das alte Telefon erst, wenn das Ersatzgerät funktioniert. <a class="workflow-map-full" href="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-change-phone-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

- Lassen Sie beide Telefone eingeschaltet und verbunden, bis Sie die wichtigen Cloud-Dateien in einem anderen angemeldeten Client geprüft haben.
- Öffnen Sie am alten Telefon **Sicherung**. Beheben Sie im Sicherungsstatus gezeigte Pausen wegen Speicher, Netzwerk, Berechtigung oder Mitgliedschaft.
- Lassen Sie beim Prüfen **Originale nach der Sicherung löschen** deaktiviert, sofern Sie die Löschbestätigung des Betriebssystems nicht bereits verstehen und wünschen.
- Prüfen Sie das Dosya-Konto und den Ziel-Workspace der Sicherungen. Ein zweites Konto oder ähnlich benannter Workspace zeigt andere Dateien.

## Schritte

1. Öffnen Sie am alten Gerät **Sicherung**. Warten Sie, bis Scan und Uploads ruhen. Prüfen Sie im jüngsten Aktivitätseintrag die Zahlen für **Gesichert**, **bereits gesichert**, **Fehler** und **zu groß**.
2. Öffnen Sie mehrere neue und wichtige Dateien in der Web-App oder einem anderen vertrauenswürdigen Dosya-Client. Prüfen Sie Namen, Vorschauen und Ziel-Workspace, statt nur auf einen Prozentsatz zu vertrauen.
3. Installieren Sie Dosya auf dem Ersatztelefon über den unterstützten Vertriebskanal. Melden Sie sich mit demselben Konto an und schließen Sie gegebenenfalls 2FA ab.
4. Wählen Sie unter **Dateien** den ursprünglichen Workspace und öffnen Sie dieselben Beispiele. Cloud-Inhalte sollten schon vor der Fotoberechtigung verfügbar sein.
5. Öffnen Sie **Sicherung** und wählen Sie den Fotozugriff des neuen Geräts. Mediathek, Alben oder Auswahlumfang können vom alten Gerät abweichen.
6. Öffnen Sie **Einstellungen → Sicherung**. Richten Sie nach Bedarf **Fotos**, **Videos**, **Geräteordner**, **Start ab**, **Große Dateien überspringen**, **Automatische Sicherung**, **Nur WLAN**, **Nur beim Aufladen** und Ziel-Workspaces neu ein. Diese Einstellungen werden nicht mit dem Konto übertragen.
7. Starten Sie eine kleine manuelle Sicherung und prüfen Sie die Aktivität. Dosya gleicht Dateifingerabdrücke mit jedem Ziel-Workspace ab. Ein Treffer zählt als **bereits gesichert** und wird verknüpft, statt Bytes erneut zu senden.
8. Funktionieren Durchsuchen und Sicherung, öffnen Sie **Einstellungen**, tippen auf die Kontokarte mit Name/E-Mail und wählen **Sitzungen**. Finden Sie die alte Mobilsitzung anhand des Geräts und der letzten Aktivität. Nutzen Sie ihr Abmeldesymbol. **Dieses Gerät** markiert die aktuelle Zeile, die dort nicht widerrufbar ist.
9. Haben Sie das alte Telefon noch, nutzen Sie dort auch **Einstellungen → Abmelden**. Löschen Sie das Gerät erst nach Cloud-Prüfung und Sitzungsbereinigung.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Plattformverfügbarkeit als Referenz zur Dosya-Installation auf einem Ersatz-iPhone oder Android-Telefon." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Installieren Sie den richtigen Plattform-Build auf dem Ersatzgerät und nutzen Sie das bestätigte Dosya-Konto weiter. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Das Ersatztelefon öffnet die geprüften Cloud-Dateien, nutzt neu geprüfte Berechtigungs- und Sicherungseinstellungen und erhält eine eigene Mobilsitzung. Nach dem Widerruf hat das alte Telefon künftig keinen Kontozugriff mehr. Serverdateien bleiben durchgehend in ihren Workspaces.

## Was nicht automatisch übertragen wird

- Sicherungsregister und Verlauf je Workspace liegen auf dem Telefon. Das neue Gerät ermittelt die Abdeckung durch Mediathek-Scan und Fingerabdruckprüfung am Server neu.
- Vorschaubild-Cache, heruntergeladene Bytes, vorbereitete Uploads, Kontaktsicherungsstatus, aktive Workspace-Auswahl und ausstehende Warteschlangeneinträge sind lokal.
- Die biometrische App-Sperre gilt geräteweit. Richten Sie sie am neuen Telefon separat ein. Deinstallation oder Löschen des alten Geräts entfernt dessen lokale Einstellung.
- Foto- und Mitteilungsberechtigungen gehören zur jeweiligen Betriebssysteminstallation. Die Freigabe auf einem Telefon gewährt dem anderen keinen Zugriff.
- Sitzungswiderruf sperrt diese Zugangsdaten, löscht aber weder Konto noch Cloud-Speicher. **Alle anderen Geräte abmelden** entfernt alle anderen Browser- und Mobilsitzungen. Das ausführende Telefon bleibt angemeldet.

## Fehlerbehebung

**Neue Fotos fehlen in der Cloud.** Prüfen Sie am alten Telefon fehlgeschlagene, übersprungene oder ausstehende Vorgänge. Löschen Sie es erst, wenn ein anderer Client die fehlenden Dateien öffnen kann.

**Der neue Scan findet Tausende Kandidaten.** Prüfen Sie vor dem Fortfahren **Start ab**, Medientypen und Geräteordner. Ein neues lokales Register ist normal. Server-Fingerabdrücke verhindern erneute Uploads bestätigter vorhandener Inhalte.

**Trotzdem erscheint ein Duplikat.** Die Quelle kann verändert sein, keine lesbaren Bytes mehr liefern oder in einem anderen Workspace liegen. Vergleichen Sie Dateigröße und Ziel. Prüfen Sie Duplikate, bevor Sie sie löschen.

**Das alte Telefon öffnet noch Cache-Inhalte.** Der Widerruf der Sitzung aus der Ferne stoppt authentifizierte Serveranfragen. Löschen Sie das Gerät oder deinstallieren Sie die App, um bereits lokal gespeicherte Bytes zu entfernen.

## Weitere Anleitungen

- [Fortschritt mobiler Sicherungen verfolgen](/files/mobile-backup-progress)
- [Sitzungen prüfen und widerrufen](/account/sessions)
- [Dateiduplikate prüfen](/files/review-duplicates)
