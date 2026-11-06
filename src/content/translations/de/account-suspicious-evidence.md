---
{
  "articleId": "hc-account-suspicious-evidence",
  "locale": "de",
  "revision": 1,
  "title": "Verdächtige Kontoaktivitäten für den Support dokumentieren",
  "summary": "Erfassen Sie für den Support Sitzungszeit, Gerät, Browser und verfügbare IP- und geografische Angaben. Halten Sie Passwörter, Codes, Cookies und Schlüssel geheim.",
  "category": "account",
  "articleSlug": "account-suspicious-evidence",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/profile/sessions.tsx, apps/web/src/pages/profile/shared.tsx und apps/api/src/pages/api/me/sessions/index.ts geprüft. Der Eingang beim Produktionssupport wurde nicht getestet.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "Belege für verdächtige Kontoaktivität",
    "Kontositzungen und Sicherheit prüfen",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "56bc9319fb3feb93ad4ebcc3481509648529fd61e577b5d6a97981a38adbdafd"
}
---
Prüfen Sie vor dem Kontakt mit dem Support eine unbekannte Anmeldung unter **Profil → Sitzungen**. Die kontoweite Liste erfordert eine authentifizierte Browsersitzung.


<figure class="help-screenshot"><a href="/screenshots/account-suspicious-evidence-help-workflow-2026-10-14.webp"><img src="/screenshots/account-suspicious-evidence-help-workflow-2026-10-14.webp" alt="Sitzungsprüfung mit unbekanntem Gerät, Current-Markierung und Revoke all other sessions." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Erfassen Sie zuerst die verdächtigen Sitzungsdetails. Wählen Sie dann Revoke all other sessions und warten Sie auf Sessions revoked. <a href="/screenshots/account-suspicious-evidence-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Suchen Sie die fragliche Zeile unter **Aktive Sitzungen**. Notieren Sie Gerät, Browser, verfügbare IP- oder geografische Angaben und relative Aktivitätszeit. Prüfen Sie, ob eine andere Zeile die Markierung **Aktuell** trägt.
2. Notieren Sie die Zeitzone Ihres Geräts und die genaue Dosya-URL oder betroffene Workspace-/Datei-ID. Beschreiben Sie die beobachtete Aktion sowie ihr erstes und letztes Auftreten.
3. Speichern Sie relevante Benachrichtigungs- oder Fehlertexte wortgetreu. Fügen Sie einen geschwärzten Screenshot hinzu, wenn er die betroffene Zeile oder Ressource verdeutlicht.
4. Wählen Sie **Alle anderen Sitzungen beenden**, wenn Sie eine oder mehrere andere Sitzungen nicht erkennen. **Sitzungen widerrufen** bestätigt den Erfolg und meldet diese Sitzungen ab. Die aktuelle bleibt bestehen.
5. Senden Sie die Belege über den vertraulichen Supportkanal. Lassen Sie Passwörter, E-Mail-Bestätigungscodes, Zwei-Faktor-Codes, Wiederherstellungsschlüssel, API-Schlüssel, Sitzungscookies, Freigabepasswörter und vollständige Kartendaten weg.

Die erfolgreiche Sammelaktion löscht andere Browsersitzungen, widerruft andere mobile Tokens und plant die Invalidierung ihrer Cache-Einträge. Die Aktion stellt ungespeicherte Arbeit auf betroffenen Geräten nicht wieder her. Ist die verdächtige Sitzung die aktuelle, sichern Sie das Konto über ein anderes vertrauenswürdiges Gerät und ändern Sie das Passwort. Die Sammelaktion erhält absichtlich die Sitzung, von der aus sie ausgeführt wird.


<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Sitzungsseite mit Gerät, Browser, verfügbaren IP- oder geografischen Angaben, letzter Aktivität und Current-Status als Beleg." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Notieren Sie die Angaben zu Ihrem Konto aus den Sitzungszeilen. Passwörter, Codes, Cookies und Sicherheitsschlüssel gehören nicht in den Bericht. <a href="/screenshots/sessions-review-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Support erhält einen nachvollziehbaren zeitlichen Verlauf zu einer bestimmten Sitzung und Ressource, ohne wiederverwendbare Zugangsdaten. Nach dem Widerruf bleiben die aktuelle Browsersitzung, mit ihr verknüpfte Zugangsdaten für Files oder File Provider auf demselben Gerät und alle danach angemeldeten Sitzungen bestehen.

Zeigt die Sitzungsseite **Keine Sitzungen** oder lädt sie nicht, laden Sie sie im angemeldeten Zustand neu und notieren Sie die Fehlerzeit. Misslingt die Sammelaktion, erscheint **Widerruf nicht möglich.** mit der Servermeldung. Nehmen Sie erst bei **Sitzungen widerrufen** an, dass andere Geräte abgemeldet wurden.

## Weitere Anleitungen

- [Prüfen Sie aktive Sitzungen](/account/sessions)
- [Reagieren Sie auf verdächtige Aktivitäten](/account/suspicious-activity)
