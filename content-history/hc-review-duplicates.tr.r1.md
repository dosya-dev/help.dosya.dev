---
{
  "articleId": "hc-review-duplicates",
  "locale": "tr",
  "revision": 1,
  "title": "Kopyaları kaldırmadan önce yinelenen dosyaları inceleyin",
  "summary": "Baytları aynı dosya gruplarını karşılaştırıp saklanacak kopyayı seçin. Seçili kopyaları Silindi’ye taşıyın ve yalnızca kontrol sonrası kalıcı olarak silin.",
  "category": "files",
  "articleSlug": "review-duplicates",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-12 tarihinde güncel İngilizce Yinelenen dosyalar sayfası, web/API kaynakları ve ilgili testler doğrulandı. Görseller, kontrollü güncel API verileri ve kurmaca kopya gruplarıyla yalıtılmış yerel sahip çalışma alanını kullanır. Görünürlük süzmesinden sonra SHA-256 gruplama, en yeni sıralaması, en yenisi hariç seçim, tek tek kutular, seçili bayt hesabı, tüm kopyalar uyarısı, toplu çöpe taşıma, tarama ilerlemesi, 100 grup gösterim sınırı ve 256 MiB arka plan tarama sınırı doğrulandı. Üretim çalışma alanında tarama veya veri silen temizlik yapılmadı.",
  "related": [
    "hc-permanent-delete",
    "hc-restore-deleted",
    "hc-organize-files",
    "hc-storage-usage"
  ],
  "keywords": [
    "yinelenen dosyalar",
    "birebir aynı kopyalar",
    "yinelenenleri kaldırma",
    "en yenisi hariç tümünü seç",
    "depolama alanını boşaltma",
    "yinelenen dosya taraması",
    "çöp kutusuna taşıma",
    "en yeniyi saklama"
  ],
  "sourceRevision": 1,
  "sourceHash": "e838cbf45efe05d6b3980ae250502da78334582f84558e4393270d781037fd4e"
}
---
dosya.dev’in Yinelenen dosyalar sayfası, kayıtlı baytlarının kriptografik özeti aynı olan dosyaları gruplar. Ad ve klasörler farklı olabilir. Benzer fotoğraflar, yeniden boyutlandırılan çıktılar ve ayrı düzenlenen belgeler, baytları birebir aynı değilse yinelenen sayılmaz.

Seçili kopyaları çöpe taşımak geri alınabilir. Ancak **Silindi** bölümünden kalıcı olarak silinene kadar baytları depolama alanından sayılır. İki işlemden önce de her grupta saklanacak kopyayı inceleyin.

## Başlamadan önce

- Etkin çalışma alanını doğrulayın. Yinelenen dosya sonuçları farklı çalışma alanlarını birleştirmez.
- Uygulama başlığındaki aramada `Duplicates` yazıp **Yinelenen dosyalar** seçin.
- Sonuçları tamamlanmış saymadan önce **hâlâ taranıyor** sayısının bitmesini bekleyin.
- Daha yararlı adı, klasörü, paylaşım bağlantısı, yorumları veya işlem geçmişi olan kopya var mı bakın. Aynı içerik, ilişkili kayıtları birbirinin yerine kullanılabilir yapmaz.
- Rolünüzün Dosyalar’a erişebildiğini ve seçtiğiniz kopyaları silebildiğini doğrulayın.
- Önce **Çöp kutusuna taşı** kullanın. Saklanan kopyayı doğrulamadan kalıcı olarak silmeyin.

## Adımlar: yinelenen dosya gruplarını karşılaştırın

1. Doğru çalışma alanında **Yinelenen dosyalar** bölümünü açın.
2. Üstteki yinelenen grup sayısını ve toplam boşaltılabilir alanı okuyun.
3. Her kartı inceleyin. Birebir aynı kopya sayısını, her kopyanın boyutunu ve tek saklanacak kopya dışındakilerin toplam baytını gösterir.
4. Her dosyanın adını, klasörünü ve oluşturulma zamanını karşılaştırın.
5. Daha fazla bağlam gerekirse kopyanın yanındaki klasör yoluyla bulunduğu klasörü açın.
6. Saklanacak kopyayı belirleyin. İlk satır, kopyanın dosya.dev’de oluşturulma zamanına göre **en yeni** etiketini taşır.

