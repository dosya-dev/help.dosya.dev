---
{
  "articleId": "hc-desktop-deep-link-troubleshoot",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü derin bağlantı sorununu giderin",
  "summary": "macOS, Windows ve Linux’ta dosya.dev kimlik doğrulama ve senkronizasyon klasörü bağlantılarını inceleyin. Desteklenmeyen, süresi dolmuş veya güvensiz hedefleri reddedin.",
  "category": "desktop",
  "articleSlug": "desktop-deep-link-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/desktop/src/main/deep-link.ts, apps/desktop/src/main/deep-link-path.ts, apps/desktop/src/main/index.ts, apps/desktop/build/installer.nsh ve apps/desktop/tests/e2e/deep-link-protocol.spec.ts üzerinden yerel olarak incelendi. Üretimde OAuth dönüşleri veya işletim sistemi protokol kaydı denenmedi.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "masaüstü derin bağlantı sorunu giderme",
    "masaüstü gezinme ve bildirimler",
    "dosya.dev yardımı",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "33c143526e88f88c16fab0c7462e0bd5972a78b69949bb8076dd8a5c5492ab75"
}
---
Kimlik doğrulamada belgelenmiş `dosya://auth/callback`, yerel senkronizasyon klasöründe `dosya://sync?path=…` bağlantısını kullanın. Desteklenmeyen hedefler tarayıcıya yönlendirilmez. Önce hangi bağlantının başarısız olduğunu belirleyin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" alt="Dört panel: derin bağlantıyı sınıflandırma, sistemde açmayı yeniden deneme, süresi dolan dönüşü yeniden başlatma, güvenli mutlak senkronizasyon yolunu doğrulama." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Protokolün bağlantıyı uygulamaya iletmesini, tek kullanımlık kimlik doğrulama durumundan ve sıkı senkronizasyon yolu doğrulamasından ayrı değerlendirin. <a class="workflow-map-full" href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Başlamadan önce**

- Kimlik doğrulama dönüşü belirteç içerebildiğinden tam bağlantıyı özel tutun.
- dosya.dev uygulamasının kurulu olduğunu doğrulayın. Senkronizasyon için oturum gerekir. Kimlik doğrulama dönüşü ise oturum açmanın parçasıdır.

## Adımlar

1. Bağlantıyı belgelenmiş `dosya://auth/callback?token=…&state=…` ve `dosya://sync?path=…` biçimleriyle karşılaştırın. İstemci kimlik doğrulama ve senkronizasyon hedeflerini işler. Bağlantı oluştururken veya yeniden denerken bu belgelenmiş biçimleri kullanın.
2. Hiçbir şey açılmazsa dosya.dev uygulamasını bir kez başlatıp yeniden deneyin. Paketlenmiş derlemeler şemayı kaydeder. Windows protokol istemcisi kaydını başlangıçta ayrıca onarır. macOS `open-url` kullanır, Windows/Linux URL’yi argüman olarak alır.
3. Kimlik doğrulama dönüşünde eski URL’yi yinelemek yerine oturum açmayı yeniden başlatın. Dönüş için bekleyen tek kullanımlık `state` gerekir. Eksik veya uyuşmayan durum reddedilir.
4. Geçerli dönüşten sonra istemcinin oturum açılmış genel bakışa ulaştığını doğrulayın. Oturum çerezi 30 gün için ayarlanır. Dönüş belirtecini bildirime yapıştırmayın.
5. Senkronizasyon bağlantısında `path` değerinin var olan mutlak dizini belirttiğini doğrulayın. Çözümlenen değer en fazla 1.000 karakter olmalı, kontrol karakteri, NUL veya `..` yol bölümü içermemelidir.
6. Doğrulanan bağlantıyı yeniden deneyip dosya.dev uygulamasının `/sync?localPath=…` yolunu açtığını doğrulayın. Uygulama kapalıyken gelen bağlantılar arayüzün hazır olmasını bekler. Hedef desteklenmiyorsa veya bozuksa tarayıcıya yönlendirme yapılmaz.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Geçerli kimlik doğrulama dönüşü sonrası veya desteklenen senkronizasyon klasörü bağlantısı açılmadan önce dosya.dev masaüstü genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Desteklenen özel bağlantıyı tarayıcı sekmesiyle değil, ulaşılan oturum açılmış uygulama durumuyla doğrulayın. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Geçerli kimlik doğrulama dönüşü bekleyen oturum açmayı tamamlar. Geçerli senkronizasyon bağlantısı, denetlenen yerel dizinle Senkronizasyon sayfasını açar. Katmanlı yol kodlaması reddedilmeden önce en fazla beş kez çözümlenir.

dosya.dev bir kez açıldığı hâlde sistem başka programı açıyorsa veya hiçbir şey yapmıyorsa o sisteme uygun paketlenmiş istemciyi onarın veya yeniden kurun. Uygulama içinde “tarayıcıda aç” kurtarma yolu yoktur.

## İlgili rehberler

- [Masaüstü sistem tepsisini kullanın](/desktop/desktop-system-tray)
- [Masaüstü güncellemelerini denetleyin](/desktop/desktop-check-updates)
