---
{
  "articleId": "hc-webdav-diagnose-read-only",
  "locale": "tr",
  "revision": 1,
  "title": "Salt okunur WebDAV bağlantısını araştırın",
  "summary": "WebDAV API anahtarı izin kapsamı, çalışma alanı rolü, akıllı görünüm, kök klasör ve kilitleri kontrol ederek bağlantının neden salt okunur olduğunu bulun.",
  "category": "integrations",
  "articleSlug": "webdav-diagnose-read-only",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/integrations/webdav.tsx, apps/api/src/pages/webdav/[...path].ts, apps/api/src/lib/webdav/views.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/mkcol.ts, apps/api/src/lib/webdav/methods/move.ts ve apps/api/src/lib/webdav/methods/get.ts yerel kaynakları incelendi. Üretimde yazma denenmedi.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "salt okunur WebDAV tanılama",
    "WebDAV bağlantı güvenilirliği ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "dd612265dc96de3ed79fcbd4b911c1b882ab604bce8cb60989a85be75bc8da31"
}
---
Bağlantı listelerken farklı nedenlerle değişikliği reddedebilir: **Salt okunur** API anahtarı, çalışma alanı rolünün yükleme/oluşturma/yeniden adlandırma/taşıma/silme izninin yokluğu, salt okunur akıllı hedef veya dosya/üst klasör/Vault/WordPress yedek kilidi.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" alt="Reddedilen işlemi kaydetme, kapsamı yöntemle eşleme, All/sınırlı ağaç testi ve ürün kilitlerini kontrol etme WebDAV akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Reddedilen WebDAV işlemini kaydedin, kapsamı yöntemle eşleyin. All veya sınırlı ağaçta test edip ürün kilitlerini kontrol edin. <a class="workflow-map-full" href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Klasörle sınırlı olmayan bağlantıda **All** gerçek yazılabilir ağaçtır. **Documents**, **Videos**, **Images**, **Shared** ve **Deleted**, aynı dosya **All** içinden değişse bile düz salt okunur görünümdür. Sınırlı kökte ayrılmış akıllı görünüm yoktur; Documents adlı gerçek klasör normal kalır.

## Adımlar

1. Benzersiz boş klasör/küçük dosyayla zararsız tek işlem deneyin. HTTP durumu/istemci metnini kaydedin. Listeleme, indirme, yükleme, klasör oluşturma, yeniden adlandırma, taşıma veya silmeden hangisinin hata verdiğini belirtin.
2. **Profil → API anahtarları** bölümünde **İzin** alanını inceleyin. **Salt okunur** PUT, MKCOL, MOVE, DELETE veya LOCK yapamaz. **Yalnızca yükleme** yükler ama indiremez; MOVE/adlandırma ve DELETE için **Tam erişim** gerekir.
3. WebDAV, çalışma alanı/kök erişimi, IP, saat, kullanım, boyut ve eşzamanlılık koşullarını kontrol edin. Rolün WebDAV ve tam istenen dosya işlemine izin verdiğini doğrulayın.
4. Yol akıllı görünümle başlıyorsa **All** içinde gerçek klasörde tekrarlayın. **Documents** veya **Shared** okuması yazılabilirlik kanıtı değildir.
5. Hedefin ve üst klasörünün kilidine bakın. Kilitli dosya, kapalı üst klasör, kilitli yedek veya yeni içerik alamayan hedef 423 döndürür. WebDAV LOCK belirteci yerine ilgili ürün akışında açılmalıdır.
6. Nedeni düzelttikten sonra bir kez deneyip istemci ve Dosyalar’ı yenileyin. Oluşturma/yüklemenin kaydedildiğini doğrulamadan test öğesini kaldırmayın.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Bağlantı sonrası göz atma aşaması dosya açma, düzenleme ve kaydetmeyi anlatan WebDAV sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Bağlantı sonrası göz atma aşaması dosya açma, düzenleme ve kaydetmeyi anlatan WebDAV sayfası. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Tam sunucu iletileri şunlardır: **API key scope 'read' cannot upload files**, **Upload not allowed**, **Folder creation not allowed**, **API key scope must be 'full' to move/rename**, **Delete not allowed**, **This is a read-only smart view**, **This role is not permitted to use WebDAV**. 412 salt okunur erişim değil değişen durum ön koşuludur. 429 kullanım/istek sınırıdır; `Retry-After` izlenmelidir.

Geniş anahtar izin kapsamı kısıtlayıcı çalışma alanı rolü veya içerik kilidini aşamaz. Yalnız gereken işlemler için özel anahtar tercih edin.

## Beklenen sonuç

Reddeden anahtar, rol, yol, koşul veya kilit belirlenir. İzinli düzeltmeden sonra **All** veya sınırlı ağaçta geçici yazma başarılı olur ve Dosyalar’da görünür. Aksi halde bağlantı bilerek salt okunur kalır.

## İlgili kılavuzlar

- [WebDAV ile bağlanın](/integrations/webdav)
- [WebDAV kilit ve izin hatalarını giderin](/integrations/webdav-lock-permission-errors)
