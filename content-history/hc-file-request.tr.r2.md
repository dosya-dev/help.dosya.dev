---
{
  "articleId": "hc-file-request",
  "locale": "tr",
  "revision": 2,
  "title": "Müşteriler için dosya yükleme isteği oluşturun",
  "summary": "Müşteri yükleme isteği oluşturun. Hedefini ve sınırlarını seçip herkese açık sayfayı test edin. Gelen her dosyayı çalışma alanında doğrulayın.",
  "category": "sharing",
  "articleSlug": "file-request",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/file-requests.tsx, apps/web/src/pages/file-request-detail.tsx, apps/api/src/pages/api/file-requests/create.ts, apps/api/src/lib/upload-request/title-folder.ts, apps/api/src/lib/upload-request/uploader-folder.ts, apps/api/src/lib/upload-request/guard.ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/pages/api/upload-request/[token]/files.purge.unit.test.ts, çok parçalı istek yolları, src/pages/upload-request/[token].astro ve odaklı istek testleri üzerinden yerel kaynak incelemesi yapıldı. Sahip ve misafir etiketleri, roller, bağlantı/e-posta yolları, 100 adreslik davet işlemi, varsayılan yükleyici klasörleri, başlık klasörü sonuçları, hedef kontrolleri, parolalar, geçerlilik süresi, istek/çalışma alanı sınırları, herkese açık hata metinleri, tamamlanma kayıtları, herkese açık sayfadan geri çekmenin kalıcı silmesi ve isteği geri alınamaz biçimde geçersiz kılma doğrulandı. Mevcut uçtan uca ekran görüntüleri incelendi ve hâlâ doğru. Misafire yönelik adımlar, 2026-10-26 tarihinde src/pages/upload-request/[token].astro (kimlik alanları, addFiles, preflight, showClosed ve alındı görünümü), apps/api/src/pages/api/upload-request/[token]/files.ts ve güncel request-upload rehberi üzerinden kaynakta incelenerek düzeltildi. Kabul edilen dosyalar eklenince otomatik yüklenir. İsteğe bağlı kimlik alanları önce doldurulur. Teslimat, alındıyla doğrulanır. Önceki gönderimler tarayıcı veya alıcı belirteciyle tanınır. Eski seçilmiş dosya/Received satırı ekran görüntüleri kaldırıldı. 2026-10-12 tarihli alındı görseli incelendi ve yalnızca eşleşen alındı durumunu göstermek için yeniden kullanıldı. Tarayıcı ve sunucu ret ifadeleri ile test kontenjanı açıklaması düzeltildi. Rehberin tamamına ait lastReviewed tarihi değiştirilmedi. Canlı ortamda istek oluşturulmadı veya yükleme yapılmadı.",
  "related": [
    "hc-request-upload",
    "hc-request-limits",
    "hc-request-recipients",
    "hc-request-manage",
    "hc-create-link"
  ],
  "keywords": [
    "müşteri için dosya yükleme isteği oluştur",
    "hesapsız dosya al",
    "müşteri yükleme bağlantısı",
    "bulut dosya isteği",
    "müşterilerden belge topla",
    "dosya isteği hedef klasörü"
  ],
  "sourceRevision": 6,
  "sourceHash": "d457e1879b513448645663fb48f1a2b81d60191c044fd89389e0340968fbefc3"
}
---
Dosya isteğiyle müşteriler, dosya.dev çalışma alanınıza katılmadan denetlediğiniz bir hedefe yükleme yapabilir. **Dosya istekleri** sayfasında **Yeni istek** seçeneğini seçin. **Bağlantıyla** veya **E-postayla** yolunu ve kabul kurallarını belirleyin. Önemli teslimatlarda kullanmadan önce alıcı sayfasını test edin.

Paylaşım bağlantısı, dosyaları dışarıya gönderir. Dosyalar çalışma alanınızda zaten varsa ve alıcıların açması gerekiyorsa [Paylaşım bağlantısı oluşturma](/sharing/create-link) rehberini kullanın.

## Başlamadan önce

