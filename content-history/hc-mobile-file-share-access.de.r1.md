---
{
  "articleId": "hc-mobile-file-share-access",
  "locale": "de",
  "revision": 1,
  "title": "Mobile Datei mit passendem Zugriff freigeben",
  "summary": "Erstellen Sie mobile Freigaben mit passender Gültigkeit, Empfängern, Passwort, Lesezugriff sowie Metadaten- und Downloadregeln. Prüfen Sie anschließend den aktiven Link.",
  "category": "files",
  "articleSlug": "mobile-file-share-access",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal am 2026-10-14 anhand von apps/mobile/src/share/CreateShareSheet.tsx, apps/mobile/src/share/expiry.ts, apps/mobile/src/share/payload.ts, apps/mobile/src/share/api.ts, apps/mobile/src/lib/validationPolicy.generated.ts, apps/mobile/app/(tabs)/(files)/file/[id]/share.tsx, apps/mobile/app/shares/index.tsx, apps/mobile/app/shares/[id].tsx geprüft. Produktivverhalten nicht erprobt; Veröffentlichung dieser Fassung steht aus.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "mobile Dateifreigabe Zugriff",
    "mobile Dateiverwaltung",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "be1314cc1ad1678949e27fef69ca0709ebd3f638efb80c89917c6c35909b6f31"
}
---
Mobil gibt es zwei Zustellungswege: **Freigabelink** erstellt eine URL, die Sie kopieren oder an andere Apps weitergeben können. **Per E-Mail senden** kann den Zugriff auf benannte Empfänger begrenzen, die einen einmaligen Bestätigungscode eingeben.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-share-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" alt="Mobile Freigabe: Link oder E-Mail, Zugriffsregeln, Erstellung, Serverprüfung unter Shares und Empfängertest ohne Anmeldung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mobile Freigabe: Wählen Sie Link oder E-Mail, legen Sie Zugriffsregeln fest, erstellen Sie die Freigabe, prüfen Sie den Servereintrag unter **Shares** und testen Sie den Empfängerzugriff. <a class="workflow-map-full" href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Die Standardgültigkeit stammt vom Workspace, falls dort eine eingerichtet ist. Sonst beginnt die Auswahl bei 7 Tagen. Zur Wahl stehen **1 Stunde**, **24 Stunden**, **7 Tage**, **30 Tage**, **90 Tage**, **Datum auswählen** und **Nie**.

## Schritte

1. Öffnen Sie die Datei, wählen Sie **Link** und dann **Freigabelink** oder **Per E-Mail senden**.
2. Legen Sie **Gültig bis** fest. Wählen Sie ein eigenes Datum vor dem Absenden aus. Die Gültigkeit darf 3.650 Tage nicht überschreiten.
3. Fügen Sie bei E-Mail-Zustellung alle Empfänger hinzu. Aktivieren Sie **Nur diese Personen können den Link öffnen**, wenn das Weiterleiten keinen Zugriff gewähren soll.
4. Richten Sie bei Bedarf **Mit Passwort schützen**, **Nur ansehen, keine Downloads**, **Fotometadaten entfernen** und eine ganzzahlige **Download-Obergrenze** ein.
5. Erstellen oder senden Sie die Freigabe. Beheben Sie gemeldete Eingabefehler, statt unbeabsichtigt den Schutz zu lockern.
6. Kopieren Sie unter **Link ist aktiv** die URL. Öffnen Sie **Einstellungen** → **Freigaben**, wählen Sie den neuen Link, prüfen Sie die Serverregeln und testen Sie ihn ohne Anmeldung.

### Was die einzelnen Regeln bewirken

Ein Passwort muss mindestens 8 Zeichen haben. **Nur ansehen, keine Downloads** entfernt die Downloadschaltfläche und zeigt verkleinerte Bildvorschauen. Sichtbare Inhalte lassen sich weiterhin als Screenshot erfassen. Bei reinem Lesezugriff wird die Download-Obergrenze ausgeblendet, weil Downloads nicht erlaubt sind.

**Fotometadaten entfernen** entfernt EXIF-, XMP- und IPTC-Angaben wie Aufnahmeort, Kamera und Aufnahmezeit aus den freigegebenen Fotos. Das gespeicherte Original bleibt unverändert. Die Download-Obergrenze muss eine ganze Zahl ab 1 sein. Nach dieser Anzahl von Downloads ist der Link nicht mehr nutzbar.

Eine Empfängerbeschränkung gibt es nur bei der Zustellung per E-Mail. Ohne sie kann jede Person mit der URL den Link öffnen. Ordnerfreigaben weisen auch darauf hin, wie viele ausgeblendete oder gesperrte Elemente ausgeschlossen bleiben.

### Genaue Eingabemeldungen

Der Dialog kann **Wählen Sie ein Enddatum für den Freigabelink oder eine der Voreinstellungen.**, **Das Downloadlimit muss eine ganze Zahl ab 1 sein.**, **Geben Sie ein Passwort ein oder deaktivieren Sie die Passwortsperre.**, **Geben Sie mindestens eine E-Mail-Adresse ein.** oder eine ungültige E-Mail-Adresse melden. Workspace-Richtlinien können weiterhin ein Passwort verlangen oder die Gültigkeit verkürzen. Der Satz unter **Link ist aktiv** verwendet die lokalen Auswahlbeschriftungen. Die Erstellungsantwort liefert die URL, aber keinen verbindlichen Wert für `expires_at`. Ein eigenes Datum kann daher nur als **Gültig bis** erscheinen. Bei einem serverseitig verkürzten Zeitraum kann weiterhin der angeforderte Text stehen. Die Linkdetails unter **Freigaben** zeigen das tatsächliche Serverergebnis.

## Erwartetes Ergebnis

Der Link erscheint unter **Freigaben** mit der serverseitig gespeicherten Gültigkeit und den Zugriffsregeln. Ein Empfängertest ohne Anmeldung verhält sich entsprechend. Die ursprüngliche Cloud-Datei bleibt unverändert.

## Weitere Anleitungen

- [Dateien auf dem Mobilgerät durchsuchen](/files/mobile-browse-files)
- [Datei auf dem Mobilgerät herunterladen](/files/mobile-download-file)
