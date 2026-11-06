---
{
  "articleId": "hc-free-plan",
  "locale": "de",
  "revision": 1,
  "title": "Leistungen und Grenzen des kostenlosen Tarifs verstehen",
  "summary": "Erfahren Sie, welche Grenzen für kostenlosen Speicher, Protokollübertragungen, Freigabelinks, Workspaces, Mitglieder und Aufbewahrung gelten, wo die Nutzung steht und was bei Erreichen einer Grenze passiert.",
  "category": "account",
  "articleSlug": "free-plan-allowances",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-12 die produktiven Seiten Fair use on the Free plan und Preise sowie die aktuelle Speicheranzeige der lokalen Web-App geprüft. Die veröffentlichte Tabelle bestätigte 5 GB unbefristeten Basisspeicher, Empfehlungsspeicher, Übertragungs- und Parallelitätskontingente je Satz Zugangsdaten, Anzahl von API-Schlüsseln und Webhooks, Download- und Aktivkontingente von Freigabelinks, eigene Workspaces und Mitglieder, alle 46 Wahlmöglichkeiten für den Speicherort sowie kostenlose Aufbewahrungsfristen. Preise bezahlter Tarife wurden bewusst nicht übernommen, da die aktuelle Preisseite maßgeblich ist. Eng begrenzte Korrektur der Protokollgrenzen am 2026-10-22 anhand von apps/api/src/lib/usage/plan-limits.ts, apps/api/src/lib/usage/plan-limits.unit.test.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/pages/s3/[...path].byte-metering.unit.test.ts, apps/api/src/pages/webdav/[...path].ts, apps/api/src/pages/webdav/[...path].byte-metering.unit.test.ts, apps/api/src/lib/plans.ts und src/pages/fair-use.astro quelltextgeprüft. Ausnahmen von tariflichen Anfrage-/Parallelitätsgrenzen für WebDAV/S3/SFTP bestätigt, ausdrückliche Schlüssel-/Rollengrenzen und tägliche Grenzen ausgehender Daten beibehalten und historische öffentliche Tabellenaufnahme visuell geprüft. Die Tabelle vom 2026-10-12 bleibt nur als datierter Richtlinienstand erhalten. Produktiver Tarifkatalog und tatsächliches Protokollverhalten wurden nicht abgefragt. lastReviewed des Gesamtartikels bleibt unverändert. Eng begrenzte Funktionskorrektur am 2026-10-26 anhand von Preisvergleich, Branding-Berechtigung, Familieneinladung und Support-Chat-Freigabe quelltextgeprüft. Aussage zu allen Funktionen in Einleitung und FAQ korrigiert, einschließlich des Unterschieds zwischen Teilen eines bezahlten Familientarifs und Beitritt mit kostenlosem Tarif. Live-Chat richtet sich nach veröffentlichter Richtlinie für bezahlte Tarife und Rollout-Freigabe, nicht nach neu abgefragter Produktiveinstellung. Historische Richtlinienstände und Prüfdatum des Gesamtartikels bleiben unverändert.",
  "related": [
    "hc-create-account",
    "hc-create-link",
    "hc-create-workspace-region",
    "hc-api-key"
  ],
  "keywords": [
    "kostenloser Tarif",
    "5 GB Speicher",
    "Fair Use",
    "tägliche Übertragungsobergrenze",
    "Freigabelink-Obergrenze",
    "Workspace-Obergrenze",
    "Mitgliederobergrenze",
    "API-Kontingent",
    "Aufbewahrung"
  ],
  "sourceRevision": 3,
  "sourceHash": "18a5e212a3b30e76304723441a4678ba55e6bea559bbd0652f3306ceabeb5cb5"
}
---
Der kostenlose Tarif ist unbefristet und beginnt mit 5 GB Speicher. Eine Karte ist nicht erforderlich. Es gibt kein Gültigkeitsende und keinen Countdown. Nach der veröffentlichten Richtlinie bringen bis zu fünf Empfehlungen je 5 GB, also bis zu 25 GB zusätzlichen Speicher.

