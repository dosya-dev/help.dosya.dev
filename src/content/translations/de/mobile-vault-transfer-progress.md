---
{
  "articleId": "hc-mobile-vault-transfer-progress",
  "locale": "de",
  "revision": 1,
  "title": "Mobilen Vault-Übertragungsfortschritt prüfen",
  "summary": "Prüfen Sie Upload- und Downloadbytes in Vault. Starten Sie Uploads nach Fehlern sicher erneut, starten Sie Downloads bei Fehlern neu und beachten Sie die Fünf-Minuten-Sperre.",
  "category": "files",
  "articleSlug": "mobile-vault-transfer-progress",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal am 2026-10-14 anhand von apps/mobile/src/vault/ui/TransferBar.tsx, apps/mobile/src/vault/store.ts, apps/mobile/app/(tabs)/vault/space/[id]/[folderId].tsx, apps/mobile/app/(tabs)/vault/file.tsx geprüft. Produktivverhalten nicht erprobt; Veröffentlichung dieser Fassung steht aus.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "mobiler Vault-Übertragungsfortschritt",
    "Vault in der mobilen App",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "4117b0decf4475559dc66893d1112ef22783d8bec9d4d7f2f3a53d177d514f62"
}
---
Vault-Übertragungen bestehen nur in der entsperrten Sitzung. Jede Zeile zeigt den Dateinamen und geschriebene Bytes als `_done_ of _total_`. Abgeschlossene Zeilen verschwinden automatisch.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" alt="Mobile Vault-Übertragung: Bereich entsperrt lassen, Upload in bestehender Fehlerzeile wiederholen, verschlüsselten Zieleintrag prüfen und vor der Fünf-Minuten-Hintergrundsperre fertig werden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mobile Vault-Übertragung: Lassen Sie den Bereich entsperrt, wiederholen Sie einen Upload in seiner Fehlerzeile, prüfen Sie den verschlüsselten Zieleintrag und beenden Sie die Übertragung vor der Fünf-Minuten-Hintergrundsperre. <a class="workflow-map-full" href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Bei Uploadfehlern steht **_name_: Upload nicht möglich.** mit **Erneut versuchen** und **Schließen**. Wiederholen nutzt dieselbe Zeile und Quelle, damit keine zweite Fehlerzeile später ein Duplikat hochlädt. Downloadfehler zeigen **_name_: Download nicht möglich.**, haben aber keine Wiederholungsdaten. Schließen Sie die Zeile und öffnen Sie die Datei aus dem Ordner erneut.

## Schritte

1. Lassen Sie Vault entsperrt und bleiben Sie bei aktiver Übertragung im betreffenden Bereich.
2. Lesen Sie Dateinamen und Bytezähler in der Zeile. Bei unbekannter Gesamtgröße werden nur bereits verarbeitete Bytes gezeigt.
3. Beheben Sie bei **_name_: Upload nicht möglich.** Verbindungsprobleme oder Probleme mit der Workspace-Verknüpfung und wählen Sie in derselben Zeile **Erneut versuchen**.
4. Wählen Sie bei **_name_: Download nicht möglich.** **Schließen**, kehren Sie zum Bereichsordner zurück und öffnen Sie die Datei für einen neuen Download erneut.
5. Prüfen oder aktualisieren Sie nach dem Verschwinden der fertigen Uploadzeile den Zielordner und öffnen Sie den neuen verschlüsselten Eintrag.
6. Beenden oder verwerfen Sie Übertragungen bewusst, bevor Vault fünf Minuten im Hintergrund bleibt: Automatisches Sperren bricht Downloads ab und löscht den entschlüsselten Cache.

Bei Uploads kann die Workspace-Verknüpfung nach HTTP 412 einmal erneut versucht werden. **Schließen** entfernt nur die Statuszeile; bei aktivem Upload bricht es diesen nicht ab. Das Schließen eines Uploadfehlers löscht auch die Klartextkopie der Dateiauswahl. Danach fehlt **Erneut versuchen**. Sperren leert alle Übertragungszeilen, bricht Cache-Downloads ab und entfernt entschlüsselte Sitzungsdateien.

## Erwartetes Ergebnis

Eine erfolgreiche Übertragungszeile verschwindet. Der hochgeladene Eintrag ist vorhanden oder die heruntergeladene Datei öffnet sich aus dem Sitzungs-Cache. Uploadfehler bleiben ausdrücklich wiederholbar. Downloads werden nach Fehlern durch Schließen der Zeile und erneutes Öffnen der Datei neu gestartet.

## Weitere Anleitungen

- [Vault einrichten](/files/vault-setup)
- [Vault-Mitglieder verwalten](/files/vault-member-access)
