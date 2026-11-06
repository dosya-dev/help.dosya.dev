---
{
  "articleId": "hc-webdav-remount-safely",
  "locale": "tr",
  "revision": 1,
  "title": "WebDAV bağlantısını güvenle kesip yeniden kurun",
  "summary": "WebDAV yazma işlemlerini bitirin, sürücüyü istemci veya sistemden ayırın. Yinelenen bağlantı veya veri kaybı olmadan yeniden bağlanın.",
  "category": "integrations",
  "articleSlug": "webdav-remount-safely",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/integrations/webdav.tsx, apps/web/src/lib/integrations.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/listing-cache.ts ve apps/api/src/pages/webdav/[...path].ts yerel kaynakları incelendi. Üretimde işletim sistemi sürücüsü ayrılmadı.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "WebDAV güvenli yeniden bağlama",
    "WebDAV bağlantı güvenilirliği ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "9fa84c2cd7d1e3a4759cc401794e1d025839795cc2b90cba433606dc59d1802f"
}
---
İstemci hâlâ PUT baytları gönderirken sürücüyü ayırmak, yazmanın kaydedilip kaydedilmediğini yerel uygulama için belirsiz bırakabilir. dosya.dev son dosya/sürümü kaydetmeden Content-Length, isteğe bağlı sağlama toplamı, kota, ilke, kilit ve ön koşulları doğrular. Önce tamamlanan yanıtı bekleyip hedefi doğrulayın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-remount-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" alt="Senkronizasyonu duraklatma, bağlı dosyaları kapatma, yazmaları doğrulama, normal ayırma ve doğru çalışma alanına bir kez bağlanma haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Senkronizasyonu duraklatın, bağlı dosyaları kapatın, yazmaları doğrulayın. Normal ayırıp doğru çalışma alanına bir kez bağlanın. <a class="workflow-map-full" href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Yeniden bağlamak içeriği değil istemci bağlantısını değiştirir. Liste durumunu temizler veya uç noktayı değiştirir; geçersiz kılınmış anahtar, rol reddi, yanlış çalışma alanı sınırı, kilit veya başarısız yüklemeyi onaramaz.

## Adımlar

1. Senkronizasyonu duraklatıp sürücüye yeni iş eklemeyin. Ayrılırken arka planda kaydedilmesin diye doğrudan açılan belgeleri kapatın.
2. Yükleme/indirmeler etkin, bekleyen, yeniden denenen veya çakışmalı durumdan çıkana kadar bekleyin. Devam etmeden **Dosyalar** bölümünde son yazma işlemlerini tam çalışma alanı, klasör, ad ve boyutla doğrulayın.
3. Parola olarak kullanılan API anahtarını notlara kopyalamadan etiketli uç nokta ve e-postayı kaydedin. `ws_…` kimliğinin doğru çalışma alanı olduğunu doğrulayın.
4. WebDAV istemcisinin veya işletim sisteminin normal **Disconnect**, **Eject** veya **Unmount** işlemini kullanın. İstemcinin kurtarma akışı bağlantının kapandığını söylemedikçe zorla kapatmayın.
5. Eski sürücünün artık görünmediğini ve hiçbir işlemin etkin aktarım bildirmediğini doğrulayın. Meşgulse zorla ayırmak yerine açık dosya/işlemi bulun.
6. Doğru adres ve güncel anahtarla bir kez bağlanın. **All** veya sınırlı kökte bilinen dosyayı ve son yazılanı kontrol edin. Doğru bağlantı kararlı olunca yinelenen kayıtları kaldırın.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Ağ sürücüsü başlığı, etiketli adres ve yeniden bağlandıktan sonraki göz atma aşamasıyla WebDAV özeti." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Ağ sürücüsü başlığı, etiketli adres ve yeniden bağlandıktan sonraki göz atma aşamasıyla WebDAV özeti. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

401 gelirse eski Basic erişim bilgilerini temizleyin/değiştirin. 403 anahtar, koşul, çalışma alanı, üyelik, rol veya akıllı görünüm kısıtıdır. 423 kilitli içeriktir; eski klasör bir yenileme ve en fazla 60 saniyelik sunucu önbelleği süresi gerektirebilir.

Sonuç belirsizse tekrar yüklemeden sürüm ve bayt boyutunu inceleyin. Mevcut ada PUT tekrarı yeni güncel sürüm oluşturabilir; sunucu durumu bilinmeden yerel asıldan vazgeçmeyin.

## Beklenen sonuç

İlk sürücü açık dosya tanıtıcısı kalmadan ayrılır; tek doğrulanmış bağlantı doğru çalışma alanına döner. Bilinen dosya ve tamamlanan son yazma beklenen yoldadır. Kaydedildi mi diye tahmin etmek için işlem tekrarlanmaz.

## İlgili kılavuzlar

- [WebDAV ile bağlanın](/integrations/webdav)
- [WebDAV kilit ve izin hatalarını giderin](/integrations/webdav-lock-permission-errors)