Kostenlos enthalten sind Apps, API, WebDAV, S3, SFTP, Freigabelinks und Vault mit Kontingenten für Übertragungen, Objektzahl, Teamgröße und Verlaufsaufbewahrung. Workspace-Branding und das Teilen Ihres Speichers mit Familienmitgliedern erfordern einen bezahlten Tarif. Einem fremden Familientarif können Sie kostenlos beitreten. Die aktuelle [Preisseite](https://dosya.dev/pricing/) nennt Live-Chat für bezahlte Tarife und Support-Tickets für alle. Prüfen Sie vor automatisierten oder umfangreichen Abläufen die aktuelle [Fair-Use-Seite](https://dosya.dev/fair-use/): Kontingente können sich nach dem Prüfdatum ändern.

## Bevor Sie beginnen

- Prüfen Sie, ob die Web-App den Workspace zeigt, dessen Speicher Sie untersuchen möchten.
- Unterscheiden Sie **Belegter Speicher** und **übertragene Daten**. Eine einmal gespeicherte Datei mit 2 GB belegt etwa 2 GB. Späteres Herunterladen oder Übertragen kann ein Tageskontingent belasten, ohne eine weitere Kopie zu speichern.
- Unterscheiden Sie direkte App-Nutzung von der Nutzung über Zugangsdaten. Bytekontingente je Satz Zugangsdaten und kontoweite Kontingente öffentlicher Freigabelinks sind getrennte Zähler. Der aktuelle WebDAV-, S3- und SFTP-Code nimmt Protokollanfragen und Parallelität von Tarifgrenzen aus. Ausdrückliche Schlüssel-/Rollengrenzen gelten weiter.
- Aktuelle Kapazität und Preise bezahlter Tarife finden Sie auf der [Preisseite](https://dosya.dev/pricing/).

## Schritte: zutreffende Grenze bestimmen

1. Öffnen Sie die Web-App und lesen Sie oben in der Seitenleiste den aktiven Workspace-Namen.
2. Prüfen Sie unten die Speicheranzeige für dessen belegte und verfügbare Kapazität.
3. Bestimmen Sie die gestoppte Aktion: API-/Protokollübertragung, Freigabelink-Download, Schlüssel-/Linkerstellung, Workspace-Einladung oder Zugriff auf älteren Verlauf.
4. Ordnen Sie die Aktion der Tabelle zu. Prüfen Sie, ob das Kontingent zurückgesetzt wird, durch das Gültigkeitsende oder Entfernen eines Elements wieder frei wird oder ein anderer Tarif nötig ist.
5. Lesen Sie vor einem erneuten Versuch Dosyas Meldung. Ein Tageskontingent wird nach dem Zurücksetzen des Zeitfensters wieder frei. Bei Objektobergrenzen muss meist ein altes Objekt entfernt oder dessen Gültigkeitsende abgewartet werden.

<figure class="help-screenshot">
  <a href="/screenshots/web-app-navigation-2026-10-12.webp"><img src="/screenshots/web-app-navigation-2026-10-12.webp" alt="Dosya-Webübersicht mit aktivem Workspace und seiner Speicheranzeige unten in der Seitenleiste." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Prüfen Sie den Workspace-Namen über der Seitenleiste und die Speicheranzeige nahe der linken unteren Ecke. Der angezeigte Speicher gehört zum aktiven Workspace. <a href="/screenshots/web-app-navigation-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Veröffentlichte kostenlose Kontingente: geprüfter Stand

Diese öffentlichen Richtlinienwerte wurden am 2026-10-12 geprüft. Der datierte Stand garantiert nicht, dass jede frühere Übertragungsgrenze unverändert durchgesetzt wird. Lesen Sie vor der Diagnose einer Protokollablehnung die folgende Unterscheidung in der Implementierung:

| Bereich | Kostenloses Kontingent | Freigabe oder Zurücksetzen |
| --- | --- | --- |
| Basisspeicher | 5 GB, unbefristet | Unnötige Daten löschen, gegebenenfalls Papierkorb leeren, Empfehlungsspeicher hinzufügen oder Tarif wechseln. |
| Empfehlungsspeicher | 5 GB je Empfehlung, bis zu 5 Empfehlungen | Zusatzkapazität richtet sich nach dem Empfehlungsprogramm. Status im Empfehlungsbereich des Kontos prüfen. |
| API, WebDAV und S3 je Satz Zugangsdaten: veröffentlichter Stand | Laut geprüfter Tabelle 60 Anfragen pro Minute, 5 GB Übertragung täglich, 2 gleichzeitige Übertragungen | Die folgenden Ausnahmen für Protokollanfragen/Parallelität ersetzen diese frühere Zusammenfassung. Byteobergrenzen stammen aus dem aktiven Tarifkatalog. |
| API-Schlüssel | 3 | Ungenutzten API-Schlüssel löschen, dann neuen erstellen. |
| Webhook-Endpunkte | 3 insgesamt | Ungenutzten Endpunkt löschen, dann neuen erstellen. |
| Freigabelink-Downloads | 10 GB täglich pro Konto | Nach Ausschöpfen des Kontingents sehen Besucher vorübergehend eine Auslastungsseite. Das Tagesfenster wird zurückgesetzt. |
| Aktive Freigabelinks | 5 gleichzeitig, je bis zu 7 Tage | Ungenutzten Link widerrufen oder Gültigkeitsende abwarten. |
| Eigene Workspaces | 3 | Bestehende Workspaces bleiben. Fremde Workspaces zählen nur, wenn Sie deren Inhaber sind. |
| Mitglieder pro Workspace | 5 einschließlich Ihnen | Unnötiges Mitglied entfernen oder Tarif wechseln. Mitgliedschaft in fremden Workspaces zählt nicht zur Inhaberschaftsgrenze von drei Workspaces. |
| Speicherortwahl | Alle 46 veröffentlichten Orte | Bei der Workspace-Erstellung wählen. Der Tarif verkleinert den Katalog nicht. |
| Versionsverlauf | Standardmäßig 7 Tage und die neuesten 10 Versionen | Geplante Bereinigung entfernt ältere Versionen. Die aktuelle Dateiversion bleibt erhalten. Workspace-Richtlinien können die Versionszahlgrenze beeinflussen. |
| Papierkorb | 7 Tage | Gelöschte Dateien werden nach der Aufbewahrungsfrist endgültig entfernt. |
| Aktivitätsverlauf | 7 Tage | Ältere Aktivitäten verlassen das sichtbare Aufbewahrungsfenster. |

<figure class="help-screenshot">
  <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Dosya-Fair-Use-Vergleich für kostenlose und bezahlte Tarife: Übertragungen, Links, Teams und Aufbewahrung." width="704" height="657" loading="lazy" decoding="async" /></a>
  <figcaption>Die geprüfte Aufnahme vom 2026-10-12 hält die veröffentlichte Richtlinie fest. Die Zeile mit 60 Anfragen und zwei Übertragungen ist historisch. Sie belegt keine solchen aktuellen Tarifgrenzen für WebDAV oder S3. Lesen Sie den Implementierungshinweis unten. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Aktuelle Durchsetzung bei Protokollen

Der am 2026-10-22 geprüfte Code behandelt WebDAV, S3 und SFTP anders als gewöhnliches REST: Tarifgrenzen beschränken weder die Anzahl der Protokollanfragen noch gleichzeitige Übertragungen. Ausdrückliche Anfrage-/Parallelitätsgrenzen je API-Schlüssel oder Rolle gelten weiter, ebenso tarifliche Tagesgrenzen ausgehender Daten. Die Missbrauchsdrossel des Gateways arbeitet unabhängig davon. Die Byteobergrenze kommt aus dem aktiven Tarifkatalog. Ein statischer Ersatzwert belegt nicht das aktuell produktiv konfigurierte Kontingent.

Ordnen Sie aktuelle S3-/WebDAV-Ablehnungen daher nach ihrer konkreten Ursache ein. Die früher veröffentlichten 60 Anfragen pro Minute und zwei gleichzeitigen Übertragungen erklären sie allein nicht. Nutzen Sie die genaue Schlüssel-/Rollen- oder Drosselmeldung und, falls vorhanden, Retry-After.

## Was bei Erreichen einer Grenze passiert

Fair-Use-Übertragungskontingente pausieren weitere Arbeit, statt jede Übertragung zu verlangsamen. Anfragen über der Grenze werden bis zum Zurücksetzen des Zeitfensters abgelehnt. Freigabelinks können vorübergehend eine Auslastungsseite zeigen. Laufende Übertragungen dürfen zu Ende laufen. Dateien werden dabei weder gelöscht noch Zugangsdaten widerrufen.

Anzahlgrenzen wirken anders: Drei bestehende API-Schlüssel funktionieren weiter. Ein weiterer lässt sich erst nach dem Löschen eines Schlüssels oder einem Tarifwechsel erstellen. Auch fünf aktive kostenlose Freigabelinks bleiben aktiv. Widerrufen Sie vor einem neuen Link einen alten oder warten Sie auf dessen Gültigkeitsende.

Die Aufbewahrung endet durch eine geplante Bereinigung, nicht durch einen Nutzungszähler. Ältere kostenlose Dateiversionen können nach der Frist automatisch entfernt werden. Der Papierkorb wird planmäßig endgültig geleert. Alte Aktivitäten verlassen den sichtbaren Verlauf. Die aktuelle Version einer vorhandenen Datei entfernt die Versionsbereinigung nicht.

## Keine Egress-Gebühr bedeutet nicht unbegrenzte kostenlose Übertragung

Dosya berechnet keine Egress-Gebühr pro Gigabyte. Im kostenlosen Tarif gelten dennoch dokumentierte tägliche Fair-Use-Kontingente für API-/Protokollzugangsdaten und öffentliche Freigabelink-Downloads. Ist eines erreicht, pausiert die Arbeit bis zum Zurücksetzen seines Zeitfensters. Es entstehen keine unerwarteten Übertragungsgebühren.

Für bezahlte Tarife wird derzeit keine tarifliche Standardmessung für API, WebDAV und S3 angegeben; Freigabelink-Downloads werden ohne Mengenmessung angeboten. Allgemeine Anfragelimits gegen Missbrauch und für Sicherheit können weiter für alle Tarife gelten. Prüfen Sie für Protokollaufgaben die Entwicklerreferenz. Fragen Sie den Support, bevor Sie ein persönliches Speicherkonto als öffentliches Verteilungsbackend einsetzen.

## Erwartetes Ergebnis

Sie erkennen, ob Speicherkapazität, zeitgebundenes Übertragungskontingent, Objektzahl oder Aufbewahrungsfrist das Verhalten erklärt. Sie kennen die Speicheranzeige des aktuellen Workspaces und wissen, ob Sie auf das Zurücksetzen warten, Ungenutztes entfernen, etwas innerhalb der Aufbewahrungsfrist wiederherstellen oder aktuelle bezahlte Tarife prüfen sollten.

## Grenzen und Prüfdatum

Diese Anleitung hält die am 2026-10-12 geprüfte öffentliche Richtlinie fest und ergänzt eine eng begrenzte Implementierungsprüfung vom 2026-10-22. [Fair-Use-Seite](https://dosya.dev/fair-use/) und [Preisseite](https://dosya.dev/pricing/) beschreiben öffentliche Richtlinien. Der aktuelle Protokollcode trennt Tarifgrenzen von ausdrücklichen Zugriffsgrenzen. Genaue aktive Bytegrenzen, Rücksetzzeit und Zähler stammen aus dem geladenen Tarifkatalog und der Produktantwort. Diese Quelltextprüfung fragte keinen produktiven Tarifkatalog ab. Neue Zugangsdaten ändern nicht zwangsläufig das kontoweite Freigabekontingent.

## Fehlerbehebung

**Ein Upload meldet zu wenig Speicher.** Prüfen Sie den aktiven Workspace und die Seitenleistenanzeige. Entfernen Sie unnötige Daten, prüfen Sie den Papierkorb und gespeicherte Versionen oder erweitern Sie die Kapazität. Ein Workspace-Wechsel ändert die angezeigte Kapazität.

**Ein API-, WebDAV- oder S3-Client meldet ein Anfragelimit.** Stoppen Sie schnelle automatische Wiederholungen und lesen Sie die genaue Ablehnung. WebDAV, S3 und SFTP haben keine tariflichen Anfragezahl-/Parallelitätsgrenzen. Ausdrückliche Schlüssel-/Rollengrenzen, tägliche Egress-Grenzen und unabhängige Missbrauchsdrosseln können weiterhin zu Ablehnungen führen. REST kann zusätzlich die für diese Oberfläche geladenen Tarifgrenzen erhalten. Beachten Sie Retry-After, falls vorhanden. Reduzieren Sie bei einer ausdrücklichen Ablehnung wegen Parallelität die Anzahl gleichzeitiger Übertragungen und warten Sie auf das passende Bytefenster. Nicht jeder 429 bedeutet die kostenlose Tarifgrenze von 60 Anfragen pro Minute.

**Ein öffentlicher Freigabelink zeigt vorübergehend eine Auslastungsseite.** Das Konto hat eventuell seine kostenlosen 10 GB Freigabelink-Downloads pro Tag ausgeliefert. Link und Quelldatei bleiben intakt. Besucher können nach dem Zurücksetzen des Tagesfensters zurückkehren.

**Dosya erstellt keinen weiteren Freigabelink.** Kostenlos sind fünf aktive Links zugleich erlaubt. Widerrufen Sie einen ungenutzten oder warten Sie auf dessen Gültigkeitsende. Kostenlose Links gelten bis zu sieben Tage.

**Dosya erstellt keinen weiteren Workspace oder lädt kein Mitglied ein.** Kostenlos können Sie derzeit drei Workspaces besitzen, mit je fünf Mitgliedern einschließlich des Inhabers. Bestehende Workspaces und Mitglieder werden bei Erreichen der Grenze nicht entfernt.

**Eine alte Version, gelöschte Datei oder Aktivität fehlt.** Prüfen Sie die jeweilige kostenlose Aufbewahrungsfrist von sieben Tagen. Stellen Sie Elemente rechtzeitig wieder her. Nach der Bereinigung stellt ein Tarifwechsel den entfernten Verlauf nicht wieder her.

## Häufige Fragen

### Endet der kostenlose Tarif irgendwann?

Nein. Der veröffentlichte kostenlose Tarif ist unbefristet, beginnt mit 5 GB und verlangt keine Karte.

### Fehlen im kostenlosen Tarif Funktionen?

Manche Funktionen erfordern einen bezahlten Tarif, darunter Workspace-Branding und das Teilen Ihres Speichers mit Familienmitgliedern. Kostenlos können Sie weiterhin einem fremden Familientarif beitreten. Die aktuelle Preisseite nennt Live-Chat für bezahlte Tarife. Support-Tickets gibt es auch kostenlos. Zudem gelten niedrigere Kontingente und kürzere Aufbewahrungsfristen. Prüfen Sie vor der Wahl den [aktuellen Tarifvergleich](https://dosya.dev/pricing/).

### Berechnet Dosya Gebühren, wenn ich zu viele Daten übertrage?

Es gibt keine Egress-Gebühr pro Gigabyte. Das jeweilige kostenlose Kontingent pausiert weitere Anfragen oder Downloads bis es zurückgesetzt wird.

### Zählt der Beitritt zu fremden Workspaces zu meinen drei eigenen?

Nein. Die veröffentlichte Grenze gilt für Workspaces, deren Inhaber Sie sind.

## Weitere Anleitungen

- [Konto erstellen und E-Mail verifizieren](/account/create-and-verify-account)
- [Freigabelink erstellen](/sharing/create-link)
- [Workspace erstellen und Speicherort wählen](/workspaces/create-and-choose-region)
- [API-Schlüssel erstellen und schützen](/developers/api-key)
