---
{
  "articleId": "hc-share-disable-downloads",
  "locale": "de",
  "revision": 1,
  "title": "Downloads eines Freigabelinks deaktivieren",
  "summary": "Widerrufen und ersetzen Sie eine aktive URL, um reine Ansicht einzustellen. Prüfen Sie, ob Datei- und Ordnerdownloads gesperrt sind, und senden Sie allen Empfängern die neue Adresse.",
  "category": "sharing",
  "articleSlug": "share-disable-downloads",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/share-modal.tsx, apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/api/src/lib/share/access.ts, apps/api/src/lib/share/lock-gate.ts, apps/api/src/lib/share/view-only-image.ts, apps/api/src/lib/share/view-only-image.unit.test.ts, apps/api/src/lib/share/download-session.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts und gezielten Download-Tests geprüft. Bestätigt: Web-Regel nur bei Erstellung, sofortiger endgültiger Widerruf, wirksame reine Ansicht am Ziel, Durchsetzung je Vorschauart, typabhängige Bildvarianten/Originaldurchleitung/Ablehnung, Ordner-ZIP-Sperre, Zählung von Vorschau-Datensitzungen, weiter gültige Empfängerfreigaben, getrennte Link- und E-Mail-Ergebnisse und konfigurierte Sperren gegenüber persönlichem Entsperren. Echte Aufnahme der weiteren Einstellungen weiterhin zutreffend. Begrenzte Korrektur am 2026-10-23 anhand von apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/pages/api/share/[token]/download-all.ts, src/components/share/ShareShell.astro: aktuelle Bündelfelder und ZIP-Verhalten abgeglichen. Allgemeine Download-Regeln präzisiert, ohne ignorierte Bündelfelder oder allgemeine Bildvarianten zu versprechen. Prüfdatum und Aufnahmeumfang beibehalten. Keine Freigabeaktion in Produktion ausgeführt.",
  "related": [
    "hc-create-link",
    "hc-folder-link",
    "hc-revoke-link",
    "hc-share-preflight-private-window"
  ],
  "keywords": [
    "Downloads einer Dateifreigabe deaktivieren",
    "Cloud-Dateilink nur ansehen",
    "Datei ohne Download-Schaltfläche freigeben",
    "Link mit Download-Freigabe ersetzen",
    "Ordnerfreigabe nur ansehen",
    "sicherer Vorschaulink"
  ],
  "sourceRevision": 4,
  "sourceHash": "43918f00ce7c0ae3205667bb5c4bd3c44058d09ba516100e45ec3b1c4c87f68c"
}
---
Im Web lässt sich **Nur ansehen** nur beim Erstellen eines Links festlegen. Widerrufen Sie die alte URL, um bisherige Downloads zu beenden, und erstellen Sie für dasselbe Ziel einen Ersatzlink mit **Nur ansehen**. Alle Empfänger benötigen die neue URL. Nutzen Sie diesen Erstellungsweg nur für eine Datei oder einen Ordner. Der Bündelendpunkt ignoriert dieses Feld. Stellen Sie reine Ansicht für Bündel vor dem Versand im mobilen Linkeditor ein und prüfen Sie die Einstellung dort.

## Vor dem Start

- Bestimmen Sie unter **Freigabe → Von mir** die aktive Zeile. Notieren Sie Ziel, Empfänger, Passwort, Gültigkeit und Download-Obergrenze; diese Einstellungen werden nicht automatisch übernommen.
- Warnen Sie Empfänger, dass die alte URL sofort endet. Der Widerruf ist endgültig.
- Prüfen Sie die Browser-Vorschau für den Dateityp. Bei reiner Ansicht werden Datei-Bytes nicht als Anhang bereitgestellt. Ohne unterstützte Vorschau kann der Inhalt für Empfänger unbrauchbar sein.
- Fehlende Download-Schaltflächen erschweren das normale Speichern. Sichtbare Informationen können weiterhin fotografiert, abgeschrieben oder vom Bildschirm aufgenommen werden.

## Schritte

