---
{
  "articleId": "hc-sessions-identify-current-session",
  "locale": "de",
  "revision": 1,
  "title": "Die aktuelle Dosya-Sitzung erkennen",
  "summary": "Erkennen Sie die Markierung „Aktuell“ und erfahren Sie, wie Cookie und mobiler Token abgeglichen werden. Vermeiden Sie, die gerade auf diesem Gerät verwendeten Zugangsdaten zu widerrufen.",
  "category": "account",
  "articleSlug": "sessions-identify-current-session",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand der Quellen apps/web/src/pages/profile/sessions.tsx und apps/api/src/pages/api/me/sessions/index.ts geprüft. Das Sitzungsverhalten in der Produktion wurde nicht getestet.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "aktuelle Sitzung erkennen",
    "aktive Sitzungen verwalten",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "b2adf15fa79bd4900366576e4bd0af7f752ef0dfc5a4bec70dca879f94168aac"
}
---
Dosya markiert die Zugangsdaten, mit denen **Aktive Sitzungen** geladen wurde, grün mit **Aktuell**. Der Server gleicht das Cookie der Browsersitzung und das mobile Bearer-Token getrennt ab. Die aktuelle Zeile kann daher einen Browser oder die Dosya-App zeigen.

<figure class="help-screenshot"><a href="/screenshots/sessions-identify-current-session-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-identify-current-session-help-workflow-2026-10-14.webp" alt="Aktuelle Sitzung anhand von Markierung, Aktivitätsangabe, Gerätebezeichnung und Abmelderegel erkennen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Ermitteln Sie vor dem Widerruf einzelner oder aller anderen Sitzungen, mit welchen Zugangsdaten die Seite geladen wurde. <a href="/screenshots/sessions-identify-current-session-help-workflow-2026-10-14.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Profil → Sitzungen** auf dem Gerät, das angemeldet bleiben soll.
2. Suchen Sie neben einer Gerätebezeichnung nach **Aktuell**. Die Zusatzangaben enden mit **active now**.
3. Vergleichen Sie beim Browser dessen Namen und die aus der Plattform abgeleitete Gerätebezeichnung: **Mac**, **Windows PC**, **Linux**, **iPhone**, **iPad**, **Android Phone** oder **Android Tablet**. Nicht erkannte Kennungen zeigen **Unknown device**.
4. Mobile Zugangsdaten können als **Mobile app** und **dosya.dev app** erscheinen, wenn der User-Agent das Telefonmodell nicht nennt.
5. Ist keine Zeile als aktuell markiert, halten Sie nicht einfach die neueste für Ihre eigene. Laden Sie neu und melden Sie sich erneut an. Sind beide Zugangsdaten ungültig, kann der Sammelwiderruf **No active session** melden.
6. Melden Sie sich regulär ab, um die aktuelle Sitzung zu beenden. Ein direkter Widerruf der aktuellen Sitzung wird mit **Cannot revoke your current session. Use logout instead.** abgelehnt.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Seite mit zwei Browsersitzungen: Die zweite Zeile „Unknown device“ ist grün als „Current“ markiert. Beide zeigen „active now“." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Die zweite Browserzeile im Bild ist als „Current“ markiert. Beide Zeilen zeigen Firefox, Brisbane, eine IP-Adresse und „active now“. <a href="/screenshots/sessions-review-2026-10-10.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

Verknüpfte Zugangsdaten für iOS-Dateien oder macOS-Dateianbieter gehören zum übergeordneten Gerät. Beim Sammelwiderruf bleiben die vom aufrufenden Gerät erzeugten verknüpften Zugangsdaten erhalten; die anderer Geräte werden entfernt.

## Erwartetes Ergebnis

Die anfragenden Zugangsdaten sind mit **Aktuell** und **active now** gekennzeichnet. Wählen Sie vor **Alle anderen Sitzungen beenden** das Gerät aus, das angemeldet bleiben soll. Orientieren Sie sich nicht allein an der zeitlichen Nähe.

## Weitere Anleitungen

- [Aktive Sitzungen prüfen](/account/sessions)
- [Andere Sitzungen widerrufen](/account/revoke-other-sessions)
