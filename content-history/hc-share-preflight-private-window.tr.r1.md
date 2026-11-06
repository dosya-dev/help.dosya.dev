---
{
  "articleId": "hc-share-preflight-private-window",
  "locale": "tr",
  "revision": 1,
  "title": "Paylaşım bağlantısını gizli pencerede deneyin",
  "summary": "Hesap veya izin çerezi olmadan paylaşımı deneyin. Denetimleri sunucu sırasıyla geçip göndermeden süre, kimlik, önizleme ve indirmeyi doğrulayın.",
  "category": "sharing",
  "articleSlug": "share-preflight-private-window",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde güncel kaynak davranışıyla yerelde incelendi; üretim dağıtımı doğrulanmadı. Kaynaklar: src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/verify-code.ts, apps/api/src/lib/auth.ts.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "paylaşımı gizli pencerede önceden deneme",
    "paylaşım bağlantısı gönderim süreci",
    "dosya.dev yardımı",
    "dosya paylaşımı"
  ],
  "sourceRevision": 5,
  "sourceHash": "6a6670e1b0790910d6f04a2268eec1556ee88907aaa5c2a62bf7fb8d681c178d"
}
---
Gizli pencere, dosya.dev girişiniz veya eski paylaşım çerezleri olmadan yeni alıcı oturumu oluşturur. Her erişim ayarını yaptıktan sonra tam son URL’yi deneyin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-preflight-private-window-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" alt="Dört adım: Etkin URL’yi kopyalayın; önce e-posta, sonra parola denetimini geçin. View only veya indirme işlemlerini kontrol edip temiz oturumda yineleyin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mevcut URL’yi göndermeden önce temiz tarayıcıda alıcının tam yolunu, denetim sırasını ve indirme ilkesini deneyin. <a class="workflow-map-full" href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Tam bağlantıyı oluşturma sonucundan veya **Paylaşıldı** sayfasından kopyalayın. Durumun etkin olduğunu doğrulayın. Geçersiz kılınan belirteç yeniden kullanılamaz.
2. Gizli veya özel pencere açıp tüm `/s/<token>` URL’sini yapıştırın. Oturum açmayın; herkese açık paylaşım erişimi dosya.dev hesabı gerektirmez.
3. Denetimleri sunucunun sırasıyla geçin. Kısıtlı bağlantı önce davetli e-postası ve altı haneli kodu ister. Parolalı bağlantı sonra **Unlock** gösterir. Tam kilit parola denetimi dosya üstverisini saklar.
4. Erişim sonrası üst çubuğu kontrol edin. Dosya veya dosya grubu/klasör başlığı, varsa boyut, tür, süre rozeti ve görüntülenme sayısı amaçlanan paylaşıma uymalıdır.
5. Örnek öğeleri açıp klasörlerde veya grup ızgarasında gezinin. Salt görüntüleme bağlantısı **View only** gösterir; indirme sunmaz. İndirilebilir öğelerde **Download · size** veya **Download all · size** görünür.
6. Gizli pencereyi kapatın; yeni temiz oturumda önemli denetimi tekrarlayın. Sonra denediğiniz aynı URL’yi gönderin. Parolayı ayrı kanaldan iletin.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Gizli pencere testi için son bağlantının kopyalandığı paylaşım oluşturma onayı." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Oluşturma sonrası gösterilen tam URL’yi deneyin. Yeni yinelenen bağlantının bağımsız denetimleri ve analizi vardır. <a href="/screenshots/share-created-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Tam son URL temiz tarayıcıda çalışır. Yalnızca amaçlanan içeriği açar; alıcı, parola, süre ve indirme ayarlarını uygular.

**Alıcı izni ve parola açma çerezleri 30 dakika sürer. Yeni gizli oturum bunları yeniden kullanmaz.**
**İndirme kapalı olsa da ekranda görünen her şeyin görüntüsü alınabilir.**

## İlgili kılavuzlar

- [Bağlantı oluşturun](/sharing/create-link)
- [Gönderimi denetleyin](/sharing/audit-delivery)
