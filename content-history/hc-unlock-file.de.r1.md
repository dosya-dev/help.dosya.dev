---
{
  "articleId": "hc-unlock-file",
  "locale": "de",
  "revision": 1,
  "title": "Geschützte Datei entsperren",
  "summary": "Öffnen Sie eine passwortgesperrte Cloud-Datei mit dem aktuellen Passwort. Beachten Sie die Sperre nach fünf Fehlversuchen und die persönliche Zugriffserlaubnis für eine Stunde.",
  "category": "files",
  "articleSlug": "unlock-file",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 Quellcode anhand von apps/web/src/pages/files.tsx, apps/web/src/components/file-detail-panel.tsx, apps/api/src/pages/api/files/[id]/unlock.ts, apps/api/src/lib/rate-limit.ts, apps/api/src/lib/unlock-throttle.ts, apps/api/src/lib/repo/repo-d1/files.ts, apps/api/src/lib/download-guard.ts und apps/api/src/pages/api/files/[id]/lock.ts geprüft. Bestätigt: genaue Eingabeaufforderung und Fehler, fünf Anfragen je Isolat in 900 Sekunden, gespeicherte 900-Sekunden-Sperre beim fünften Fehler, personenbezogenes Token für 3.600 Sekunden, Ersetzen vorheriger Token, Verbergung, Ordnerbeschränkung sowie temporärer Zugriff im Unterschied zum Aufheben der Sperre. Nur lokale Quellprüfung. Keine Zugangsdaten im Produktivbetrieb eingegeben.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "Datei entsperren",
    "Datei- und Ordnerschutz",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "b51f124f9ded1a9261e0b30cde5ddf78a0913bfe639e9dcd7cdcb49796fee5cf"
}
---
Das Öffnen einer passwortgesperrten Datei gewährt Ihrem Konto temporären Zugriff. Die gespeicherte Sperre wird weder entfernt noch abgeschwächt. Die Datei muss außerdem sichtbar, innerhalb Ihres zugewiesenen Ordnerzugriffs und durch Ihre Workspace-Mitgliedschaft zugänglich sein.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unlock-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/unlock-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/unlock-file-workflow-map-2026-10-14.webp" alt="Datei entsperren: gesperrte Zeile öffnen, Passwort eingeben, Fehlerzustände prüfen und persönliches Zugriffstoken für eine Stunde erhalten." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Öffnen Sie die vorgesehene Datei, senden Sie einmal ihr aktuelles Passwort und prüfen Sie, ob Vorschau oder Dateidetails mit der temporären Freigabe erscheinen. <a class="workflow-map-full" href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unlock-file-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Suchen Sie die Datei unter **Dateien** und wählen Sie die Zeile, den Namen oder die Vorschauaktion. Bei **Passwort**-Schutz öffnet sich statt Vorschau oder Details der Dialog **Gesperrte Datei**.
2. Prüfen Sie den Dateinamen unter **Geben Sie das Passwort für _Dateiname_ ein.** So senden Sie kein gültiges Sperrpasswort an eine ähnlich benannte Datei in einem anderen Ordner.
3. Geben Sie das aktuelle Passwort unter **Passwort eingeben** ein und wählen Sie **Entsperren**. Eine leere oder nur aus Leerraum bestehende API-Anfrage wird mit `Password is required` abgelehnt.
4. Wechseln Sie nach Erfolg zur ursprünglich gewünschten Ansicht. dosya stellt ein Token je Mitglied und Datei für 3.600 Sekunden aus. Ältere Token desselben Kontos für diese Datei werden ersetzt.
5. Prüfen Sie sensible Aktionen erneut, bevor Sie sie ausführen. Temporäres Entsperren erfüllt die Passwortprüfung. Download, Bearbeiten, Teilen, Verschieben und Löschen prüfen weiterhin ihre eigenen Rollen-, Sperrmodus- und übergeordneten Ordnerregeln.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="dosya-Schutzdialog mit Password-Zugriff im Unterschied zu den Dateimodi Unlocked und View only." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Temporärer Passwortzugriff lässt den Modus **Password** bestehen. Nur über die getrennte Sperreinstellung lässt sich **Unlocked** wählen und der Schutz entfernen. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Der Webclient merkt sich das Token in der aktuellen Dateiseitensitzung. Neuladen oder eine neue Browsersitzung kann das Passwort vor Ende der serverseitigen Stunde erneut verlangen, weil dem Client die Tokenzeichenfolge fehlt. Auch nach Ende der Gültigkeit verlangt die nächste geschützte Anfrage das Passwort erneut. Andere Mitglieder erhalten Ihre Freigabe nie.

Bei einem falschen Wert erscheint `Incorrect password` und das Feld wird geleert. Vor der Prüfung des gespeicherten Dateizustands lässt ein Worker-Isolat höchstens fünf Anfragen für dieselbe Datei und IP in 900 Sekunden zu. Dieses lokale Anfragelimit antwortet mit `Too many requests`, HTTP 429 und dem Header `Retry-After`. Sein Zähler wird nicht mit anderen Isolaten geteilt.

Falsche Passwörter erhöhen getrennt davon einen gespeicherten Dateizähler über IP-Adressen und verstrichene Zeit hinweg. Das fünfte falsche Passwort löst eine Sperre von 900 Sekunden aus; die Antwort lautet noch `Incorrect password`. Spätere Anfragen, die diese Prüfung erreichen, erhalten `Too many attempts, try again later.` Ein richtiges Passwort, ein Passwortwechsel oder das Aufheben der Sperre setzt den Zähler zurück.

`This file is not locked with a password` bedeutet, dass sich der Modus vor dem Senden geändert hat. `File not found` kann auch eine verborgene Datei oder ein Element außerhalb des zugewiesenen Ordnerzugriffs vor Offenlegung schützen. `Access denied` weist auf fehlende Workspace-Mitgliedschaft hin. Bei Verbindungsfehlern erscheint **Server nicht erreichbar. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.** Der eingegebene Wert bleibt für einen neuen Versuch nach Rückkehr der Verbindung erhalten.

Verwechseln Sie **Entsperren** im Zeilenmenü nicht mit dieser Passwortabfrage. Mit der Berechtigung **Dateien und Ordner sperren** öffnet das Menü die Sperreinstellungen und erlaubt **Sperre aufheben** ohne bisheriges Passwort. Das Aufheben des Modus betrifft alle Mitglieder und löst eine erneute Prüfung von Freigabe und Synchronisierung aus. Die Passworteingabe betrifft nur die temporäre Sitzung des anfragenden Mitglieds.

## Erwartetes Ergebnis

Die gewünschte Dateiansicht öffnet sich für Ihr Konto. Der Modus bleibt **Passwort**. Andere Mitglieder sehen weiter eine Sperre. Der Zugriff endet nach einer Stunde oder bei Verlust des Tokens im Client, je nachdem, was zuerst eintritt.

## Weitere Anleitungen

- [Dateien sperren und verbergen](/files/lock-and-hide)
- [Workspace-Richtlinien](/workspaces/policies)