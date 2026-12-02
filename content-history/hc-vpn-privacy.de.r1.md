---
{
  "articleId": "hc-vpn-privacy",
  "locale": "de",
  "revision": 1,
  "title": "Was dosya VPN über Sie erfasst",
  "summary": "Erfahren Sie genau, was dosya VPN beim Verbinden speichert, was es nie sieht oder aufbewahrt, wo Ihr Geräteschlüssel liegt und welchen DNS-Resolver das VPN nutzt.",
  "category": "vpn",
  "articleSlug": "what-we-record",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-11-27 lokal anhand des Quellcodes geprüft: apps/api/migrations/0518_vpn.sql, apps/api/src/lib/vpn/usage.ts, apps/api/src/lib/vpn/lifecycle.ts, apps/api/src/pages/api/internal/vpn/node/sync.ts, apps/api/src/lib/audit/non-audited.ts, apps/api/src/pages/api/vpn/index.ts, apps/vpn-node/image/setup.sh und apps/vpn-node/README.md. Diese Anleitung beschreibt den Dienst, wie er an diesem Datum gebaut war. Sie ist keine Rechtsberatung und ersetzt nicht die Datenschutzerklärung.",
  "related": [
    "hc-vpn-overview",
    "hc-vpn-fair-use",
    "hc-sessions"
  ],
  "keywords": [
    "VPN-Protokolle",
    "keine Logs",
    "VPN-Datenschutz",
    "welche Daten speichert ein VPN",
    "DNS"
  ],
  "sourceRevision": 1,
  "sourceHash": "fc58820727c9686a9ab7fbd9e4c804dc69d432c40a57155896c94f3e7a098746"
}
---
Wir haben dosya VPN so gebaut, dass es so wenig wie möglich speichert und wir den Dienst trotzdem betreiben und seine Limits durchsetzen können. Diese Anleitung zeigt, was das praktisch heißt.

## Was wir nie aufzeichnen

- **Die Websites und Dienste, die Sie nutzen.** Die Server protokollieren keine Ziele, und nichts darüber wird an unsere Systeme gesendet.
- **Den Inhalt Ihres Datenverkehrs.**
- **Die Adresse, von der aus Sie sich verbinden.** VPN-Server melden uns den Verbrauch nur anhand des Geräteschlüssels. Unsere Systeme weisen eine Meldung zurück, die eine Client-Adresse enthält.
- **Ihren privaten Geräteschlüssel.** Er wird auf Ihrem Gerät erzeugt, bei WireGuard-Profilen in Ihrem Browser, und verlässt es nie.

## Was wir speichern

| Was | Warum | Details |
| --- | --- | --- |
| Datenverbrauch pro Monat | Um das Fair-Use-Kontingent anzuwenden | Eine Summe pro Konto für jeden Monat, Upload plus Download. Keine Aufschlüsselung nach Website, App oder VPN-Standort. |
| Ihre VPN-Geräte | Damit Server sie erkennen | Name und Typ, die Sie angegeben haben, der öffentliche Geräteschlüssel sowie wann das Gerät hinzugefügt und wann es entfernt wurde. |
| Wann jedes Gerät zuletzt verbunden war | Um es in Ihrer Geräteliste zu zeigen | Ein Zeitstempel pro Gerät, der aktualisiert wird, solange es verbunden ist. |
| Wer einen Server gestartet hat | Um zu begrenzen, wie viele Server ein Konto startet | Startet Ihr **Connect** einen inaktiven VPN-Standort, zeichnen wir auf, dass Ihr Konto diesen VPN-Standort gestartet hat und wann. Verbinden Sie sich mit einem bereits laufenden VPN-Standort, entsteht kein solcher Eintrag. |

Wir führen keinen Verlauf Ihrer Verbindungen. Abgesehen von den beiden Einträgen oben, dem letzten Verbindungszeitpunkt pro Gerät und den Serverstarts, gibt es keine Liste von Sitzungen, Zeiten oder Dauern.

## Schritte: ansehen, was wir zu Ihrem Konto speichern

1. Melden Sie sich in der Web-App an und öffnen Sie **VPN** in der Seitenleiste.
2. Sehen Sie sich **Your devices** an. Jede Zeile ist ein gespeichertes Gerät mit seinem letzten Verbindungszeitpunkt.
3. Sehen Sie sich **This month** an. Dieser Wert ist die gespeicherte Summe für diesen Monat.

## Erwartetes Ergebnis

Eine Geräteliste und eine Monatssumme sind die an Ihr Konto gebundenen VPN-Daten, die Sie selbst prüfen können. Entfernen Sie dort ein Gerät, kann es sich innerhalb von 2 Minuten nicht mehr verbinden.

## Was ein VPN-Server weiß, während Sie verbunden sind

Für das Routing hält ein laufender Server zwangsläufig aktuelle Adresse und öffentlichen Geräteschlüssel Ihres Geräts im Arbeitsspeicher. Unsere Server sind so eingerichtet, dass Systemprotokolle nur im Arbeitsspeicher liegen, nicht auf der Festplatte. Wird ein Server gelöscht, nachdem sein VPN-Standort inaktiv wurde, ist dieser Speicher weg.

## DNS-Abfragen

Während Sie verbunden sind, sendet Ihr Gerät DNS-Abfragen durch den Tunnel an Quad9 (9.9.9.9 und 149.112.112.112), einen unabhängigen öffentlichen DNS-Resolver. Quad9 sieht die Abfragen vom dosya-Server kommen, nicht von Ihrer Adresse. Wir beantworten und protokollieren diese Abfragen nicht selbst.

## Ihr dosya-Konto ist davon getrennt

Die Anmeldung in einer VPN-App ist eine normale dosya-Anmeldung. Wie jede andere Sitzung erscheint sie in der Sitzungsliste Ihres Kontos mit Gerät und ungefährer geografischer Angabe. Dieser Eintrag betrifft die Anmeldung, nicht das, was Sie über das VPN tun. Siehe die Anleitung [Aktive Sitzungen prüfen](/account/sessions).

Zahlungen für einen Tarif oder ein VPN-Abonnement wickelt unser Zahlungsdienstleister, Apple oder Google ab. Sie werden als Käufe erfasst.

## Was andere weiterhin sehen können

- **Ihr Internetanbieter** sieht, dass Sie verschlüsselten Datenverkehr an einen Server von dosya VPN senden, und wie viel.
- **Websites** sehen die Adresse des dosya-Servers und können Sie weiterhin über Konten, Cookies oder Browser-Fingerprinting identifizieren.
- **Das Unternehmen, das unsere Server hostet,** kann wie bei jedem VPN den Datenverkehr sehen, der den Server in Richtung Websites verlässt.

Ein VPN verbessert die Privatsphäre in nicht vertrauenswürdigen Netzwerken und verbirgt Ihre Adresse vor Websites. Es macht Sie nicht anonym.

## Weitere Anleitungen

- [So funktioniert dosya VPN](/vpn/how-it-works)
- [Ihr monatliches VPN-Datenkontingent](/vpn/monthly-data-allowance)
- [Aktive Sitzungen prüfen](/account/sessions)
