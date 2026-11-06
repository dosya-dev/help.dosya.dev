---
{
  "articleId": "hc-mobile-contacts-account-scope",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde tek hesaptaki kişileri yedekleyin",
  "summary": "dosya.dev’in mobilde hangi kişileri yedeklediğini ve neden hesap seçici olmadığını öğrenin. VCF’ye güvenmeden dışa aktarılan sayıyı doğrulayın.",
  "category": "files",
  "articleSlug": "mobile-contacts-account-scope",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/backupContacts.ts üzerinden yerel kaynak incelemesi yapıldı. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "mobil kişiler hesap kapsamı",
    "ileri mobil kişi işlemleri",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "8ad6494159c4558112e4850d98bf12cbfdab981a6353ef3c662c79b5050a5069"
}
---
dosya.dev Device, Google, iCloud veya başka kaynak hesap seçicisi sunmaz. **Kişileri şimdi yedekle**, verilen izinle sistemin Kişiler API’sinin dosya.dev’e döndürdüğü tüm kişileri okur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" alt="Kişiler iznini, hesap seçici olmadığını, Kişileri şimdi yedekle işlemini, bildirilen kişi sayısını ve etkin çalışma alanı hedefini gösteren kapsam akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kişilere erişim verip etkin alanı doğrulayın. Kaynak hesap seçicisi olmadığını dikkate alın. Döndürülen tüm kişileri yedekleyip sayıyı doğrulayın. <a class="workflow-map-full" href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Telefonun Kişiler uygulaması birden çok hesabı birleştiriyorsa VCF tümünden kayıt içerebilir. dosya.dev’in normalleştirilmiş kişi modelinde hesap etiketi veya kimliği bulunmaz.

## Adımlar

1. **Ayarlar** bölümünü açıp **Kişiler** seçeneğini seçin. **Kişilere erişim izni ver** düğmesine dokunmadan izin açıklamasını okuyun.
2. Erişim reddedildiyse telefonun sistem Ayarlarında Kişiler izni verip dosya.dev’e dönün.
3. Yedeklemeden önce çalışma alanını değiştirin. Ekran, etkin alana tek VCF yazar.
4. Bu ekranda kaynak hesap filtresi olmadığından telefonun görünen kişi kaynaklarını dosya.dev dışında inceleyin.
5. **Kişileri şimdi yedekle** düğmesine bir kez dokunup **_N_ kişi yedekleniyor** mesajını bekleyin.
6. Yedeğin kapsamının sınırlı olduğunu varsaymadan önce etkin alanın kişi yedekleme klasöründeki yeni `contacts-YYYY-MM-DD.vcf` dosyasını doğrulayın.

### Tam olarak neler dışa aktarılır?

dosya.dev, sistem başka kişi kalmadığını söyleyene kadar 100’lük sayfalar ister. Her kişide görünen ad, varsa ad/soyad, boş olmayan telefonlar ve e-postalar tutulur. Eksik telefon/e-posta etiketi `other`, kullanılabilir adı olmayan kişi **Unnamed** olur.

Dosya vCard 3.0’dır. Bu yedekleme yolu, asıl hesap üyeliği dâhil normalleştirilmiş küme dışındaki alanları üretmez. Başarı sayısı okunan kişi sayısıdır. Tek hesaptan geldiklerini kanıtlamaz.

### Yalnızca tek hesap yedeklenmeli ise

dosya.dev’i başlatmadan telefonun hesap görünürlüğü veya dışa aktarma araçlarıyla istediğiniz kaynak kümesini oluşturun. Sonra VCF’yi doğrulayın. dosya.dev tek adres defteri hesabını seçemez veya hatırlayamaz. Telefonun senkronizasyon davranışını anlamadan sırf yedeği değiştirmek için kişi hesaplarını kapatmayın veya silmeyin.

## Beklenen sonuç

Etkin çalışma alanına tarihli tek VCF kuyruğa alınır. Bildirim kaç sistem kişisinin dâhil edildiğini söyler. Sonuç tüm görünen kişilerin yedeğidir. Tek Google, iCloud, Exchange veya cihaz hesabıyla sınırlı değildir.

## İlgili rehberler

- [Kişileri yedekleme](/files/contacts-backup)
- [Kişileri geri yükleme](/files/contacts-restore)
