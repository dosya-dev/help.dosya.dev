---
{
  "articleId": "hc-mobile-archive-browse",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde arşive göz atın",
  "summary": "dosya.dev mobil uygulamasında ZIP, ISO ve IMG klasörlerine göz atın. Görselleri önizleyin, diğer kayıtları aktarın ve uygun dosyaları güvenle bulut depolamaya kaydedin.",
  "category": "files",
  "articleSlug": "mobile-archive-browse",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/mobile/app/file/[id]/archive.tsx, apps/mobile/src/archive/ArchiveList.tsx, apps/mobile/app/pick-archive-destination.tsx, apps/mobile/src/archive/archiveSave.ts ve apps/api/src/pages/api/files/[id]/archive/entry.ts ile yerel olarak doğrulandı. Üretim davranışı yeniden test edilmedi.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "mobil arşive göz at",
    "mobil dosya araçları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "a1b023f8f4c196789f06a7658ffb665f039a8b82d7893d980b7bb95d8746123c"
}
---
dosya.dev mobil uygulaması, `.zip`, `.iso` ve ISO 9660 `.img` kapsayıcılarına her seferinde tek klasör düzeyinde göz atar. Arşiv dizinini açmak tüm kayıtları çıkarmaz veya kaynak dosyanın tamamını indirmez.

<figure class="help-screenshot"><a href="/screenshots/mobile-archive-browse-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-archive-browse-help-workflow-2026-10-14.webp" alt="Kök/yol düğmelerini, kayıt listesini, görsel önizlemeyi, aktarım ve buluta kaydetme seçeneklerini gösteren mobil arşiv akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Arşivde tek düzey ilerleyin. Sonra görsel önizleme, işletim sistemi aktarımı veya yeni dosya.dev kopyası arasında seçin. <a href="/screenshots/mobile-archive-browse-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Arşivde ilerleme ve kullanılabilirlik

Başlık güncel dizini ve **archive-name içinde** bilgisini gösterir. Yol düğmeleri **Kök** ile başlar. Ardından yoldaki dizinler ve o düzeydeki satır sayısı gelir. Klasöre dokununca klasör açılır. Başlıktaki Geri ve Android donanım Geri düğmesi önce bir düzey yukarı çıkar. Arşivden yalnızca kökteyken Geri ile çıkılır. İç içe klasörde kaydırarak geri gitme kapalıdır; tüm göz atma bağlamını kaybettirmez.

STORE ve DEFLATE kayıtları açılabilir. Şifreli satırda **Parolayla kilitli**, desteklenmeyen yöntemde **Sıkıştırma desteklenmiyor** yazar. Her iki durumda da kayıt açılamaz. Klasör satırı öğe sayısını, uygun dosya sıkıştırılmamış boyutunu gösterir.

## Adımlar

1. iOS veya Android’de doğru çalışma alanından ZIP, ISO veya IMG dosyası açın.
2. Kök listesini bekleyin. Üst şeritte **Arşiv** veya **Disk görüntüsü** görünür.
3. Klasöre dokunup girin. Tekrar Geri’ye basmadan önceki düzeye atlamak için yol düğmesi kullanın.
4. Görsel kaydına dokunup uygulamanın koyu önizlemesini açın. Altta adı ve boyutu görünür. Dönmek için **Önizlemeyi kapat** seçeneğini kullanın.
5. Başka uygun türde dosyaya dokunmak, onu uygulama önbelleğine indirip işletim sistemi paylaşım panelini açar. Erişim belirteci URL’de değil, istek başlığında taşınır.
6. Kaydı bulut depolamada tutmak için **dosya.dev'e kaydet: name** işlemini kullanın. **Hedef seç** ekranında klasör seçip **Buraya kaydet** düğmesine basın.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Arşivlere göz atan desteklenen iPhone ve Android istemcilerini tanıtan dosya.dev mobil platform görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Arşiv yolu dosya.dev mobil istemcilerine aittir. Tarayıcı ve masaüstü arşiv denetimleri iki bölmeli ağaç kullanır. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Önizleme, aktarım ve kaydetme kuralları

Görseller önizleme izin yolunu kullanır. Salt görüntülemede de görünür kalabilir. Görsel dışı her dokunma `dl=1` ile dışa aktarma isteği başlatır. Çünkü sistem paneli Save to Files veya AirDrop sunabilir. İndirme engelliyse **Bu öğeyi kaydetme veya paylaşma izniniz yok.** yazar. Diğer önbellek/ağ hatalarında **Bu öğe aktarılamadı.** görünür.

dosya.dev’e kaydetmek de yükleme izni ve izinli hedef ister. Klasörle sınırlı üyeler atanmış ağaçta kalır. Tek öğe kaydedilince **name dosya.dev'e kaydedildi** mesajı görünür. Kilit, kota, izin veya dosya sınırı reddi seçicide gösterilir.

Arşiv kökünde **Tümünü dosya.dev'e kaydet** vardır. Çıkarılan yapıyı arşivle aynı adlı klasöre sardığından **Klasör oluştur** iznini de gerektirir. Klasör planı en fazla 500 uygun dosya içerebilir. Fazlaysa **Bu klasörde N dosya var. En fazla 500 dosya içeren klasörleri kaydedin veya arşivi aktarın.** yazar. İlerleme ekranı **N/M öğe kaydediliyor** mesajını ve **İptal** seçeneğini gösterir. İptal veya sonraki hata, kaydedilmiş dizin ve dosyaları silmez.

Güvenli satır yoksa kökte **Bu arşiv boş.** yazar. İç klasör boşsa **Bu klasör boş.** görünür. Kesilmiş dizin **İlk X/Y öğe gösteriliyor. Kalan öğeler için arşivin tamamını aktarın.** mesajıyla bildirilir. 413 liste reddi **Bu arşiv listelenemeyecek kadar büyük. İçeriğini açmak için indirin.** olur.

## Beklenen sonuç

Yol düğmeleri ve başlık güncel düzeyi belirtir. Görsel dosya.dev’de açılır. Dışa aktarmaya izin varsa başka uygun türdeki dosya sistem paylaşım paneline gider. Ya da kayıt, seçili çalışma alanı klasöründe ayrı dosya olarak saklanır. Yalnızca göz atmak kapsayıcıyı değiştirmez.

## İlgili rehberler

- [Mobilde dosyalara göz atma](/files/mobile-browse-files)
- [Yinelenen dosyaları inceleme](/files/review-duplicates)
