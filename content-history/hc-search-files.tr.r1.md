---
{
  "articleId": "hc-search-files",
  "locale": "tr",
  "revision": 1,
  "title": "Doğru çalışma alanında dosya arayın",
  "summary": "Etkin çalışma alanı ve görünümde dosya ve klasör adlarını Dosyalar aramasıyla bulun. Öğe eksikse filtreleri temizleyin veya değiştirin.",
  "category": "files",
  "articleSlug": "search-files",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Güncel İngilizce Dosyalar sayfası ve mevcut web/API kaynak kodu 2026-10-14 tarihinde doğrulandı. Yalıtılmış yerel ekran görüntüsü, güncel API’ye uygun kontrollü test verileri kullanır; Acme Studio çalışma alanında roadmap için sayfa içi aramayı doğrular. Kod ve testler; yazma sonrası bekleyen ad sorgusunu, etkin çalışma alanı/klasör/filtre/grup kapsamını, ilk sayfaya dönüşü, harf normalizasyonuyla eşleştirmeyi, yüzde ve alt çizginin gerçek karakter olarak işlenmesini, gizli içerik, kilit ve rol görünürlük kontrollerini doğruladı. Dosya içeriği indeksleme ve çalışma alanları arası sonuç gözlenmedi; bunlar iddia edilmez. Doğrulanan kontrollerden göreve özel arayüz haritası eklendi. Görsel ve yinelenen metin, rehberin mevcut görev adımları ve ekran görüntüsü konusuyla karşılaştırılarak incelendi; geçiş: apps/help/scripts/rewrite-task-copy.mjs. Ürün davranışı veya görsel varlıkları değişmedi.",
  "related": [
    "hc-organize-files",
    "hc-move-rename",
    "hc-navigate-web-app",
    "hc-contact-support"
  ],
  "keywords": [
    "dosya arama",
    "dosya bulma",
    "dosya adı",
    "klasör araması",
    "çalışma alanında arama",
    "arama kapsamı",
    "eksik arama sonucu",
    "filtreler"
  ],
  "sourceRevision": 3,
  "sourceHash": "2d2d6ba1427089ba692e97530e5dd5c82b6f6d6fc0adeb353307cf465f75302e"
}
---
Öğenin bulunması gereken çalışma alanında **Dosyalar** açın. Dosyalar araç çubuğundaki daha küçük **Dosyalarda ara…** alanını kullanın. Geçerli Dosyalar görünümündeki dosya ve klasör adlarını eşleştirir. Dosya içeriğini aramaz, tüm çalışma alanlarını tek sonuç listesinde birleştirmez.

Uygulamanın üst çubuğundaki daha büyük alan, ayarlar, entegrasyonlar ve yardım gibi daha geniş uygulama bölümlerini arayabilir. Sayfadaki dosya listesini daraltmak için Dosyalar araç çubuğundaki alanı kullanın.

<figure class="help-screenshot"><a href="/screenshots/file-search-scope-map-2026-10-14.webp"><img src="/screenshots/file-search-scope-map-2026-10-14.webp" alt="Dosya araması için çalışma alanı, Dosyalar görünümü, dosya adı sorgusu ve sonuç doğrulamayı gösteren dört adımlı harita." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Arayüz haritası: ad sorgusu girmeden önce çalışma alanını ve Dosyalar görünümünü seçin. <a href="/screenshots/file-search-scope-map-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Sol üstteki seçiciden çalışma alanı adını doğrulayın.
- Geçerli klasörün gezinti yolunu ve kenar çubuğu seçimini kontrol edin. Klasör, tür filtresi veya grup, Dosyalar aramasının daralttığı görünümü değiştirir.
- Tahmini tam yol yerine dosya adının ayırt edici bölümüyle başlayın.
- Başka üyenin sizin göremediğiniz öğeye erişebileceğini unutmayın. Arama sonuçları rol, gizli öğe ve klasör kilidi kurallarınıza uyar.
- Öğe silinmiş olabilirse yalnızca rolünüz izin veriyorsa uygun **Silindi** görünümünde arayın.

## Adımlar: geçerli Dosyalar görünümünde arayın

1. **Dosyalar** açın.
2. Doğru çalışma alanını seçin.
3. Çalışma alanı kökünde aramak için ana klasör simgesini ve **Tümü** seçin. Yalnızca bir klasör, tür veya grup isteniyorsa önce o görünümü açın.
4. **Dosyalarda ara…** alanına dosya veya klasör adının bölümünü girin. dosya.dev yazarken kısa süre bekler, sonra eşleşmelerin ilk sayfasından başlar.
5. Kalan satırları inceleyin. Varsa ad, tür, boyut, tarih ve kaynak sütunlarını karşılaştırın.
6. İstediğiniz öğe olduğunu doğrulamak için sonucu açın.
7. Geçerli klasör veya filtreli görünümü geri getirmek için arama alanını temizleyin.

<figure class="help-screenshot">
  <a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Acme Studio çalışma alanında arama kutusuna roadmap girilmiş dosya.dev Dosyalar sayfası; eşleşen tek satır Q4 product roadmap.pdf." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Dosyalar araç çubuğu araması, etkin görünümü ada göre daraltır. Çalışma alanı Acme Studio olarak kalır; eşleşen roadmap PDF dosyası tek satırdır. <a href="/screenshots/search-files-results-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Adımlar: sonuç bulamayan aramayı genişletin

