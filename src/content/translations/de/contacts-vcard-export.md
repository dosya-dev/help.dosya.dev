---
{
  "articleId": "hc-contacts-vcard-export",
  "locale": "de",
  "revision": 1,
  "title": "Kontakte als vCard exportieren",
  "summary": "Erstellen Sie den mobilen vCard-Export in dosya. Prüfen Sie unterstützte Felder und Cloud-Ziel, bevor Sie die verifizierte Datei herunterladen oder teilen.",
  "category": "files",
  "articleSlug": "contacts-vcard-export",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/mobile/src/contacts/backupContacts.ts, apps/mobile/src/contacts/vcard.ts, apps/mobile/app/contacts.tsx und apps/mobile/app/(tabs)/(files)/file/[id].tsx geprüft. Keine Produktionsexporte oder Freigaben erstellt.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "Kontakte als vCard exportieren",
    "Mobile Kontaktsicherung",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "d5d31d5e5de145f571c55fcc3bc498866eb539b85ed4780ccd65456f84960b6f"
}
---
Sie exportieren Kontakte in dosya mit **Kontakte jetzt sichern**. Dabei wird eine Cloud-vCard erstellt. Die Seite Kontakte bietet keine getrennte Exportauswahl, lokale Speicheraktion oder einen Teilen-Dialog.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-vcard-export-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" alt="vCard-Export: lesbare Telefonkontakte als datierte dosya-Datei sichern und optional unter Dateien teilen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Erstellen und prüfen Sie zuerst die Cloud-vCard. Laden Sie die Datei nur dann herunter oder teilen Sie sie, wenn ein anderes Ziel die Daten benötigt. <a class="workflow-map-full" href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Format und Datenschutz

Die Ausgabedatei contacts-YYYY-MM-DD.vcf verwendet die lokale Zeit und wird als text/vcard hochgeladen. vCard-3.0-Datensätze verwenden N, FN, TEL und EMAIL. Enthalten sind Namen, nicht leere Nummern und E-Mail-Adressen. Fotos, Konten, Notizen, Organisationen, Postanschriften, Geburtstage und Kennungen fehlen.

## Schritte

1. Wählen Sie den Workspace und prüfen Sie das gesamte Adressbuch. Eine Teilauswahl fehlt.
2. Öffnen Sie **Einstellungen** → **Kontakte**, erlauben Sie den Zugriff und wählen Sie **Kontakte jetzt sichern**.
3. Warten Sie auch nach **Es werden N Kontakte gesichert** weiter, bis der Upload abgeschlossen ist.
4. Öffnen Sie **Dateien** → **Mobile Backup** → Gerätename → **Contacts**.
5. Prüfen Sie die Anzahl und stichprobenartig die Namen. Die strukturierte mobile Vorschau ist für Dateien bis 5 MiB verfügbar.
6. Nutzen Sie den normalen Download oder **Teilen über…** nur, wenn Rolle und Sperren es erlauben.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Karten zur dosya-Telefon-App zeigen, wo die Adressbuch-vCard vor externer Weitergabe entsteht." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Das Telefon erstellt die Cloud-vCard. Zur Weitergabe dienen die Aktionen der gespeicherten Datei. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Eine kompatible vCard mit unterstützten Feldern erscheint im Geräteordner **Contacts**. Der Export ändert die Quelldatensätze nicht.

Ein Download oder das Teilen erzeugt eine Klartextkopie außerhalb der Workspace-Kontrolle. Der Widerruf eines dosya-Links löscht keine gespeicherte Empfängerkopie.

## Fehlerbehebung

- **Es gibt keinen Exportknopf.** Die Sicherungsaktion erzeugt den Export.
- **Eine Eigenschaft fehlt.** Unterstützt sind Namen, Telefonnummern und E-Mail-Adressen.
- **Der heutige Name existiert.** Prüfen Sie den Versionsverlauf. Ein weiterer gleichnamiger Upload kann die Datei aktualisieren.
- **Teilen über… fehlt.** Rolle und Sperrmodus müssen Herunterladen erlauben.
- **Import anderswo scheitert.** Prüfen Sie den vollständigen Upload und eine vCard-3.0-kompatible App.

## Weitere Anleitungen

- [Mobile Berechtigungen](/account/mobile-permissions)
- [Mobile Sicherungseinstellungen](/files/mobile-backup-settings)
