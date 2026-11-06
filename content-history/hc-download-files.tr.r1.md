---
{
  "articleId": "hc-download-files",
  "locale": "tr",
  "revision": 1,
  "title": "Bir veya daha fazla dosya indirin",
  "summary": "Tek bulut dosyasını doğrudan indirin; dosya ve klasörleri seçerek boyut ve kayıt sınırları belli bir veya daha fazla ZIP akışı alın.",
  "category": "uploading",
  "articleSlug": "download-files",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/web/src/lib/archive-download.ts, apps/web/src/pages/files.download.test.tsx, apps/api/src/pages/api/files/[id]/download.ts, apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-stream.ts ve apps/api/src/lib/download-guard.ts yerel kaynakları incelendi. İndir/ZIP olarak indir etiketleri, download_files görünürlüğü, doğrudan dosya ile arşiv akışı ayrımı, istek başına 300 kimlik, istemcinin 20 indirme üst sınırı ve sunucunun 10.000 kayıt/5 GiB arşiv sınırları doğrulandı. Mevcut ekran görüntüleri güncel kontrollerle karşılaştırıldı; görsel değişmedi.",
  "related": [
    "hc-navigate-web-app",
    "hc-slow-transfer",
    "hc-storage-usage",
    "hc-large-upload"
  ],
  "keywords": [
    "dosya indirme",
    "birkaç dosya indirme",
    "ZIP olarak indir",
    "klasör indirme",
    "tarayıcıdan indirme",
    "toplu indirme",
    "indirme izni"
  ],
  "sourceRevision": 3,
  "sourceHash": "6cd3ea0d3affb5f1c89ffdc4c9cbb26941357bc6a0eded31c0829c73627046cc"
}
---
İstenen çalışma alanında **Dosyalar** bölümünü açın. Tek dosya güncel adıyla doğrudan indirilir. Klasör veya çoklu seçim, bir veya daha fazla ZIP akışı oluşturur. Çok büyük seçim birkaç ZIP’e bölünebilir.

## Başlamadan önce

- Dosyaların çalışma alanını seçin. Dosya araması, klasörler ve seçim etkin çalışma alanına uygulanır.
- Rolünüzde `download_files` iznini doğrulayın. Yoksa indirme kontrolleri gizlenir.
- Cihazda yeterli yerel disk alanı olsun. dosya.dev depolama kapasitesi yüklemeyi; tarayıcı ve cihazınız indirmenin nereye kaydedileceğini belirler.
- Tutmak istediğiniz dosya ve sürümleri kontrol edin. Geçmişten eski sürümü indirmek, Dosyalar’dan güncel dosyayı indirmekten ayrı işlemdir.
- Özellikle ortak cihazda tarayıcı istemlerini zararsız örneklerle test edin.

## Adımlar: tek dosya indirin

1. **Dosyalar** bölümünde dosyayı bulun veya arayın.
2. Kenar çubuğu ve gezinti yolunda etkin çalışma alanı ile klasörü kontrol edin.
3. Satırın üç nokta veya sağ tık menüsünde **İndir** seçeneğini bulun.
4. **İndir** seçeneğini seçin. Tarayıcı, dosya.dev doğrudan dosya yanıtını yeni sekmede açar; eki alınca indirmeyi devralır.
5. Tarayıcı istemini izleyin. Ayara göre hedef sorabilir veya doğrudan ayarlı İndirmeler klasörüne kaydedebilir.
6. Yerel sonucu açıp adını ve boyutunu bulut öğesiyle karşılaştırın. Önemli bir **indirme** için yayımlanmış sağlama toplamını veya kendi bütünlük kontrolünüzü kullanın.

<figure class="help-screenshot">
  <a href="/screenshots/download-single-action-2026-10-12.webp"><img src="/screenshots/download-single-action-2026-10-12.webp" alt="Dosyalar sayfasında annual-report PDF menüsü açık; Görüntüle altında İndir görünür." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Dosyaya sağ tıklayın veya üç nokta menüsünden <strong>İndir</strong> seçin. Görünen çalışma alanı, adlar ve içerik geçici yerel test verileridir. <a href="/screenshots/download-single-action-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Adımlar: birkaç dosya veya klasör indirin

1. Dosyalar’da gereken dosya veya klasörlerin kutularını işaretleyin. Seçim çubuğu öğe sayısını gösterir.
2. Devam etmeden adları inceleyin. Arşiv hazırlanırken seçili klasör indirilebilir alt öğelerine genişletilir.
3. **ZIP olarak indir** seçeneğini seçin.
4. Onayı okuyun. Tek arşivde **ZIP dosyanız tarayıcı tarafından hazırlanıyor.** görünür. Bölünmüş seçimde **Tek dosya için çok fazla öğe var. _N_ ZIP dosyası olarak indiriliyor.** yazar.
5. Tarayıcı sorarsa ve büyük seçimi bilerek yaptıysanız çoklu indirmeye izin verin. Tanımadığınız sayfa için tarayıcı korumalarını kapatmayın.
6. Duyurulan her arşivi bekleyin. Her **ZIP olarak indir** sonucunu açıp içeriğini seçili öğelerle karşılaştırın.

