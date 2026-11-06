---
{
  "articleId": "hc-webdav-correct-workspace-endpoint",
  "locale": "tr",
  "revision": 1,
  "title": "WebDAV çalışma alanı uç noktasını düzeltin",
  "summary": "Yanlış URL’yi etiketli WebDAV uç noktasıyla değiştirin. Çalışma alanı kimliğini doğrulayıp görünen adların oluşturduğu belirsizlikten kaçının.",
  "category": "integrations",
  "articleSlug": "webdav-correct-workspace-endpoint",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/integrations/webdav.tsx, apps/web/src/lib/integrations.ts, apps/api/src/lib/webdav/mount-token.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/pages/webdav/[...path].ts ve apps/web/src/lib/integrations.test.ts yerel kaynakları incelendi. Üretim bağlantısı değiştirilmedi. 2026-10-23 tarihli dar kaynak kontrolü: apps/api/src/lib/webdav/views.ts interpretPath ve apps/api/src/lib/webdav/methods/propfind.ts doğrulandı. Klasörle sınırlı bağlantı sanal All olmadan izinli klasörü doğrudan açar. Bilinen öğe testi kök türüne göre ayrıldı. İlk tam inceleme tarihi korundu; üretimde sürücü bağlanmadı.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "WebDAV çalışma alanı uç noktasını düzeltme",
    "WebDAV bağlantı güvenilirliği ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 6,
  "sourceHash": "9a7de4b63d9765a3b31752fd9ebabbe2a629d6d64449f226306570cd6627c6bc"
}
---
Tercih edilen WebDAV adresi `https://api.dosya.dev/webdav/mount/{workspace_id}/{label}/` olur. `ws_…` kimliği çalışma alanını seçer; son etiket Finder/Explorer’ın sürücüyü adlandırdığı görsel metindir. Çalışma alanını yeniden adlandırmak veya etiketi düzenlemek başka çalışma alanına yönlendirmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" alt="WebDAV Etiketli URL’yi kopyalama, çalışma alanı kimliğini eşleme, kayıtlı uç noktayı değiştirme ve doğru normal/sınırlı kökü kontrol etme haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Etiketli WebDAV URL’yi kopyalayıp kimliği eşleyin. Kayıtlı uç noktayı değiştirin ve doğru normal veya klasörle sınırlı kökü kontrol edin. <a class="workflow-map-full" href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Eski URL’lerde ilk parça çalışma alanı kimliği, tam adı veya kısa adı olabilir. Erişilebilir iki çalışma alanı aynı adlıysa tam ad belirsizleşir. dosya.dev 409 döndürüp kimlik temelli etiketli seçenekleri listeler. Etkin çalışma alanından URL kopyalamak çakışmayı önler.

## Adımlar

1. Web’de doğru çalışma alanına geçip **Entegrasyonlar → WebDAV** bölümünü açın. **Uç nokta ve kimlik bilgileri** altındaki URL’nin tamamını kopyalayın: `https://`, `/webdav/mount/`, `ws_…` kimliği, etiket ve son eğik çizgi.
2. `ws_…` bölümünü istenen çalışma alanıyla karşılaştırın. Etiket eski/özel olabilir; güvenlik sınırı saymayın, kimliği görünen adla değiştirmeyin.
3. Yazma işlemlerini bitirin, eski bağlantıyı kesip profili kopyalanan URL ile değiştirin veya yeniden oluşturun. Sahip e-postası ve anahtarı uç noktadan ayrı tutun.
4. API anahtarının WebDAV içerdiğini, çalışma alanıyla sınırlı olmadığını veya aynı çalışma alanına sabitlendiğini doğrulayın. Uyumsuz sınır **This API key is pinned to a different workspace** döndürür.
5. Kökü inceleyin. Klasörle sınırlı değilse **All**, **Documents**, **Videos**, **Images**, **Shared** ve **Deleted** görünür. Klasörle sınırlı anahtar doğrudan klasörü açar; akıllı görünüm ad alanı yoktur.
6. Normal bağlantıda **All**; sınırlı bağlantıda doğrudan açılan izinli klasörü kullanın. Bilinen öğeyi aynı çalışma alanındaki **Dosyalar** ile karşılaştırın. Doğru sürücü testi geçtikten sonra eski bağlantıyı kaldırın.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Etiketli `/webdav/mount/[workspace_id]/[name]/` bağlantı biçimini gösteren WebDAV özeti." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Etiketli `/webdav/mount/[workspace_id]/[name]/` bağlantı biçimini gösteren WebDAV özeti. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Hata metni adres sorununu daraltır. **Workspace ID is required**, geçerli bağlantı parçasından önce URL’nin bittiğini; **A labelled mount needs a name segment**, etiketin eksik olduğunu belirtir. **Unknown workspace**, kimlik/ad/kısa adın bulunamadığını; **Multiple of your workspaces are named…**, kullanılabilir kimlik temelli URL’leri gösterir. Doğru çözümlemeden sonraki 403 sözdizimi yerine üyelik, anahtar sınırı, kök klasör, rol veya koşula işaret eder.

Uç noktayı değiştirmek yalnız istemci bağlantısını oluşturur/değiştirir. Dosya taşımaz, çalışma alanı adını veya kayıtlı veriyi değiştirmez.

## Beklenen sonuç

Kayıtlı bağlantı doğru `ws_…` kimliğinin etiketli URL’sini kullanır. Eşleşen çalışma alanını veya sınırlı klasörü açıp bilinen öğeyi gösterir. Eski yanlış kök bağlantısı, bulut içeriği değişmeden kesilmiştir.

## İlgili kılavuzlar

- [WebDAV ile bağlanın](/integrations/webdav)
- [WebDAV kilit ve izin hatalarını giderin](/integrations/webdav-lock-permission-errors)
