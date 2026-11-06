---
{
  "articleId": "hc-upload-recover-after-refresh",
  "locale": "tr",
  "revision": 1,
  "title": "Tarayıcı yenilemesinden sonra yüklemeyi kurtarın",
  "summary": "Aynı kaynak dosyayı yeniden seçerek kesintiye uğramış tarayıcı yüklemesini sürdürün. Yinelenen yükleme oluşturmadan tamamlanmış bulut kopyasını doğrulayın.",
  "category": "uploading",
  "articleSlug": "upload-recover-after-refresh",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/lib/upload-persistence.ts, apps/web/src/lib/upload-runner.ts, apps/web/src/stores/uploads.ts, apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-persistence.test.ts, apps/web/src/lib/upload-runner.test.ts, apps/api/src/pages/api/upload/[sessionId]/status.ts, apps/api/src/pages/api/upload/[sessionId]/complete.ts ve ilgili yerel testlerden kaynaklar incelendi. Görseller ayrı örnek dosyaları korur, güncel Kesintiye uğradı ve Bitti kontrolleriyle eşleşir. 2026-10-23 tarihli dar kaynak düzeltmesi apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/web/src/lib/upload-types.ts, apps/web/src/lib/upload-runner.ts ve apps/web/src/pages/uploads.tsx üzerinden kontrol edildi. İkili tabana göre çok parçalı yükleme birimleri düzeltildi. Uygun yerlerde korunan satırın ilk hedefi yeni satırların güncel seçeneklerinden ayrıldı. Mevcut tam inceleme tarihi ve ekran görüntüleri ilk kapsamını korur. Üretimde yükleme yapılmadı.",
  "related": [
    "hc-failed-upload",
    "hc-upload-states",
    "hc-cancel-upload"
  ],
  "keywords": [
    "yenilemeden sonra yüklemeyi sürdürme",
    "kesintiye uğramış tarayıcı yüklemesi",
    "yükleme dosyasını yeniden seçme",
    "bulut dosyası yüklemesini kurtarma",
    "dosya.dev yükleme kuyruğu"
  ],
  "sourceRevision": 4,
  "sourceHash": "c6cc03e3256353d1da9a713bcd11b111eeb8124482a0594ecf9d2767a2be3fee"
}
---
Tarayıcı yenilemesi yakın kuyruk üstverisini yerel depolamada tutar. Yenilenen sayfa kaynağınızı okuma iznini otomatik geri alamaz. dosya.dev **Yükleniyor** veya **Kuyrukta** satırlarını **Kesintiye uğradı** yapar ve kaynağı yeniden seçmenizi ister. Tamamlanmış, hatalı ve iptal edilmiş satırlar son durumlarını korur.

Kurtarma dosyanın nasıl gönderildiğine bağlıdır. **50 MiB** üstündeki dosyalar çok parçalı yüklenir. dosya.dev sunucuya hangi **10 MiB** parçaların ulaştığını sorup yalnızca eksikleri gönderebilir. Küçük tek istekli yükleme yeniden seçimden sonra sıfırıncı bayttan başlar.

## Başlamadan önce

- İlk kaynak dosyayı geçerli konumunda tutun. Adını veya içeriğini değiştirmeyin.
- Yüklemeyi başlatan aynı hesap ve çalışma alanıyla dosya.dev’i açın.
- Dosyanın yükleme panelinde veya **Yükleme kuyruğu** içinde **Bitti** görünüp görünmediğini kontrol edin. **Dosyalar** içinde amaçlanan klasörü de inceleyin. Geri gelen satırda doğrudan dosya kısayolu olmasa bile kurtarmada sunucuda tamamlanmış oturum bulunabilir.
- Hedef klasör silinmiş, kilitlenmiş veya salt okunur olmuşsa sürdürmeden önce erişimi düzeltin.

## Adımlar: kesintiye uğramış yüklemeyi sürdürün

1. Sayfa yenilenince dosya.dev’e dönüp sağ alttaki yükleme panelini genişletin.
2. **Kesintiye uğradı** satırını bulun. Seçim yapmadan adını, boyutunu ve hedefini doğrulayın.
3. Satırda **Devam et** seçeneğini seçin. Yenilenen sekme yerel dosyayı otomatik geri alamadığı için tarayıcı dosya seçicisi açılır.
4. İlk dosyayı seçin. Adı ve bayt boyutu kesilen satırla eşleşmelidir. Biri farklıysa başka dosyanın sessizce ilkinin yerine geçmemesi için seçim reddedilir.
5. Satır **Kuyrukta** olup bayt ilerlemesi gösterirken sayfayı açık tutun. Çok parçalı kurtarmada hangi parça numaralarının eksik olduğunu sunucu durumu belirler. Kayıtlı yüzde tek başına belirleyici değildir.
6. **Bitti** durumunu bekleyin. **Dosyalar'da aç** varsa kullanın. Yoksa **Dosyalar** bölümünü açıp kayıtlı hedefe kendiniz gidin. Bulut öğesinin beklenen ad ve bayt boyutunda olduğunu doğrulayın.

