---
{
  "articleId": "hc-upload-files",
  "locale": "tr",
  "revision": 2,
  "title": "dosya.dev'e dosya ve klasör yükleyin",
  "summary": "Bulut çalışma alanını ve klasörü seçin. Tek tek dosyaları veya tüm klasör ağacını yükleyin. Tamamlanan her öğeyi dosya.dev'de kontrol edin.",
  "category": "uploading",
  "articleSlug": "files-and-folders",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/uploads.tsx, apps/web/src/pages/role-create.tsx, apps/web/src/lib/dropped-entries.ts, apps/web/src/lib/dropped-entries.test.ts, apps/web/src/lib/folder-upload.ts, apps/web/src/lib/upload-drop.ts, apps/web/src/lib/upload-drop.test.ts, apps/web/src/lib/upload-tree.ts, apps/web/src/lib/upload-concurrency.ts, apps/web/src/lib/upload-runner.ts, apps/api/src/pages/api/folders/batch.ts, apps/api/src/pages/api/workspaces/[id]/upload-limits.ts ve apps/api/src/lib/upload/init-gates.ts üzerinden yerel kaynak incelemesi yapıldı. Hedef ve seçici etiketleri, Yüklemeye erişim, Dosya yükle ve Klasör oluştur rol kuralları, başarısız alt ağaçları atlama, kaynak klasör adlarını koruma, bırakılan boş klasörleri yeniden oluşturma, 2.000 dosyalık genişletme sınırı ve ret metni, sürükleyip bırakma alternatifi, eşzamanlılık denetimleri, çalışma alanı ilkeleri ve tamamlanan öğe işlemleri doğrulandı. Üç ekran görüntüsü de güncel arayüzle karşılaştırıldı. Hiçbir görsel değiştirilmedi. 2026-10-23 tarihinde yapılan dar kapsamlı kaynak kontrolünde, apps/web/src/pages/uploads.tsx dosyasının bırakma alanında upload.action.selectFiles ve upload.action.selectFolder etiketlerini kullandığı doğrulandı. Yalnızca alıntılanan seçici etiketleri Select files ve Select folder olarak güncellendi. Üretim ortamında yükleme yapılmadı.",
  "related": [
    "hc-create-link",
    "hc-failed-upload"
  ],
  "keywords": [
    "yükleme",
    "klasör",
    "göz atma",
    "sürükle ve bırak",
    "dosyalar"
  ],
  "sourceRevision": 4,
  "sourceHash": "37f134c0148fd809fcb5b8c8abd69cad4cd30b4fb672f34256598cd97d6d2c92"
}
---
**Yüklemeler** sayfasını açın. **Yükleme seçenekleri → Klasör** altında hedefi seçip **Dosya seç** veya **Klasör seç** seçeneğini kullanın. Dosyaları kontrol etmeden veya paylaşmadan önce kuyrukta **Bitti** yazmasını bekleyin.

## Başlamadan önce

