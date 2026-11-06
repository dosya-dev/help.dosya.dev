---
{
  "articleId": "hc-mobile-vault-save-device",
  "locale": "tr",
  "revision": 1,
  "title": "Vault dosyasını mobil cihaza kaydedin",
  "summary": "Çözülmüş Vault dosyasını güvendiğiniz mobil hedefe aktarın. Platform ve boyut kurallarını anlayın; bitirince şifrelenmemiş kopyaları kaldırın.",
  "category": "files",
  "articleSlug": "mobile-vault-save-device",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/mobile/app/(tabs)/vault/file.tsx, apps/mobile/app/(tabs)/vault/space/[id]/[folderId].tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/cache.ts ve apps/mobile/src/files/saveToDevice.ts ile yerel olarak incelendi. Bu belge güncellemesinde üretim davranışı denenmedi.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "mobil Vault cihaza kaydetme",
    "Mobil uygulamada Vault",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "9ff6e189b46c31411257860ce790783ab7788ef79f0499e6ca99c091b32cc97f"
}
---
**Cihaza kaydet**, Vault gizlilik sınırını aşar. dosya.dev seçili dosyayı oturum önbelleğinde çözer. Ardından düz metni telefonun veya başka uygulamanın denetlediği konuma aktarır. Vault’u kilitlemek dışa aktarılan kopyayı silemez.

<figure class="help-screenshot"><a href="/screenshots/mobile-vault-save-device-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-vault-save-device-help-workflow-2026-10-14.webp" alt="Şifreli alan dosyasından güvenilir cihaz hedefine uzanan mobil Vault dışa aktarma yolu." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Çözülmüş Vault baytlarının dosya.dev özel önbelleğinden çıkmasına izin vermeden hedefi inceleyin. <a href="/screenshots/mobile-vault-save-device-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Vault kilidini açıp dosyayı alanında açın. Dosyayı çözebilen her mevcut alan üyesi mobil dışa aktarma kontrolünü kullanabilir. Bu işlem normal çalışma alanı rol tablosuna bakmaz.
- İlkenin şifrelenmemiş cihaz kopyasına izin verdiğini doğrulayın. Fotoğraflar, Dosyalar, İndirilenler, diğer sağlayıcılar ve cihaz yedekleri onu bağımsız saklayabilir.
- Çözülmüş Vault önbelleği ve son dışa aktarılan dosya için yeterli boş alan ayırın.
- Boyut yolunu bilin: Android medya dışı dosyayı yalnızca bildirilen boyutu 64 MiB veya altındaysa doğrudan yazar. Büyük belgeler akışla paylaşım menüsünü kullanır.

## Adımlar

1. Alan klasöründe dosyayı açın. Şifreli parçaların indirilip başarıyla çözülmesini bekleyin.
2. Alt işlem çubuğunda **Cihaza kaydet** seçeneğine dokunun. Önizlenemeyen belgede yerel dosya hazır olunca sahne **Kaydet** seçeneğini de sunar.
3. Yerel **hedef akışını** tamamlayın:
   - Görsel/video izin isteyip Fotoğraflar veya Galeriye kaydeder.
   - 64 MiB veya altındaki Android belgesi yazılabilir klasör seçmenizi ister.
   - iOS belgesi, **Save to Files** bulunan sistem paylaşım menüsünü açar.
   - 64 MiB üzerindeki Android belgesi akışla paylaşım menüsünü açar. Son konumu orada seçin.
4. Bildirimi doğrulayın: **Galeriye kaydedildi**, **Telefona kaydedildi**, **Nereye kaydedileceğini seçin** veya **Dosya doğrudan kaydedilemeyecek kadar büyük. Kayıt yerini seçin.**
5. Dışa aktarılan dosyayı açıp doğrulayın. Şifrelenmemiş kopya gerekmediğinde dış hedeften silin.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Çözülmüş mobil kopyayı aktarıp kontrol ettikten sonra kullanılan Kilitle işlemiyle Vault genel görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Dışa aktarmadan sonra dosya.dev oturum önbelleğini silmek için Vault’u kilitleyin. Uygulama dışında kaydettiğiniz kopyaları ayrıca kaldırın. <a href="/screenshots/vault-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Seçili hedef bağımsız şifrelenmemiş dosyayı alır. Şifreli Vault kaydı alanında kalır, aynı depolama alanını tüketir ve diğer üyelere açık kalır. Sonradan kilitleme, üyelik iptali veya Vault silme, dışa aktarılmış cihaz kopyasını geri alamaz.

## Sorun giderme

**“_dosya adı_ indirilemedi.” görünüyor.** Yerel çözme tamamlanmadan dışa aktarma başlayamaz. Bağlantıyı ve boş alanı düzeltip dosyayı yeniden açın. İstemci veri parçası ağ/5xx hatalarını 500 ms, 1,5 saniye ve 4 saniye gecikmeyle üç kez yeniden dener.

**Seçici kapandı ama dosya kaydedilmedi.** İptal bir tercih sayılır ve bu ekranda hata göstermez. **Cihaza kaydet** işlemini yeniden başlatıp sistem istemini tamamlayın.

**Fotoğraf arşivine erişim engelli.** Kaydetme yardımcısı **Galerinize fotoğraf eklemek için dosya.dev'e izin verin.** iletisini oluşturur. Bu Vault ekranı `SaveCancelled` sonucunu kapatılan seçici gibi ele alıp bildirim göstermeden döner. Hiçbir şey kaydedilmediyse ve hata yoksa sistem ayarlarında dosya.dev’e arşive ekleme iznini verip **Cihaza kaydet** işlemini yineleyin.

**Android klasör seçicisi yerine paylaşım menüsü açıldı.** Öğe, bildirilen boyutu 64 MiB üzerindeki medya dışı dosyadır. dosya.dev yaklaşık üçte bir daha büyük base64 gösterimini JavaScript belleğine yüklemekten kaçınır.

**Kilitleme dışa aktarılan kopyayı kaldırmadı.** Beklenen budur. Kilitleme dosya.dev uygulama önbelleğindeki `/vault` içeriğini siler ve mevcut Vault aktarımlarını iptal eder. Fotoğraflar, Dosyalar, İndirilenler, SD kart veya başka sağlayıcı üzerinde denetimi yoktur.

## İlgili rehberler

- [Vault’u ayarlayın](/files/vault-setup)
- [Vault üyelerini yönetin](/files/vault-member-access)
