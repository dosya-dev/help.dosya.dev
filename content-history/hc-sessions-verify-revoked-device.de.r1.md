---
{
  "articleId": "hc-sessions-verify-revoked-device",
  "locale": "de",
  "revision": 1,
  "title": "Prüfen, ob eine widerrufene Sitzung beendet ist",
  "summary": "Prüfen Sie, ob widerrufene Browser- oder App-Zugangsdaten aus Dosya verschwinden und nach wirksamer Cache-Invalidierung keine neue authentifizierte Anfrage mehr erlauben.",
  "category": "account",
  "articleSlug": "sessions-verify-revoked-device",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/sessions/index.ts und apps/api/src/lib/mobile-auth.ts geprüft. Das Sitzungsverhalten in der Produktion wurde nicht getestet. Gezielte Quellkorrektur am 2026-10-23 anhand von apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts und apps/api/src/lib/kv-cache.ts geprüft. Die Widerrufsprüfung berücksichtigt die Cache-Ausbreitung, statt die Ablehnung der unmittelbar nächsten Anfrage zu versprechen. Das bisherige Prüfdatum des Gesamtartikels und die Aufnahmen behalten ihren ursprünglichen Umfang. Es wurde keine Kontoaktion in der Produktion ausgeführt.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "widerrufene Sitzung prüfen",
    "aktive Sitzungen verwalten",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "bdfd6ad48d04b87c03cb6b3d06330b9d43b87c23ea0ce7b02eeea9f76f9e3959"
}
---
Ein erfolgreicher Widerruf entfernt eine Browsersitzung oder markiert eine mobile Token-Familie als widerrufen. Danach beginnt die Invalidierung des zugehörigen Authentifizierungs-Caches. Andere bereits aktive Worker-Isolate oder Edge-Caches können die Zugriffsfreigabe kurzzeitig beibehalten. Die gerade anfragenden Zugangsdaten können nicht das Ziel sein.

<figure class="help-screenshot"><a href="/screenshots/sessions-verify-revoked-device-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-verify-revoked-device-help-workflow-2026-10-14.webp" alt="Widerruf prüfen: aktualisierte Sitzungsliste, authentifizierte Anfrage auf dem entfernten Gerät und abgelehnter Zugriff." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Zur Prüfung muss die Zielzeile fehlen und eine Serveranfrage abgelehnt werden. Eine zuvor geladene Ansicht kann weiterhin sichtbar bleiben. <a href="/screenshots/sessions-verify-revoked-device-help-workflow-2026-10-14.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Laden Sie nach dem Widerruf auf dem vertrauenswürdigen Gerät **Profil → Sitzungen** neu. Prüfen Sie, ob die Zielzeile verschwunden ist.
2. Haben Sie **Alle anderen Sitzungen beenden** verwendet, muss **Aktuell** erhalten bleiben. Auch verknüpfte Erweiterungen des aufrufenden Geräts können bestehen bleiben, da sie dasselbe Gerät vertreten.
3. Laden Sie auf dem widerrufenen Gerät eine private Route neu oder führen Sie eine authentifizierte Aktion aus. Bereits geladene Ansichten können bis zum nächsten Serverkontakt sichtbar bleiben. Das allein belegt keinen Zugriff.
4. Nach wirksamer Cache-Invalidierung ist für eine neue Anfrage eine Anmeldung nötig, oder es wird ein Authentifizierungsfehler gemeldet. Ein Telefon, dessen Zugangsdaten widerrufen wurden, verliert seine Token-Familie einschließlich verknüpfter Dateien-Erweiterungen.
5. Prüfen Sie die App- oder Push-Mitteilung **A session was signed out**. Sie benennt das Ziel anhand des gespeicherten Browsers/Betriebssystems, der Zeitangabe und der geografischen Angabe oder ersatzweise der IP. Dieses gewöhnliche Ereignis wird nicht per E-Mail gesendet.
6. Kehrt nach einer neuen Anmeldung eine Zeile zurück, vergleichen Sie deren neue Zeit. Eine berechtigte Neuanmeldung erzeugt neue Zugangsdaten.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Sitzungsliste mit zwei „Unknown device“-Browserzeilen, „Current“-Markierung und Schaltfläche „Revoke all other sessions“." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Die Abbildung zeigt unter der Sammelaktion zwei Firefox-Sitzungen mit geografischen Angaben, IP-Adresse und „active now“. <a href="/screenshots/sessions-review-2026-10-10.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

Nach wirksamer Cache-Invalidierung endet der künftige Serverzugriff. Bereits im Cache gespeicherte oder heruntergeladene Inhalte lassen sich so nicht zurückholen. Geht es um lokal verbliebene Inhalte, nutzen Sie die Fernlöschung des Geräts.

## Erwartetes Ergebnis

Der widerrufene Eintrag fehlt in der neu geladenen Liste. Nach wirksamer Cache-Invalidierung erlauben seine alten Zugangsdaten keine neue authentifizierte Anfrage. Erneutes Anmelden ist nötig. Die Mitteilung zum einzelnen Gerät beschreibt die widerrufenen Zugangsdaten, nicht das vertrauenswürdige Gerät, von dem aus der Widerruf erfolgte. Der Sammelwiderruf nennt stattdessen die Gesamtanzahl der Geräte.

## Weitere Anleitungen

- [Aktive Sitzungen prüfen](/account/sessions)
- [Andere Sitzungen widerrufen](/account/revoke-other-sessions)
