---
{
  "articleId": "hc-contacts-vcard-export",
  "locale": "tr",
  "revision": 1,
  "title": "Kişileri vCard olarak dışa aktarın",
  "summary": "Mobil vCard dosyasını oluşturun, desteklenen alanları ve bulut hedefini öğrenin; doğruladığınız dosyayı dikkatle indirin veya paylaşın.",
  "category": "files",
  "articleSlug": "contacts-vcard-export",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/mobile/src/contacts/backupContacts.ts, apps/mobile/src/contacts/vcard.ts, apps/mobile/app/contacts.tsx ve apps/mobile/app/(tabs)/(files)/file/[id].tsx üzerinden 2026-10-14 tarihinde yerel olarak doğrulandı; canlı dışa aktarma ve paylaşım yapılmadı.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "kişileri vCard dışa aktarma",
    "mobil kişi yedeği",
    "dosya.dev yardımı",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "d5d31d5e5de145f571c55fcc3bc498866eb539b85ed4780ccd65456f84960b6f"
}
---
dosya.dev içinde kişileri dışa aktaran işlem **Kişileri şimdi yedekle** düğmesidir. Bulutta tek vCard oluşturur; Kişiler ekranında ayrı dışa aktarma seçicisi, yerel kaydetme komutu veya paylaşım penceresi yoktur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-vcard-export-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" alt="Okunabilir telefon kişilerinden tarihli dosya.dev dosyasına ve isteğe bağlı Dosyalar paylaşımına vCard aktarma akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Önce buluttaki vCard dosyasını oluşturup doğrulayın; başka hedefe veri gerektiğinde bilinçli olarak indirin veya paylaşın. <a class="workflow-map-full" href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Biçim ve gizlilik

Çıktı, yerel tarihle contacts-YYYY-MM-DD.vcf adını alır ve text/vcard türünde yüklenir. vCard 3.0 kayıtları N, FN, TEL ve EMAIL kullanır. Adlar, boş olmayan numaralar ve e-posta adresleri dahildir; fotoğraflar, hesaplar, notlar, kuruluşlar, adresler, doğum günleri ve kimlikler dahil değildir.

## Adımlar

1. Çalışma alanını seçip adres defterinin tamamını inceleyin; alt küme seçici yoktur.
2. **Ayarlar** → **Kişiler** yolunu açın, erişim izni verip **Kişileri şimdi yedekle** seçin.
3. **N kişi yedekleniyor** mesajından sonra yüklemenin tamamlanmasını bekleyin.
4. **Dosyalar** → **Mobile Backup** → cihaz adı → **Contacts** yolunu açın.
5. Sayıyı ve örnek adları karşılaştırın. Yapılandırılmış mobil önizleme 5 MiB boyutuna kadar kullanılabilir.
6. Yalnızca rol ve kilit kuralları izin veriyorsa normal indirmeyi veya **Paylaş…** işlemini kullanın.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Adres defteri vCard dosyasının dışarıyla paylaşılmadan önce oluşturulduğu telefon uygulamasını gösteren kartlar." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Telefon vCard dosyasını bulut depolamada oluşturur; dağıtım için kaydedilen dosyanın kendi işlemleri kullanılır. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Cihazın Contacts klasöründe desteklenen alanları içeren uyumlu vCard görünür. Dışa aktarma kaynak kayıtları değiştirmez.

İndirme veya paylaşım, çalışma alanı denetimleri dışında düz metin kopyası yaratır. dosya.dev bağlantısını geçersiz kılmak alıcının kopyasını silemez.

## Sorun giderme

- **Dışa aktar düğmesi yok.** Yedekleme işlemi dışa aktarılan dosyayı üretir.
- **Bir alan eksik.** Desteklenen ad, telefon veya e-posta alanı olduğunu doğrulayın.
- **Bugünün dosya adı zaten var.** Aynı adla başka yükleme dosyayı güncelleyebileceği için sürüm geçmişini inceleyin.
- **Paylaş… yok.** Rol ve kilit biçimi bu dosyayı indirmeye izin vermelidir.
- **Başka uygulamada içe aktarılamıyor.** Yükleme bütünlüğünü doğrulayıp vCard 3.0 uyumlu uygulama kullanın.

## İlgili kılavuzlar

- [Mobil izinler](/account/mobile-permissions)
- [Mobil yedekleme ayarları](/files/mobile-backup-settings)
