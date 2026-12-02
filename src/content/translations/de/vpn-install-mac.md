---
{
  "articleId": "hc-vpn-install-mac",
  "locale": "de",
  "revision": 1,
  "title": "dosya VPN auf dem Mac einrichten",
  "summary": "Installieren Sie dosya VPN unter macOS aus dem Mac App Store oder als Direktdownload, bestätigen Sie die Systemabfragen und verbinden Sie sich über das Fenster oder die Menüleiste.",
  "category": "vpn",
  "articleSlug": "install-mac",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-11-27 lokal anhand des Quellcodes geprüft: apps/vpn-apple/project.yml, apps/vpn-apple/App/MacDirect/SystemExtensionInstaller.swift, apps/vpn-apple/App/macOS/DosyaVPNMacApp.swift, apps/vpn-apple/scripts/direct-dmg.sh, apps/vpn-apple/App/Shared/PermissionView.swift, apps/vpn-apple/App/Shared/SignInView.swift und apps/vpn-apple/App/Shared/AppModel.swift. Die Genehmigung der Systemerweiterung wurde für diese Anleitung nicht auf einem Mac durchlaufen.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-kill-switch",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "VPN für Mac",
    "VPN unter macOS",
    "Systemerweiterung",
    "Netzwerkerweiterungen",
    "VPN in der Menüleiste"
  ],
  "sourceRevision": 1,
  "sourceHash": "3671c7020788f3db086acbf13655fdaab1a1ee295980ba4113db6cf73f77ba3a"
}
---
dosya VPN läuft unter macOS 13 oder neuer, auf Macs mit Apple Chip und mit Intel-Prozessor. Es gibt zwei Versionen. Die VPN-Verbindung funktioniert bei beiden gleich. Sie unterscheiden sich bei Installation und Bezahlung.

| | Mac App Store | Direktdownload |
| --- | --- | --- |
| Erhältlich über | Mac App Store | [dosya.dev/vpn](https://dosya.dev/vpn/), als `.dmg` |
| Anmeldung | Google, Apple, GitHub oder E-Mail | Google, GitHub oder E-Mail |
| In der App abonnieren | Ja | Nein, bezahlten dosya-Tarif nutzen |
| Zusätzliche Genehmigung | Keine | Einmal eine Systemerweiterung erlauben |

## Schritte: Version aus dem Mac App Store

1. Installieren Sie **dosya VPN** aus dem Mac App Store und öffnen Sie es.
2. Melden Sie sich mit Ihrem dosya-Konto an.
3. Klicken Sie bei **One permission, then you're set** auf **Continue**.
4. Fragt macOS, ob VPN-Konfigurationen hinzugefügt werden dürfen, klicken Sie auf **Allow** und geben Sie Ihr Mac-Passwort ein.
5. Klicken Sie auf **Connect**.

## Schritte: Direktdownload-Version

1. Laden Sie die `.dmg`-Datei von der Seite von dosya VPN herunter, öffnen Sie sie und ziehen Sie **dosya VPN** in **Applications** (Programme). Der Download ist von Apple notarisiert.
2. Öffnen Sie die App aus **Applications**. Öffnen Sie sie von anderswo, bietet sie **Move to Applications** an. macOS schaltet ein VPN nur für Apps in diesem Ordner ein.
3. Melden Sie sich an, klicken Sie auf dem Berechtigungsbildschirm auf **Continue** und dann auf **Connect**.
4. macOS öffnet **System Settings** (Systemeinstellungen), damit Sie die Erweiterung von dosya VPN erlauben können:
   - **macOS 15 oder neuer:** Öffnen Sie **General → Login Items & Extensions → Network Extensions** und schalten Sie **dosya VPN** ein.
   - **macOS 13 oder 14:** Öffnen Sie **Privacy & Security** und klicken Sie neben dosya VPN auf **Allow**.
5. Kehren Sie zur App zurück. Erscheint die VPN-Abfrage, klicken Sie auf **Allow**. Fährt die App nicht von selbst fort, klicken Sie erneut auf **Connect**.

Sie genehmigen die Erweiterung nur einmal. Danach entfällt dieser Schritt.

## Menüleiste verwenden

Solange die App läuft, steht in der Menüleiste ein Ein/Aus-Symbol. Es ist ausgefüllt, wenn Sie verbunden sind. Ein Klick darauf öffnet ein kleines Fenster mit einer Schaltfläche zum Verbinden, dem aktuellen Status, der Adresse, die Websites sehen, und dem Verbrauch dieses Monats. **Open dosya VPN** holt das Hauptfenster zurück und **Quit** beendet die App.

## Erwartetes Ergebnis

Das Fenster zeigt **You're protected** und **Connected** mit einer Zeitanzeige. Im Fenster der Menüleiste steht **Connected**, gefolgt vom Land.

## Gut zu wissen

- Das Abmelden in der Direktdownload-Version löscht auch deren VPN-Konfiguration. macOS bittet beim nächsten Mal daher erneut um Ihre Zustimmung.
- Passiert nach dem Genehmigen der Erweiterung nichts, starten Sie den Mac neu und verbinden Sie sich erneut.
- Zum Deinstallieren beenden Sie die App und ziehen sie aus **Applications** in den Papierkorb.

## Weitere Anleitungen

- [dosya VPN verbinden und trennen](/vpn/connect-and-disconnect)
- [Datenverkehr blockieren, wenn die VPN-Verbindung abbricht](/vpn/block-traffic-if-vpn-drops)
- [Fehler beheben, wenn sich dosya VPN nicht verbindet](/vpn/cannot-connect)
