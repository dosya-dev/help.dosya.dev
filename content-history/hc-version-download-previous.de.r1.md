---
{
  "articleId": "hc-version-download-previous",
  "locale": "de",
  "revision": 1,
  "title": "Frühere Dateiversion herunterladen",
  "summary": "Laden Sie eine ältere Fassung aus den Dateidetails herunter und prüfen Sie Metadaten und lokale Daten. Der Download-Link im Kopf der Vorschau liefert dagegen die aktuelle Version.",
  "category": "files",
  "articleSlug": "version-download-previous",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/components/file-detail-panel.tsx, apps/web/src/components/file-viewer.tsx und apps/api/src/pages/api/files/[id]/download.ts geprüft. Produktivverhalten nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "frühere Version herunterladen",
    "Aktionen im Versionsverlauf",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "cf8a4a231540ff0e79ad7e16b2b68af389b9be9e63d7844e143462630a5650d1"
}
---
Die Auswahl einer Dateizeile öffnet die Dateidetails. Unter **Versionen** hat jede Fassung ein eigenes Download-Symbol. Dies ist der unterstützte Weg, ältere Dateidaten über die Oberfläche abzurufen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-download-previous-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-download-previous-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" alt="Übersicht in heller und dunkler Darstellung: Datei auswählen, benötigte Versionszeile finden, zulässige ältere Fassung herunterladen und lokale Kopie prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Übersicht folgt der Download-Aktion für ältere Versionen einer Datei ohne vollständige Sperre. <a class="workflow-map-full" href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-download-previous-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Klicken Sie unter **Dateien** einmal auf die Zielzeile, um ihre Dateidetails zu öffnen. Prüfen Sie vor dem Download Dateiname, aktuelle Versionskennzeichnung, Ordnerkontext und Vorschau.
2. Suchen Sie dort **Versionen**. Jede Zeile zeigt `vN`, Größe, hochladende Person oder **Unbekannt**, relative Zeit und ein Download-Symbol. Die aktuelle Zeile ist grün hervorgehoben.
3. Wählen Sie bei einer Datei ohne `full_lock` das Download-Symbol der benötigten älteren Zeile. Der Link enthält `?version=N` und fordert daher die Daten dieser Zeile statt der aktuellen Version an.
4. Lassen Sie den Tab offen, während dosya Mitgliedschaft, Dateiseitenzugriff, Ordnerbeschränkung, Download-Berechtigung, Verbergung, übergeordnete Sperren und den eigenen Dateisperrmodus prüft. Dem Zeilenlink fehlt das Entsperrtoken `ut`. Deshalb scheitert der Download einer älteren Version einer `full_lock`-Datei auch nach Entsperren der Vorschau.
5. Speichern Sie die Antwort unter einem eigenen lokalen Namen. Der Server verwendet den Cloud-Dateinamen. Ergänzen Sie lokal etwa `-v2`, um keinen anderen Download zu ersetzen.
6. Vergleichen Sie die lokale Datengröße mit der gewählten Zeile und öffnen Sie die Datei in einer vertrauenswürdigen App. Meldet die API `Version not found`, laden Sie die Dateidetails neu und prüfen Sie, ob die Fassung noch existiert.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Dateiversionsbereich mit v3 Latest sowie auswählbaren älteren Zeilen v2 und v1." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>Der Screenshot zeigt die nummerierten Verlaufszeilen, mit denen Sie die gewünschte ältere Fassung auswählen. <a href="/screenshots/file-versions-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Download im Vorschaukopf.** Auch in der vollständigen Dateivorschau können Sie eine ältere Zeile und ihre Rohdaten ansehen. Der Link **Herunterladen** im Kopf enthält aber weiterhin keinen Versionsparameter und liefert die aktuelle Version. Nutzen Sie für ältere Fassungen das Zeilensymbol in den Dateidetails der Dateiliste.

**Grenze bei vollständiger Sperre.** Dürfen Sie den Schutz verwalten, entfernen oder ändern Sie die vollständige Dateisperre. Laden Sie die benötigte ältere Fassung herunter und stellen Sie danach den vorgesehenen Schutz wieder her. Ohne diese Berechtigung bietet die aktuelle Browseroberfläche keinen unterstützten Download-Link für ältere Versionen, der das Entsperrtoken mitführt.

**Was sich ändert.** Die Daten der gewählten Fassung werden auf das geltende Egress-Kontingent angerechnet. Der Download stellt sie nicht wieder her, erstellt keine Version und ändert die Cloud-Datei nicht.

## Erwartetes Ergebnis

Bei einer zulässigen Datei entsprechen Inhalt und Größe der lokalen Kopie der gewählten älteren Zeile. Der Cloud-Datensatz bleibt auf seiner bisherigen aktuellen Version. Sein Verlauf bleibt unverändert. Eine vollständig gesperrte Datei bleibt blockiert, bis eine berechtigte Person ihren Schutz ändert.

## Weitere Anleitungen

- [Versionsverlauf vor dem Download prüfen](/files/version-history)
- [Dateimetadaten zur Überprüfung finden](/files/file-details)