- Gelen dosyaların ait olacağı çalışma alanını seçin. İstek oluşturmak için **Dosya yükle** izni gerekir. URL, bu izni çalışma alanı dışındaki birine devreder.
- İzin verilen klasör alt ağacınızda mevcut, görünür bir hedef seçin. Hedefe veya üst klasörüne **Tam kilit** uygulanmışsa kilidi kendiniz bir saatliğine açmış olsanız bile herkese açık yüklemeler engellenir.
- Sahip hesabın planında kalan depolama alanını ve çalışma alanının toplam depolama sınırını kontrol edin. Dosya isteklerinin ayrı depolama alanı yoktur. Kabul edilen baytlar, çalışma alanının normal hakkından düşer.
- Herkese açık, URL’yi elinde bulundurana erişim veren bağlantı mı yoksa e-posta daveti mi kullanacağınızı belirleyin. **Bağlantıyla** hesap gerektirmez. **E-postayla**, tek istekte en fazla 100 geçerli adrese davet kaydedip gönderir.
- Zararsız bir örnek hazırlayın. Başarılı test depolama alanını kullanır ve **Dosya sayısı sınırı** kontenjanını bir azaltır. Test ve müşterinin teslimatı için yer bırakın. Sahibin normal dosya silme işlemi, kullanılan dosya kontenjanını geri kazandırmaz.

## Adımlar

### İsteği oluşturun

1. **Dosya istekleri** sayfasını açıp **Yeni istek** seçeneğini seçin. Boş sayfada **İstek oluştur**, aynı **Dosya iste** iletişim kutusunu açar.
2. Müşteriye gönderim biçimine uygun **Dosya iste** sekmesini seçin:
   - **Bağlantıyla**, kopyalayıp dağıtabileceğiniz tek URL oluşturur.
   - **E-postayla**, en az bir **E-posta adresleri** girdisi ister ve davet gönderir. 100’den uzun listeleri isteklere bölün.
3. **Başlık (isteğe bağlı)** ve **Mesaj (isteğe bağlı)** alanlarına istenen belgeleri, adlandırma kurallarını ve son tarihi yazın. Hesap erişim bilgilerini eklemeyin.
4. URL için ortak bir gizli değer gerekiyorsa **Parola (isteğe bağlı)** ekleyin. Başındaki ve sonundaki boşluklar çıkarılmış parola en az sekiz karakter olmalıdır.
5. **Sona erme** alanında **Hiçbir zaman**, **1 gün**, **7 gün**, **30 gün** veya **90 gün** seçin. Form **7 gün** ile başlar. Süre dolunca yeni yüklemeler kapanır; gelen dosyalar silinmez.
6. **Yükleme hedefi** seçeneğini seçin. **Kök (çalışma alanının en üst düzeyi)**, kısıtlanmamış üye için çalışma alanının kökü; klasörle sınırlı rol için üyeye atanmış kök klasördür.
7. **Her yükleyen için ayrı klasör oluştur** ayarını inceleyin. Varsayılan olarak açıktır:
   - Başlık varsa dosya.dev, seçilen hedefte önce başlıkla adlandırılmış yeni klasör oluşturur. Gerekirse “(2)” gibi bir ek kullanır.
   - Her tarayıcıya ayrı alt klasör verilir. Adı sırasıyla girilen addan, o alıcı URL’siyle ilişkili davet adresinden, yazılan e-postadan, bırakılan klasör adından veya altı karakterlik misafir referansından alınır.
   - Ayarı kapatınca gönderilen yollar doğrudan seçilen hedefe yerleşir. Güncel web düzenleyicisinde bu ayar oluşturulurken sabitlenir. Düzeni değiştirmek gerekiyorsa yeni istek oluşturun.
8. Daha dar kurallar gerekiyorsa **Gelişmiş ayarlar** bölümünü açın:
   - **İzin verilen uzantılar**, `.pdf, .docx, .jpg` gibi virgülle ayrılmış bir liste kabul eder. Tarayıcı, uzantısı olmayan veya izin verilmeyen uzantıya sahip dosyaları reddeder. Bu kontrol dosyanın içeriğine değil adına bakar.
   - **En büyük dosya boyutu (MB)**, tüm gönderimi değil her dosyayı sınırlar.
   - **Dosya sayısı sınırı**, tüm yükleyicilerden kabul edilen dosyaları sayar. Eşzamanlı denemeler, son kontenjan için yarışan iki müşterinin sınırı aşamaması için kontenjanları atomik olarak ayırır.
9. **Bağlantıyla** için **Bağlantı oluştur** seçeneğini seçin. **İstek bağlantısı** altındaki URL’yi kaydedip **Tamam** seçeneğini seçin. **E-postayla** için **İstek gönder** seçeneğini seçip **İstek gönderildi** bildirimini bekleyin.

