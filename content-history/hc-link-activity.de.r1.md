---
{
  "articleId": "hc-link-activity",
  "locale": "de",
  "revision": 1,
  "title": "Linkzugriffe und Download-Aktivität lesen",
  "summary": "Prüfen Sie erste Aufrufe, Downloads, Geräte, Länder und Empfängerbestätigung in der Linkanalyse. Leiten Sie daraus keine weitergehenden Aussagen zur Identität ab.",
  "category": "sharing",
  "articleSlug": "link-activity",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelle englische Freigabeanalyse, Web-/API-Quellen und relevante Analysetests am 2026-10-12 geprüft. Screenshots verwenden isolierte lokale Beispieldaten mit fiktiven Empfängern und Zugriffsereignissen. Bestätigt wurden Zeitverläufe über 7/30/90 Tage, IP-Hash-Deduplizierung erster Aufrufe, nicht deduplizierte Downloads, achtstellige Besucherkennungen, Land- und User-Agent-Felder, Reichweitengrenze von 5.000 Zeilen, Zugriffsseite mit 25 Zeilen, Empfängerbestätigungszeiten, fehlende Ereigniszuordnung je Empfänger, Erstellerprüfungen und die Berechtigung zum Ansehen aller Links und Widerrufsaktionen. Kein Produktionsverkehr erzeugt.",
  "related": [
    "hc-create-link",
    "hc-named-recipients",
    "hc-link-expiry",
    "hc-revoke-link"
  ],
  "keywords": [
    "Freigabeanalyse",
    "Linkaufrufe",
    "Download-Aktivität",
    "Zugriffsprotokoll",
    "erste Aufrufe",
    "Empfängerbestätigung",
    "Besuchergerät",
    "Link widerrufen"
  ],
  "sourceRevision": 1,
  "sourceHash": "473d4d81e1b67c84d2f2b6bf55d5108fbd4759f72d4c35211d728b3b663d8fe2"
}
---
Öffnen Sie **Freigabe**, wählen Sie einen Link und prüfen Sie in seiner Analyse erste Aufrufe, Downloads und jüngste Zugriffe. Lesen Sie die Daten als Zustellbelege, nicht als vollständigen Identitätsnachweis. Öffentliche Besucher haben eine nicht umkehrbare Adresshash-Kennung. Auch Ereignisse privater Links sind keinem benannten Empfänger zugeordnet.

## Vor dem Start

- Wählen Sie den Workspace, in dem der Link erstellt wurde.
- Sie benötigen für eigene Links die Berechtigung **Eigene Freigabelinks ansehen**, für Links von Teammitgliedern **Alle Freigabelinks ansehen**. Ordnerbeschränkung und Regeln ausgeblendeter Elemente gelten weiter.
- Testen Sie kontrolliert in einem frischen Browser, wenn Sie die Darstellung einer bekannten Aktion kennenlernen wollen.
- Vergleichen Sie diese Zähler nicht direkt mit Hilfecenter-Aufrufen oder Website-Analyse. Verschiedene Systeme messen verschiedene Ereignisse.

## Linkanalyse öffnen

1. Öffnen Sie **Freigabe**.
2. Bleiben Sie auf **Von mir** und suchen Sie nach Dateiname, Status oder Gültigkeit.
3. Wählen Sie die Zeile oder den verlinkten Dateinamen.
4. Bestätigen Sie den genauen Link anhand von Kopfbereich und URL-Leiste. Verschiedene URLs zur selben Datei haben getrennte Verläufe.
5. Prüfen Sie Reichweitenaussage, Linkeinstellungen und Zugriffsregeln, bevor Sie das Diagramm lesen.

<figure class="help-screenshot">
  <a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="dosya-Linkanalyse der fiktiven PDF „Launch review“: zwei von drei Eingeladenen bestätigt, Diagramm der Zugriffe im Verlauf und Linkeinstellungen." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Die Übersicht verbindet Reichweite, erste Aufrufe und Downloads mit aktuellen Sicherheitseinstellungen des Links. Die Bestätigung benannter Empfänger steht getrennt von anonymen Ereigniszeilen. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Messgrenzen und Diagramm lesen

- Die Reichweitenüberschrift nennt bei öffentlichem Link eindeutige Erstbesucher, bei beschränktem Link bestätigte eingeladene Adressen.
- **Zugriffe im Verlauf** trennt **Erste Aufrufe** und **Downloads** nach Tagen. Wählen Sie **7 T.**, **30 T.** oder **90 T.** für den Analysezeitraum.
- Derselbe Besucherhash zählt bei Rückkehr nicht erneut als erster Aufruf. Das System speichert den IP-Hash statt der ungekürzten Adresse und kann die Adresse daraus nicht zurückgewinnen.
- Downloads zählen getrennt. Sie belegen keine eindeutigen Personen. Ein Besucher kann mehrere Download-Ereignisse erzeugen.
- Geräte- und Browserübersichten stammen aus der User-Agent-Zeichenfolge der Anfrage. Maskiert oder ändert Software sie, können Angaben unvollständig oder irreführend sein.
- Die Reichweitenaufteilung liest höchstens 5.000 Zeilen und kennzeichnet eine Kürzung an dieser Grenze.

Bei beschränktem Link zeigt **Eingeladen** jede Adresse und ihren Bestätigungsstand. Ein Bestätigungszeitpunkt belegt Postfachzugriff zu diesem Zeitpunkt. Er erfasst nicht jeden späteren Aufruf.

## Zugriffsprotokoll lesen

