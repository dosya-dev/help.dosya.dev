---
{
  "articleId": "hc-contacts-restore",
  "locale": "tr",
  "revision": 1,
  "title": "Kişileri telefona geri yükleyin",
  "summary": "Seçtiğiniz veya en yeni vCard dosyasını yeni kayıtlar ekleyerek geri yükleyin; yinelenme ve kısmi hata durumlarını öğrenip eklenen kişi sayısını telefonda doğrulayın.",
  "category": "files",
  "articleSlug": "contacts-restore",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/restoreContacts.ts, apps/mobile/src/contacts/vcard.ts ve apps/mobile/app/(tabs)/(files)/file/[id].tsx üzerinden 2026-10-14 tarihinde yerel olarak doğrulandı; canlı adres defterleri değiştirilmedi. 2026-10-22 tarihli dar kapsamlı geri yükleme klasörü kontrolü: apps/mobile/src/backup/folders.ts önce bu kurulumu, sonra eski cihaz adını, ardından diğer cihaz klasörlerini arar; apps/mobile/app/contacts.tsx yalnızca bulunan ilk Contacts klasöründe en yeni created_at değerine sahip .vcf dosyasını seçer.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "kişileri geri yükleme",
    "mobil kişi yedeği",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 7,
  "sourceHash": "ab72c82e2b59b8b5a17782d506c7939524de3868655af3fe1f510a4fed755fbe"
}
---
Kişileri geri yükleme, dosya.dev vCard dosyasından kayıt ekler. Kayıtlar mevcut kişilerle birleştirilmez; aynı yedeği iki kez geri yüklemek yinelenen kişiler oluşturabilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-restore-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-restore-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" alt="En yeni yedeği seçme, sırayla kayıt ekleme, kısmi hatalar ve yinelenme riskiyle kişileri ekleyerek geri yükleme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kayıt eklemeden önce vCard dosyasını doğrulayın; sonraki kişi eklenemese de önceki eklemeler geri alınmaz. <a class="workflow-map-full" href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-restore-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Kaynak seçin

**En yeni yedekten geri yükle**, etkin çalışma alanının **Mobile Backup** klasörlerinde önce bu kurulumu, sonra eski cihaz adını, ardından diğer cihaz klasörlerini ad sırasıyla arar. İçinde **Contacts** bulunan ilk cihaz klasörünü kullanır; buradan en fazla 500 öğe ister, .vcf dosyalarını ayırır ve bu klasörde en büyük created_at değerini seçer. Cihazlar arasında yedek tarihlerini karşılaştırmaz. İçerik yoksa **Kişi yedeği bulunamadı.** mesajı görünür. Bu yol için indirilebilir URL gerekir.

Belirli vCard dosyasını mobil Dosyalar içinde açıp **Telefona geri yükle** seçin. İşlem, .vcf uzantısında veya text/vcard MIME türünde görünür. Salt görüntüleme önizleme verisi, kopya kaydetme kapalıyken de geri yüklenebilir; tam kilidi önce açın.

## Adımlar

1. Dosya tarihini, örnek adları ve kişi sayısını kontrol edin.
2. Kayıt eklemek için Kişiler iznini verin.
3. En yeni yedekten geri yüklemeyi veya seçilen dosyanın **Telefona geri yükle** işlemini seçin.
4. Kayıtlar sırayla eklenirken dosya.dev uygulamasını açık tutun.
5. **N kişi eklendi** veya kısmi sonuç olan **N kişi eklendi, M kişi eklenemedi.** mesajını okuyun.
6. Telefonun Kişiler uygulamasında adları, numaraları ve e-posta adreslerini doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Buluttaki vCard kayıtlarını adres defterine ekleyen telefon uygulamasını gösteren dosya.dev mobil sayfası." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Ayrıştırılan her kart cihazın kişi sağlayıcısına verildiği için geri yükleme telefonda çalışır. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Desteklenen her kart, ayrıştırılan ad, telefon ve e-posta değerleriyle yeni kişi olur. Bilinmeyen alanlar yok sayılır; bir eklemenin hatası sonraki kartları durdurmaz.

İşlemin tümünü geri alma veya dosya.dev içinde geri alma yoktur. Önce eklenenler telefonda kalır; buluttaki kaynak değişmez. Kişiler içinden eklenenleri kaldırmak sağlayıcıya senkronize edilebilir.

## Sorun giderme

- **İzin verilmedi.** Cihaz Ayarlarında erişimi açın.
- **Yedek bulunamadı.** Etkin çalışma alanını ve cihaz klasörünü kontrol edin veya dosyayı doğrudan açın.
- **0 kişi eklendi.** BEGIN:VCARD ve END:VCARD bloklarının eksiksiz olduğunu doğrulayın.
- **Bazıları eklenemedi.** Kişi bazında hata listesi yoktur; elle karşılaştırın.
- **Geri yüklenemedi.** Başarıyla eklenenleri yineleyebilecek yeniden denemeden önce erişilebilirliği, kilidi, ağı ve indirme erişimini kontrol edin.

## İlgili kılavuzlar

- [Mobil izinler](/account/mobile-permissions)
- [Mobil yedekleme ayarları](/files/mobile-backup-settings)
