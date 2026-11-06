---
{
  "articleId": "hc-contacts-source",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev ile hangi telefon kişilerinin yedeklendiğini kontrol edin",
  "summary": "Mobil kişi yedeklemesinin kapsamını öğrenin, dışa aktarmadan önce adres defterini gözden geçirin ve etkin çalışma alanında doğrulanmış vCard kopyası oluşturun.",
  "category": "files",
  "articleSlug": "contacts-source",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Kişiler ekranı, cihaz izin akışı, sayfalı adres defteri okuma, vCard dışa aktarma, çalışma alanı klasör yolu ve geri yükleme davranışı 2026-10-14 tarihinde güncel yerel ürün kodundan doğrulandı.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "kişi hesabı yedeği seçimi",
    "telefon kişilerini buluta yedekleme",
    "vCard yedeği",
    "mobil kişi yedeği",
    "dosya.dev kişileri"
  ],
  "sourceRevision": 2,
  "sourceHash": "2dc5141d58d3960f6449c5808b6d1514b9cc1336e3b22cc936256106cd519a6a"
}
---
dosya.dev, telefonun sistem adres defteri izniyle uygulamaya açtığı kişileri yedekler. Güncel mobil uygulamada Google, iCloud, Exchange, SIM veya yalnızca cihazdaki kişi kaynakları için hesap seçici yoktur. **Kişileri şimdi yedekle** düğmesine dokunduğunuzda uygulamanın erişebildiği tüm kişiler okunup tek `.vcf` dosyasına yazılır.

<figure class="help-screenshot"><a href="/screenshots/mobile-contacts-backup-map-2026-10-14.webp"><img src="/screenshots/mobile-contacts-backup-map-2026-10-14.webp" alt="Kişilere erişim izni verme ve vCard yedeği oluşturma arayüz haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Arayüz haritası: çalışma alanını doğrulayın, kişilere erişime izin verin, yedeklemeyi başlatıp tarihli vCard dosyasını doğrulayın. <a href="/screenshots/mobile-contacts-backup-map-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

### Yedeklemeden önce kaynağı inceleyin

1. Telefonun Kişiler uygulamasını açıp cihazdaki kişileri gözden geçirin.
2. Kişiler uygulamanız hesap veya listeye göre filtreleyebiliyorsa hangi hesapların kayıt sağladığını bu görünümden inceleyin. Kişiler uygulamasındaki filtre, diğer uygulamaların okuyabildiği kişileri mutlaka değiştirmez.
3. Yedeğe girmesini istemediğiniz yinelenen kişileri önceden adres defterinde birleştirin veya kaldırın.
4. dosya.dev içinde etkin çalışma alanını doğrulayın. Kişi yedekleri bu alanda **Mobile Backup / [cihaz adı] / Contacts** yoluna yazılır.
5. dosya.dev içinde **Ayarlar → Kişiler** yolunu açın.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="iPhone ve Android için dosya.dev mobil indirme seçenekleri." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Kişi yedeklemek için yayımlanmış güncel mobil uygulamayı kullanın. Kişiler akışı, cihazın adres defteri iznini gerektirdiği için telefonda çalışır. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar: erişime izin verip vCard yedeği oluşturun

1. **Kişiler** ekranındaki izin açıklamasını okuyun.
2. **Kişilere erişim izni ver** düğmesine dokunup işletim sistemi isteğini onaylayın. dosya.dev, sistem penceresinden önce erişim nedenini görebilmeniz için izni bu ekranda ister.
3. **Kişileri şimdi yedekle** düğmesine dokunun.
4. Kuyruğa alınan kişi sayısını ve `contacts-2026-10-14.vcf` gibi oluşturulan dosya adını gösteren onayı bekleyin.
5. Kişiler ekranında **Son yedekleme** bilgisini kontrol edin; ardından etkin çalışma alanındaki Contacts klasöründe yeni dosyanın oluştuğunu doğrulayın.

vCard, kişi adlarıyla mevcut telefon numaralarını ve e-posta adreslerini içerir. Fotoğraflar ve hesap sağlayıcısının üstverisi dışa aktarılmaz. dosya.dev, adres defterini sayfalar halinde okur; büyük bir kişi listesi de tek dosyaya aktarılır.

## Yalnızca bir hesabı yedekleyin

dosya.dev içinde kaynak seçici yoktur; telefonun Kişiler uygulamasında filtreli liste seçmenin dışa aktarmayı sınırladığını varsaymayın. Yalnızca tek sağlayıcının yedeği gerekiyorsa o hesabı sağlayıcıdan veya telefonun kişi yönetim araçlarından ayrı `.vcf` olarak dışa aktarın ve dosyayı dosya.dev içine yükleyin. Böylece cihazdan geçici olarak kişi silmeden istediğiniz kapsamı korursunuz.

## Sorun giderme

### Kişilere erişim yoksa

Erişim reddedildiyse dosya.dev ekranı cihaz ayarlarından izin vermenizi söyler. İşletim sisteminde dosya.dev uygulama ayarlarını açıp Kişiler erişimine izin verin, dosya.dev uygulamasına dönüp **Kişiler** ekranını yeniden açın. Ekran her odağa geldiğinde izin yeniden kontrol edilir.

**En yeni yedekten geri yükle** işleminden önce geri yüklemenin mevcut kişilerle birleştirme yapmadan telefona kayıt eklediğini unutmayın. Aynı yedeği iki kez geri yüklemek yinelenen kişiler oluşturabilir; önce en yeni `.vcf` dosyasını inceleyin.

## Beklenen sonuç

Kişiler ekranında yakın tarihli **Son yedekleme** bilgisi görünür; etkin çalışma alanında **Mobile Backup / [cihaz adı] / Contacts** yolunda tarihli tek vCard bulunur.

## Sınırlar ve önemli ayrıntılar

dosya.dev, işletim sisteminin erişime açtığı tüm kişileri dışa aktarır; hesap seçici yoktur. Geri yükleme birleştirmeden kayıt eklediği için yinelenen kişiler oluşabilir.

## İlgili kılavuzlar

- [Mobil izinleri yönetin](/account/mobile-permissions)
- [Mobil yedekleme ayarlarını seçin](/files/mobile-backup-settings)
