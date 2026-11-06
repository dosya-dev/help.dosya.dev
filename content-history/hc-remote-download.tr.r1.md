---
{
  "articleId": "hc-remote-download",
  "locale": "tr",
  "revision": 1,
  "title": "Doğrudan URL adresinden çalışma alanınıza indirin",
  "summary": "dosya.dev üzerinden doğrudan HTTPS dosya URL adresini ve hedef klasörü seçin. Sunucu aktarımını izleyin, kaynak veya kota hatalarını giderin.",
  "category": "integrations",
  "articleSlug": "remote-download",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Güncel Uzaktan indirme formu, hedef seçicisi, aktarım durumları, ilerleme, iptal ve kaynak hata etiketleri 2026-10-12 tarihinde güncel yerel web uygulaması ve API ile incelendi. Görselde yalıtılmış kurmaca URL adresleri kullanılır.",
  "related": [
    "hc-upload-files",
    "hc-download-files",
    "hc-storage-usage",
    "hc-import-google-drive"
  ],
  "keywords": [
    "uzaktan indirme",
    "doğrudan URL",
    "dosya getirme",
    "sunucu tarafı indirme",
    "çalışma alanına indirme",
    "HTTPS dosya bağlantısı"
  ],
  "sourceRevision": 1,
  "sourceHash": "231d085c446dbf49eb053fb54c8e6323e4898da80bf4b1a6d3af136144d67491"
}
---
Uzaktan indirme, dosya.dev üzerinden doğrudan HTTPS URL adresindeki dosyayı normal alan klasörüne indirir. Kaynak aktarımı dosya.dev sunucularında çalışır. Dosya yerel bağlantınızdan geçmez.

## Başlamadan önce

- Dosyanın kendisini döndüren doğrudan HTTPS bağlantısı kullanın. Google Drive, Dropbox veya başka paylaşım sayfası doğrudan dosya bağlantısı değildir.
- Hedef alanı seçip orada yükleme erişiminizi doğrulayın.
- Boş depolama alanını ve alanın boyut/tür politikalarını kontrol edin.
- Yalnızca kopyalamaya izniniz olan kaynak kullanın.
- Adımlar normal alan dosyası oluşturur, sonucu Vault içine koymaz.

## Adımlar: uzaktan indirmeyi başlatıp izleyin

1. **Entegrasyonlar → Uzaktan indirme** açın.
2. Kenar çubuğunun üstünde etkin alanı doğrulayın.
3. Tam doğrudan HTTPS dosya URL adresini yapıştırın.
4. Klasör düğmesini, ardından hedefi seçip adını doğrulayın. **Ana klasör** alan köküdür.
5. **Dosyayı getir** seçin.
6. İşin **Queued**, **Downloading** ve **Finalizing** üzerinden **Tamamlandı** olmasını izleyin. Başladıktan sonra sayfayı kapatıp incelemek için dönebilirsiniz.
7. **Dosyalar** açın, hedefte indirilen adı ve boyutu doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/remote-download-jobs-2026-10-12.webp"><img src="/screenshots/remote-download-jobs-2026-10-12.webp" alt="Doğrudan bağlantı, hedef klasör, Dosyayı getir ve örnek indirilmekte olan, tamamlanan ve hatalı işlerle dosya.dev Uzaktan indirme sayfası." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Uzaktan indirme ilerlemeyi ve son durumu gösterir. URL adresleri ve dosyalar yalıtılmış kurmaca örneklerdir. Paylaşım sayfası doğrudan dosya bağlantısı olmadığı için hata verir. <a href="/screenshots/remote-download-jobs-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

İş **Tamamlandı** olur. Tam dosya seçilen normal alan klasöründe görünür. Yerel cihazın kaynak baytlarını iletmesi gerekmez.

## Sınırlar ve kaynak gereksinimleri

- Yalnızca doğrudan HTTPS dosya bağlantısı kabul edilir. Tıklama, çerez, etkileşimli oturum veya sağlayıcı paylaşım akışı isteyen sayfa hata verebilir.
- Kaynak güvenli indirme için yeterli bilgi bildirmelidir. Boyutu bilinmeyen kaynak reddedilebilir.
- Alanın depolama, dosya boyutu/türü, izin ve kilitli hedef kuralları geçerlidir.
- Kaynak aktarımda değişirse dosya.dev tutarsız sonuç saklamak yerine durabilir.
- Bitmiş işi listeden kaldırmak **Dosyalar** içindeki kayıtlı dosyayı silmekten ayrıdır.

## Sorun giderme

**Doğrudan dosya bağlantısı değil.** Sağlayıcının desteklenen içe aktarma entegrasyonunu açın veya dosya gövdesini doğrudan döndüren izinli URL alın. Tarayıcı paylaşım sayfasını kopyalamak yetmez.

**Bu adrese izin verilmiyor.** Normal genel HTTPS dosya kaynağı kullanın. Özel, yerel veya başka kısıtlı ağ hedefleri reddedilir.

**Dosya boyutu bilinmiyor veya Dosya çok büyük.** Boyut bildiren kaynak kullanın. Sonuç dosyasının güncel hesap ve alan sınırlarına uyduğunu doğrulayın.

**Yeterli depolama alanı yok.** Alan kullanımını, silinmiş öğeleri ve ilgili üst sınırları kontrol edin. Yeniden denemeden yer açın veya yeterli kotalı alan seçin.

**Kaynak sunucudaki dosya değişti.** Kaynağın kararlı olmasını bekleyin. Yeni doğrudan bağlantı alıp yeni iş başlatın.

**Kaynağa bağlanılamadı veya Kaynak sunucunun yanıtı: HTTP N.** Kaynağın çevrimiçi, URL adresinin tarayıcı oturumunuz olmadan hâlâ geçerli olduğunu kontrol edin.

**Hedef kilitli bir yedek.** Rolünüzün izin verdiği yazılabilir normal klasör seçin.

## İlgili rehberler

- [Cihazınızdan dosya ve klasör yükleyin](/uploading/files-and-folders)
- [dosya.dev üzerinden dosya indirin](/uploading/download-files)
- [Depolama alanı kullanımını ve kota kontrollerini anlayın](/uploading/storage-usage)
- [Google Drive üzerinden içe aktarın](/integrations/google-drive)
