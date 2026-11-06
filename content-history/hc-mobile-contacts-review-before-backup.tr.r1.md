---
{
  "articleId": "hc-mobile-contacts-review-before-backup",
  "locale": "tr",
  "revision": 1,
  "title": "Mobil yedeklemeden önce kişileri inceleyin",
  "summary": "dosya.dev’in dışa aktardığı kişi alanlarını inceleyin. Önce telefon adres defterini denetleyin. Kuyruğa alınan vCard’ı yedek saymadan doğrulayın.",
  "category": "files",
  "articleSlug": "mobile-contacts-review-before-backup",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts ve apps/mobile/src/viewer/stages/ContactsStage.tsx üzerinden yerel olarak doğrulandı. Üretim kişi verilerine erişilmedi.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "mobil kişiler yedeklemeden önce incele",
    "ileri mobil kişi işlemleri",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "7365dfaf745622db3f7c8a0457ef44ff0fd74b2d2afa9d68a1a76270922c727e"
}
---
dosya.dev kişi seçici veya ön denetim listesi sunmaz. **Kişileri şimdi yedekle**, sistemin döndürdüğü tüm kişileri tarar. Önce telefon adres defterini inceleyin.

<figure class="help-screenshot"><a href="/screenshots/mobile-contacts-review-before-backup-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-contacts-review-before-backup-help-workflow-2026-10-14.webp" alt="Yedekleme öncesi inceleme: desteklenen alanlar, tüm kişilerin aktarımı, kuyruk sayısı ve bulut vCard doğrulaması." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Tüm kişileri taramadan önce cihaz kayıtlarını inceleyin. Kuyruk sayısını tamamlanma saymak yerine yüklenen vCard’ı denetleyin. <a href="/screenshots/mobile-contacts-review-before-backup-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Dâhil edilen alanlar

dosya.dev 100’lük sayfalarda görünen ad, ad, soyad, telefon ve e-postaları ister. Görünen ad yoksa ad/soyad, onlar da yoksa **Unnamed** olur. Boş numara/adres atlanır. Boş etiket `other` olur.

vCard kaynak hesap, kimlikler, adresler, kuruluşlar, doğum günleri, notlar, ilişkiler, fotoğraflar ve özel özellikleri içermez. Hesap seçicisi veya kişi başına onay kutusu yoktur.

## Adımlar

1. Telefonun Kişiler uygulamasında örnek adları, gereken telefon/e-postaları ve yinelenenleri inceleyin.
2. Tüm okunabilir kişileri aktarmadan istenmeyen veya eksik cihaz kayıtlarını düzeltin.
3. Hedef çalışma alanını seçin. **Ayarlar** → **Kişiler** bölümünü açıp izin verin.
4. **Kişileri şimdi yedekle** seçeneğini seçin. **N kişi yedekleniyor**, yazılıp kuyruğa alınan sayıdır; yükleme kanıtı değildir.
5. Kuyruk bitince **Dosyalar** → **Mobile Backup** → cihaz adı → **Contacts** klasörünü açın.
6. Tarihli vCard’ı açın. Mobil önizleme, 5 MiB’a kadar olan dosyalarda en fazla dört ad, **ve N tane daha** ve toplam sayı gösterir.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Tüm adres defterini taramak ve sonra vCard incelemek için dosya.dev mobil uygulaması." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Adres defteri taraması ve oluşan kişi dosyasının doğrulaması için telefon istemcisini kullanın. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Saklanan vCard tüm okunabilir kişileri, desteklenen ad, telefon ve e-posta alanlarıyla içerir. Önizleme sayısı ve örnek kimlikler amaçlanan adres defteriyle eşleşir.

İnceleme bir şeyi değiştirmez. Kaynak kişilerin silinmesi sağlayıcıyla senkronize edilebilir. Gerektiğinde sağlayıcının kurtarma araçlarını kullanın.

## Sorun giderme

- **Seçim ekranı yok.** Güncel akış tüm okunabilir adres defterini aktarır.
- **Sayı çok yüksek.** Telefonda bağlı hesapları ve yinelenenleri inceleyin.
- **Bir alan eksik.** Desteklenen ad, telefon veya e-posta olduğunu doğrulayın.
- **Dosya gelmiyor.** Yükleme izni, kota, klasör ve kuyruk hatalarını inceleyin.

## İlgili rehberler

- [Kişileri yedekleme](/files/contacts-backup)
- [Kişileri geri yükleme](/files/contacts-restore)
