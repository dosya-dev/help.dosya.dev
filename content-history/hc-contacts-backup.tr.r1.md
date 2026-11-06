---
{
  "articleId": "hc-contacts-backup",
  "locale": "tr",
  "revision": 1,
  "title": "Telefonunuzdaki kişileri yedekleyin",
  "summary": "Okunabilir tüm kişileri tarihli vCard dosyasına aktarın, yükleme kuyruğunu izleyin ve ilk sayıma güvenmek yerine buluttaki dosyayı doğrulayın.",
  "category": "files",
  "articleSlug": "contacts-backup",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/backupContacts.ts, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts ve apps/mobile/src/backup/folders.ts üzerinden 2026-10-14 tarihinde yerel olarak doğrulandı; canlı yükleme başlatılmadı.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "kişi yedekleme",
    "mobil kişi yedeği",
    "dosya.dev yardımı",
    "dosya aktarımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "dd63a614a6c971224154459beb02c19e81acf191213404b53ad967847941aafd"
}
---
Mobil kişi yedekleme, okunabilir adres defterinin tamamından bulutta tek vCard oluşturur. Bu, elle alınan anlık görüntüdür; sürekli senkronizasyon değildir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-backup-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-backup-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" alt="İzin, sayfalı okuma, vCard oluşturma, kuyruğa alma ve bulutta doğrulama adımlarıyla telefon kişilerini yedekleme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Adres defterinin okunup tek tarihli vCard oluşturulmasını izleyin; kuyruğa alınma ile buluta kaydın tamamlanmasını ayırt edin. <a class="workflow-map-full" href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-backup-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Yedeklemeden önce

Önce çalışma alanını seçin. Rolünüz eksik klasörleri oluşturabilmeli ve dosya yükleyebilmelidir. Hedef **Mobile Backup** → cihaz adı → **Contacts** yoludur. dosya.dev, adı birebir aynı klasörleri yeniden kullanır.

Her sayfada 100 kişi okunur; adlar, boş olmayan telefon numaraları ve e-posta adresleri alınır. Çıktı text/vcard MIME türünde vCard 3.0 biçimindedir; fotoğraflar ve diğer alanlar dahil edilmez.

## Adımlar

1. Tek tek kişi seçilemediği için adres defterini gözden geçirin.
2. **Ayarlar** → **Kişiler** yolunu açıp erişim izni verin.
3. **Kişileri şimdi yedekle** düğmesine bir kez dokunun. Etiketi **Yedekleniyor…** olur.
4. **N kişi yedekleniyor** mesajını kontrol edin. Yerel tarihle contacts-YYYY-MM-DD.vcf adı kullanılır.
5. Yükleme kuyruğunu izleyin. **Son yedekleme**, sunucuda başarı sağlanmadan, kuyruğa almanın hemen ardından kaydedilir.
6. Cihazın Contacts klasöründe dosyayı doğrulayın. Aynı gün ikinci yedek aynı adı kullanır; mevcut, görünür ve kilitsiz dosyanın yeni sürümü oluşabilir.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Kişileri okuyup bulut vCard dosyasını kuyruğa alan kurulu dosya.dev mobil uygulamasını gösteren kartlar." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Telefon uygulaması kişileri okur; dışa aktarmanın buluta ulaştığını Dosyalar ve yükleme durumu gösterir. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Etkin çalışma alanının kuyruğuna bir vCard alınır; yükleme tamamlanınca cihaza ait klasörde görünür. Kaynak adres defteri değişmez.

Dışa aktarım okunabilir kişisel veriler içerir. Çöp kutusu, baytları çalışma alanı kurallarınca kalıcı silmeye kadar tutar.

## Sorun giderme

- **İşlemler devre dışı.** İşletim sisteminde Kişiler erişimine izin verin.
- **Klasör oluşturulamıyor.** Rolü ve Mobile Backup klasörünün görünürlüğünü kontrol edin.
- **Yükleme hataları.** Bildirilen ilke, kota, kilit, çakışma veya ağ sorununu giderin.
- **Dosya yokken son yedekleme zamanı değişti.** Bu zaman yalnızca kuyruğa almayı gösterir; kuyruk durumunu ve dosya geçmişini inceleyin.

## İlgili kılavuzlar

- [Mobil izinler](/account/mobile-permissions)
- [Mobil yedekleme ayarları](/files/mobile-backup-settings)
