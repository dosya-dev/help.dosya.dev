---
{
  "articleId": "hc-vault-files",
  "locale": "tr",
  "revision": 1,
  "title": "Şifrelenmiş Vault dosyaları yükleyip indirin",
  "summary": "Şifrelenmiş alan oluşturun veya seçin. Tarayıcıda şifrelenen dosyaları yükleyin; indirip doğrulayın. Mevcut Vault sınırları içinde çalışın.",
  "category": "files",
  "articleSlug": "vault-files",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Vault alan seçimi, şifreli yükleme, listeleme ve tarayıcıda indirme 2026-10-12 tarihinde yerel güncel web uygulaması/API ile incelendi. Görselde yalıtılmış temsili dosyalar vardır. 2026-10-23 tarihli dar kaynak kontrolü: apps/web/src/components/e2ee/encrypted-browser.tsx üzerinden şifrelenmiş klasör gezinmesi, currentFolderId yüklemeleri ve bırakma filtresi; apps/web/src/stores/e2ee.ts üzerinden klasöre göre durum yönetimi yöntemleri doğrulandı. Mevcut klasör gezinmesi desteklenmeyen ağaç içe aktarmadan ayrıldı. İlk tam inceleme tarihi korundu; üretimde Vault işlemi yapılmadı.",
  "related": [
    "hc-vault-overview",
    "hc-vault-setup",
    "hc-vault-recovery",
    "hc-download-files"
  ],
  "keywords": [
    "vault yükleme",
    "vault indirme",
    "şifrelenmiş dosyalar",
    "şifrelenmiş alan",
    "yükleme şifrelemesi",
    "indirme şifre çözme"
  ],
  "sourceRevision": 2,
  "sourceHash": "e24cc385f5913c9c6ae8856e0c335ed0b0f13a2f81e5910408793d3d5ed3d999"
}
---
Vault dosyaları şifrelenmiş alana aittir. Tarayıcı dosyayı yüklemeden önce şifreler; indirdikten sonra şifresini çözer. Bitene kadar Vault’u açık tutun.

## Başlamadan önce

- Vault’u kurup açın.
- Dosyanın bulunacağı alanı seçin; erişiminizi doğrulayın.
- Asıl dosya ve tamamlanan indirme için yeterli yerel disk alanı bırakın.
- Tekil dosyaları alan köküne veya mevcut şifrelenmiş klasöre yükleyin. Tarayıcı mevcut klasörlerde gezinir; bırakılan ağacı içe aktarmaz.
- Önemli dosyanın doğrulama kopyasını indirip açana kadar kaynağı saklayın.

## Adımlar: şifrelenmiş dosya yükleyin

1. **Vault** bölümünü açıp kilidini açın.
2. **Alanlarım** veya **Benimle paylaşılanlar** altından mevcut alanı seçin ya da sunuluyorsa uygun alanı oluşturun. Mevcut şifrelenmiş klasöre yüklemek için önce açın. Hedefi gezinti yoluyla doğrulayın.
3. **Yükle** ile bir veya daha fazla dosya seçin.
4. Her dosya şifrelenip yüklenirken sekmeyi açık tutun.
5. Dosyalar seçili alanda etkin aktarım durumu olmadan görünene kadar bekleyin.
6. Yerel asılları kaldırmadan adları ve boyutları doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/vault-encrypted-files-2026-10-12.webp"><img src="/screenshots/vault-encrypted-files-2026-10-12.webp" alt="Özel/paylaşılan alanlar, şifreli durumu, Yükle düğmesi ve kayıtlı şifrelenmiş dosya işlemleriyle açık dosya.dev Vault listesi." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Yüklemeden doğru şifrelenmiş alanı seçin. Görsel yalıtılmış temsili dosya adı ve boyutları kullanır. <a href="/screenshots/vault-encrypted-files-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar: dosyayı indirip doğrulayın

1. Vault kilidini açıp dosyanın alanına girin.
2. İşlem menüsünden **İndir** seçeneğini seçin.
3. Tarayıcı dosyayı alıp şifresini çözerken Vault ve sekme açık kalsın.
4. İndirilen kopyayı yerelde açın.
5. Kritik veriyi doğrulanmış saymadan boyut, biçim ve içeriği beklenen asılla karşılaştırın.

## Beklenen sonuç

Yüklenen dosya seçili alanda görünür; Vault’u kilitleyip açınca da erişilebilir kalır. Tamamlanan indirme cihazınızda asıl okunabilir dosya olarak açılır. Son indirme şifrelenmiş veri olarak sunulmaz.

## Sınırlar ve paylaşım kapsamı

- Tarayıcı mevcut şifrelenmiş klasörleri açar. Klasör bırakmak yapısını oluşturmaz veya alt içeriği yüklemez. Yalnızca yanındaki tekil dosyalar mevcut şifrelenmiş klasöre yüklenir.
- Normal dosya.dev paylaşım bağlantıları Vault dosyasının şifresini çözme erişimi vermez. İstenen kişiler için şifrelenmiş alan üyeliği kullanın.
- Sekmeyi kapatmak, Vault’u kilitlemek veya bağlantı kaybı etkin işlemi kesebilir.
- Sunulan işlemler şifrelenmiş alana erişiminize bağlıdır.
- Vault şifrelemesi hasarlı kaynağı taramaz veya onarmaz. Yüklemeden kaynağı, indirmeden sonra yerel kopyayı doğrulayın.

## Sorun giderme

**Yükleme durdu.** Gerekirse Vault’u açın, ağı kontrol edip sekme etkin kalırken yeniden deneyin. Kopya oluşturmadan dosyanın zaten görünüp görünmediğine bakın.

**Bıraktıktan sonra yalnızca tekil dosyalar göründü.** Tarayıcı klasör yanındaki tekil dosyaları kabul eder; ağacı ve alt içeriği atlar. Mevcut şifrelenmiş klasöre bakıp gerekenleri tek tek doğrudan yükleyin. Atlanan hiyerarşiyi tamamlanmış yükleme saymayın.

**İndirilen dosya açılmıyor.** Tarayıcı indirmesi bitsin; Vault açıkken yeniden deneyin. Boyutu listedekiyle karşılaştırın. Uygun yerel uygulamanın biçimi desteklediğini doğrulayın.

**Birlikte çalıştığınız kişi dosyayı göremiyor.** Aynı şifrelenmiş alana erişimini doğrulayın. Normal çalışma alanı üyeliği veya normal paylaşım bağlantısı, tek başına Vault şifre çözme erişimi vermez.

## İlgili kılavuzlar

- [dosya.dev Vault’u anlayın](/files/vault-overview)
- [dosya.dev Vault’u kurup açın](/files/vault-setup)
- [dosya.dev Vault erişimini kurtarın](/files/vault-recovery)
- [Normal depolamadan dosya indirin](/uploading/download-files)
