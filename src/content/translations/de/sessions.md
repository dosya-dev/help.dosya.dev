---
{
  "articleId": "hc-sessions",
  "locale": "de",
  "revision": 1,
  "title": "Aktive Sitzungen prüfen",
  "summary": "Prüfen Sie im Profil die angemeldeten Geräte, identifizieren Sie Ihre aktuelle Sitzung und beenden Sie andere Sitzungen, die Sie nicht mehr benötigen.",
  "category": "account",
  "articleSlug": "sessions",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Mit isolierter lokaler aktueller Web-App und API am 2026-10-10 geprüft: Eine weitere echte Anmeldung wurde widerrufen und lieferte 401, während die aktuelle Sitzung authentifiziert blieb. Echte Vorher-Nachher-Screenshots geprüft. Weitere Sitzungstypen anhand des Quelltexts geprüft; Produktivumgebung nicht geprüft. Bild und wiederholte Texte anhand der bestehenden Aufgabenanweisungen und des Screenshot-Motivs geprüft; Migration: apps/help/scripts/rewrite-task-copy.mjs. Produktverhalten und Bilddateien unverändert. Gezielte Quellkorrektur am 2026-10-23 anhand von apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts und apps/api/src/lib/kv-cache.ts geprüft. Cache-Weitergabe und Prüfung mit einer neuen Anfrage präzisiert; mit dem Aufrufer verknüpfte Zugangsdaten bleiben erhalten. Prüftermin und Aufnahmen des vollständigen Artikels behalten ihren ursprünglichen Geltungsbereich. Keine Kontoaktion in der Produktivumgebung ausgeführt.",
  "related": [
    "hc-two-factor",
    "hc-api-key"
  ],
  "keywords": [
    "Sitzungen",
    "Geräte",
    "abmelden",
    "widerrufen",
    "Anmeldung",
    "Konto"
  ],
  "sourceRevision": 3,
  "sourceHash": "a0baa4197f9ec613202f04b0729bb91bb949202bec6b9f30e9cbba47bdb19dec"
}
---
Öffnen Sie **Profil → Sitzungen**, um die an Ihrem Konto angemeldeten Geräte zu prüfen. **Aktuell** kennzeichnet Ihre derzeitige Sitzung. Wählen Sie **Alle anderen Sitzungen beenden**, um die anderen Sitzungen zu beenden und Ihre aktuelle Sitzung beizubehalten.

## Bevor Sie beginnen

- Melden Sie sich auf einem Gerät an, das Sie weiter nutzen möchten. Die Sitzung, von der aus Sie den Widerruf ausführen, bleibt erhalten.
- Informieren Sie alle, die Ihr Konto auf einem anderen Gerät nutzen, dass eine erneute Anmeldung nötig sein kann. Betroffene Desktop- oder Mobil-Apps benötigen sie möglicherweise, bevor sie mit authentifiziertem Zugriff weiterarbeiten können.
- Schließen Sie benötigte Arbeiten auf anderen angemeldeten Geräten vor dem Widerruf ab.
- Geht es um ein verbundenes Skript oder eine Integration, prüfen Sie auch **Profil → API-Schlüssel**. API-Schlüssel werden getrennt von angemeldeten Sitzungen verwaltet.

## Schritte: Geräte prüfen

