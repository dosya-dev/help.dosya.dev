---
{
  "articleId": "hc-free-browser-tools",
  "locale": "tr",
  "revision": 2,
  "title": "dosya.dev’in ücretsiz tarayıcı araçlarını kullanın",
  "summary": "dosya.dev/tools adresinde altı ücretsiz araç: fotoğraf üstverisini silin, sağlama toplamını denetleyin, RAID, indirme süresi ve video boyutu hesaplayın. Hesap, yükleme yok.",
  "category": "files",
  "articleSlug": "free-browser-tools",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde src/lib/tools/registry.ts, src/pages/tools/index.astro, src/pages/tools/exif-remover.astro, src/pages/tools/checksum-calculator.astro, src/pages/tools/raid-calculator.astro, src/pages/tools/download-time-calculator.astro, src/pages/tools/file-size-converter.astro, src/pages/tools/video-file-size-calculator.astro ve src/components/tools/ToolInvite.astro kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Bu rehber için araçlar tarayıcıda çalıştırılmadı ve çevrimdışı davranış sınanmadı.",
  "related": [
    "hc-create-link",
    "hc-large-upload",
    "hc-nas-backup"
  ],
  "keywords": [
    "ücretsiz dosya araçları",
    "EXIF temizleyici",
    "sağlama toplamı hesaplayıcı",
    "RAID hesaplayıcı",
    "dosya boyutu dönüştürücü"
  ],
  "sourceRevision": 2,
  "sourceHash": "b8b4f88823012de60087a39692245f1f1afd8678e167170a7ba7161e0f6db081"
}
---
[dosya.dev/tools](https://dosya.dev/tools/) adresinde küçük bir ücretsiz araç seti sunuyoruz. Bu araçlar dosyalar, fotoğraflar ve depolama hakkındaki hızlı soruları yanıtlar. Oturum açmadan çalışırlar ve günlük kullanım sınırı yoktur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-light-href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/free-browser-tools-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/free-browser-tools-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" alt="Dört panel: dosya.dev/tools adresini açma, aracı aynı sayfada kullanma, dosyaların tarayıcıda kalması ve sonucu indirme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Araçlar hesap gerektirmez. Bıraktığınız dosyalar tarayıcınızdan hiç çıkmaz. <a class="workflow-map-full" href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-light-href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/free-browser-tools-help-workflow-2026-11-27-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Dosyalarınız cihazınızda kalır

İki araç dosya alır: EXIF temizleyici ve sağlama toplamı hesaplayıcı. İkisi de dosyayı tarayıcı sekmenizin içinde okur. Dosya ne dosya.dev’e ne de başka bir yere gönderilir.

Diğer dördü hesaplayıcıdır. Sayıları siz yazarsınız ve hiçbir şey yüklenmez. Her hesaplayıcı sayfası kullandığı formülü de gösterir, böylece sonucu denetleyebilirsiniz.

## Altı araç

### EXIF temizleyici

[EXIF temizleyici](https://dosya.dev/tools/exif-remover/) fotoğrafın sizinle ilgili neleri ele verdiğini gösterir ve temiz bir kopya verir.

- Sayfaya bir veya daha fazla JPEG, PNG ya da WebP fotoğraf bırakın. iPhone HEIC fotoğrafları henüz desteklenmiyor, bu yüzden önce JPEG olarak dışa aktarın.
- Her fotoğrafta bulunan bilgiler listelenir: kamera, tarih ve GPS konumu gibi. Konum varsa **See the location on a map**, onu herkese açık bir harita sitesinde açar.
- **Download clean copy** düğmesine basın. Yeni dosyanın adı, özgün adın sonuna **-clean** eklenerek oluşturulur. Birden çok fotoğrafta **Download all clean copies** hepsini birlikte kaydeder.
- Görüntü yeniden kodlanmaz, bu yüzden kalite değişmez. Renk profili ve yön korunur. Gömülü küçük resimler, üretici notları ve görüntüden sonra gelen ek veriler, örneğin hareketli fotoğraftaki video, kaldırılır.
- Bir fotoğraf en çok 200 MB olabilir.

Araç, görüntünün kendisinde görünen bir sokak tabelası gibi şeyleri gizleyemez.

### Sağlama toplamı hesaplayıcı

[Sağlama toplamı hesaplayıcı](https://dosya.dev/tools/checksum-calculator/), bir indirmenin eksiksiz ve değişmemiş olduğunu doğrular.

- Herhangi bir dosyayı bırakın. Sayfa MD5, SHA-1, SHA-256 ve SHA-512 değerlerini hesaplar.
- Size verilen değeri **Compare with a checksum you were given** alanına yapıştırın. Büyük ya da küçük harf ve boşluklar önemli değildir.
- 2 GB’tan büyük dosyalarda yalnızca MD5 hesaplanır, çünkü SHA değerleri için dosyanın tamamı bellekte olmalıdır.
- Seçme şansınız varsa SHA-256’yı tercih edin. MD5 ve SHA-1 bozuk bir indirmeyi yakalar ama kasıtlı olarak taklit edilebilir.

### RAID hesaplayıcı

[RAID hesaplayıcı](https://dosya.dev/tools/raid-calculator/), bir dizinin size ne kadar alan sağladığını hesaplar. RAID 0, 1, 5, 6, 10 veya JBOD’u, disk sayısını ve her diskin boyutunu seçin. Hesaplayıcı kullanılabilir alanı, korumaya ayrılan payı ve kaç diskin bozulabileceğini gösterir. Sonuçlar hem TB hem TiB olarak görünür.

RAID, bir disk bozulduğunda NAS’ın çalışmasını sürdürür. Başka bir konumdaki yedeğin yerini tutmaz.

### İndirme süresi hesaplayıcı

[İndirme süresi hesaplayıcı](https://dosya.dev/tools/download-time-calculator/), bir aktarımın ne kadar süreceğini tahmin eder. Dosya boyutunu ve bağlantı hızınızı kbps, Mbps, Gbps veya MB/s olarak girin. İndirmelerin yanı sıra yüklemeler için de çalışır ve yaygın hat hızlarını karşılaştırır.

### Dosya boyutu dönüştürücü

[Dosya boyutu dönüştürücü](https://dosya.dev/tools/file-size-converter/); bayt, KB, MB, GB, TB ve PB ile KiB’den PiB’ye ikili birimler arasında dönüştürür. Siz yazdıkça tüm birimler güncellenir. Yeni bir 1 TB diskin neden yaklaşık 931 GB göründüğünü de açıklar.

### Video dosyası boyutu hesaplayıcı

[Video dosyası boyutu hesaplayıcı](https://dosya.dev/tools/video-file-size-calculator/), bir videonun ne kadar büyük olacağını tahmin eder. Çözünürlüğü, kare hızını, kodeki ve süreyi seçin. Kodekler arasında H.264, H.265, AV1 ve ProRes vardır. Daha yakın bir sonuç için kendi video ve ses bit hızınızı da yazabilirsiniz.

## Adımlar: bir aracı kullanın

1. [dosya.dev/tools](https://dosya.dev/tools/) adresine gidip ihtiyacınız olan kartta **Open tool** düğmesine basın.
2. Bir dosya bırakın veya alanları doldurun. Sonuçlar aynı sayfada görünür.
3. EXIF temizleyicide temiz kopyayı sayfadan ayrılmadan önce indirin. Sekmeyi kapattığınızda hiçbir şey saklanmaz.

## Beklenen sonuç

Yanıtı veya temizlenmiş dosyayı tarayıcınızda alırsınız. Araçlar hesabınızdan ayrı olduğu için dosya.dev hesabınızda hiçbir şey görünmez.

## Sonuçları dosya.dev ile kullanma

- **Temiz fotoğrafı saklayın.** Temiz kopyayı diğer dosyalar gibi yükleyin. Fotoğrafları bağlantıyla paylaştığınızda **Remove photo metadata.** seçeneği bu bilgileri alıcılar için de temizler. [Paylaşım bağlantısı oluşturma](/sharing/create-link) rehberine bakın.
- **Büyük yüklemeyi planlayın.** İndirme süresi hesaplayıcıyı kullanın, ardından neler bekleyeceğinizi öğrenmek için [büyük dosya yükleme](/uploading/large-files) rehberini okuyun.
- **NAS’ı yedekleyin.** Diziyi boyutlandırdıktan sonra başka bir konuma kopya göndermek için [NAS yedekleme rehberini](/integrations/nas-backup) izleyin.

Her araç sayfası ücretsiz hesap oluşturma davetiyle biter. Bu isteğe bağlıdır ve araçlar hesap olmadan da aynı şekilde çalışır.

## İlgili rehberler

- [Güvenli dosya paylaşım bağlantısı oluşturun](/sharing/create-link)
- [Boş depolama alanıyla büyük dosya yükleyin](/uploading/large-files)
- [Synology, QNAP veya ASUSTOR NAS yedekleyin](/integrations/nas-backup)