1. Öffnen Sie **Freigabe** → **Von mir** und wählen Sie den Link, dessen Downloads enden sollen.
2. Prüfen Sie in den Details **Downloads**: aktuell **Erlaubt**. Notieren Sie den Zielnamen, nicht die URL.
3. Kehren Sie zur Liste zurück, wählen Sie **Widerrufen** und bestätigen Sie die Warnung. Das alte Token liefert sofort **This share link has been revoked** und lässt sich nicht wiederherstellen.
4. Suchen Sie unter **Dateien** dieselbe Datei oder denselben Ordner und wählen Sie **Teilen**.
5. Wählen Sie **Per Link** für eine öffentliche URL. Nutzen Sie **Per E-Mail** mit **Nur diese Personen können den Link öffnen.**, wenn benannte Adressen bestätigen müssen.
6. Prüfen Sie **Gültig für**, öffnen Sie **Weitere Einstellungen** und wählen Sie **Nur ansehen.** Normale Datei-Downloads werden gesperrt. Der Dialog weist auf kleinere Bildvorschauen hin. Welche Bytes ausgeliefert werden, hängt wie unten beschrieben vom Dateityp ab.
7. Übernehmen Sie nötiges Passwort, Gültigkeit, Empfängermodus und Metadatenregel aus den alten **Freigabe**-Details manuell. Keine Einstellung wird automatisch übernommen.
8. Erstellen oder versenden Sie den Link je nach Empfängermodus mit **Link erstellen** oder **Senden**:
   - Bei **Per Link**: **Link erstellen** wählen, die URL unter **Freigabelink erstellt** kopieren, **Fertig** wählen und den Link privat öffnen.
   - Bei **Per E-Mail**: **Senden** wählen und Versandanzahl sowie Fehleradressen notieren. Der Dialog setzt sich zurück und schließt. Suchen Sie die neue Zeile unter **Freigabe → Von mir** und öffnen Sie die URL von dort für einen privaten Test mit dem eingeladenen Postfach. Bei der E-Mail-Zustellung wird keine URL als Ergebnis angezeigt.
9. Prüfen Sie eine Vorschau ohne Download-Aktion. Auch eine zulässige Vorschau bei reiner Ansicht verbraucht mit den ersten Bytes einen Platz der konfigurierten Download-Obergrenze. Range-Abrufe derselben Datei nutzen den Platz nur innerhalb derselben signierten, einstündigen Datensitzung weiter. Vermeiden Sie Tests, die bei einem Ersatzlink mit nur einem Downloadplatz Bytes für andere Personen verbrauchen könnten. Prüfen Sie beim Ordner den sichtbaren Baum und das Fehlen von **Download all**.
10. Stellen Sie den Ersatz bei **Per Link** manuell zu. Bei **Per E-Mail** wurden die Einladungen mit **Senden** bereits verschickt. Korrigieren Sie Fehler. Ersetzen Sie in beiden Modi in Nachrichten, Lesezeichen und Dokumenten die alte URL, die Sie mit **Widerrufen** deaktiviert haben.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp">
    <img src="/screenshots/share-password-2026-10-10.webp" alt="Weitere Einstellungen zum Erstellen eines Ersatzlinks mit Nur-ansehen-Regel unter dem Passwortfeld." width="454" height="748" loading="lazy" decoding="async" />
  </a>
  <figcaption>Wählen Sie <strong>Nur ansehen.</strong> vor Erstellung der Ersatz-URL. Die Einstellung gehört zum neuen Link und ändert keinen bestehenden. <a href="/screenshots/share-password-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Die alte Adresse ist endgültig widerrufen. Der Ersatz zeigt unterstützte Vorschauen ohne Datei-Download oder Ordnerarchiv, wird in den Inhaberdetails als **Downloads: Nur ansehen** angezeigt und ist die einzige URL, die künftig für den Zugriff versendet wird.

## Erwartetes Empfängerverhalten

- Normale Downloads melden **This file is view-only. Downloads are not allowed.**
- Ordnerarchive melden **This folder is view-only. Downloads are not allowed.**
- Unterstützte Dokumente, Medien und Bilder lassen sich weiterhin inline öffnen. JPEG, PNG und HEIC werden als WebP-Varianten mit höchstens 1.600 px an der längsten Kante neu codiert.
- WebP, AVIF, GIF, SVG, BMP und ICO haben hier keinen serverseitigen Dekodierer. Der Browser erhält die Originalbytes inline. Reine Ansicht kann diese daher nicht bei jedem vorschaufähigen Bildtyp zurückhalten.
- Die Ordnernavigation kann verfügbar bleiben, auch wenn ZIP-Downloads gesperrt sind. Die erste zulässige Vorschau einer enthaltenen Datei verbraucht bei konfigurierter Obergrenze weiterhin einen Linkplatz. Reine Ansicht umgeht den Zähler nicht.
- Nicht unterstützte Dateitypen werden nicht allein dadurch herunterladbar, dass Empfänger die URL besitzen.
- Vor dem Widerruf heruntergeladene Dateien bleiben auf den Geräten der Empfänger. Reine Ansicht holt sie nicht zurück.

