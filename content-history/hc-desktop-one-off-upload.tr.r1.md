---
{
  "articleId": "hc-desktop-one-off-upload",
  "locale": "tr",
  "revision": 1,
  "title": "Senkronizasyon çifti oluşturmadan masaüstünden yükleyin",
  "summary": "Masaüstü Yükle sayfasında çalışma alanı klasörünü seçin. Dosyaları bırakın veya seçiciden ekleyin. Sürekli yerel klasör ilişkisi kurmadan tamamlandıklarını doğrulayın.",
  "category": "desktop",
  "articleSlug": "upload-without-sync",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-12 tarihinde mevcut yerel macOS masaüstü Yükle sayfası ayrı yerel API/D1/R2 ortamında doğrulandı. Seçili çalışma alanı köküne 31 baytlık metin örneği yüklendi, kuyrukta Tamamlandı durumuna ulaştı. Klasör seçimi, yeniden deneme, duraklatma, iptal, çok parçalı yükleme eşiği ve çalışma alanı değişince iptal kaynakta incelendi. Windows/Linux ve üretim denenmedi. Görsel ve tekrarlanan metinler rehberin görev adımları ve ekran görüntüsü konusu üzerinden incelendi. Geçiş: apps/help/scripts/rewrite-task-copy.mjs. Ürün davranışı veya görseller değişmedi.",
  "related": [
    "hc-upload-files",
    "hc-desktop-sync-folder",
    "hc-desktop-sync-control",
    "hc-failed-upload"
  ],
  "keywords": [
    "masaüstü yükleme",
    "tek seferlik yükleme",
    "sürükleyip bırakma",
    "senkronizasyon olmadan yükleme",
    "masaüstü uygulaması",
    "klasör seçme"
  ],
  "sourceRevision": 3,
  "sourceHash": "1f9ba51fcbab7cd55902f3e65d8ef2019fc8e70645701b348d2df6273d7af555"
}
---
Yerel klasör eşleştirmeden dosyaları bir kez göndermek için masaüstü kenar çubuğunda **Yükle** bölümünü açın. Eklemeden önce hedefi seçin. Kuyruktaki her satır **Tamamlandı** olana kadar bekleyip bulut kopyasını Dosyalar’da doğrulayın.

## Tek seferlik yükleme ve senkronizasyon

Tek seferlik yükleme seçilen dosyayı çalışma alanı klasörüne gönderir. Yerel orijinaldeki sonraki değişiklikler izlenmez, otomatik yüklenmez.

Senkronizasyon çifti, yerel ve bulut klasörü arasında sürekli ilişki kurar. Modu sonraki değişiklikleri, bazen silmeleri de aktarabilir. Ara sıra teslim için tek seferlik yükleme kullanın. Sürekli davranışı bilerek istiyorsanız Senkronizasyon kullanın.

## Başlamadan önce

- Kenar çubuğunda doğru çalışma alanını seçin.
- Dosyanın gideceği bulut klasörünü belirleyin. Varsayılan hedef **Kök (en üst düzey)** olur.
- Aktarım için uygulamayı açık, bilgisayarı uyanık tutun.
- Depolama alanını ve yükleme izninizi kontrol edin.
- Hedef veya hesap yeniyse önce küçük zararsız örnek deneyin.

## Adımlar: hedefi seçin

1. Kenar çubuğunda **Yükle** veya genel bakışta **Dosya yükle** seçeneğini seçin.
2. **Yükleme seçenekleri** içinde **Klasör** seçeneğini seçin.
3. **Kök (en üst düzey)** veya listeden klasör seçip **Klasör seç** kullanın. Yükle sayfasından klasör de oluşturabilirsiniz.
4. Dosya eklemeden önce Yükle başlığı yanındaki hedef adını kontrol edin.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-one-off-upload-empty-2026-10-12.webp">
    <img src="/screenshots/desktop-one-off-upload-empty-2026-10-12.webp" alt="Bırakma alanı ve yükleme seçeneklerinde kök seçili masaüstü yükleme sayfası." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Önce <strong>Yükleme seçenekleri</strong> içinden hedef seçin. Örnekte <strong>Kök (en üst düzey)</strong> kullanılır. Bırakma alanı sürükleyip bırakmayı veya dosya seçicisini kabul eder. <a href="/screenshots/desktop-one-off-upload-empty-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Dosyaları yükleyin

