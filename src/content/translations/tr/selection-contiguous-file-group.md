---
{
  "articleId": "hc-selection-contiguous-file-group",
  "locale": "tr",
  "revision": 1,
  "title": "Ardışık dosya grubunu seçin",
  "summary": "Shift ile aralık seçimi olmadan bitişik satırları kutularla veya Tümünü seçip dışarıdakileri çıkararak seçin. Dâhil olan her öğeyi doğrulayın.",
  "category": "files",
  "articleSlug": "selection-contiguous-file-group",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/web/src/components/select-checkbox.tsx ve apps/web/src/components/library/library-view.tsx kaynakları yerelde incelendi. Canlı işleyiş denenmedi; bu sürüm yayımlanmayı bekliyor.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "ardışık dosya grubu seçme",
    "çoklu dosya seçimi işlemleri",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "a9d3e82df7db05878580d0d0b742ab1cc46a38397a89b9323a3bbd6dda767032"
}
---
dosya.dev web Dosyalar listesi, Shift-tıklamayla aralık seçimini desteklemez. Ardışık grubu satır kutularıyla veya **Tümünü seç** sonrasında istenen aralığın dışındaki her satırı çıkararak oluşturmalısınız.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" alt="Ardışık seçim akışı: İstenen satırları sıralayın. Tümünü seç’i yalnızca verimliyse kullanın. İki sınırı da inceleyin; sayı ve vurgular uyunca toplu işlemi başlatın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ardışık seçim akışı: İstenen satırları sıralayın. Tümünü seç’i yalnızca verimliyse kullanın. İki sınırı da inceleyin; sayı ve vurgular uyunca toplu işlemi başlatın. <a class="workflow-map-full" href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Kutular, üzerine gelince görünür; seçim varken görünür kalır. Windows/Linux’ta Ctrl-tıklama, macOS’ta Command-tıklama tek satırın seçimini değiştirir. Shift-tıklama aralık seçmez. Tam kilitli dosyalar, kilit açılana kadar dışarıda kalır.

## Adımlar

1. Dosyaları görünür, bitişik bir sıra hâline getirin. İlk ve son adı not edin.
2. İlk satırın kutusundan başlayıp son sınıra kadar her satırı seçerek ardışık grubu oluşturun.
3. Sayfanın çoğu seçilecekse bunun yerine **Tümünü seç** seçeneğini kullanıp aralık dışındaki her dosya veya klasörü seçimden çıkarın.
4. **_N_ öğe seçildi** sayısını, seçili klasörler dâhil amaçlanan satır sayısıyla karşılaştırın.
5. Seçimin ilk ve son satırını inceleyin. İki sınırın dışında vurgulu öğe var mı bakın.
6. Toplu işlemi yalnızca sayı ve tüm vurgular uyduğunda seçin. Uymuyorsa **Temizle** ile baştan başlayın.

**Tümünü seç**, görünümde yüklenmiş öğeleri kapsar; kilidi açılmamış kilitli dosyaları dışlar. Dosyalar kadar klasörleri de kapsayabilir. Toplu paylaşım, tek klasörü veya dosya kümesini kabul eder. Öğeler bitişik görünse de karma seçim kabul edilmez.

## Beklenen sonuç

İlk sınırdan son sınıra kadar istenen her satır bir kez seçilidir. Dışarıdaki hiçbir satır vurgulu değildir. Toplu sayı, desteklenmeyen Shift hareketine dayanmadan incelenen kümeyle eşleşir.

## İlgili kılavuzlar

- [Birden fazla dosya seçin](/files/select-multiple-files)
- [Dosya seçimini temizleyin](/files/clear-file-selection)