Die konfigurierte Zielsperre bestimmt ebenfalls das Ergebnis. Eine Workspace-Datei mit **Nur ansehen** bleibt bei reiner Ansicht, selbst wenn der Freigabelink ohne diese Option erstellt wurde. **Full lock** auf Ziel oder Vorfahr macht den öffentlichen Link unbrauchbar. Empfänger werden nicht nach dem Workspace-Sperrpasswort gefragt.

## Sperren und Entsperrfreigaben

Persönliches Entsperren von Datei oder Ordner gilt nur für das angemeldete Mitglied und schwächt öffentliche Freigaben nicht. Es macht vollständig gesperrte Ziele nicht freigebbar, erlaubt keine Downloads bei reiner Ansicht und reaktiviert keinen öffentlichen Link bei weiter konfigurierter Zielsperre.

Eine Änderung an einer konfigurierten Sperre kann sich weitergehend auf den Workspace auswirken. Lassen Sie einen berechtigten Inhaber entscheiden, ob das Ziel geändert werden soll. Oder behalten Sie dessen Sperre bei und geben Sie eine geeignete Kopie frei.

## Fehlerbehebung

**Nur ansehen fehlt.** Öffnen Sie **Weitere Einstellungen** im aktuellen Dialog **Freigabe**. Fehlt schon die Linkerstellung, prüfen Sie die Berechtigung **Freigabelinks erstellen** Ihrer Rolle und die Workspace-Richtlinie.

**Ein offener Tab zeigt über die alte URL weiter Inhalt.** Bereits angezeigter Inhalt belegt keinen Widerruf. Laden Sie neu oder öffnen Sie die URL privat. Neue API-Zugriffe müssen abgelehnt werden.

**Ein Empfänger hat weiter eine Download-Schaltfläche.** Vergleichen Sie die vollständige URL mit dem Ersatz unter **Freigabe → Von mir**. Prüfen Sie dort den Status **Downloads: Nur ansehen**. Mehrere Links können dasselbe Ziel haben. Wenn Sie einen Link ändern, betrifft das die anderen nicht.

**Der Empfänger sieht keine Vorschau.** Reine Ansicht kann aktiv sein, während ein Inline-Renderer fehlt. JPEG-, PNG- oder HEIC-Quellen über 32 MiB sowie nicht dekodierbare Bilder werden abgelehnt, statt die Originale auszuliefern. Konvertieren Sie das Bild oder stellen Sie eine vorschaufähige Kopie bereit, wenn Downloads gesperrt bleiben müssen.

**Ordner-ZIP fehlt, einzelne Vorschauen funktionieren.** Das ist bei reiner Ordneransicht normal. Jede erste logische Vorschau-Datensitzung kann einen konfigurierten Linkplatz verbrauchen. Ohne reine Ansicht prüfen Sie außerdem die Download-Obergrenze, das Free-Übertragungskontingent und die Archivgrenzen von 10.000 Einträgen und 5 GiB.

## Häufige Fragen

### Kann ich Downloads für dieselbe URL wieder erlauben?

Im aktuellen Web lässt sich das Feld nicht direkt ändern. Widerrufen Sie den bestehenden Link und erstellen Sie einen Ersatzlink ohne **Nur ansehen**. Die authentifizierte Freigabe-API kann mehr aktualisieren; dadurch ändern sich die Bedienelemente im Web jedoch nicht.

### Verhindert reine Ansicht Screenshots?

Nein. Sie ändert ausgelieferte dosya-Bytes und Aktionen. Bildschirmaufnahmen auf Empfängergeräten kann sie nicht verhindern.

### Sperrt ein Passwort auch Downloads?

Nein. Ein Passwort regelt den Zutritt. Wählen Sie separat **Nur ansehen**, wenn entsperrte Empfänger nur Vorschauen ohne Download erhalten sollen.

## Weitere Anleitungen

- [Freigabelink erstellen und testen](/sharing/create-link)
- [Ordner mit einer URL freigeben](/sharing/folder-link)
- [Freigabelink endgültig widerrufen](/sharing/revoke-link)
- [Empfängeransicht privat vorab testen](/sharing/share-preflight-private-window)