1. Dosya yöneticisinden **Yüklemek için dosyaları veya klasörleri buraya bırakın** alanına dosyaları sürükleyin. Ya da alanı seçip bilgisayardan dosya seçin.
2. Kuyruktaki her öğeyi izleyin. Aynı anda en fazla üç öğe aktarılabilir.
3. Bekleyen işleri başlatmayı geçici durdurmak için kuyruk duraklatmasını kullanın. İptal, etkinleri bekliyor durumuna alıp kuyruğu duraklatır.
4. Hata varsa nedeni düzeltip öğenin **Yeniden dene** veya **Yüklenemeyenlerin tümünü yeniden dene** denetimini kullanın.
5. Başlık **Tamamlandı**, her istenen satır onay işaretli olana kadar bekleyin.
6. **Dosyalar** içinde hedefe gidin. Doğrulamak için örneği açın veya indirin.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-one-off-upload-complete-2026-10-12.webp">
    <img src="/screenshots/desktop-one-off-upload-complete-2026-10-12.webp" alt="one-off-project-note.txt için yüzde 100 ve tamamlandı durumu görünen masaüstü yükleme kuyruğu." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Tamamlandı</strong>, onay işareti ve %100 bu öğenin bittiğini gösterir. Satırı temizlemeden önce Dosyalar’da hedefi doğrulayın. <a href="/screenshots/desktop-one-off-upload-complete-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Aktarım sırasında ne olur?

50 MiB (50 × 1024 × 1024 bayt) üzerindeki dosyalar masaüstü uygulamasının kaldığı yerden sürdürülebilen çok parçalı yükleme yolunu kullanır. Küçük dosyalar tek istekle yüklenir. Hizmet, güncel yükleme ve çalışma alanı sınırlarını uygular.

Hedef, dosya kuyruğa girince kaydedilir. Sonradan klasör seçicisini değiştirmek kuyruktakileri başka hedefe yönlendirmez. Sonraki dosyaları eklemeden yeni hedefi seçin.

Kuyrukta öğe varken çalışma alanı değiştirmek, eski alana sessizce göndermek yerine kuyruğu iptal eder. Yeni çalışma alanını seçip hedefini kontrol ettikten sonra dosyaları yeniden ekleyin.

## Beklenen sonuç

İstenen her satır **Tamamlandı** olur, dosya seçilen çalışma alanı klasöründe görünür. Senkronizasyon çifti oluşmaz. Yerel orijinalin sonraki değişiklikleri bulut kopyasını otomatik güncellemez.

## Sınırlar ve güvenlik notları

- Sayfa dosya yükler, sürekli ilişki kurmaz veya klasör ağacı yansıtmaz.
- Sayfadan çıkmak etkin istekleri keser. Gezinmeden önce tamamlanmayı bekleyin.
- Duraklatma bu kuyruğu etkiler. Masaüstü Senkronizasyon duraklatmasından ayrıdır.
- Bekleyen veya başarısız satırı kaldırmak kuyruktan çıkarır. Zaten tamamlanan bulut dosyasını silmez.
- **Tamamlananları temizle** yalnızca tamamlanan satırları ekrandan temizler.
- Yüklemeler çalışma alanının ayarlı depolama konumunu kullanır. Yükle sayfası bölge değil, klasör seçer.

## Sorun giderme

**Dosya yanlış klasöre gitti.** Kuyruğa girişte seçilen hedefi kontrol edin. Tamamlanmış bulut dosyasını Dosyalar’da taşıyın. Yenisi eklenmeden önce doğru hedefi seçin.

**Kuyruk durakladı.** Kuyrukta **Devam et** seçeneğini seçin. Uygulama veya bilgisayar çevrimdışıysa önce bağlanın.

**Öğe başarısız.** Hatasını okuyup bağlantıyı, depolama alanını ve izni kontrol edin. **Yeniden dene** kullanın. Tekrarlayan hatada çalışma alanı kökünde zararsız küçük dosya deneyin.

**Çalışma alanı değişince kuyruk temizlendi.** Kasıtlıdır. Bekleyen dosyaların artık etkin olmayan alana yüklenmesini önler. Yeni alanda yeniden ekleyin.

**Tamamlandı görünüyor ama dosyayı bulamıyorum.** Kuyruğa girişteki çalışma alanını ve klasörü kontrol edin. Dosyalar’ı yenileyip tam dosya adıyla arayın. Bilinmeyen hedefi telafi etmek için senkronizasyon çifti oluşturmayın.

## Sık sorulan sorular

### Tek seferlik yükleme sonraki değişiklikleri senkronize eder mi?

Hayır. Yeni bulut sürümü oluşturmak için değişen dosyayı yeniden yükleyin veya bilerek ayarlanmış senkronizasyon çifti kullanın.

### Senkronizasyon sayfasını açmadan yükleyebilir miyim?

Evet. Kenar çubuğunda **Yükle** veya genel bakışta **Dosya yükle** kullanın.

### Kuyruğa ekledikten sonra hedefi değiştirebilir miyim?

Yeni seçim sonradan eklenenlere uygulanır. Kuyruktaki öğe, eklendiğinde kaydedilen çalışma alanını ve klasörü korur.

## İlgili rehberler

- [Dosya ve klasör yükleyin](/uploading/files-and-folders)
- [Masaüstü senkronizasyonunu kurun](/desktop/sync-folder)
- [Masaüstü senkronizasyonunu duraklatın, sürdürün veya durdurun](/desktop/pause-resume-sync)
- [Yükleme hatasını düzeltin](/troubleshooting/failed-upload)
