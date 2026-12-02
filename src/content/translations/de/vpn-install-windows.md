---
{
  "articleId": "hc-vpn-install-windows",
  "locale": "de",
  "revision": 1,
  "title": "dosya VPN unter Windows einrichten",
  "summary": "Installieren Sie dosya VPN unter Windows 10 oder 11 per MSI-Datei, melden Sie sich im Browser an, verbinden Sie sich und steuern Sie das VPN über das Symbol im Infobereich.",
  "category": "vpn",
  "articleSlug": "install-windows",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-11-27 lokal anhand des Quellcodes geprüft: apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/installer/Package.wxs, apps/vpn-windows/src/DosyaVpn.App/DosyaVpn.App.csproj, apps/vpn-windows/src/DosyaVpn.App/Tray.cs und apps/vpn-windows/src/DosyaVpn.Service/Cleanup.cs. Das Installationsprogramm wurde für diese Anleitung nicht auf einem Windows-PC ausgeführt.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-kill-switch",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "VPN für Windows",
    "VPN unter Windows 11",
    "MSI-Installationsprogramm",
    "Symbol im Infobereich",
    "Arm64-Version"
  ],
  "sourceRevision": 1,
  "sourceHash": "f1bed708b3826aed1f9be8256a239c065506c00c39b6453736cba3bf2cba69ab"
}
---
dosya VPN für Windows läuft unter Windows 10 ab Version 1809 und unter Windows 11. Es gibt Installationsprogramme für x64- und Arm64-PCs.

## Vor dem Start

- Sie brauchen Administratorrechte auf dem PC. Das Installationsprogramm richtet einen Hintergrunddienst ein, der den Tunnel betreibt.
- Die Windows-App meldet Sie mit **Google** oder **GitHub** an. Ein Formular für E-Mail und Passwort hat sie nicht. Wenn Sie sich bei dosya mit E-Mail und Passwort anmelden, nutzen Sie stattdessen die WireGuard-App, wie in [dosya VPN mit der WireGuard-App oder einem Router nutzen](/vpn/wireguard-profiles) beschrieben.
- Die Windows-App hat keinen Kaufbildschirm. Ihr Konto braucht einen bezahlten dosya-Tarif oder ein VPN-Abonnement, das auf einem Smartphone oder Mac gekauft wurde.

## Schritte: installieren

1. Öffnen Sie die [Seite von dosya VPN](https://dosya.dev/vpn/) und laden Sie die zu Ihrem PC passende `.msi`-Datei für Windows herunter. Wählen Sie **x64** für die meisten PCs und **Arm64** für Snapdragon-Geräte.
2. Führen Sie die Datei aus und bestätigen Sie die Administratorabfrage von Windows. Warnt Windows vor dem Herausgeber, prüfen Sie vor dem Fortfahren, ob die Datei von dosya.dev stammt.
3. Öffnen Sie **dosya VPN** über das Startmenü.

Das Installationsprogramm legt die App für alle Benutzerkonten des PCs unter Program Files ab und lässt sie mit Windows im Infobereich starten.

## Schritte: anmelden und verbinden

1. Überspringen oder lesen Sie die Einführung und wählen Sie **I already have an account**.
2. Wählen Sie **Continue with Google** oder **Continue with GitHub**. Ihr Browser öffnet sich. Schließen Sie die Anmeldung dort ab. Das App-Fenster aktualisiert sich von selbst.
3. Geben Sie Ihren 6-stelligen Code aus der Authentifizierungs-App ein, wenn die App danach fragt.
4. Prüfen Sie die Karte **Location** und klicken Sie auf **Connect**. Während der Server startet, zeigt die Schaltfläche eine Zeitanzeige und **Click to cancel**.

## Erwartetes Ergebnis

Das Fenster zeigt **You're protected** mit **Connected** und einer Zeitanzeige. Es zeigt auch, welche Adresse Websites sehen und von wo Ihr Datenverkehr ins Internet geht, sowie den Verbrauch dieses Monats. Der Punkt am Symbol im Infobereich wird grün.

## Symbol im Infobereich verwenden

Das Schließen des Fensters trennt das VPN nicht. Die App läuft im Infobereich neben der Uhr weiter. Ein Rechtsklick auf das Symbol bietet **Open dosya VPN**, **Connect** oder **Disconnect** und **Quit dosya VPN**.

## Gemeinsam genutzte PCs

Den Tunnel kann immer nur eine Person nutzen. Ist gerade eine andere an diesem PC angemeldete Person verbunden, sehen Sie **Someone else signed in to this computer is using dosya VPN right now**. Sie können sich verbinden, sobald die andere Person die VPN-Verbindung trennt.

## Deinstallieren

Öffnen Sie **Settings → Apps → Installed apps**, suchen Sie **dosya VPN** und wählen Sie **Uninstall**. Das beendet und entfernt den Dienst, löscht die App-Daten vom PC und entfernt diesen PC aus der Liste Ihrer VPN-Geräte.

## Weitere Anleitungen

- [dosya VPN verbinden und trennen](/vpn/connect-and-disconnect)
- [Datenverkehr blockieren, wenn die VPN-Verbindung abbricht](/vpn/block-traffic-if-vpn-drops)
- [Fehler beheben, wenn sich dosya VPN nicht verbindet](/vpn/cannot-connect)