- [dosya.dev uygulamasında](https://app.dosya.dev) oturum açıp dosyaların yükleneceği çalışma alanını seçin.
- `/uploads` sayfasını açmak için rolünüzde **Yüklemeye erişim**, veri aktarmak için **Dosya yükle** izni gerekir. Klasör ağacı yüklerken eksik klasörlerin oluşturulması için **Klasör oluştur** izni de gerekir.
- Çalışma alanında yeterli yer bulunmalı, dosya boyutu ve uzantısı güncel ilkelere uygun olmalıdır.
- Aktarım bitene kadar özgün dosyaları cihazınızda erişilebilir tutun ve tarayıcıyı açık bırakın. Yükleme sırasında kaynak dosyaları değiştirmeyin.
- Bu adımlar normal çalışma alanı depolaması içindir. [Vault](https://dosya.dev/vault/) için ayrı bir şifreleme akışı vardır. Bu sayfada dosya seçmek, dosyayı otomatik olarak Vault'a yüklemez.

## Adımlar: hedefi seçin

1. **Yüklemeler'i açın.** Uygulama gezinmesinde **Yüklemeler** seçeneğini seçin. Sayfa başlığı **Dosya yükle** şeklindedir. [Yüklemeler'i](https://app.dosya.dev/uploads) doğrudan açabilir veya **Dosyalar** araç çubuğunda **Yükle** seçeneğini seçebilirsiniz.
2. **Çalışma alanını kontrol edin.** Uygulamanın çalışma alanı seçicisinde doğru alanı seçtiğinizi doğrulayın. Dosyalar bu alana yükleneceğinden yeni bir toplu yükleme başlatmadan önce seçin.
3. **Klasörü seçin.** **Yükleme seçenekleri** altında **Klasör** alanını bulun. Sayfa açılırken hedef belirtilmediyse düğmede başlangıçta **Kök (en üst düzey)** görünür. Kök, çalışma alanının en üst düzeyidir.
4. **Gerekirse hedefi değiştirin.** Klasör düğmesini seçin, **Klasör seç** penceresinde klasörü seçip **Klasör seç** ile onaylayın. Dosya eklemeden önce yeni klasör adını kontrol edin. Hedef değişikliği yalnızca yeni eklenen dosyaları etkiler, kuyruktaki dosyaları taşımaz.

<figure class="help-screenshot">
  <a href="/screenshots/files-upload-2026-10-10.webp">
    <img src="/screenshots/files-upload-2026-10-10.webp" alt="Örnek dosyalar ve klasörle Dosyalar sayfası. 1, Dosyalar gezinmesini; 2, üst araç çubuğundaki Yükle'yi gösterir." width="1440" height="520" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Seçili çalışma alanında **Dosyalar** sayfasını açın. <strong>2.</strong> Araç çubuğundaki **Yükle** düğmesi de yükleme akışını açar. Ekran görüntüsü İngilizce arayüzü gösterir. <a href="/screenshots/files-upload-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Adımlar: dosya veya klasör ekleyin

1. **Tek tek dosyaları seçin.** Bırakma alanında **Dosya seç** seçeneğini seçin. Dosyaları seçip onaylayın. Tekil dosyalar doğrudan **Klasör** altında seçilen hedefe yüklenir.
2. **Veya tüm klasörü seçin.** **Klasör seç** seçeneğini seçip klasörü onaylayın. Tarayıcı, seçilen klasör adı dahil göreli yolları iletir. Bu nedenle `Photos/a.jpg`, `destination/Photos/a.jpg` olarak saklanır.
3. **Veya sürükleyip bırakın.** Dosyaları veya klasörü **Yüklemek için dosyaları veya klasörleri buraya bırakın** alanına bırakın. Desteklenen bir klasör bırakma işleminde en üst klasör adı ve iç içe yapı korunur. Alt klasörler boş olsa da oluşturulur. Sürükleyip bıraktığınız klasör tamamen boşsa o da oluşturulur.
4. **Kuyruğu kontrol edin.** Dosyalar eklenince **Yükleme kuyruğu** görünür. Dosya adlarını, toplam boyutu ve her dosyanın ilerlemesini inceleyin. Seçilen dosya, satırında **Bitti** görünene kadar tamamlanmış yükleme sayılmaz.
5. **Gerekirse eşzamanlı yükleme sayısını ayarlayın.** Tarayıcıda varsayılan sayı 3'tür. 1 ile 5 arasında seçilebilir. Çalışma alanındaki üst sınır daha düşükse bunun üzerindeki seçenekler sunulmaz. Birkaç aktarım bağlantıyı zorluyorsa sayıyı azaltın.

<figure class="help-screenshot">
  <a href="/screenshots/upload-destination-2026-10-10.webp">
    <img src="/screenshots/upload-destination-2026-10-10.webp" alt="Bırakma alanı ve Yükleme seçenekleri. 1, Klasör'ü; 2, Kök (en üst düzey) yazan hedef düğmesini gösterir." width="1160" height="570" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> **Yükleme seçenekleri** altında **Klasör** alanını bulun. <strong>2.</strong> Dosya eklemeden önce hedefi kontrol edin veya değiştirin. **Kök (en üst düzey)**, çalışma alanının en üst düzeyidir. Ekran görüntüsü İngilizce arayüzü gösterir. <a href="/screenshots/upload-destination-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Adımlar: tamamlandığını doğrulayın

1. **Bitti yazmasını bekleyin.** Tüm dosyaların yüklenmesi bitene kadar sekmeyi açık tutun. Uygulama içinde başka sayfaya geçtiğinizde kuyruktaki yüklemeler sürerken yükleme paneli açık kalabilir. Sekmeyi kapatmak veya yeniden yüklemek farklıdır.
2. **Tamamlanan sonucu açın.** Dosyayı bulmak için tamamlanan satırın yanındaki **Dosyayı görüntüle** seçeneğini, bulunduğu klasörü açmak için **Klasörüne git** seçeneğini kullanın.
3. **Hedefi kontrol edin.** **Dosyalar** sayfasında, doğru çalışma alanındaki adları ve klasör yapısını doğrulayın. Yeni bir akışı kontrol etmek için küçük bir test dosyası açın.
4. **Hazır olduğunuzda tamamlanan kuyruğu temizleyin.** **Tamamlananları temizle**, biten kuyruk kayıtlarını temizler. Tamamlanan dosyalarınız depolama alanında kalır.

<figure class="help-screenshot">
  <a href="/screenshots/upload-completed-2026-10-10.webp">
    <img src="/screenshots/upload-completed-2026-10-10.webp" alt="Örnek yükleme sonrası kuyruk: 1, Bitti durumunu; 2, Dosyayı görüntüle işlemini gösterir." width="1160" height="460" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> **Bitti**, bu yüklemenin bittiğini doğrular. <strong>2.</strong> Sonucu kontrol etmek için **Dosyayı görüntüle**, klasörünü açmak için **Klasörüne git** seçeneğini seçin. Ekran görüntüsü İngilizce arayüzü gösterir. <a href="/screenshots/upload-completed-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Beklenen sonuç

Tamamlanan tekil dosyalar doğrudan seçilen çalışma alanı klasöründe görünür. Seçilen veya bırakılan klasörün dosyaları tek düzeye indirilmez. En üst klasör adı ve iç yolları korunur. Örneğin `Photos/a.jpg`, `Client delivery` hedefine eklendiğinde `Client delivery/Photos/a.jpg` oluşur.

dosya.dev, dosya satırlarını kuyruğa almadan önce eksik klasör ağacını oluşturur. Desteklenen klasör bırakma işleminde tarayıcı klasör kayıtlarını da sunduğundan boş klasörler oluşturulur. Klasör seçici yalnızca dosyalara bağlı yolları sunar. Bu nedenle seçilen tamamen boş bir klasör, yeniden oluşturulabilecek kayıt sağlamayabilir. Bir gruptan başlatılan yüklemede de bu klasör konumları korunur. Tamamlanan dosyalar aynı zamanda grubun tek düzeyli koleksiyonuna eklenir.

## Sorun giderme ve sınırlar

Sayfada **Rolünüzün dosya yükleme izni yok** yazıyorsa çalışma alanı sahibinden veya yöneticisinden yükleme izni isteyin. Aynı dosyaları tekrar tekrar seçmek rolünüzü değiştirmez.

Satırda **Hata** görünüyorsa yanındaki nedeni okuyun. Bağlantıyı, boş depolama alanını ve hedefe erişimi kontrol edin. Varsa **Yeniden dene** seçeneğini kullanın. **Tüm yüklenemeyenleri yeniden dene** seçeneğini yalnızca ortak nedeni düzelttikten sonra kullanın. Tamamlanan satırlar yeniden başlatılmaz.

**Bu klasör kilitli. Açmak için parolasını girin.** iletisi görünürse önce seçili hedefin kilidini açın. Başka açık klasör seçmek mevcut kuyruk satırını taşımaz.

Dosya boyut veya uzantı kuralı nedeniyle reddedilirse ret nedeni satırda görünür ve aktarım başlamaz. Çalışma alanı kuralını sahip veya yönetici değiştirmelidir. Diğer seçenek, kurala uygun bir kaynak dosya seçmektir.

Klasör seçici hiç dosya döndürmezse tarayıcı göreli dosya yolu iletmemiştir. Boş klasörün dosya.dev'de bulunması gerekiyorsa klasör kayıtlarını sunan bir tarayıcıya bırakın veya klasörü elle oluşturun.

Klasör oluştururken **You don't have permission to create folders** hatası alırsanız sahipten veya yöneticiden **Klasör oluştur** izni isteyin ya da dosyaları mevcut hedefe yükleyin. **Bazı klasörler oluşturulamadı.**: Diğer dallar kullanılabilir. **Klasörler oluşturulamadı**: Hiçbir dosya kuyruğa alınamadı. Oluşturulamayan klasörlerin dosyaları atlanır ve bildirilir; üst klasöre taşınmaz.

Seçilen veya bırakılan klasörler taranırken sınır 2.000 dosyadır. dosya.dev, **Tek seferde yüklenebilecek dosya sayısı aşıldı.** ve **Only the first 2,000 files were queued - _N_ files left out. Drop the rest separately.** ayrıntısını gösterir. Atlanan sayıyı kaydedin; kuyruk bitince kalanları ayrıca ekleyin. Tekil dosyalar doğrudan kuyruğa alınır; yalnızca **Uploading 2,000 files** görünebilir. Seçilen ve kuyruğa alınan dosya sayılarını karşılaştırıp kalanları ekleyin.

Tarayıcı yeniden yüklendiğinde dosyanın aktarım verileri artık bulunmayabilir. **Yeniden dene** devre dışıysa ve ileti dosyayı yeniden eklemenizi istiyorsa cihazınızdaki özgün dosyayı seçin. Tüm klasörü gereksiz yere tekrar göndermemek için önce tamamlanan dosyaları kontrol edin.

Satır **Kesintiye uğradı** durumuna geçtiğinde [ağ kesintisinden kurtarma adımlarını](/uploading/upload-resume-after-network) izleyin. Farklı durumlardaki dosyaları içeren yüklemeyi yeniden başlatmadan önce [yükleme ilerleme durumlarına](/uploading/progress-and-states) bakın.

Tarayıcının klasör desteği, hizmet sınırları, depolama kotası ve çalışma alanı ilkeleri yüklemeyi etkiler. Bırakma alanındaki örneklerden her biçimin veya boyutun kabul edileceği sonucunu çıkarmayın. Geçici bağlantı hatalarında yükleme yeniden denenebilir, ancak siz kontrol etmeden tamamlanacağı garanti edilmez.

- Çalışma alanı; dosya boyutu, üye başına depolama, uzantı, toplam depolama ve eşzamanlı yükleme kuralları belirleyebilir. Hata satırı veya sunulan eşzamanlılık seçenekleri geçerli kuralı yansıtır.
- Dosya ve klasör adları sunucunun ad kontrollerinden geçmelidir. Reddedilen kaynak dosyanın adını cihazınızda değiştirmek, sonraki yeni denemede gönderilen adı değiştirir.
- Tek seferde seçilen veya bırakılan öğelerden en fazla 2.000 dosya kuyruğa alınır. Klasör ağacında atlanan sayı bildirilir. Tekil dosyalarda seçim ve kuyruk sayılarını kendiniz karşılaştırın.
- Seçilen veya bırakılan klasörün kaynak adı korunur. Tekil dosyaların göreli klasör yolu yoktur. Doğrudan seçilen hedefe yüklenirler.
- Klasör bırakma işlemi açıkça sunulan boş klasör kayıtlarını korur. Klasör seçicide yalnızca seçilen dosyaların temsil ettiği klasör yolları yeniden oluşturulabilir.
- Öğeler kuyruğa girdikten sonra **Klasör** alanını değiştirmek yalnızca sonraki eklemeleri etkiler. Kuyruktaki dosyalar ilk seçilen hedefe yüklenir.
- **Tamamlananları temizle**, tamamlanan kuyruk kayıtlarını kaldırır. Buluttaki dosyalar yerinde kalır.

Sorun sürerse [özel destek kanalını](https://app.dosya.dev/support) kullanın. Tarayıcıyı, yaklaşık dosya boyutunu, sorunun yaşandığı adımı ve hatanın tam metnini ekleyin. Özel dosyanın kendisini herkese açık bir soruda paylaşmanız gerekmez.

## Sık sorulan sorular

### Aktarım sürerken Yüklemeler sayfasından ayrılabilir miyim?

Kuyruktaki yüklemeler sürerken uygulama içinde gezinebilirsiniz. Tarayıcı sekmesini açık tutun. Tamamlanmayı yükleme panelinden kontrol edin veya **Yüklemeler** sayfasına dönün. Sekmeyi kapatmak veya yeniden yüklemek aktarımı kesebilir.

### Dosyalar neden birlikte yüklenmek yerine bekliyor?

**Eşzamanlı yüklemeler**, aynı anda çalışan yükleme sayısını sınırlar. Çalışma alanı daha düşük sınır koyabilir. Kuyrukta beklemek her zaman hata olduğu anlamına gelmez. Süren yüklemelerin ilerleyip ilerlemediğini kontrol edin.

### Tamamlananları temizle, yüklediğim dosyaları siler mi?

Hayır. Tamamlanan kayıtları kuyruk görünümünden kaldırır. Yükleme hedefini kontrol etmek için temizlemeden önce **Dosyayı görüntüle** veya **Klasörüne git** seçeneğini kullanın.

## İlgili rehberler

- [Paylaşım bağlantısı oluşturma](/sharing/create-link)
- [Mevcut yükleme eğitimini izleyin](https://dosya.dev/tutorials/upload-files-and-folders/)
- [Büyük yüklemeler neden tamamlanmaz?](https://dosya.dev/blog/why-large-uploads-fail) yazısı daha genel aktarım sorunlarını açıklar.
