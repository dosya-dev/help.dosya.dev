---
{
  "articleId": "hc-desktop-sync-issues",
  "locale": "tr",
  "revision": 1,
  "title": "Sorunlar ve Etkinlik ile masaüstü senkronizasyonunu tanılayın",
  "summary": "Klasör hatalarını, bildirimleri ve başarısız dosyaları bulun. İlerlemeyi Etkinlik ile anlayın. Nedeni düzeltip yeniden deneyin ve hedefi doğrulayın.",
  "category": "desktop",
  "articleSlug": "sync-issues",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Güncel Senkronizasyon arayüzü, IPC işleyicileri, hata defteri, gerçek yoklayıcının Yeniden dene işlemi ve kuyruk uzlaştırması 2026-10-11 tarihinde kaynak kodundan incelendi. Ayrı API/D1/R2 ortamına bağlı yerel macOS görüntüleri Sorunlar, Etkinlik ve Genel bakış başarısız dosya kontrollerini gösterir. Okunamayan 41 baytlık örnekte gerçek EACCES, başarısız dosya kaydı oluşturdu. İzin düzeltilip Yeniden dene seçilince örnek yüklendi, hata temizlendi ve indirilen hedef baytları eşleşti. Elle ve otomatik İki kopyayı da sakla işlemleri sorunsuz tamamlandı. Meşgul aktarımda Yeniden dene için otomatik SQLite/yoklayıcı testleri vardır. Ağ kurtarma, klasör hatasında Yeniden dene, Temizle, Windows/Linux, yalıtılmış Mac App Store izin kurtarma ve üretim davranışı kaynak incelemesi düzeyindedir veya doğrulanmamıştır. Bu adımlar yayımlanmadan ilgili masaüstü düzeltmeleri dağıtılmalıdır. Görseller ve yinelenen metinler mevcut görev adımları ve ekran görüntüsüyle karşılaştırıldı. Geçiş: apps/help/scripts/rewrite-task-copy.mjs. Ürün davranışı veya görseller değişmedi.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-desktop-sync-modes",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "masaüstü senkronizasyonu",
    "senkronizasyon sorunları",
    "etkinlik",
    "senkronize edilmeyen dosyalar",
    "yeniden deneme",
    "çevrimdışı",
    "klasör izni"
  ],
  "sourceRevision": 2,
  "sourceHash": "146c1b5026280002ed7f222bf10a214d7fa82d5e0a2b1a5decbb85ccd172da00"
}
---
**Senkronizasyon** bölümünü açın. Etkilenen klasörü **Genel bakış** bölümünde kontrol edin. Klasör hataları ve bildirimler için **Sorunlar**, son işlemler için **Etkinlik** kullanın. Tekil başarısız dosyalar için Genel bakış bölümündeki **N dosya senkronize edilmedi** rozetini seçin. **Yeniden dene** seçmeden önce nedeni düzeltin. Ardından amaçlanan dosyaların hedefe ulaştığını doğrulayın.

## Başlamadan önce

- Etkilenen eşleştirmenin çalışma alanını seçin. Genel bakış bölümünde bulut klasörünü, yerel yolu ve **Mod** bilgisini not edin.
- Aktarımı kontrol ederken masaüstü uygulamasını açık, bilgisayarı uyanık tutun. Kullanılan harici sürücüyü yeniden bağlayın.
- Dosyayı değiştirebilecek veya kaldırabilecek kurtarma kararından önce önemli çalışmanın ayrı kopyasını saklayın.
- [Senkronizasyon modu yönünü](/desktop/sync-modes) kontrol edin. Buluttan al ve Cihaza kaydet yerel değişiklikleri yüklemez. Buluta gönder ve Koru ve yükle bulut değişikliklerini indirmez.
- Listeyi temizlemeden veya yeniden başlatmadan önce hata metnini kaydedin. Dosya adları ve yollar kişisel olabilir. Bildirimlerden erişim bilgilerini ve özel malzemeyi çıkarın.

## Adımlar: ilgilenilmesi gerekenleri belirleyin

