---
{
  "articleId": "hc-selection-verify-count",
  "locale": "tr",
  "revision": 1,
  "title": "Çoklu dosya seçiminin sayısını doğrulayın",
  "summary": "Toplu işlemden önce Dosyalar seçim rozetini vurgulu satırlar, sayfa sınırları, kilitli öğeler ve Live Photo eşleriyle karşılaştırın.",
  "category": "files",
  "articleSlug": "selection-verify-count",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/web/src/lib/live-photos.ts ve apps/web/src/lib/files-request.ts üzerinden incelendi. Canlı işleyiş sorgulanmadı; bu sürüm yayımlanmayı bekliyor. Seçim tıklamasıyla ilgili dar kapsamlı düzeltme, 2026-10-22 tarihinde apps/web/src/pages/files.tsx ve apps/web/src/components/library/library-view.tsx üzerinden kontrol edildi: olağan klasör satırları değiştirici tuşsuz tıklamayla açılır; kitaplıkta seçim modu zaten etkinse kilitsiz satıra tıklamak seçimi değiştirir. Kitaplığın ek sayfa yüklemesi, sayılı dinamik düğmeye genel etiket atanmadan anlatılır. Mevcut tam makale inceleme tarihi ve görüntüler özgün kapsamını korur. Canlı toplu işlem yapılmadı.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "seçim sayısını doğrulama",
    "çoklu dosya seçimi işlemleri",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "5ca2a8e2eeff682a622349eb7bc4e972e89c66c8fa99d6d942ce31ef264bc920"
}
---
**N öğe seçildi** rozeti, güncel görünümde seçili dosya ve klasör satırlarının toplamını sayar. Tüm sonuç sayfalarındaki her eşleşmenin seçildiği anlamına gelmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-verify-count-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-verify-count-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" alt="Temaya uyumlu dört adım: Satırları seçin, vurguları seçim rozetiyle karşılaştırın, güncel sayfayı kontrol edip yanlış seçimleri temizleyin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sayı doğrulama akışı, güncel Dosyalar sayfasının toplu işleme hangi öğeleri göndereceğine odaklanır. <a class="workflow-map-full" href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-verify-count-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Seçim kapsamı.** Olağan klasör ve arama listeleri sayfalıdır. **Önceki** veya **İleri** seçmek; klasörü, aramayı, filtreyi, çalışma alanını veya görünüm kimliğini değiştirmek seçimi temizler. Kitaplıkta **Tümünü seç**, sonraki sayfa yüklenerek alınabilecekleri değil, yalnızca yüklenmiş öğeleri kapsar.

## Adımlar

1. Toplu işlemin yapılacağı tam klasörü, filtreyi veya kitaplık bölümünü açın. Sayfalama varsa **Sayfa X / Y** bilgisini not edin.
2. Satırları kutularıyla veya Ctrl/Command-tıklamayla seçin. Olağan klasör görünümünde normal tıklama seçimi genişletmek yerine öğeyi açar veya klasöre gider. Kitaplıkta seçim modu zaten etkinse normal tıklama kilitsiz satırın seçimini değiştirir.
3. Her vurgulu satırı **N öğe seçildi** rozetiyle karşılaştırın. Toplam, dosya ve klasörleri birleştirir; seçili klasörün içeriğini saymaz.
4. **Tümünü seç** kullanıyorsanız devam etmeden güncel sayfayı inceleyin. Tam kilitli dosyalar, kilitleri önceden açılmadıysa dışarıda kalır; sayfadaki klasörler dâhildir.
5. Live Photo’da rozet seçili satırı sayar. Silme veya taşıma, eş videoyu da kapsayabilir; onay metni bu eşi ayrıca belirtebilir.
6. Rozet veya vurgular amaçlanan hedeflere uymuyorsa **Temizle** seçeneğini seçip kümeyi yeniden oluşturun. Bunu **Taşı**, **Sil**, **Geri yükle** veya **Kalıcı olarak sil** öncesinde yapın.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="release-notes.txt ve annual-report.pdf seçili Dosyalar listesi; araç çubuğu rozetinde 2 öğe seçildi yazıyor." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Bu Dosyalar örneğinde vurgulu iki dosya satırı, görünen 2 öğe seçildi rozetiyle eşleşir. <a href="/screenshots/download-multi-select-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Klavye davranışı.** Odak bir girdi veya düzenleyici dışında olduğunda Ctrl+A veya Command+A, bu görünümde yüklenmiş dosya ve klasörleri seçer. Metin düzenleyicisi tuşları bu sayfa kısayoluna iletmez; orada metin seçmek dosya satırlarını seçmez.

## Beklenen sonuç

Rozet, etkin sayfada amaçlanan seçili satır sayısına eşittir. Eş medyanın yan etkisini onaydan önce bilirsiniz; sonraki toplu komutun işleyeceği her satırı belirleyebilirsiniz.

## İlgili kılavuzlar

- [Çoklu dosya seçimi oluşturun](/files/select-multiple-files)
- [Tüm satır seçimlerini temizleyin](/files/clear-file-selection)
