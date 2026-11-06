---
{
  "articleId": "hc-signin-check-session-after-reset",
  "locale": "de",
  "revision": 1,
  "title": "Sitzungen nach dem Zurücksetzen des Passworts prüfen",
  "summary": "Prüfen Sie das neue Passwort und den zweiten Faktor. Vergewissern Sie sich dann, dass das Zurücksetzen alle früheren Browser- und Mobilsitzungen entfernt hat.",
  "category": "account",
  "articleSlug": "signin-check-session-after-reset",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand lokaler Produktquellen und relevanter Tests geprüft: aktuelles Webformular zum Zurücksetzen, Passwort-Reset-API, Widerruf von Browser- und Mobilzugangsdaten, Zwei-Faktor-Abfrage und Sitzungsseite. Screenshots nutzen ein isoliertes Konto. Eng begrenzte Quellkorrektur am 2026-10-23 anhand von apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts und src/pages/contact.astro geprüft. Cache-Verteilung und gegebenenfalls Erhalt der mit dem Aufrufer verknüpften Zugangsdaten präzisiert, Webwiderruf und Kontaktanweisungen im abgemeldeten Zustand angeglichen sowie das TOTP-Fenster mit drei Zeitschritten von der tolerierten Uhrzeitabweichung unterschieden. Bestehendes Prüfdatum des Gesamtartikels und Aufnahmen behalten ihren ursprünglichen Umfang. Keine Aktion an einem produktiven Konto durchgeführt.",
  "related": [
    "hc-password-reset",
    "hc-sessions",
    "hc-two-factor"
  ],
  "keywords": [
    "Sitzungen nach Passwortzurücksetzung",
    "Geräte nach Passwortänderung abmelden",
    "Dosya-Konto absichern",
    "Sitzungswiderruf bei Passwortzurücksetzung",
    "Kontowiederherstellung"
  ],
  "sourceRevision": 3,
  "sourceHash": "6f4ce5e23fc9334642eac3793f9a01d95863ada42339ecfb96c5e6473b79e305"
}
---
Das Zurücksetzen des Dosya-Passworts widerruft frühere Browser- und Mobilzugangsdaten des Kontos und startet die Cache-Invalidierung. Ein anderes bereits laufendes Worker-Isolat oder ein Edge-Cache kann die zwischengespeicherte Autorisierung kurz beibehalten. Ohne eingerichteten zweiten Faktor erhält der Browser eine neue Sitzung. Mit Zwei-Faktor-Authentifizierung muss zuerst die Bestätigungsabfrage abgeschlossen werden.

## Bevor Sie beginnen

- Nutzen Sie die neueste E-Mail zum Zurücksetzen und schließen Sie den Vorgang auf einem vertrauten Gerät ab.
- Geben Sie Zurücksetz-URL, neues Passwort und Zwei-Faktor-Code niemals weiter.
- Behalten Sie Zugriff auf die Konto-E-Mail und die eingerichtete Authentifizierungs-App oder den E-Mail-Faktor.
- Haben Sie das Zurücksetzen nicht angefordert, unterbrechen Sie den Vorgang und sichern Sie zuerst das E-Mail-Konto.

## Schritte: Zurücksetzen und aktuelle Sitzung prüfen

1. Öffnen Sie den Zurücksetzlink. Geben Sie das neue Passwort zweimal ein und beachten Sie alle Regeln der Passwortstärkeanzeige.
2. Wählen Sie **Zurücksetzen** einmal. Der Link ist nur einmal nutzbar. Nach erfolgreicher Nutzung meldet ein weiterer Versuch, dass er bereits verwendet wurde.
3. Öffnet Dosya die Zwei-Faktor-Seite, geben Sie den erwarteten Code ein. Das Passwort ist bereits geändert. Der Code entscheidet über die neue Anmeldesitzung.
4. Meldet Dosya, das Passwort sei geändert, der Bestätigungscode aber nicht versendet worden, kehren Sie zur Anmeldung zurück. Starten Sie mit dem neuen Passwort eine neue Abfrage.
5. Öffnen Sie nach wiederhergestelltem Zugriff **Profil → Sitzungen**.
6. Prüfen Sie, ob die aktuelle Sitzung nach dem Zurücksetzen vorhanden ist und frühere Browser oder Telefone fehlen. Sie werden automatisch widerrufen.
7. Testen Sie nach abgeschlossener Cache-Invalidierung eine neue authentifizierte Anfrage auf einem anderen Gerät unter Ihrer Kontrolle. Mit den alten Zugangsdaten sollte eine erneute Anmeldung nötig und kein weiterer authentifizierter Zugriff möglich sein.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="Dosya-Seite Set a new password mit Feldern für Passwort und Bestätigung." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Schließen Sie das Zurücksetzen auf einem vertrauenswürdigen Gerät ab. Das Absenden macht frühere Browser- und Mobilzugangsdaten ungültig. <a href="/screenshots/account-password-reset-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Das neue Passwort funktioniert, die erforderliche Zwei-Faktor-Prüfung ist abgeschlossen und **Sitzungen** enthält nur danach erstellte Sitzungen. Nach abgeschlossener Cache-Invalidierung erfordern neue Anfragen mit allen älteren Browser- und Mobilzugangsdaten eine erneute Authentifizierung.

## Grenzen und wichtige Details

- Das Zurücksetzen widerruft Browsersitzungen und mobile Zugangsdaten zur Erneuerung, auch für währenddessen nicht verbundene Geräte.
- Ein Konto mit Zwei-Faktor-Authentifizierung erhält erst nach erfolgreichem zweiten Faktor eine vollständige Sitzung.
- Eine Passwortänderung ersetzt keine API-Schlüssel oder Zugangsdaten externer Integrationen. Prüfen Sie diese gesondert bei möglicher Offenlegung.
- Gerätebezeichnung oder geografische Angabe einer Sitzung können ungenau sein. Beziehen Sie Zeitpunkt und eigene Aktivitäten ein.

## Fehlerbehebung

**Das neue Passwort funktioniert, doch Dosya verlangt einen Code.** Bei eingerichteter Zwei-Faktor-Authentifizierung ist das vorgesehen. Schließen Sie die Abfrage mit der eingerichteten Methode ab.

**Ein altes Gerät zeigt noch Inhalte aus dem Cache.** Laden Sie nach abgeschlossener Cache-Invalidierung neu und versuchen Sie eine neue authentifizierte Aktion. Die widerrufenen Zugangsdaten sollten trotz alter sichtbarer Ansicht abgewiesen werden.

**Eine unbekannte neue Sitzung bleibt sichtbar.** Widerrufen Sie sie sofort. Sichern Sie E-Mail-Konto und Zwei-Faktor-Methode. Kontaktieren Sie den Support vertraulich mit nicht geheimen Zeitangaben und Gerätebezeichnungen.

## Weitere Anleitungen

- [Passwort zurücksetzen](/account/reset-password)
- [Aktive Sitzungen prüfen](/account/sessions)
- [Zwei-Faktor-Authentifizierung nutzen](/account/two-factor)