<figure class="help-screenshot">
  <a href="/screenshots/request-settings-2026-10-10.webp">
    <img src="/screenshots/request-settings-2026-10-10.webp" alt="Müşteri yükleme URL’si oluşturan Dosya iste kutusu: Bağlantıyla, çalışma alanı kök hedefi ve Bağlantı oluştur işaretli." width="454" height="604" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Bağlantıyla</strong> seçeneğini seçin. Müşteri dosyalarının hedefini doğrulayıp <strong>Bağlantı oluştur</strong> işleminden önce kuralları inceleyin. <a href="/screenshots/request-settings-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/request-created-2026-10-10.webp">
    <img src="/screenshots/request-created-2026-10-10.webp" alt="İstek bağlantısı, Kopyala ve Tamam düğmesini gösteren oluşturulmuş müşteri dosya isteği." width="454" height="298" loading="lazy" decoding="async" />
  </a>
  <figcaption>İstek URL’sinin tamamını <strong>Kopyala</strong> ile kaydedin. Adres güvenle kaydedildikten sonra <strong>Tamam</strong> sonucu kapatır. <a href="/screenshots/request-created-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

### Herkese açık yükleme sayfasını test edin

1. Müşteri yükleme adresini gizli bir tarayıcı penceresine yapıştırın. Çalışma alanını, başlığı, mesajı, son tarihi ve kalan dosya kontenjanını sahibin formundaki bilgilerle karşılaştırın.
2. Sayfa parola istiyorsa istek parolasını girip **Unlock** seçeneğini seçin. Bu işlem, isteğe özel 30 dakikalık erişim izni oluşturur. dosya.dev hesap parolasıyla ilgisi yoktur.
3. Dosya eklemeden önce isterseniz **Your name (optional)** alanını ve görünüyorsa **Your email (optional)** alanını doldurun. Bu bilgiler teslimatları düzenlemeyi kolaylaştırır. Girilen bilgiler gönderenin kimliğini doğrulamaz.
4. Cihazınızda örnek dosyanın adını, içeriğini ve boyutunu kontrol edin. **Browse files**, **Choose a folder** veya **Drop files here** seçeneğini kullanın. Dokunmatik cihazlarda **Photo library**, **Take a photo** ve **Browse files** görünebilir. Kabul edilen dosyaları eklemek, sürükleyip bırakmak veya yapıştırmak yüklemeyi otomatik olarak başlatır. Ayrı bir Upload düğmesi yoktur.
5. **This transfer** bölümünü izleyin. Aktarılan dosyaların satırlarında gönderilen bayt sayısı ve ilerleme yüzdesi, reddedilen satırlarda ise ret nedeni görünür. Bekleyen veya reddedilen satırda **Remove**, aktarımı süren satırda **Cancel** bulunur. Gönderim başlamış olabilir. İptal işlemi, sunucuya hiçbir dosyanın ulaşmadığını kanıtlamaz.
6. Yeşil alındıda isteği oluşturan kişinin dosyayı aldığını belirten **has this file** veya **has these _N_ files** yazana kadar sayfayı açık tutun. Alındı, alınan toplam boyutu, yerel tarih ve saati ve istek referansını kaydeder. Kuyrukta dosya adının veya ilerleme yüzdesinin görünmesi tek başına teslimatı doğrulamaz.
7. Uzun bir aktarım sırasında parola izninin süresi dolarsa **Your access timed out** altında parolayı yeniden girip **Unlock and continue** seçeneğini seçin. Diğer hatalarda satırdaki mesajı okuyun. Yeniden denemeden önce [yükleyenler için rehbere](/sharing/request-upload) bakın. Sonuç belirsizse aynı dosyayı yeniden eklemeden önce önceki gönderimleri ve sahibin hedef klasörünü kontrol edin.

<figure class="help-screenshot">
  <a href="/screenshots/request-upload-receipt-2026-10-12.webp">
    <img src="/screenshots/request-upload-receipt-2026-10-12.webp" alt="İsteği oluşturan kişiyi, alınan boyutu, zamanı ve referansı gösteren örnek dosya isteği alındısı. Üstünde ayrı bir reddedilmiş dosya bulunuyor." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Yeşil alındı, kabul edilen teslimatı doğrular. Üstünde reddedilmiş bir satır kalabilir. Müşteriye tüm gönderimin tamamlandığını söylemeden önce hangi dosyaların başarıyla ulaştığını kontrol edin. <a href="/screenshots/request-upload-receipt-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