1. Scrollen Sie zu **Zugriffsprotokoll**.
2. Filtern Sie mit **Alle**, **Aufrufe** oder **Downloads** die aktuell geladenen Ereignisse.
3. Lesen Sie **Zeitpunkt**, **Ereignis**, **Besucher**, **Land** und **Gerät** zusammen.
4. Behandeln Sie die achtstellige Besucherkennung als undurchsichtige Gruppierungskennung: einen gekürzten Hash, keine Konto-ID oder wiederherstellbare IP-Adresse.
5. Ein Strich unter Land bedeutet fehlende Edge-Zuordnung oder eine Zeile vor Beginn der Landerfassung.
6. Die aktuelle Antwort lädt höchstens die neuesten 25 Zeilen und nennt die Ereignis-Gesamtzahl.

<figure class="help-screenshot">
  <a href="/screenshots/share-access-log-2026-10-12.webp"><img src="/screenshots/share-access-log-2026-10-12.webp" alt="dosya-Linkanalyse beim Zugriffsprotokoll: fiktive Aufruf- und Download-Ereignisse, Besucherhash-Kennungen, Ländercodes und Gerätebezeichnungen." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Das Protokoll belegt Aufrufe und Downloads samt grobem Clientkontext. Die Zeilen identifizieren keine benannte Person. <a href="/screenshots/share-access-log-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Kontrolliert testen

1. Notieren Sie aktuelle Gesamtzahlen erster Aufrufe und Downloads.
2. Öffnen Sie die genaue URL im frischen privaten Browser oder einem getrennten Netz unter Ihrer Kontrolle.
3. Erfüllen Sie jede E-Mail- oder Passwortprüfung.
4. Öffnen Sie die Datei. Laden Sie sie danach einmal herunter, falls Downloads erlaubt sind.
5. Laden Sie die Analyseseite neu. Der erste Aufruf kann binnen etwa einer Minute erscheinen. Der Download sollte ein getrenntes Ereignis sein.
6. Vergleichen Sie Besucherkennung, Zeit, Land und Gerät mit dem Test. Berücksichtigen Sie Proxy, VPN und abweichende Browser-User-Agents.

Wiederholte Aufrufe derselben gehashten Adresse erhöhen den Zähler erster Aufrufe nicht erneut. Deshalb kann dreimaliges Neuladen nur einen ersten Aufruf erzeugen.

## Bei unerwarteter Aktivität widerrufen

Taucht der Link unerwartet auf oder ist die Aktivität besorgniserregend, wählen Sie im Kopfbereich **Widerrufen**, lesen Sie die Bestätigung und widerrufen Sie. Die URL funktioniert danach nicht mehr. Der Analysedatensatz bleibt für die Prüfung früherer Aktivität erhalten. Bereits heruntergeladene Kopien entfernt Widerruf nicht.

## Erwartetes Ergebnis

Die Analyse zeigt Status, Sicherheitseinstellungen, erste Aufrufe im Verlauf, Download-Ereignisse und groben Clientkontext des gewählten Links. Bei beschränktem Link kommt die Empfängerbestätigung hinzu. Sie erklärt Messlücken, damit Daten nicht als Beleg für Handlungen einer bestimmten Person gelten.

## Fehlerbehebung

**Ein bekannter Aufruf erhöht den Zähler nicht.** Derselbe Adresshash kann den Link schon früher geöffnet haben. Der Zählerstand kann noch nicht gespeichert sein. Oder der Workspace wurde vorübergehend migriert und ließ eine Statistikänderung aus, statt den Empfänger zu blockieren.

**Mehr Downloads als Besucher.** Downloads werden nicht nach eindeutigen Personen dedupliziert. Ein Besucher kann mehrmals herunterladen.

**Land fehlt oder überrascht.** Land stammt vom Netzwerk-Edge zum Ereigniszeitpunkt. VPNs, Firmen-Gateways und fehlende Edge-Daten können es ändern oder entfallen lassen.

**Privater Link: bestätigte Empfänger, aber anonyme Protokollzeilen.** Das ist erwartet. Die Liste erfasst die Codebestätigung. Zugriffsereignisse haben keine Empfängerspalte und lassen sich keiner eingeladenen Adresse zuordnen.

**Linkzähler weichen von Hilfecenter-Aufrufen ab.** Die Freigabeanalyse erfasst Zugriff auf eine Zustell-URL. Hilfecenter-Aufrufe messen Dokumentationsbesuche in einem getrennten System. Definitionen und Deduplizierung hängen nicht zusammen.

## Häufige Fragen

### Identifizieren Aufruf- und Download-Zähler eine bestimmte Person?

Nein. Öffentliche Besucher haben eine Adresshash-Kennung. Ereignisse beschränkter Links sind keinem benannten Empfänger zugeordnet. Empfängerbestätigung steht getrennt.

### Warum zählt Neuladen nicht als weiterer Aufruf?

Der Aufrufzähler misst erste Aufrufe je Adresshash. Wiederkehrende Besuche derselben Adresse werden dedupliziert.

### Bleibt der Verlauf nach Widerruf erhalten?

Ja. Befugte Workspace-Mitglieder können die Analyse weiter einsehen. Die öffentliche URL meldet dagegen den Widerruf.

## Weitere Anleitungen

- [Freigabelink erstellen](/sharing/create-link)
- [Für benannte E-Mail-Empfänger freigeben](/sharing/named-recipients)
- [Gültigkeit festlegen und tatsächliches Ende prüfen](/sharing/link-expiry)
- [Freigabelink widerrufen](/sharing/revoke-link)
