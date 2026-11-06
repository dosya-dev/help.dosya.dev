---
{
  "articleId": "hc-mobile-contacts-restore-account",
  "locale": "tr",
  "revision": 1,
  "title": "Kişileri doğru telefon hesabına geri yükleyin",
  "summary": "Mobilde en yeni çalışma alanı VCF’sini geri yükleyin. Hesap seçici olmadığını öğrenin. Telefonun Kişiler uygulamasında eklenenleri ve hataları doğrulayın.",
  "category": "files",
  "articleSlug": "mobile-contacts-restore-account",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/restoreContacts.ts, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts üzerinden yerel kaynak incelemesi yapıldı. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "mobil kişiler geri yükleme hesabı",
    "ileri mobil kişi işlemleri",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "1f3df700e3063232aa4d957d46a39f72e432f56c429287a3f8df9be699866050"
}
---
**En yeni yedekten geri yükle**, sistemin Kişiler API’siyle kişiler ekler. dosya.dev hedef hesap seçici göstermez. Her kişiyi oluştururken Google, iCloud, Exchange veya cihaz hesabı kimliği de göndermez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" alt="Etkin çalışma alanını, en yeni yedekten geri yüklemeyi, hedef hesap seçici olmadığını, eklenen/hatalı sayılarını ve Kişilerde doğrulamayı gösteren akış." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Çalışma alanını doğrulayıp en yeni VCF’yi geri yükleyin. dosya.dev’in hesap seçmediğini dikkate alın. Sonuç sayılarını okuyup telefon uygulamasında doğrulayın. <a class="workflow-map-full" href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Yeni kişilerin yerini telefon, Kişiler ayarlarına ve platform davranışına göre belirler. Hesap yerleşimi önemliyse geri yüklemeden önce sistemde tercih edilen/varsayılan kişi hesabını ayarlayın.

## Adımlar

1. Telefonun Kişiler ayarlarında yeni kişiler için varsayılan hesabı inceleyin.
2. dosya.dev’de **Ayarlar** bölümünü açıp **Kişiler** seçeneğini seçin. Kişiler izni verin.
3. Etkin çalışma alanını doğrulayın. **En yeni yedekten geri yükle** o alanın Contacts klasörünü arar.
4. **En yeni yedekten geri yükle** düğmesine bir kez dokunun. Kişiler sırayla eklenirken uygulamayı açık tutun.
5. **_N_ kişi eklendi** veya **_N_ kişi eklendi, _M_ kişi eklenemedi.** sonucunu okuyun. Bir kartın hatası sonrakileri durdurmaz.
6. Telefonun Kişiler uygulamasında hedef hesabı ve geri yüklenen birkaç ad, telefon ve e-postayı denetleyin.

### Hangi yedek seçilir?

dosya.dev Contacts klasöründe en fazla 500 dosya listeler. `.vcf` ile biten adları süzüp en yeni `created_at` değerini seçer. Bu düğme önizleme veya eski dosya seçimi sunmaz. Belirli VCF’yi geri yüklemek için onu dosya.dev’de açıp **Diğer işlemler** → **Telefona geri yükle** seçeneğini kullanın.

### Geri yükleme neler oluşturur?

Basit yedek ayrıştırıcısı görünen ad, ad/soyad, telefon, e-posta ve etiketleri geri yükler. Her kayıt Person türünde bir kişi olarak eklenir. İşlem yeni kişiler ekler ve geri alınamaz. İstenmeyen sonuç Kişiler uygulamasından kaldırılmalıdır.

İzin reddinde **Kişilere erişim için izin verilmedi.** yazar. Contacts klasörü veya VCF yoksa **Kişi yedeği bulunamadı.** bildirir. Kısmi çalışma, önceden eklenenleri geri almak yerine başarısız eklemeleri sayar.

## Beklenen sonuç

Seçili VCF’nin ayrıştırılabilir kişileri telefona eklenir. Eklenen ve eklenemeyen kişi sayıları aynen bildirilir. dosya.dev’de geri yükleme hesap seçicisi olmadığından hesap yerleşimini sistemin kişi oluşturma davranışı belirler.

## İlgili rehberler

- [Kişileri yedekleme](/files/contacts-backup)
- [Kişileri geri yükleme](/files/contacts-restore)