1. **Profil öffnen.** Wählen Sie beim Avatar in der oberen Leiste **Kontomenü** und dann **Profil**.
2. **Sitzungen suchen.** Wählen Sie in der Profilnavigation **Sitzungen** oder öffnen Sie [die Sitzungsseite](https://app.dosya.dev/profile/sessions). Suchen Sie die Überschrift **Aktive Sitzungen**.
3. **Diese Sitzung erkennen.** Suchen Sie die Zeile mit **Aktuell**. Nehmen Sie sie als Bezugspunkt, bevor Sie andere Sitzungen beenden.
4. **Andere Zeilen prüfen.** Prüfen Sie Gerätebezeichnungen und die darunter aufgeführten Details. Bei Browsersitzungen können Browser, geografische Lage, IP-Adresse und eine relative Zeitangabe erscheinen, sofern verfügbar. Zeilen für Mobil-Apps bezeichnen die Dosya-App.
5. **Über andere Sitzungen entscheiden.** Getrennte Browseranmeldungen können eigene Zeilen erzeugen, auch auf demselben Gerät. Unbekannte Bezeichnungen sind ein Anlass zur Prüfung und kein Nachweis für die Identität einer bestimmten Person.

<figure class="help-screenshot">
  <a href="/screenshots/sessions-review-2026-10-10.webp">
    <img src="/screenshots/sessions-review-2026-10-10.webp" alt="Active sessions mit zwei Anmeldezeilen. Markierung 1 zeigt Current, Markierung 2 Revoke all other sessions." width="1160" height="730" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Erkennen Sie die beizubehaltende Sitzung an Current. <strong>2.</strong> Wählen Sie Revoke all other sessions, um die anderen Anmeldungen zu beenden. <a href="/screenshots/sessions-review-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Andere Sitzungen beenden

1. **Auf dem beizubehaltenden Gerät bleiben.** Prüfen Sie, ob neben dessen Zeile **Aktuell** steht.
2. **Alle anderen Sitzungen beenden wählen.** Die Schaltfläche steht unter der Liste, wenn mehr als eine Sitzung aufgeführt ist. In der aktuellen Weboberfläche startet sie den Widerruf direkt, ohne weiteren Bestätigungsdialog.
3. **Ergebnis abwarten.** Bei erfolgreicher Anfrage erscheinen **Sitzungen widerrufen** und **Sie sind jetzt überall sonst abgemeldet.** Die Liste lädt neu.
4. **Verbleibenden Zugriff prüfen.** Ihre aktuelle Sitzung bleibt verfügbar. Sobald die Invalidierung der Cache-Einträge greift, müssen sich andere Geräte mit widerrufener Sitzung bei einer neuen Anfrage erneut authentifizieren. Eine verknüpfte Systemerweiterung des aktuellen Geräts kann ebenfalls erhalten bleiben.

Zum Abmelden des aktuellen Browsers öffnen Sie **Kontomenü** und wählen **Abmelden**.

<figure class="help-screenshot">
  <a href="/screenshots/sessions-revoked-2026-10-10.webp">
    <img src="/screenshots/sessions-revoked-2026-10-10.webp" alt="Active sessions nach dem Widerruf mit einer verbleibenden Zeile. Markierung 1 zeigt deren Current-Kennzeichnung." width="1160" height="730" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Die aktuelle Sitzung bleibt nach dem Widerruf der anderen Testanmeldung verfügbar. <a href="/screenshots/sessions-revoked-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Sie haben die aktiven Sitzungen geprüft und auf Wunsch die anderen Anmeldungen beendet. Der Widerruf betrifft andere Browsersitzungen und Mobil-App-Zugangsdaten, die von dieser Kontoaktion erfasst werden. Ihr Konto und Ihre gespeicherten Dateien werden nicht gelöscht.

## Einschränkungen

- Die aktuelle Weboberfläche bietet **Alle anderen Sitzungen beenden**. Eine einzelne Schaltfläche **Widerrufen** neben jedem Gerät gibt es nicht.
- Gerätebezeichnungen werden aus Clientangaben abgeleitet. Fehlen genauere Angaben, kann eine Zeile **Unknown device** oder **Mobile app** heißen.
- Die Liste ist kein vollständiges Protokoll vergangener Anmeldungen oder Aktivitäten. Bei Browserzeilen beruht die relative Zeit einer anderen Sitzung auf deren Erstellung. Sie belegt nicht die letzte Aktion des Geräts.
- Die Aktion erhält die aktuelle Sitzung und möglicherweise deren verknüpfte Erweiterungen. Es muss daher nicht genau eine Zeile übrig bleiben.
- Die Invalidierung der Cache-Einträge beginnt mit dem Widerruf. Ein anderes bereits aktives Worker-Isolat oder ein Edge-Cache kann die Autorisierung kurz beibehalten. Prüfen Sie die Zugriffsverweigerung mit einer neuen authentifizierten Anfrage auf einem Gerät unter Ihrer Kontrolle, dessen Sitzung Sie widerrufen.
- Der Widerruf löscht keine bereits auf das Gerät heruntergeladenen Dateien. API-Schlüssel und Freigabelinks haben eigene Zugriffskontrollen.

## Fehlerbehebung

Fehlt die Schaltfläche zum Widerruf, prüfen Sie, ob nur eine Sitzung aufgeführt ist. In diesem Fall ist das normal: Es gibt keine weiteren aufgeführten Sitzungen, die Sie widerrufen können.

Sehen Sie **Widerruf nicht möglich.**, lesen Sie die zugehörige Nachricht und prüfen Sie die Verbindung. Ist die aktuelle Anmeldung abgelaufen, melden Sie sich erneut an, öffnen Sie **Sitzungen** und prüfen Sie vor dem nächsten Versuch die Liste.

Zeigt die Seite unerwartet **Keine Sitzungen**, prüfen Sie die Verbindung und laden Sie neu. Eine leere Anzeige allein beweist nicht, dass alle anderen Geräte abgemeldet sind. Bestätigen Sie das Ergebnis, nachdem die Seite erfolgreich geladen wurde.

Wenden Sie sich über den [vertraulichen Supportkanal](https://app.dosya.dev/support) an uns, wenn Sie ein Gerät nicht zuordnen können oder der Widerruf wiederholt scheitert. Nennen Sie dort Gerätebezeichnung und Fehlermeldung. Schwärzen Sie IP-Adressen und andere persönliche Angaben in öffentlich geteilten Screenshots.

## Häufige Fragen

### Meldet „Alle anderen Sitzungen beenden“ mich hier ab?

Die Aktion ist darauf ausgelegt, die Sitzung zu erhalten, von der aus Sie sie ausführen. Wählen Sie **Abmelden** im **Kontomenü**, um Ihre aktuelle Browseranmeldung zu beenden.

### Warum sehe ich mehrere Zeilen für dieselbe Geräteart?

Zeilen stehen für Sitzungen oder App-Zugangsdaten, nicht für einzelne physische Geräte. Mehrere Anmeldungen auf einem Mac können zum Beispiel mehrere **Mac**-Zeilen erzeugen.

### Stoppt dies auch ein Tool, das einen API-Schlüssel nutzt?

API-Schlüssel haben eine eigene Verwaltungsseite. Öffnen Sie **Profil → API-Schlüssel**, suchen Sie den API-Schlüssel und wählen Sie **Widerrufen**, wenn er nicht mehr funktionieren soll. Siehe [API-Schlüssel verwalten](/developers/api-key).

## Verwandte Anleitungen

- [Zwei-Faktor-Authentifizierung aktivieren](/account/two-factor)
- [API-Schlüssel verwalten](/developers/api-key)
- [Bestehendes Tutorial zu Sitzungen ansehen](https://dosya.dev/tutorials/review-your-sessions/)
