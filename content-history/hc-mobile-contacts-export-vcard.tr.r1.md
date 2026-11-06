---
{
  "articleId": "hc-mobile-contacts-export-vcard",
  "locale": "tr",
  "revision": 1,
  "title": "Yedeklenen kişileri mobilde vCard olarak dışa aktarın",
  "summary": "Mobil kişi yedeği VCF’sini oluşturun. Tam adını ve içeriğini belirleyin. Aktarım veya geri yüklemede kullanmadan kuyruktaki bulut kopyasını doğrulayın.",
  "category": "files",
  "articleSlug": "mobile-contacts-export-vcard",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/backupContacts.ts, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts, apps/mobile/src/backup/folders.ts üzerinden yerel kaynak incelemesi yapıldı. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "mobil kişiler vCard dışa aktarma",
    "ileri mobil kişi işlemleri",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "c0bd8f413992a8771dd5f91012dee80f6c6982fb29d9afd1246b07795f2b7bc3"
}
---
Kişiler ekranı, telefon adres defterini tek vCard 3.0 dosyasına aktarır ve yükleme kuyruğuna alır. Bu ekranda ayrı **Export vCard** düğmesi veya yerel hedef seçici yoktur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" alt="Kişiler iznini, Kişileri şimdi yedekle işlemini, contacts-YYYY-MM-DD.vcf oluşumunu, kuyruk yüklemesini ve etkin alanda bulut doğrulamasını gösteren mobil vCard akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kişilere erişim verip etkin alanı doğrulayın. **Kişileri şimdi yedekle** ile tarihli VCF oluşturun. Yüklemeyi bekleyip bulut dosyasını doğrulayın. <a class="workflow-map-full" href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Üretilen ad telefonun yerel takvim tarihine göre `contacts-YYYY-MM-DD.vcf` olur. Aynı gün tekrarlamak aynı adla yeni yükleme öğesi oluşturur. Bulut sürümleme veya çakışma davranışını yükleme hizmeti yönetir.

## Adımlar

1. Etkin çalışma alanında **Ayarlar** bölümünü açıp **Kişiler** seçeneğini seçin.
2. İzin açıklaması varsa **Kişilere erişim izni ver** düğmesine dokunun. Önceden reddettiyseniz sistem Ayarlarında izin verip dönün.
3. Hedef etkin çalışma alanı olduğundan dışa aktarmadan çalışma alanının adını denetleyin.
4. **Kişileri şimdi yedekle** düğmesine dokunup **_N_ kişi yedekleniyor** mesajını not edin.
5. Kuyruğa alma bildirimini tamamlanma saymayın. VCF yüklenene kadar yükleme panelini izleyin.
6. Buluttaki **Dosyalar** bölümünde kişi yedekleme klasörünü açın. Tarihli VCF’nin varlığını ve beklenen kişi kartlarını doğrulayın.

### Veri ve zamanlama

dosya.dev adres defterini 100’lük sayfalarla okur. Ad, telefon, e-posta ve etiketlerini CRLF satır sonları ve vCard 3.0 kaçışlarıyla yazar. Geçici VCF uygulama önbelleğine yazılır. Sonra `text/vcard` MIME türüyle kuyruğa alınır.

**Son yedekleme** zamanı, aktarım bitmeden önce kuyruğa alınırken kaydedilir. Esas denetim yükleme paneli ve bulut dosyasıdır. İzin hatasında **Kişilere erişim için izin verilmedi.** görünür. Diğer hatalarda asıl hata mesajı veya **Kişiler yedeklenemedi.** kullanılır.

Bu yol çalışma alanı dosyası üretir. Files, Drive, Mail veya başka uygulamaya kopya koymak için tamamlanan VCF’yi dosya.dev’de açın. Kilit modunun izin verdiği kaydetme/paylaşma denetimlerini kullanın.

## Beklenen sonuç

Telefonun döndürdüğü kişileri içeren tarihli tek VCF, etkin alanın Contacts klasörüne kuyruğa alınır. Ancak yükleme bitip bulut kopyası başarıyla açıldığında aktarıma veya geri yüklemeye hazırdır.

## İlgili rehberler

- [Kişileri yedekleme](/files/contacts-backup)
- [Kişileri geri yükleme](/files/contacts-restore)
