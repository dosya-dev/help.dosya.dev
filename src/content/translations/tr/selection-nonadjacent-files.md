---
{
  "articleId": "hc-selection-nonadjacent-files",
  "locale": "tr",
  "revision": 1,
  "title": "Bitişik olmayan dosyaları seçin",
  "summary": "Web’de ayrı satırlardaki dosyaları kutularla veya Command/Ctrl-tıklamayla seçin. Kilitli satır ve karma tür sınırlarını öğrenip tam toplu sayıyı doğrulayın.",
  "category": "files",
  "articleSlug": "selection-nonadjacent-files",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/web/src/components/select-checkbox.tsx ve apps/web/src/components/library/library-view.tsx kaynakları yerelde incelendi. Canlı işleyiş denenmedi; bu sürüm yayımlanmayı bekliyor.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "bitişik olmayan dosyaları seçme",
    "çoklu dosya seçimi işlemleri",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "87a5109ca59e0d835133cf17d2d4a8b31b9d3e27fabda34e64cda281c668ecd2"
}
---
Web Dosyalar sayfasında bitişik olmayan öğeler seçime eklenebilir. Ayrı öğeleri açmadan seçimlerini değiştirmek için satır kutularını, macOS’ta Command-tıklamayı, Windows veya Linux’ta Ctrl-tıklamayı kullanın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" alt="Bitişik olmayan seçim akışı: Tek dosyayla başlayın, her vurguyu ve toplamı doğrulayın. Uygun toplu işlemi seçin veya dosyaları değiştirmeden Temizle kullanın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bitişik olmayan seçim akışı: Tek dosyayla başlayın, her vurguyu ve toplamı doğrulayın. Uygun toplu işlemi seçin veya dosyaları değiştirmeden Temizle kullanın. <a class="workflow-map-full" href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Olağan klasör listesinde değiştirici tuşsuz normal tıklama, satırı eklemek yerine ayrıntılarını açar. Görseller, Videolar veya Belgeler kitaplığında seçim modu başladıktan sonra normal tıklama satırın seçimini değiştirir. Tam kilitli dosya, kilidi açılana kadar kümeye giremez.

## Adımlar

1. İlk dosyanın kutusuyla veya platformun Command/Ctrl-tıklama kısayoluyla bitişik olmayan seçimi başlatın.
2. Aradaki satırları seçmeden ayrı her dosyanın seçimini değiştirerek kümeyi genişletin.
3. Birleşik **_N_ öğe seçildi** sayısını okuyup vurgulu her dosya adını inceleyin.
4. Yanlış seçimi düzeltmek için seçili kutuya yeniden tıklayın veya o öğede Command/Ctrl-tıklamayı tekrarlayın.
5. Sunulan işlemin seçimi desteklediğini doğrulayın. Paylaş, dosya kümesine izin verir; klasörlerle karışık dosyalara vermez.
6. İşlemi yalnızca incelemeden sonra çalıştırın. Ya da dosyaları değiştirmeden tüm kümeyi kaldırmak için **Temizle** seçeneğini seçin.

Seçim güncel görünüme aittir. Klasör, kitaplık görünümü, arama sorgusu veya çalışma alanı değişince temizlenir. Command/Ctrl+A, yüklenmiş görünüm için **Tümünü seç** işlemini çağırır; fazladan tek satır ekleyen kısayol değildir. Silme yine ayrı onay gerektirir.

## Beklenen sonuç

Yalnızca tek tek seçilen dosyalar vurguludur. Toplu sayı bunlarla eşleşir; aradaki satırlar değişmez. Kümeyi temizlemek bulut içeriğini değiştirmez.

## İlgili kılavuzlar

- [Birden fazla dosya seçin](/files/select-multiple-files)
- [Dosya seçimini temizleyin](/files/clear-file-selection)