1. **Genel bakış bölümünde eşleştirmeyi bulun.** Kenar çubuğunda **Senkronizasyon** bölümünü seçin. Bulut klasörünü ve yerel yolu eşleştirin. **Mod** ve **Durum** alanlarını kontrol edin. **Duraklatıldı** sürdürme gerektirir. **Çevrimdışı** bağlantı sorununu, **Bekliyor** geçici istek sıklığı sınırını gösterebilir. **Senkronize edildi** klasörün güncel döngüsünü anlatır. Başarısız dosya rozetini de kontrol edin.
2. **Sorunlar bölümünü açın.** **Sorunlar** sekmesini seçin. Klasör hatasında mesaj, yol, **Yeniden dene** ve **Sorunu bildir** görünür. macOS izin isteminde **Klasörü yeniden seç** sunulur. İşletim sistemi seçicisinde amaçlanan yerel klasörü yeniden seçin. Bildirimler izleme gecikmesi, atlanan dosya veya çakışma kopyasını açıklayabilir. Karar vermeden önce okuyun. Bildirim, tüm klasörün senkronizasyonunun durduğu anlamına gelmez.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-issues-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-sync-issues-verified-2026-10-11.webp" alt="Masaüstü Senkronizasyon Sorunlar sekmesi: çakışma kopyası bilgi bildirimi ve İki sürümü de göster işlemi." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Sorunlar</strong> bilgi bildirimlerini de gösterir. Örnekte saklanan çakışma kopyası bildirilir. Tekil başarısız dosya kontrolleri Genel bakış bölümündedir. <a href="/screenshots/desktop-sync-issues-verified-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

3. **Genel bakış bölümünde tekil başarısız dosyaları kontrol edin.** **Genel bakış** bölümüne dönün. Varsa durum altındaki **N dosya senkronize edilmedi** rozetini seçin. Genişleyen listede her yol, neden ve **yeniden denenecek** veya **yeniden denenmeyecek** görünür. **yeniden denenmeyecek** otomatik denemelerin durduğunu belirtir. Nedeni düzelttikten sonra elle yeniden denemeyi engellemez.
<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-failed-files-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-sync-failed-files-verified-2026-10-11.webp" alt="Genel bakış: genişletilmiş başarısız dosya listesi, retry-notes.txt erişim hatası, Yeniden dene ve Temizle." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1 dosya senkronize edilmedi</strong> rozeti başarısız dosya listesini genişletir. Örnekte <strong>Yeniden dene</strong> öncesinde yerel erişim izni düzeltilmelidir. <strong>Temizle</strong> yalnızca kayıtlı hatayı kapatır. <a href="/screenshots/desktop-sync-failed-files-verified-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

4. **İlerleme ve bağlam için Etkinlik bölümünü kontrol edin.** **Etkinlik** sekmesini seçin. Etkilenen klasörün işlem mesajlarını okuyun. Döngü sırasında canlı başlık güncel aşamayı ve geçen süreyi gösterir. Aktarım yüzdesi görünmeden önce hazırlık zaman alabilir. Etkinlik başka çalışma alanlarının çiftlerini de içerebilir. İlgili kayıtları klasör adıyla belirleyin.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Senkronizasyon Etkinlik sekmesinde zaman ve klasör adlarıyla son işlem mesajları." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Etkinlik</strong> ne olduğunu ve şu anda olanları açıklar. Her mesajı klasörüyle eşleştirin. Son kayıtlar birden fazla çalışma alanını kapsayabilir. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Adımlar: nedeni düzeltip yeniden deneyin

