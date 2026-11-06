---
{
  "articleId": "hc-contacts-permission-troubleshoot",
  "locale": "tr",
  "revision": 1,
  "title": "Mobil kişi izni sorunlarını giderin",
  "summary": "dosya.dev için Kişiler erişimini geri açın, izin isteğinin ne zaman göründüğünü öğrenin ve adres defterini beklenmedik biçimde açmadan yedekleme veya geri yüklemeyi etkinleştirin.",
  "category": "files",
  "articleSlug": "contacts-permission-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/mobile/app/contacts.tsx, apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/contacts/contactsSource.ts, restoreContacts.ts ve testleri üzerinden 2026-10-14 tarihinde yerel olarak doğrulandı; canlı cihaz izin istekleri denenmedi.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "kişi izni sorun giderme",
    "mobil kişi yedeği",
    "dosya.dev yardımı",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "5fde51e8320955319727c5ed9d93b06e55ae2bce3b4b9c7970da6a081b0def15"
}
---
dosya.dev, mobil **Kişiler** ekranında veya açılmış vCard dosyasını telefona geri yüklerken adres defteri erişimi isteyebilir. Telefon izni ile çalışma alanının bulut kuralları ayrı kontrol edilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" alt="dosya.dev açıklamasından cihaz Ayarlarına ve etkin yedekleme denetimlerine uzanan Kişiler izni kurtarma akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>İzin durumunu dosya.dev uygulamasından işletim sistemi kararına kadar izleyin; geri dönüp iki kişi işleminin de etkin olduğunu doğrulayın. <a class="workflow-map-full" href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## İznin işleyişi

Erişim verilmeden önce **Kişiler** ekranı, adres defterinin çalışma alanında tek .vcf dosyasına dönüştüğünü açıklar ve **Erişim için İzin Ver’e dokunmanız gerekir.** bilgisini gösterir. Ekranı açmak izin istemeden durumu kontrol eder. Kişiler izni verilene ve etkin çalışma alanı seçilene kadar **Kişileri şimdi yedekle** ve **En yeni yedekten geri yükle** devre dışı kalır.

**Kişiler** ekranında iki işlem de etkinleşmeden izin penceresini açabilen tek denetim **Kişilere erişim izni ver** düğmesidir. Etiketi **İzin isteniyor…** olur; aynı anda ikinci dokunuş yok sayılır. İzin reddedilince düğme kaybolur ve şu açıklama görünür: **Kişilere erişim izni verilmedi. Cihazınızın Ayarlar bölümünden izin verip buraya dönebilirsiniz.**

Bu ekranın dışında ikinci izin yolu vardır: **Dosyalar** içinde `.vcf` dosyasını açın, işlemlerini açıp **Telefona geri yükle** seçin. Geri yükleme, kayıt eklemeden önce Kişiler iznini ister. Reddedilirse **Kişilere erişim için izin verilmedi.** bildirimi görünür ve kişi eklenmez.

## Adımlar

1. Mobil uygulamada **Ayarlar** → **Kişiler** yolunu açın.
2. **Kişilere erişim izni ver** düğmesine bir kez dokunup işletim sistemi isteğini onaylayın.
3. Daha önce reddettiyseniz cihaz Ayarlarında dosya.dev için Kişiler erişimini açın.
4. dosya.dev uygulamasına dönün. Ekran yeniden odağa geldiğinde izin kontrol edilir.
5. Etkin çalışma alanını doğrulayıp yedekleme veya geri yüklemeyi başlatın. **Kişiler** ekranındaki iki işlem için de etkin çalışma alanı ve Kişiler izni gerekir; alt düzeydeki ret **Kişilere erişim için izin verilmedi.** mesajıyla bildirilir.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Kişiler izninin kurulu telefon uygulamasına ait olduğunu gösteren dosya.dev mobil uygulama kartları." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Kişilere erişimi, tarayıcıdaki yardım sitesi değil, kurulu uygulama ve telefonun gizlilik ayarları yönetir. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

İşletim sistemi erişim verildiğini bildirdiğinde izin açıklaması kaybolur. Etkin çalışma alanıyla **Kişiler** ekranındaki iki işlem de açılır. Rol, kilit, klasör, kota ve ağ kontrolleri bulut işlemini yine reddedebilir.

İzni daha sonra kaldırmak yeni okumaları ve geri yüklemeleri engeller. Buluttaki mevcut vCard dosyaları, telefona eklenen kişiler veya Dosyalar üzerinden paylaşılan kopyalar silinmez.

## Sorun giderme

- **İzin penceresi yeniden görünmüyor.** Cihaz Ayarlarından erişimi açıp Kişiler ekranına dönün.
- **Düğmeler devre dışı kalıyor.** Etkin çalışma alanı seçin; ekranı kapatıp açarak ekran açıldığında yapılan izin kontrolünün tamamlanmasını bekleyin.
- **Yedekleme hâlâ yapılamıyor.** Klasör oluşturmayı, yükleme erişimini ve depolama alanını kontrol edin.
- **En yeni yedek geri yüklenemiyor.** Erişilebilirliği ve indirme iznini doğrulayın.

## İlgili kılavuzlar

- [Mobil izinler](/account/mobile-permissions)
- [Mobil yedekleme ayarları](/files/mobile-backup-settings)