### Gelen dosyaları doğrulayın

1. **Dosya istekleri** sayfasına dönüp istek ayrıntısını açın. Açık sekmeyi yeniden yükleyin.
2. Müşterinin göndermek istediği dosyaların adlarını ve boyutlarını gelen satırlarla karşılaştırın. Teslimatı alındıdaki toplam boyutu, zamanı ve istek referansıyla belirleyin. Alındıda her dosyanın adı ayrı ayrı listelenmez.
3. **Dosyalar** sayfasında belirlenen hedefi inceleyin. Yükleyici klasörleri açıksa dosyayı doğrudan seçilen düzeyde aramak yerine başlık ve yükleyici klasörlerini izleyin.
4. Ancak iki taraf da gelen öğeyi doğruladıktan sonra müşteriye teslimatı kabul ettiğinizi söyleyin. Önceki gönderimler, ziyaretçinin tarayıcı çereziyle veya alıcıya özel davet bağlantısıyla ilişkilendirilir. İkisi de yazılan adı kimlik kanıtı hâline getirmez.

<figure class="help-screenshot">
  <a href="/screenshots/request-owner-receipt-2026-10-10.webp">
    <img src="/screenshots/request-owner-receipt-2026-10-10.webp" alt="Tamamlanan client-example.txt yüklemesini, boyutunu ve gönderim bilgilerini gösteren sahibin istek ayrıntısı." width="1160" height="720" loading="lazy" decoding="async" />
  </a>
  <figcaption>Sahip, tamamlanan müşteri teslimatını isteğin yüklenen dosyalar tablosunda doğrular. Ardından aynı dosyayı hedef klasöründe kontrol eder. <a href="/screenshots/request-owner-receipt-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Beklenen sonuç

Müşteri alındıyı görür. Sahip, istek ayrıntısında aynı dosya adını ve bayt cinsinden boyutunu görür. Dosya seçilen hedef yapısında bulunur. Yükleme, müşteriyi çalışma alanı üyesi yapmadan normal çalışma alanı depolamasını kullanır.

## Sınırlar ve tam ret mesajları

İsteğin kabul kuralları, sahip hesabın planı ve çalışma alanının depolama sınırları uygulanır. Daha kısıtlayıcı sonuç geçerlidir.

<div class="help-table" role="region" aria-label="Dosya isteği sınırları ve yanıtlar; dar ekranlarda yatay kaydırın" tabindex="0">

| Koşul | Tarayıcı veya yükleme yanıtı |
| --- | --- |
| İstek kapatıldı | **This request was closed** |
| Son tarih geçti | **This request has expired** |
| Dosya sayısı doldu | **This request has reached its file limit.** |
| İstek boyut kuralı sağlanmıyor | **File is too large. Maximum size is N.N MB** |
| Uzantı reddedildi | Tarayıcıda **.ext is not accepted here - send …** görünür. Yükleme sırasında **File type .ext is not allowed. Accepted: …** yanıtı gelebilir. |
| Uzantı filtresi açıkken dosyanın uzantısı yok | **This file has no extension, so its type cannot be checked** |
| Hedefe sonradan Tam kilit uygulandı | **This upload request can no longer accept files.** |
| Çalışma alanında yer kalmadı | Depolama kotası reddi. Sahip yer açmalı veya planı değiştirmelidir. |

</div>

Tarayıcı, dosyaları yükleme öncesi kontrol eder. Sunucu yüklemede geçerli kuralları yeniden denetler. Sayfa açıldıktan sonra başka bir müşteri kalan dosya kontenjanını veya depolama alanını kullanmış olabilir.

Boş istek alanları, isteğe özel uzantı, dosya başına boyut veya dosya sayısı sınırı olmadığını belirtir. Sahip hesabın depolama hakkı ve çalışma alanının toplam depolama sınırı yine gelen baytları reddedebilir. **Hiçbir zaman**, yalnızca isteğin son tarihini kaldırır. Ek depolama alanı oluşturmaz.

## Toplamayı yönetin veya bitirin

