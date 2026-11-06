---
{
  "articleId": "hc-desktop-archive-viewer",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü uygulamasında arşive göz atın",
  "summary": "ZIP, ISO ve IMG içeriğine tüm arşivi çıkarmadan göz atın, desteklenen kayıtları önizleyin ve en fazla 500 dosyalı klasörleri dosya.dev uygulamasına kaydedin.",
  "category": "desktop",
  "articleSlug": "desktop-archive-viewer",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/desktop/src/renderer/lib/archive-tree.ts, apps/desktop/src/renderer/lib/archive-save.ts, apps/api/src/lib/archive-entries.ts, apps/desktop/src/renderer/components/files/ArchiveViewer.test.tsx, apps/desktop/src/renderer/lib/archive-tree.test.ts ve apps/desktop/src/renderer/lib/archive-save.test.ts üzerinden yerel kaynak incelemesi yapıldı. Desteklenen kapsayıcılar ve sıkıştırma yöntemleri, 2 MiB metin sınırı, 200.000 karakter gösterim sınırı, 500 dosyalık klasör kaydetme sınırı ve hata metinleri doğrulandı. Üretim davranışı yeniden denenmedi.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "masaüstü arşiv görüntüleyicisi",
    "masaüstü dosya görüntüleyicisi",
    "dosya.dev yardımı",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "6bddba2521e2416142200782207e2b130558578ee6536e5539fd60ca7a439fcc"
}
---
Masaüstü arşiv görüntüleyicisi ZIP dosyalarını ve ISO/IMG disk görüntülerini önce tümünü yerel klasöre çıkarmadan listeler. Göz atma salt okunurdur. **Dosyayı indir**, **dosya.dev'e kaydet** ve **Tümünü dosya.dev'e kaydet** ayrı sonuçlar doğurur.

<figure class="help-screenshot"><a href="/screenshots/desktop-archive-viewer-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-archive-viewer-help-workflow-2026-10-14.webp" alt="ZIP veya disk görüntüsündeki kayıtların önizleme, indirme ve dosya.dev uygulamasına kaydetme işlemleriyle arşiv ağacı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Kayıtlara tüm arşivi çıkarmadan göz atın. Ardından yerel indirme veya bulutta yeni kopya oluşturmayı bilinçli olarak seçin. <a href="/screenshots/desktop-archive-viewer-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

Görüntüleme izniniz olan bir `.zip`, `.iso` veya `.img` dosyası açın. EPUB ve CBZ dosyaları okuyucuyu kullanır. ZIP kayıt önizlemesi sıkıştırmasız yöntem 0 ve deflate yöntem 8’i destekler. Şifreli kayıtlar listelenir ancak açılamaz.

## Adımlar

1. Arşivi açıp kayıt sayısını ve arşiv boyutunu inceleyin. Çok büyük ağaçların aynı anda açılmaması için klasörler kapalı başlar.
2. Gerekli dizini açıp bir kayıt seçin. Okunabilir kayıtlarda görsel, video, ses, PDF ve desteklenen metin önizlenebilir.
3. Metinde sıkıştırılmamış kayıt en fazla **2 MiB** olsun. Gösterim **200.000 karakter** sonrasında kesilir. Ancak kayıt isteği seçilen kaydın tamamını işler.
4. Kaydı işletim sisteminin kaydetme akışıyla yazmak için **Dosyayı indir** seçeneğini seçin.
5. Tek kayıt için **dosya.dev'e kaydet**, klasör için **Tümünü dosya.dev'e kaydet** seçeneğini seçin. Etkin çalışma alanında hedef belirleyin. Klasör kaydetme en fazla **500 dosya** kabul eder. Buluttaki yeni kopyalar depolama alanı kullanır ve sonra normal dosyalar gibi silinebilir.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Kaynak arşivin ve açıkça kaydedilen çıkarılmış kopyaların bulunduğu dosya.dev masaüstü kitaplığı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Kayıtlar ancak dosya.dev uygulamasına kaydetme işlemi açıkça seçildikten sonra bulutta bağımsız dosyalar olarak görünür. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Tamamlanma bildirimi kaydedilen, atlanan ve başarısız olan öğe sayılarını, varsa iptali bildirir. Yalnızca listelemek veya önizlemek bulutta çıkarılmış dosyalar oluşturmaz.

## Beklenen sonuç

Ağaç, kapsayıcının tümünü açmadan güvenle dizine alınmış kayıtları gösterir. Açıkça kaydetme seçilince hedefte yeni dosya.dev öğeleri oluşur. İndirme yalnızca yerel çıktı oluşturur.

## Sorun giderme

422 durumunda görüntüleyici **“Bu dosya geçerli bir ZIP arşivi değil.”** veya disk görüntüsü için karşılık gelen mesajı gösterir. 413, **“Bu arşiv listelenemeyecek kadar büyük.”** olarak görünür. Diğer dizin hatalarında **“Bu arşiv açılamadı.”** gösterilir. Kapsayıcı desteklenmiyorsa veya bozuksa **Dosyayı indir** kullanın.

Çok büyük klasörde **“Bu klasörde … dosya var. En fazla 500 dosya içeren daha küçük klasörleri kaydedin veya arşivi indirin.”** görünür. Şifreli kayıtları ve desteklenmeyen ZIP sıkıştırmasını başka arşiv aracıyla çıkarmak gerekir.

## İlgili rehberler

- [Masaüstü uygulamasını yükleyin](/desktop/install-and-sign-in)
- [Dosyaları önizleyin](/files/preview-files)