<figure class="help-screenshot">
  <a href="/screenshots/upload-interrupted-resume-2026-10-11.webp">
    <img src="/screenshots/upload-interrupted-resume-2026-10-11.webp" alt="resume-example.txt Kesintiye uğradı durumunda ve Devam et kontrollü dosya.dev yükleme paneli." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Yenilemeden sonra paneli genişletip kesilen satırda <strong>Devam et</strong> kullanın. <a href="/screenshots/upload-interrupted-resume-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/upload-recovered-2026-10-11.webp">
    <img src="/screenshots/upload-recovered-2026-10-11.webp" alt="Kesintiye uğramış yükleme sürdürülünce iki örnek dosyanın da tamamlandığını gösteren dosya.dev Yüklemeler sayfası." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Kurtarılan satır <strong>Bitti</strong> olur, <strong>Dosyayı görüntüle</strong> ve <strong>Klasörüne git</strong> kontrollerini sunar. <a href="/screenshots/upload-recovered-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Beklenen sonuç

Eşleşen kaynak yeniden seçilince kesilen satır sürer ve sonunda **Bitti** olur. İlk hedefte amaçlanan bulut dosyasından yalnızca bir tane görünür. Gösterilen boyutu yerel kaynakla eşleşir.

## Sınırlar ve önemli ayrıntılar

- Tarayıcılar siteye yenilemeden sonra yerel dosyaya sınırsız erişim saklatmaz. Kaynağı yeniden seçmek gerekir.
- dosya.dev o tarayıcı profilinde yalnızca en yeni **50** aktarım satırını tutar. Site verisini temizlemek, gizli oturum, tarayıcı değişimi veya başka hesapla oturum açma kurtarma satırını kaldırabilir ya da gizleyebilir.
- **Yeniden dene**, hatalı satırda yalnızca geçerli sekme kaynak dosyayı tutuyorsa çalışır. Yenilemeden sonra kalan **Hata** satırında Yeniden dene kapalıdır. **Yüklemeler → Yükleme kuyruğu** bölümünü açıp **Tüm yüklenemeyenleri yeniden dene** ile **Kesintiye uğradı** yapın. Sonra **Devam et** seçeneğini seçip eşleşen ilk kaynağı seçin. Yenilenirken Kuyrukta veya Yükleniyor olan satır zaten Kesintiye uğradı durumundadır ve doğrudan Devam et kullanabilir.
- Uyumsuzluk **Sürdürülemedi** ile `That file does not match (name or size differs).` üretir. dosya.dev sürdürmeden önce aynı ad ve boyuttaki iki dosyanın özetini hesaplamaz. İlk dosyayı bilinçli seçin.
- **Devam et** yerine dosyayı ana yükleme alanına sürüklemeyin. Ayrı yükleme başlatır, ad çakışması veya başka sürüm oluşturabilir.
- Tamamlanmış satırlar yenilemede korunur. Bitmiş olabilecek aktarımı yeniden başlatmadan **Bitti** doğrulayın.
- Devam et güncel ilkeyi geçersiz kılmaz. Depolama alanı, rol erişimi, silinmiş hedef, süresi dolmuş klasör erişimi veya yeni engelli dosya türü kalan aktarımı ya da tamamlanmayı durdurabilir.

## Sorunları giderin

**Devam et dosyanın eşleşmediğini söylüyor.** İlk dosyayı aynı ad ve tam bayt boyutuyla seçin. Yeniden adlandırdıysanız veya düzenlediyseniz kesilen satırı kaldırıp yeni yükleme başlatın. Değişen kaynak açıkça ele alınsın.

**Seçimden sonra satır Kesintiye uğradı kalıyor.** Seçiciyi kapatmak yerine dosya seçtiğinizi doğrulayın. **Devam et** yeniden açıp **Sürdürülemedi** iletisini izleyin. Ad veya boyut uyuşmazlığını belirtir.

**Yükleme Hata durumuna dönüyor.** Dosya altındaki hatayı okuyun. Yeniden denemeden çalışma alanı depolama alanını, yükleme iznini, hedef klasörü ve ağ kararlılığını kontrol edin.

**Bulut dosyası zaten var.** Dosyalar’dan hedefi açıp adı, boyutu ve güncel sürümü karşılaştırın. Amaçlanan yükleme bittiyse kesilen satırı kaldırın. Sırf uyarıyı temizlemek için sürdürmeyin.

**Kaynak dosya artık yok.** Tarayıcı baytları olmadan yüklemeyi tamamlayamaz. Kesilen satırı kaldırıp kaynağı ilk cihazından veya başka güvenilir kopyadan geri alın.

**Devam et sıfırdan başlıyor.** Tek istekli dosyada veya çok parçalı oturumu artık kurtarılamayanda bu beklenir. İlk kaynağı değiştirmeyip yeni aktarımın bitmesini bekleyin.

**Oturum açınca satır kayıp.** Yükleme üstverisi onu kaydeden tarayıcı profiline ve hesaba bağlıdır. O tarayıcı ve hesaba dönün. Satır temizlendiyse veya en yeni 50 kaydın dışında kaldıysa yeni denemeden önce Dosyalar’ı kontrol edin.

## İlgili kılavuzlar

- [Yükleme ilerlemesini ve aktarım durumlarını anlayın](/uploading/progress-and-states)
- [Başarısız yükleme sorununu giderin](/troubleshooting/failed-upload)
- [Yüklemeyi güvenle iptal edin](/uploading/cancel-upload)