<figure class="help-screenshot">
  <a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="dosya.dev Yinelenen dosyalar sayfasında en yeni etiketleri, klasör yolları ve boşaltılabilir alanla iki kurmaca kopya grubu." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Her kart, baytları aynı dosyaları içerir. Saklanacak kopyayı seçmeniz için konum ve zaman bilgisi sunar. Adlar ve veriler kurmaca yerel test verileridir. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Adımlar: kopyaları güvenle seçin

1. Tek grupta en yeni dosya.dev kopyasını saklayacaksanız kartın içindeki **En yenisi hariç tümünü seç** seçeneğini seçin.
2. Kuralı görünen tüm gruplara uygulamak için sayfanın üstündeki **En yenisi hariç tümünü seç** seçeneğini seçin.
3. Başka kopyanın adı veya konumu daha uygunsa kutuları tek tek değiştirin. Her grupta saklanacak en az bir kopyayı seçmeden bırakın.
4. Devam etmeden seçili sayısını ve vurgulanan satırları inceleyin.
5. Bir gruptaki tüm kopyalar seçiliyse durup en az bir kutunun işaretini kaldırın. Onay bu konuda uyarır ama sizin için kopya seçmez.

## Adımlar: seçili kopyaları Silindi’ye taşıyın

1. **_n_ dosyayı çöp kutusuna taşı** seçin.
2. Onaydaki sayıyı ve seçili dosyaların tahmini toplam baytını okuyun.
3. **Çöp kutusuna taşı** seçin.
4. Tamamlanma mesajını, ardından Yinelenen dosyalar sayfasının yenilenmesini bekleyin.
5. Saklanan kopyayı klasöründen açıp hâlâ çalıştığını doğrulayın.
6. **Dosyalar** → **Silindi** bölümünü açın. Yalnızca amaçladığınız kopyaların taşındığını kontrol edin.
7. Yanlış seçimleri geri yükleyin. İnceleme bitince çalışma alanında depolama alanı boşaltmak için istenmeyen kopyaları kalıcı olarak silin.

<figure class="help-screenshot">
  <a href="/screenshots/duplicate-cleanup-confirmation-2026-10-12.webp"><img src="/screenshots/duplicate-cleanup-confirmation-2026-10-12.webp" alt="Seçili üç yinelenen dosyayı çöp kutusuna taşımayı soran, seçili dosyaların tahmini toplam boyutunu 55 MB gösteren dosya.dev onayı." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>İletişim kutusu çöpe taşınacak kopya sayısını ve seçili dosyaların toplam baytını doğrular. Dosyalar kurtarılabilir kalır ve kalıcı olarak silinene kadar depolama alanından sayılır. <a href="/screenshots/duplicate-cleanup-confirmation-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Beklenen sonuç

Seçili kopyalar **Silindi** bölümüne taşınır. Seçilmemiş kopya asıl klasöründe kalır. Yinelenen dosyalar sayfası yenilenir. En az iki görünür mevcut kopyası kalmayan gruplar kaldırılır.

Çalışma alanının depolama alanında ancak istenmeyen kopyalar Silindi’den kalıcı olarak silinince yer açılır. O zamana kadar çöp kutusu kurtarma olanağı sağlar.

## Yinelenen dosya tarama sınırları ve izinler