<figure class="help-screenshot">
  <a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Dosyalar sayfasında iki dosya seçili; toplu seçim çubuğunda ZIP olarak indir görünür." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Seçim çubuğunda <strong>2 öğe seçildi</strong> yazar. Seçili dosyaları arşiv akışıyla almak için <strong>ZIP olarak indir</strong> seçin. <a href="/screenshots/download-multi-select-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Beklenen sonuç

Tek dosya güncel adıyla indirilir veya seçili dosya ve klasörler bir veya daha fazla ZIP halinde gelir. Yerel dosyalar açılır; ad ve boyutları beklentinizle eşleşir.

Tarayıcının kaydetme konumu dosya.dev klasörü değildir. Yerel kopyayı taşımak veya silmek bulut dosyasını değiştirmez; indirme de aslı kaldırmaz.

Ortak cihazda indirmeyi doğruladıktan sonra [yerel kopyayı temizleme listesini](/uploading/download-clean-up-local-copy) izleyin.

## Sınırlar ve izinlerin etkisi

- Sunucunun hazırladığı her arşiv en fazla 10.000 kayıt ve 5 GiB kaynak veri içerir. Tek satır görünen klasör iki sınırdan birini aşabilir.
- Web uygulaması her arşiv isteğine en fazla 300 seçili kimlik koyar; tek tıklamada en fazla 20 indirme başlatır. Klasör sonradan genişleyebilir; bölünmüş parçalar da sunucu sınırlarına uymalıdır.
- dosya.dev bitmiş ZIP’i sayfada belleğe almak yerine baytları tarayıcıya akışla iletir. Son yerel ad ve hedefi tarayıcı seçer.
- Tarayıcı çoklu indirme izni sorabilir. Engellerseniz seçimin yalnız bir kısmı cihazınıza gelebilir.
- İndirme izni olmayan rolde İndir işlemi yoktur. **Salt görüntüleme** dosyası önizlenebilirken indirmesi reddedilebilir.
- Gizli, erişilemez veya kilitli öğelerin kendi kuralları vardır. Başkasının gördüğü her öğenin dâhil olduğunu varsaymak yerine arşiv içeriğini doğrulayın.
- **Silindi** bölümündeki dosyalarda normal canlı dosya İndir menüsü yerine geri yükleme veya kalıcı silme kontrolleri kullanılır.

## Sorun giderme

**İndir yok.** Canlı Dosyalar görünümünü ve rolünüzün indirme iznini doğrulayın. Sahipten veya yöneticiden rolü ve klasör kısıtlarını incelemesini isteyin. Salt görüntüleme, desteklenen yerde önizlemeyi koruyup indirmeyi bilerek kaldırır.

**İndir sonrası bir şey görünmüyor.** Tarayıcının indirme göstergesini, açılır pencere/otomatik indirme iznini, kayıt konumunu ve cihaz boş alanını kontrol edin. Yeni kopya başlatmadan İndirmeler’de tam adı arayın.

**Duyurulandan az ZIP geldi.** Sonraki parça arşiv sınırını aşmış veya başlayamamış olabilir. dosya.dev algılayabildiğinde kaç parça başladığını bildirir. Daha az öğe seçip yalnız eksik grubu yeniden deneyin.

**Arşiv fazla büyük veya kayıt sayısı fazla.** Her arşivi 5 GiB ve 10.000 kaydın altında tutun. Büyük klasörü açıp daha küçük alt klasör veya dosya seçimleri indirin.

**Yerel dosya açılmıyor.** Boyutunu dosya.dev ile karşılaştırıp kararlı bağlantıda bir kez daha indirin. Sorunun eksik indirme mi kaynak biçimi mi olduğunu öğrenene kadar iki kopyayı da tutun.

**Tarayıcı sormadan kaydediyor.** Konum sormasını istiyorsanız tarayıcının indirme konumu ayarını değiştirin. dosya.dev dosyayı gönderir; yerel kaydetme davranışını tarayıcı seçer.

## Sık sorulan sorular

### Birkaç dosyayı birlikte indirebilir miyim?

Evet. Kutularını işaretleyip **ZIP olarak indir** seçeneğini seçin. Çok büyük seçim birkaç ZIP oluşturabilir veya daha az öğe seçmenizi isteyebilir.

### Tüm klasörü indirebilir miyim?

Evet. Klasör menüsünden **İndir** seçeneğini seçin veya çoklu seçime dâhil edin. Sonuç indirilebilir klasör içeriğini içeren ZIP olur.

### Tarayıcı neden indirmeyi kaydetmiyor?

İndirme göstergesini, açılır pencere ve çoklu indirme izinlerini, kayıt konumunu ve cihazdaki boş depolama alanını kontrol edin. Eksik İndir işlemi dosya.dev erişim kurallarına işaret eder. Tıklanan işlem dosya kaydetmiyorsa genelde tarayıcıyı kontrol etmek gerekir.

## İlgili kılavuzlar

- [Web uygulamasında gezinme](/account/navigate-web-app)
- [Yavaş yükleme veya indirmeyi düzeltme](/troubleshooting/slow-transfer)
- [Depolama kullanımını ve kota hatalarını anlama](/uploading/storage-usage)
- [Yeterli depolama alanıyla büyük dosya yükleme](/uploading/large-files)