1. **Gösterilen nedeni düzeltin.** Bağlantıyı veya sürücüyü geri getirin, dosyayı meşgul tutan uygulamayı kapatın veya yerel erişim izinlerini düzeltin. Bulut depolama veya çalışma alanı izni hatasında ilgili sınırı çözün ya da gereken erişimi çalışma alanı yöneticisinden isteyin. İndirmede bu bilgisayardaki boş alanı da kontrol edin.
2. **Bilerek duraklatılmış eşleştirmeyi sürdürün.** Genel bakış bölümünde satırın **Devam et** kontrolünü kullanın. Çalışma alanının **Tümünü sürdür** düğmesi onun duraklatılmış çiftlerini sürdürür. Genel bakış bildiriminde **Tüm klasörlerde senkronizasyon duraklatıldı.** yazıyorsa **Tümünü sürdür** genel duraklatmayı kaldırır. macOS izni bekleyen klasör yine **Klasörü yeniden seç** gerektirir.
3. **Uygun Yeniden dene işlemini kullanın.** Klasör hatasında Sorunlar kartındaki **Yeniden dene** seçeneğini seçin. Başarısız dosyalarda Genel bakış bölümünde **N dosya senkronize edilmedi** listesini genişletip listenin **Yeniden dene** kontrolünü seçin. **yeniden denenmeyecek** işaretliler dâhil çiftin tüm başarısız dosyaları yeniden denenir. Başarılı aktarımlar hataları temizleyene kadar listede kalırlar.
4. **Döngünün bitmesini bekleyin.** Nedeni düzelttikten sonra yeni döngü gerekiyorsa satırın **Şimdi senkronize et** kontrolünü kullanın. İş ister. İzin vermez veya çakışma çözmez. Döngü sürerken tekrar tekrar basmayın. Sonucu Etkinlik bölümünden kontrol edin.
5. **Hedefi doğrulayın.** Eşleştirme yönünü izleyerek doğru bulut veya yerel klasöre gidin. Amaçlanan dosya adlarını doğrulayın. Beklediğiniz sürümler olduğunu kontrol etmek için kendi hedef kopyalarınızı açın. Önemli dosyaları sakladığınız ayrı kopyalarla karşılaştırın.

## Beklenen sonuç

Etkilenen dosyalar amaçlanan hedefe ulaşır. Başarısız dosya kayıtları kaybolur. Döngüden sonra klasör, ilgili çözülmemiş hata veya çakışma olmadan normal durumuna döner. Kalan bilgi bildirimi eşleştirmenin bir sınırlamasını açıklayabilir.

Arayüzün yanında hedefi de kontrol edin. **Senkronizasyon tamamlandı**, **Senkronize edildi**, yakın tarihli **Son senkronizasyon** veya başarı bildirimi tek başına her dosyanın aktarıldığını kanıtlamaz. Dışlanan dosya çiftin aktarım kümesinde değildir.

## Dikkatle kullanılacak işlemler

Başarısız dosya listesindeki **Temizle**, kayıtlı hataları kapatır. Nedeni düzeltmez veya başarılı aktarımı kanıtlamaz. Sonraki döngüde dosyalar yeniden denenebilir. Kurtarmayı doğrulamak için nedeni düzelttikten sonra Yeniden dene kullanın.

Satırın üç noktalı menüsünde **Klasörü aç** ve **Kaldır** bulunur. Kaldır eşleştirmeyi durdurup kayıtlı ilişkiyi ve senkronizasyon durumunu temizler. Mevcut yerel ve bulut dosyaları kalır. Eşleştirmeyi kaldırıp yeniden eklemek yeni karşılaştırma başlatır. Yalnızca ilişkiyi bilerek yeniden kurmanız gerektiğinde kullanın. Önce hedefi, modu ve dışlamaları kaydedip önemli kopyaları saklayın.

Genel bakış yerelde kaybolan dosyaları sorarsa önce amaçlanan sürücüyü veya klasörü yeniden bağlayın ya da bulun. **Bulut kopyalarını sakla**, bekletilen bulut silmesini reddeder. **Buluttan da sil** silmeye izin verip dosyaları bulut çöp kutusuna taşır. Açıklanamayan istemi kapatmak için silmeyi kullanmayın.

## Sınırlamalar

Sorunlar, tekil başarısız dosyaların tam listesi değildir. Rozeti de her bildirimi veya izin istemini saymaz. Sorunlar bölümünde **Sorun yok** yazsa bile Genel bakış başarısız dosya rozetini kontrol edin.

Etkinlik tam ve kalıcı geçmiş yerine son senkronizasyon mesajlarını gösterir. Güncel durum anlık görüntüsü çiftler arasındaki son 50 kaydı taşır. Başarısız dosya listesi bir çiftin en son 200 hatasını gösterir. Toplam daha büyük olabilir. Yeniden dene, görünen listenin dışındakiler dâhil çiftin başarısız dosyalarını kapsar.