1. Arama alanını temizleyin.
2. Geçerli çalışma alanı köküne dönmek için ana klasör simgesini seçin.
3. **Belgeler**, **Videolar**, **Görseller**, **Paylaşılanlar**, **Gizli**, **Silindi** veya grup seçiliyse **Tümü** seçin.
4. Adın daha kısa, ayırt edici bölümünü arayın. Eşleştirmede harfler normalleştirildiği için büyük/küçük harf belirleyici olmamalıdır.
5. Öğe kökte değilse olası klasörlere girip aramayı yineleyin.
6. Yalnızca öğe başka çalışma alanındaysa o alana geçip orada yeniden arayın.
7. Başka üye öğeyi görebiliyor ama siz göremiyorsanız çalışma alanı sahibinden rolünüzü, klasör kapsam sınırını, gizli öğe kurallarını ve klasör kilidini incelemesini isteyin.

## Beklenen sonuç

Dosyalar listesi, etkin görünümde adı sorguyla eşleşen dosya ve klasörleri gösterecek biçimde güncellenir. Sorguyu temizlemek seçili çalışma alanını değiştirmeden o görünümü geri getirir.

Sonuç mevcut öğeyi açar. Arama kopya oluşturmaz, öğeyi taşımaz veya izinlerini değiştirmez.

## Arama sınırları ve görünürlük

- Arama etkin çalışma alanını kullanır. Başka alana geçmeden oradan sonuç getirmez.
- Geçerli klasör listeyi o klasörle sınırlar. Öğe başka yerdeyse ana klasöre dönün veya başka klasöre gidin.
- Ad sorgusu varken tür filtreleri, gruplar, Silindi ve Gizli görünümleri kendi kapsamlarını korur.
- Sorgu, kayıtlı dosya ve klasör adlarını eşleştirir. Bu rehber PDF, belge, arşiv, görsel veya medya üstverisinde tam metin araması olduğunu iddia etmez.
- Gizli veya erişilemeyen öğeler görünürlük kurallarına tabidir. Arama rolü, klasör kapsam sınırını veya kilidi aşmaz.
- Gerçek `%` ve `_` karakterleri, joker yerine dosya adı karakteri sayılır.
- Sorgu değişince liste ilk sayfaya döner; eski sayfa numarası ilk eşleşmeleri gizlemez.

## Sorun giderme

**Aramanızla eşleşen dosya yok.** Alanı temizleyin, ana klasörü ve **Tümü** seçin. Sonra adın daha kısa bölümünü arayın. Klasör, grup veya tür filtresi içinde olup olmadığınızı kontrol edin.

**Dosya bir çalışma alanında görünüyor, diğerinde görünmüyor.** Çalışma alanlarının içerikleri ayrıdır. Dosyanın bulunduğu alana geçin; bağlam değiştirmek dosyayı taşımaz.

**İş arkadaşınız dosyayı buluyor ama siz bulamıyorsunuz.** Aynı çalışma alanı ve klasörde olduğunuzu doğrulayın. Sonra sahibinden erişimi, gizli öğe ilkesini, klasör kilidini ve klasörle kısıtlı rolü incelemesini isteyin.

**Arama dosya adını buluyor ama belgenin içindeki sözcükleri bulmuyor.** Burada anlatılan Dosyalar araması adları eşleştirir. Desteklenen önizlemeyi açıp dosya içi kontrolleri kullanın veya indirip uygun yerel uygulamada arayın.

**Sonuç listesi çok dar görünüyor.** Yeniden aramadan önce etkin Belgeler, Videolar, Görseller, Paylaşılanlar, Gizli, Silindi veya grup görünümünü temizleyin.

**Yeniden adlandırılan dosya eski sorguyla eşleşmiyor.** Yeni kayıtlı adı arayın. Yeniden adlandırma, ad aramasının indekslediği ve gösterdiği değeri değiştirir.

## Sık sorulan sorular

### Başka çalışma alanındaki dosyaları arayabilir miyim?

Evet, o çalışma alanına geçtikten sonra. Dosyalar sayfası her seferinde tek etkin çalışma alanında arar.

### Dosyalar belgelerin içinde arama yapar mı?

Burada anlatılan akış dosya ve klasör adlarını eşleştirir. Belge içeriklerinin tam metin indekslendiğini iddia etmez.

### Adını bildiğim dosya neden görünmüyor?

Genellikle yanlış çalışma alanı, farklı klasör, etkin filtre veya grup, Silindi/Gizli durumu ya da erişim kısıtıdır. Destek istemeden önce görünümü bu sırayla genişletin.

## İlgili kılavuzlar

- [Klasörler, favoriler ve gruplarla dosyaları düzenleyin](/files/organize-files)
- [Dosya veya klasörleri taşıyıp yeniden adlandırın](/files/move-and-rename)
- [Web uygulamasında gezinin](/account/navigate-web-app)
- [Yararlı bilgilerle desteğe başvurun](/troubleshooting/contact-support)
