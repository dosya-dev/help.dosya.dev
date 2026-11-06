---
{
  "articleId": "hc-file-copy-verify-result",
  "locale": "de",
  "revision": 1,
  "title": "Kopierte Datei unabhängig prüfen",
  "summary": "Prüfen Sie Ziel, Vorschau, Größe, Identität und Live-Photo-Paar einer Dateikopie. Bestätigen Sie, dass die Quelle erhalten bleibt und die Speicherbelegung gestiegen ist.",
  "category": "files",
  "articleSlug": "file-copy-verify-result",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/copy.ts und apps/api/src/lib/repo/file-copy.ts geprüft. Produktiver Speicher wurde nicht verändert.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "Dateikopie Ergebnis prüfen",
    "Dateien sicher verschieben und kopieren",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "2e733aa1d692192305e01514568791c4d4a06a5d8776df56da2b16fcc76a87ad"
}
---
Eine erfolgreiche Kopie soll den Quellinhalt enthalten und zugleich ein eigener Dateidatensatz sein. Prüfen Sie beides, bevor Sie eines der Elemente löschen, umbenennen, teilen oder bearbeiten.

<figure class="help-screenshot"><a href="/screenshots/file-copy-verify-result-help-workflow-2026-10-14.webp"><img src="/screenshots/file-copy-verify-result-help-workflow-2026-10-14.webp" alt="Vier Schritte: Kopierziel öffnen, Name, Größe, Vorschau und Datei-ID vergleichen und gleichen Inhalt bei getrennter Identität bestätigen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Darstellung zeigt die Prüfung von Inhalt und Identität nach dem Kopieren einer Datei. <a href="/screenshots/file-copy-verify-result-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Was Kopieren erstellt.** Der Server erstellt ein neues Speicherobjekt und eine neue Datei-ID. Er reserviert Speicher in Größe der Quelle und setzt neue Erstellungs- und Änderungszeiten. Nützliche ursprüngliche Zeitstempel, Inhaltshash und Hash-Status bleiben erhalten. Als hochladende Person und Herkunft werden das ausführende Konto und der Client erfasst. Kommentare, Freigabelinks und die Identität der Quelle gehen nicht auf das neue Element über.

## Schritte

1. Bleiben Sie nach **Kopieren** im Web im aktuellen Ordner und suchen Sie `Copy of {filename}`. Andere API-Clients können in andere Ordner unter ursprünglichem oder eigenem Namen kopieren.
2. Öffnen Sie Quelle und Kopie getrennt. Vergleichen Sie Vorschauinhalt, Typ und genau angezeigte Byte-Größe. Nutzen Sie bei Prüfsummenanforderungen den erhaltenen Inhaltshash oder laden Sie beide Objekte herunter und berechnen Sie ihre Hashes.
3. Vergleichen Sie Datei-IDs in URL oder API-Antwort. Sie müssen verschieden sein. Dieselbe ID zweimal heißt, dass Sie wieder die Quelle statt der Kopie geöffnet haben.
4. Prüfen Sie, ob die Quelle in ihrem Ordner bleibt und die Workspace-Speicherbelegung um die volle Objektgröße gestiegen ist.
5. Prüfen Sie bei Live Photos Standbild und Partnervideo. **Kopiert — Foto kopiert. Video ließ sich nicht kopieren.** bedeutet, dass nur ein Teil des Paars kopiert wurde.

**Das neue Element fehlt.** Laden Sie den Ordner vor erneutem Kopieren neu. Das Web meldet **Kopierfehler — Die Datei ließ sich nicht kopieren.** bei Serverfehlern wie Namenskonflikt, Quellsperre, fehlendem `upload_files`, unsichtbarem Ziel, Ordnerbeschränkung, Kontingentmangel, fehlendem Quellobjekt oder Fehlern beim Kopieren im Speicher. Prüfen Sie auf bereits erstellte Ergebnisse, damit eine verspätete Antwort nicht zu einer unnötigen zweiten Kopie führt.

**Unabhängigkeit nach der Prüfung.** Das Umbenennen, Verschieben oder Ablegen der Kopie im Papierkorb wirkt sich nicht entsprechend auf die Quelle aus. Eine freigegebene Quelle gewährt nicht automatisch Zugriff auf die neue Datei. Herkunft und hochladende Person der Kopie beschreiben deren Erstellung. Sie sind kein unveränderlicher Herkunftsnachweis der ursprünglichen Bytes.

## Erwartetes Ergebnis

Quelle und Kopie zeigen gleichen Inhalt und gleiche Größe, haben aber verschiedene IDs. Die Quelle bleibt intakt. Die Kopie lässt sich unabhängig verwalten. Das Kontingent berücksichtigt das zusätzliche Objekt.

## Weitere Anleitungen

- [Unterschied zwischen Verschieben und Kopieren prüfen](/files/move-and-rename)
- [Vollständige Anleitung zum Kopieren einer Datei befolgen](/files/copy-file)
