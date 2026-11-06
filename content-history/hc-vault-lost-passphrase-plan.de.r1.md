---
{
  "articleId": "hc-vault-lost-passphrase-plan",
  "locale": "de",
  "revision": 1,
  "title": "Bei verlorener Vault-Passphrase vorgehen",
  "summary": "Stellen Sie Vault-Zugriff mit dem einmal gezeigten Wiederherstellungsschlüssel her. Ordnen Sie Entsperrfehler ein. Löschen Sie die Identität nur bei akzeptierter endgültiger Unlesbarkeit.",
  "category": "files",
  "articleSlug": "vault-lost-passphrase-plan",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/stores/e2ee.ts, apps/web/src/components/e2ee/unlock-gate.tsx, apps/web/src/components/e2ee/encrypted-browser.tsx, apps/api/src/pages/api/e2ee/user-keys.ts, packages/e2ee-client/src/file.ts geprüft. Produktionsverhalten nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "Vault-Passphrase verloren",
    "Vault-Wiederherstellung und Diagnose",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebba2e723bff2bcd64ba38c30c161af1b08b485ec3c75b28e53cce4b7abafc3f"
}
---
dosya kann die Vault-Passphrase weder offenlegen noch zurücksetzen. Nutzen Sie den bei Einrichtung einmal gezeigten Wiederherstellungsschlüssel. Leerzeichen und Bindestriche im eingefügten Wert werden ignoriert.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" alt="Vier Schritte in beiden Designs: Wiederherstellungsmodus wählen, entsperren, Bereich prüfen und Löschen mit Neueinrichtung als letzte Möglichkeit behandeln." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Trennen Sie wiederherstellbaren Zugriff von endgültiger Identitätslöschung. <a class="workflow-map-full" href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wählen Sie auf **Vault entsperren** die Aktion **Wiederherstellungsschlüssel nutzen**. Erstellen Sie keine neue Identität, solange alte verschlüsselte Dateien gebraucht werden.
2. Fügen Sie den Wiederherstellungsschlüssel unter **Wiederherstellungsschlüssel** ein. Leerzeichen und Bindestriche sind erlaubt. Dabei bleiben Groß- und Kleinschreibung unverändert.
3. Wählen Sie **Entsperren** und warten Sie auf Vault. Ein falscher Wert meldet **Der Wiederherstellungsschlüssel entsperrt Ihren Vault nicht.** Eine Version ohne Wiederherstellungsfunktion meldet, dass diese Entsperrmethode dort nicht verfügbar ist.
4. Öffnen Sie jeden wichtigen Bereich und laden Sie eine bekannte Datei herunter. Entsperrerfolg allein belegt weniger als echte Inhaltsentschlüsselung.
5. Speichern Sie wiedererlangte Zugangsdaten offline. Der Wiederherstellungsschlüssel erscheint im Einrichtungsdialog einmal und wird nie im Webzustand gespeichert.
6. Nutzen Sie bei unmöglicher Wiederherstellung **Vault löschen und neu einrichten** nur zur endgültigen Entfernung Ihrer Identität, Freigaben und Bereichsmitgliedschaften.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Vault-Wiederherstellung mit Wiederherstellungsschlüssel, Entsperren, Passphrase nutzen sowie Vault löschen und neu einrichten." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Nutzen Sie den Wiederherstellungsmodus, wenn die Passphrase nicht verfügbar ist. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Wer verliert Zugriff?** Die Löschung entfernt nur Ihre Identität und Ihren Zugriff. Andere Mitglieder behalten ihre Identität und den Zugriff auf gemeinsame Bereichsdaten. Hat ein Bereich kein Mitglied mehr, kann niemand ihn öffnen.

**Bestätigung der letzten Möglichkeit.** Identitätslöschung verlangt das dosya-Kontopasswort und **Mir ist bewusst, dass meine verschlüsselten Dateien danach nicht wiederherstellbar sind.** Bei Zwei-Faktor-Authentifizierung mit Authentifizierungs-App ist zusätzlich ein aktueller Code nötig. Mit E-Mail-Codes lässt sich die Aktion nicht abschließen. Wechseln Sie vor einem erneuten Versuch in den Sicherheitseinstellungen zur Authentifizierungs-App. Die Löschung lässt sich nicht rückgängig machen. Support kann gelöschtes Identitätsschlüsselmaterial nicht rekonstruieren.

## Erwartetes Ergebnis

Ein gültiger Wiederherstellungsschlüssel ermöglicht das Entschlüsseln und den Download bekannter Dateien. Fehlen Zugangsdaten, entscheiden Sie ausdrücklich über die endgültige Löschung der Identität. Eine neue Vault-Einrichtung ist keine Wiederherstellung.

## Weitere Anleitungen

- [Vollständige Vault-Wiederherstellungsanleitung](/files/vault-recovery)
- [Vault-Entsperrfehler einordnen](/troubleshooting/vault-unlock)
