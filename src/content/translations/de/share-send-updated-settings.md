---
{
  "articleId": "hc-share-send-updated-settings",
  "locale": "de",
  "revision": 1,
  "title": "Empfänger nach Änderung eines Freigabelinks informieren",
  "summary": "Ändern Sie einen aktiven Link mobil, behalten Sie seine URL und testen Sie die neuen Zugriffsregeln. Teilen Sie bestehenden Empfängern genau mit, was nun gilt.",
  "category": "sharing",
  "articleSlug": "share-send-updated-settings",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelles Quellverhalten am 2026-10-14 lokal geprüft; Produktionsbereitstellung nicht verifiziert. Quellen: apps/mobile/src/share/EditShareSheet.tsx, apps/mobile/src/share/api.ts, apps/mobile/src/share/payload.ts, apps/api/src/pages/api/shares/[id].ts, apps/api/src/lib/share/apply-update.ts, apps/api/src/lib/share/update.ts, apps/api/src/lib/share/access.ts, apps/api/src/lib/auth.ts, apps/web/src/pages/shared.tsx.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "Freigabelink nach Änderung senden",
    "Versand und Nutzung von Freigabelinks",
    "dosya-Hilfe",
    "Dateifreigabe"
  ],
  "sourceRevision": 5,
  "sourceHash": "1d67df3b7480a7774353743a499ffd0df80afcec24190b74099a26041e790ed7"
}
---
Die aktuelle mobile App kann eine aktive Freigabe direkt ändern. Die Web-Seite Freigabe kann das nicht. Speichern behält die URL und ersetzt die gewählten Einstellungen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-send-updated-settings-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" alt="Vier Schritte: Link bearbeiten öffnen, mobile Einstellungen ändern, geleerte Empfängerliste beachten und unveränderte URL ohne frühere Cookies testen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Speichern Sie unterstützte Änderungen am bestehenden Token. Beachten Sie Grenzen der mobilen Empfängerliste und 30-Minuten-Freigaben. Testen Sie die Regeln ohne alte Cookies. <a class="workflow-map-full" href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie mobil **Freigaben** → **Meine Freigaben**, den aktiven Link, **Ändern** und **Link bearbeiten**. Der Editor erklärt **Die Adresse bleibt gleich. Änderungen gelten sofort nach dem Speichern.**
2. Ändern Sie nur gewünschte Werte: **Gültig bis**, **Passwort**, **Nur ansehen, keine Downloads**, **Zugriff für** oder **Download-Obergrenze**. Einladungsadressen lassen sich hier weder hinzufügen noch entfernen.
3. Neue Passwörter brauchen mindestens 8 Zeichen. Lassen Sie das Feld leer, um das bisherige zu behalten. Das Deaktivieren wird abgelehnt, wenn im Workspace ein Passwort vorgeschrieben ist oder weiterhin eine vollständige Sperre besteht.
4. Für einen beschränkten Zugriff muss die vorhandene Liste mindestens eine Adresse enthalten. Beim Wechsel von beschränkt zu öffentlich wird sie geleert. Mobil lässt sich der Link danach nicht erneut beschränken. Erstellen Sie bei Bedarf einen neuen E-Mail-beschränkten Link. Eine Download-Obergrenze muss mindestens der bereits beanspruchten Anzahl entsprechen und höchstens 10.000 sein.
5. Wählen Sie **Speichern**. Dasselbe Freigabetoken bleibt aktiv. Eine Passwortänderung setzt dessen Entsperrfehlersperre zurück. Öffentlicher Zugriff leert die bisherige Empfängerliste.
6. Testen Sie neue Prüfungen und Downloads über die bestehende URL in einem frischen privaten Fenster. Informieren Sie Empfänger über Änderungen. Browser mit einer früheren Empfänger- oder Passwortfreigabe können wegen des unveränderten Tokens bis zu 30 Minuten Zugriff behalten. Testen Sie die aktuellen Regeln ohne frühere Cookies.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Freigabebestätigung mit URL, die bei späterer mobiler Änderung der aktiven Einstellungen gleich bleibt." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Nutzen Sie nach **Speichern** dieselbe erstellte URL weiter. Nur die durchgesetzten Zugriffsregeln ändern sich. <a href="/screenshots/share-created-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die bestehende URL setzt gespeicherte Regeln bei frischen Browserbesuchen durch und behält ihre Analysedaten. Bereits berechtigte Browser können tokengebundenen Empfänger- oder Passwortzugriff bis zu 30 Minuten behalten.

**Die aktuelle Web-App bietet Kopieren, Analyse und Widerruf, aber keinen Editor für Freigabeeinstellungen.**
**Widerrufene Links sind endgültig beendet und lassen sich nicht reaktivieren.**

## Weitere Anleitungen

- [Freigabelink erstellen](/sharing/create-link)
- [Zustellung prüfen](/sharing/audit-delivery)
