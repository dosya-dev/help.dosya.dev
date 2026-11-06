---
{
  "articleId": "hc-upload-estimate-storage",
  "locale": "de",
  "revision": 1,
  "title": "Speicherbedarf vor einem großen Upload abschätzen",
  "summary": "Addieren Sie die Größen der Quelldateien und vergleichen Sie sie mit dem freien Workspace-Speicher. Berücksichtigen Sie Versionen, Papierkorb, parallele Uploads und Workspace-Obergrenzen.",
  "category": "uploading",
  "articleSlug": "upload-estimate-storage",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-15 lokal geprüft. Produktivverhalten für diese Revision nicht erprobt. Geprüfte Quellen: apps/web/src/components/layout/dashboard-sidebar.tsx; apps/web/src/lib/upload-limits.ts; apps/api/src/pages/api/workspaces/[id]/upload-limits.ts; apps/api/src/lib/quota.ts; apps/api/src/lib/upload/measured-quota.ts.",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "Upload-Speicherbedarf abschätzen",
    "Upload-Vorbereitung und Vorabprüfung",
    "Dosya-Hilfe",
    "Datei hochladen"
  ],
  "sourceRevision": 5,
  "sourceHash": "2f70b8a3502aed4652dc16cc742c8cc497f5a1af08eee15f77ad93c82705986b"
}
---
Die Workspace-Auswahl zeigt mit **free of** den freien und gesamten Speicher. Die Seitenleiste zeigt unter **Speicher** Nutzung und Gesamtmenge. Die Upload-Vorabprüfung liest auch `storage_remaining_bytes`. Dieser Warnhinweis beruht auf einem 60 Sekunden im Cache gehaltenen Kontingentwert und garantiert keinen ausreichenden Speicher für parallele Uploads.

Die maßgebliche Serverprüfung nutzt das gesamte Kontingent des Inhabers über alle Workspaces und jede niedrigere Workspace-Obergrenze. Papierkorbdateien belegen Speicher bis zur endgültigen Löschung. Ein gleichnamiger Upload kann eine aufbewahrte Version hinzufügen, statt Speicher bytegenau zu ersetzen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-estimate-storage-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" alt="Ablaufkarte zur Speicherabschätzung: Quellbytes, freier Workspace-Speicher, Reserve für aktive Daten und Workspace-Regel Storage per member." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Addieren Sie die Größen der Quelldateien, prüfen Sie den Ziel-Workspace und planen Sie eine Reserve ein. Eine Ablehnung pro Mitglied verweist auf eine einzige Workspace-Einstellung, die für Mitglieder gilt. <a class="workflow-map-full" href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wählen Sie im Betriebssystem die Quelldateien und notieren Sie ihre gesamte Bytegröße. Zählen Sie jede Datei in Ordnern, nicht nur den Ordnereintrag.
2. Lesen Sie in der Dosya-Workspace-Auswahl **free of** für das Ziel. Prüfen Sie den Namen, bevor Sie subtrahieren.
3. Prüfen Sie unter **Speicher** in der Seitenleiste die Nutzung und die Gesamtmenge. Klären Sie Abweichungen durch andere Übertragungen, andere Workspaces mit demselben Inhaberkontingent oder Workspace-Obergrenzen.
4. Planen Sie eine Reserve für Uploads anderer Tabs oder Geräte und gleichnamige Dateien, die als neue Versionen gespeichert werden. Der Papierkorb zählt bis zur endgültigen Löschung.
5. Öffnen Sie **Uploads**, legen Sie den endgültigen **Ordner** fest und fügen Sie ein kleines typisches Element hinzu. Übersteigt eine spätere Gruppe den aktuellen Hinweiswert, warnt Dosya mit **Möglicherweise passt nicht alles** und nennt die ungefähre Überschreitung.
6. Warten Sie beim Beispiel auf **Fertig**, laden Sie die Speicheranzeige neu und fügen Sie den Rest hinzu. Beobachten Sie jede Zeile, während der Server die gemessenen Bytes erneut prüft.

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="Dosya-Ansicht Files mit Storage genutzt/gesamt in der Seitenleiste und hervorgehobener Schaltfläche Upload." width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption>Die Files-Seitenleiste zeigt die Speichernutzung des Workspaces, bevor die hervorgehobene Aktion <strong>Upload</strong> eine Übertragung startet. <a href="/screenshots/files-upload-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die geplante Quelldatenmenge liegt mit genügend Reserve für parallele Änderungen unter dem angezeigten freien Workspace-Speicher. Der Upload des Testelements wird vor der großen Gruppe im richtigen Ordner abgeschlossen.

Eine Ablehnung beginnend mit **You've used ... across all your workspaces** bedeutet, dass das kontoweite Speicherkontingent des Inhabers die Grenze setzt: Leeren Sie den Papierkorb oder wählen Sie einen höheren Tarif. **This workspace has a N GB storage limit and this doesn't fit** bezeichnet die niedrigere Workspace-Grenze: Leeren Sie dort den Papierkorb oder bitten Sie den Inhaber oder einen Admin um Anhebung. Pro Mitglied lautet die Ablehnung **You've reached your N GB per-member storage limit**. Sie betrifft eine einzige Workspace-Einstellung **Speicher pro Mitglied**, die einheitlich für Mitglieder gilt. Bitten Sie den Inhaber oder einen Admin, diese Workspace-Einstellung anzuheben.

## Verwandte Anleitungen

- [Dateien und Ordner zu Dosya hochladen](/uploading/files-and-folders)
- [Speichersensible Übertragungen in jedem Status verfolgen](/uploading/progress-and-states)