Etkin isteğin ayrıntı sayfasında **Bağlantıyı kopyala**, **Düzenle**, **Alıcılar**, gelen dosyalar tablosu ve **Geçersiz kıl** bulunur. Gelecekteki kuralları düzenlemek, tamamlanan yüklemeleri yeniden denetlemez. Hedefi taşımak, önceki gönderimleri taşımaz.

Geçersiz kılma geri alınamaz. Gelecekteki tek ve çok parçalı çağrıları durdurur. Kayıtlı alıcılara bildirim gönderir. Tamamlanan çalışma alanı dosyalarını ve sahip kayıtlarını korur. Saklanan içerikleri silmeden önce [Dosya isteğini düzenleme veya kapatma](/sharing/manage-file-request) rehberini kullanın.

## Sorun giderme

**Klasörde istek oluşturulamıyor.** Klasörün mevcut, atanmış alt ağacınızda ve rolünüze görünür olduğunu doğrulayın. Gizli hedef yokmuş gibi görünür. Ayarlanmış Tam kilit, `folder_locked` döndürür. Herkese açık URL kişisel kilit açma izninden uzun ömürlü olduğundan bu izin bilerek yok sayılır.

**Davet ulaşmadı.** Oluşturma sonrası gönderim başarısız olsa da istek mevcut olabilir. **Dosya istekleri** sayfasından URL’yi kopyalayıp adresi doğrulayın. Yinelenen gelen kutusu oluşturmadan alıcı denetimleriyle yeniden gönderin.

**Gönderen dosya adını görüyor ama alındı yok.** Kabul edilen dosyalar otomatik olarak yüklenmeye başlar. Sayfayı açık tutmasını, satırdaki ilerlemeyi veya ret mesajını okumasını isteyin. **This transfer** altında dosya adının görünmesi tek başına doğrulama değildir. Bağlantı kesildiğinde sonuç belirsizse yinelenen dosya gönderimini önlemek için yeniden denemeden önce istek ayrıntısını ve hedefi kontrol edin.

**Müşteri depolama reddi görüyor.** Yalnızca çalışma alanı üyesi yer açabilir, alan sınırını artırabilir veya sahip hesabın planını değiştirebilir. Dışarıdan yükleyen kişi oturum açarak veya tarayıcı değiştirerek çözemez.

**Büyük yükleme; geçersiz kılma, süre dolması veya yeni hedef kilidi sonrası durdu.** Bu kontroller çok parçalı aktarım boyunca yapılır. Uygunsa gelecekteki geçerlilik süresini düzenleyip toplamayı yeniden açın. Ya da ayarlanmış kilidi çözüp yeni istek oluşturun. Geçersiz kılınan belirteç yeniden kullanılamaz.

## Sık sorulan sorular

### Müşterinin dosya.dev hesabı olması gerekir mi?

Hayır. Herkese açık istek URL’si; parola, son tarih, hedef ve dosya kurallarına bağlı olarak yüklemeye izin verir.

### E-postayla gönderilen dosya isteği gizli midir?

Davet, kayıtlı alıcıyı belirleyebilir. Ancak parola korumuyorsa düz istek URL’sini elinde bulunduran herkes herkese açık sayfaya ulaşabilir. Hassas istek adreslerini dikkatli paylaşın.

### Yükleyenler gönderdikleri dosyayı kaldırabilir mi?

İstek kullanılabilirken herkese açık sayfa aynı ziyaretçiye **Remove** seçeneğini gösterebilir. Onaylamak; gelen dosyayı, sürümlerini, paylaşım kayıtlarını ve bunların işaret ettiği saklanan nesneleri kalıcı olarak siler. Bu geri çekme, **Silindi** bölümünü atlar. Ne yükleyen ne sahip dosyayı dosya.dev çöp kutusundan geri yükleyebilir. Sahibin **Dosyalar** sayfasındaki normal **Sil** işlemi farklıdır. Bu geçici silinen öğe **Silindi** altında görünür ve kalıcı silinene kadar çalışma alanının saklama kurallarına tabidir.

## İlgili rehberler

- [Dosya isteğiyle yükleme](/sharing/request-upload)
- [Dosya isteği sınırlarını belirleme](/sharing/request-limits)
- [Alıcı davet etme ve gönderimleri izleme](/sharing/request-recipients)
- [İsteği düzenleme veya kapatma](/sharing/manage-file-request)
- [Reddedilen gönderimde sorun giderme](/sharing/troubleshoot-file-request)