- Gruplama dosya adı, uzantı, görsel görünüm veya üstveri benzerliğine değil, kayıtlı içerik özetine dayanır.
- Yinelenen dosya taraması her çalışma alanında isteğe bağlı açılır ve arka planda çalışır. Bitmemiş tarama bazı grupları geçici olarak atlayabilir.
- Mevcut arka plan tarayıcısı 256 MiB üzeri dosyaların özetini çıkarmaz. Özeti tamamlanmamış dosyalar gruplarda görünmez. Boş sayfa, tüm olası kopyaların karşılaştırıldığını kanıtlamaz.
- Sayfa en büyük 100 grubu gösterir. Toplam grup ve boşaltılabilir alan sayıları tüm sonuçları kapsar. Temizlikten sonra başka gruplar görünebilir.
- Gizli öğe ve klasör sınırı kuralları gruplamadan önce uygulanır. Yalnızca rolünüzün erişebildiği kopyaları görürsünüz.
- **En yeni**, dosya.dev’de en son oluşturulan kopya kaydını belirtir. Baytları aynı olduğundan saklamak için uygun bir varsayılandır. En iyi ad, klasör veya ilişkili etkinlik hakkında değerlendirme değildir.
- Seçili bayt tahmini, her seçili kopyanın tam boyutunu sayar. Silindi’ye taşımak depolama göstergesini henüz düşürmez.
- Toplu silme sınırlı gruplar hâlinde gönderilir. Hata olursa büyük seçimin bir kısmı taşınmış, bir kısmı kalmış olabilir. Kalanları yenilenen sayfadan belirleyin.

## Sorun giderme

**Yinelenen dosyalar, Dosyalarınız taranıyor gösteriyor.** Çalışma alanı taramasını çalışır bırakıp sonra dönün. Bekleyen adaylar varken sayfa yenilenir.

**Adlar aynı ama yinelenen dosya görünmüyor.** Ad eşleşmesi yetmez. Baytlar farklı, tarama kapalı veya bitmemiş olabilir. Dosyalar tarama sınırını aşıyor ya da görünürlük kuralları bir kopyayı dışlıyor olabilir.

**Benzer fotoğraflar ayrı grupta veya grup dışında.** Boyutlandırma, yeniden sıkıştırma, kırpma, üstveri düzenleme veya yeniden dışa aktarma baytları değiştirir. Yinelenen dosya bulucu görsel benzerliği değil, birebir aynı kopyaları bulur.

**Tüm kopyaları seçtim.** Onaylamadan önce en az bir kutunun işaretini kaldırın. Zaten taşıdıysanız herhangi bir kalıcı silme öncesinde saklanacak kopyayı Silindi’den geri yükleyin.

**Boşaltılabilir alan sayısı depolama göstergesini değiştirmedi.** Çöpe taşıma dosyaları ve kullanımlarını korur. Alan açmak için kontrol ettiğiniz istenmeyen kopyaları Silindi’den kalıcı olarak silin.

**Seçili kopyaların bir kısmı sayfada kaldı.** Tamamlanma mesajını okuyup yenileyin. Sahiplik, kilit veya izin hatalarını çözüp yalnızca kalan kopyaları yeniden deneyin.

## Sık sorulan sorular

### Benzer görünen fotoğraflar yinelenen sayılır mı?

Yalnızca kayıtlı baytları birebir aynıysa. Farklı dışa aktarma, üstveri veya düzenleme içeren benzer görseller aynı kopya grubuna alınmaz.

### En yenisi hariç tümünü seç işleminden sonra hangi kopya kalır?

Her gruptaki ilk, en yeni dosya.dev kopyası seçilmez. Başka ad veya klasörün saklanması gerekiyorsa kutuları değiştirebilirsiniz.

### Çöp kutusuna taşı, gösterilen alanı hemen boşaltır mı?

Hayır. Kurtarılabilir çöp durumu oluşturur. Saklanan kopyayı kontrol ettikten sonra istenmeyenleri Silindi’den kalıcı olarak silin.

## İlgili kılavuzlar

- [Dosyaları kalıcı olarak silme ve depolama alanını boşaltma](/files/permanently-delete-files)
- [Silinen dosya veya klasörü geri yükleme](/files/restore-deleted)
- [Klasör, favori ve gruplarla dosyaları düzenleme](/files/organize-files)
- [Depolama kullanımını ve başarısız kota kontrollerini anlama](/uploading/storage-usage)