Yeniden denemeden sonra da seçilen mod, dışlamalar ve izinler aktarımları belirler. Bu kılavuz normal klasör senkronizasyonunu kapsar. Vault ayrı akış kullanır. Mac App Store klasör erişim istemi yalıtılmış macOS derlemesine özgüdür.

## Sorun giderme

**Klasör Çevrimdışı.** Bağlantıyı düzeltip uygulamayı açık bırakın. Senkronizasyon kurtarmayı kontrol eder ve bağlantı gelince sürer. Etkinlik bakım gösteriyorsa hizmeti bekleyin. Çifti yeniden oluşturmak bağlantıyı geri getirmez.

**Satırda Bekliyor yazıyor.** İstek sıklığı sınırı istekleri geçici duraklatabilir. Bekleme süresinin dolmasını bekleyin. Motor sürdürmeyi kendisi planlar. Tekrarlanan denemeler sınırı kaldırmaz.

**Sorun yok yazıyor ama dosya eksik.** Genel bakış başarısız dosya rozetini, etkin çalışma alanını, modu ve yerel yolu kontrol edin. Dışlama olup olmadığını kontrol edip beklenen hedefi inceleyin.

**Yeniden dene işlemi başarılı ama hata dönüyor.** Nedeni yeniden okuyun. Alttaki sorun sürüyor olabilir. Elle yeniden deneme otomatik denemeye uygunluğu sıfırlar. Depolama sınırlarını veya izinleri değiştirmez.

**Etkinlik başka klasörde çalışıyor görünüyor.** Birden fazla çalışma alanını gösterebilir. Klasör adını tanıladığınız çiftle eşleştirin. Genel bakış bölümünde seçilen çalışma alanını doğrulayın.

**Uygulama senkronizasyon durumunu gösteremiyor.** Motora ulaşılamazsa Genel bakış **Yeniden dene** sunar. Kullanmayı deneyin. Durum hâlâ alınamıyorsa masaüstü uygulamasını yeniden başlatın. Önce görünen hatayı kaydedin.

**Nedeni hâlâ bulamıyorum.** Klasör hatasında **Sorunu bildir** seçeneğini seçin veya **Yardım → Sorunu bildir** bölümünü açın. Beklenen yönü, etkilenen klasörü, hatayı ve denediklerinizi açıklayın. **Bildirimi gönder** öncesinde ekran görüntüsü ve tanılama seçimlerini inceleyin. İsteğe bağlı son günlük dosya adlarını içerir ve varsayılan kapalıdır. Görüntü gönderim sırasında alınır. Yalnızca paylaşmak istediklerinizi gösterin.

## Sık sorulan sorular

### Senkronize edildi durumunda neden senkronize olmayan dosyalar var?

Satır durumu ve dosya hata listesi farklı şeyler anlatır. Bazı dosyalar başarısız kalırken döngü bitebilir. Rozeti genişletip bu dosyaları tek tek doğrulayın.

### Yeniden dene, yeniden denenmeyecek dosyaları da kapsar mı?

Evet. Listenin Yeniden dene işlemi, yeniden denenmeyecek işaretliler dâhil çiftin başarısız dosyalarını tekrar denemek için sıfırlar. Önce nedeni düzeltin.

### Temizle başarısız dosyaları siler mi?

Hayır. Hata listesini temizler. Dosyalar yerinde kalır. Sonraki döngü onları yeniden deneyebilir.

### Eksik dosya görünsün diye modu değiştirmeli miyim?

Önce güncel modun amaçlanan yönünüzle eşleştiğini kontrol edin. İlişkiyi değiştirmek farklı güncelleme ve silme davranışı getirebilir. Başka eşleştirme oluşturmaya karar vermeden önce hataları ve dışlamaları tanılayın.

## İlgili kılavuzlar

- [Masaüstü senkronizasyonu kurulumu](/desktop/sync-folder)
- [Masaüstü senkronizasyon modu seçme](/desktop/sync-modes)
- [Çakışmaları çözme ve iki kopyayı da saklama](/desktop/sync-conflicts)
