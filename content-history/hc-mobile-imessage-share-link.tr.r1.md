---
{
  "articleId": "hc-mobile-imessage-share-link",
  "locale": "tr",
  "revision": 1,
  "title": "Mesajlar uygulamasından dosya.dev bağlantısı gönderin",
  "summary": "iPhone Mesajlar çekmecesindeki dosya.dev uygulamasıyla bir çalışma alanı dosyası seçin ve sona erme süresi ile isteğe bağlı parolası olan bir paylaşım bağlantısını sohbete ekleyin.",
  "category": "sharing",
  "articleSlug": "mobile-imessage-share-link",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18 tarihinde apps/mobile/targets/imessage/{MessagesViewController,MessagesRootView,ShareLinkService,expo-target.config}.swift/js, apps/mobile/targets/_ui/{BrowserView,BrowserModel}.swift, apps/mobile/targets/_core/{APIClient,AppLock}.swift, apps/mobile/app.config.ts ve apps/api/src/lib/share/create.ts kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Fiziksel bir iPhone’da sınanmadı: Mesajlar uygulamaları düğmesinin adı ve yeri iOS’tan gelir ve iOS sürümüne göre değişir. Alıcılara gösterilen paylaşım sayfası önizlemesi kontrol edilmedi.",
  "related": [
    "hc-mobile-share",
    "hc-revoke-link",
    "hc-link-expiry",
    "hc-password-link",
    "hc-mobile-biometric-lock"
  ],
  "keywords": [
    "dosya.dev iMessage",
    "Mesajlar’da dosya.dev bağlantısı gönderme",
    "iMessage uygulaması dosya.dev",
    "iPhone Mesajlar’da dosya bağlantısı paylaşma",
    "dosya.dev Mesajlar çekmecesi",
    "Mesajlar’da dosya.dev kilidini açma",
    "iMessage bağlantı süresi ve parolası"
  ],
  "sourceRevision": 1,
  "sourceHash": "e6bba68d4e837a480d30a1824648ae37dde0334ff19874de81339f26e2cfbbe4"
}
---
iPhone için dosya.dev uygulaması, Mesajlar için küçük bir uygulama içerir. Bu uygulamayla bir sohbetin içinde çalışma alanlarınıza göz atabilir, bir dosyaya dokunabilir ve o dosyanın paylaşım bağlantısının mesaj alanına yazılmasını sağlayabilirsiniz. Dosyanın kendisi eklenmez: alıcılar bir bağlantı alır. Bu yüzden iMessage’da, SMS’te ve başka telefon kullanan kişilerde aynı şekilde çalışır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" alt="Dört panel: Mesajlar uygulama çekmecesinden dosya.dev’i açma, bir dosya seçme, bağlantı seçeneklerini ayarlama ve bağlantıyı gönderme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bir dosyaya dokunmak yeni bir paylaşım bağlantısı oluşturur ve onu gönderilmeye hazır hâlde mesajınıza yerleştirir. <a class="workflow-map-full" href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

Aynı iPhone’da dosya.dev uygulamasında oturum açın. Mesajlar uygulaması bu oturumu kullanır. Oturumunuz kapalıysa “Burada kullanmak için dosya.dev’de oturum açın.” mesajını ve **dosya.dev’i aç** düğmesini gösterir.

Çalışma alanı rolünüzün paylaşım bağlantısı oluşturma izni olmalıdır. Bir yöneticinin bağlantılar için belirlediği kurallar da geçerli olmaya devam eder. Vault çalışma alanları ve klasör kilidi altındaki klasörler listelenmez.

## Dosyanızı bulun

Birden fazla çalışma alanına üyeyseniz üstteki çalışma alanı adı bir menüdür. Bir çalışma alanının en üst düzeyinde en yeni dosyalarıyla **En yeniler** bölümünü, ardından klasörleri ve **Bu klasörde** bölümünü görürsünüz. **Ara** alanını görmek için çekmeceyi tam yükseklikteki görünüme kadar yukarı sürükleyin. Mesajlar, en son gönderdiğiniz çalışma alanını hatırlar.

## Bağlantı ayarları

Listenin altındaki çubuk, bir sonraki bağlantının ne kullanacağını gösterir, örneğin “Sona erme · Varsayılan”. **Bağlantı ayarları** bölümünü açmak için **Seçenekler** öğesine dokunun:

- **Sona erme:** **Varsayılan** (çalışma alanının kendi ayarı), **24 saat**, **7 gün**, **30 gün**, **90 gün** veya **Süresiz**. Ücretsiz plandaki bağlantılar, ne seçerseniz seçin en fazla 7 gün geçerlidir.
- **Parola (isteğe bağlı):** en az 8 karakter. Yalnızca bir sonraki bağlantıya uygulanır ve sonra temizlenir. Sona erme seçiminiz ise korunur.

Gönderdikten sonra çubuk, bağlantının gerçekte aldığı sona erme tarihini gösterir.

## Adımlar

1. Mesajlar’da bir sohbet açın ve mesaj alanının yanındaki uygulamalar düğmesine dokunun.
2. Uygulamalar listesinden **dosya** seçin.
3. Üstteki menüden çalışma alanını seçin, ardından dosyanızın bulunduğu klasörü açın.
4. Farklı bir sona erme süresi veya parola istiyorsanız **Seçenekler** öğesine, ardından **Tamam** öğesine dokunun.
5. Dosyaya dokunun. Bağlantı oluşturulurken satırında bir yükleme göstergesi döner, ardından bağlantı mesaj alanında görünür.
6. Mesajlar’da Gönder’e basın ve çubuğun beklediğiniz sona erme süresini gösterdiğini kontrol edin.

Her dokunuş ayrı bir bağlantı oluşturur. Bir bağlantıyı daha sonra durdurmak için onu diğer paylaşım bağlantıları gibi geçersiz kılın.

## Uygulama kilidi açıkken

dosya.dev’de **Uygulama kilidi** ayarlıysa ve uygulama kilitliyse Mesajlar çekmecesi çalışma alanlarınız ve klasör adlarınız yerine bir kilit ve **dosya.dev'in kilidini aç** gösterir. **dosya.dev’i aç** öğesine dokunun, kilidi açın ve sohbete dönün. Kilit kapalıyken bağlantı oluşturulmaz.

## Beklenen sonuç

Mesaj alanında bir dosya.dev bağlantısı bulunur. Gönder’e bastığınızda kişi bağlantıyı alır ve listenin altındaki çubuk bağlantının gerçek sona erme tarihini gösterir.

## İlgili rehberler

- [Telefondan bir dosya.dev dosyası paylaşın](/sharing/mobile-share)
- [Paylaşım bağlantısını geçersiz kılın](/sharing/revoke-link)
- [Bağlantı süresini ayarlayıp gerçek son tarihi kontrol edin](/sharing/link-expiry)
- [Dosya paylaşım bağlantısını parolayla koruyun](/sharing/password-link)
- [Mobil uygulamada PIN'i ve biyometrik kilit açmayı ayarlayın](/account/mobile-biometric-lock)
