---
{
  "articleId": "hc-remote-download-address-not-allowed",
  "locale": "tr",
  "revision": 2,
  "title": "Uzaktan indirmede “Bu adrese izin verilmiyor” hatasını anlayın",
  "summary": "Engellenen yerel, özel, HTTPS dışı veya yönlenen adresi genel HTTPS dosya URL adresiyle değiştirin. Yeni işin dosya.dev tarafından kabul edildiğini doğrulayın.",
  "category": "integrations",
  "articleSlug": "remote-download-address-not-allowed",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "“Uzaktan indirmede Bu adrese izin verilmiyor hatasını anlayın” için yayımlanan uygulama 2026-10-14 tarihinde yerel olarak incelendi: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/lib/ssrf-guard.ts`, `apps/api/src/lib/remote-download/probe.ts`, `apps/api/src/pages/api/remote-downloads/index.ts`. Üretim yüzeyi hâlâ `apps/web/src/router.tsx` ve ilgili API işleyicileri üzerinden yönlenir. Yayımlanmamış davranış anlatılmaz. 2026-12-18 tarihinde apps/api/src/lib/remote-download/daily-cap.ts içindeki plana bağlı uzaktan indirme sınırları için güncellendi.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "uzaktan indirme adres engeli",
    "Uzaktan indirme hata ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 6,
  "sourceHash": "6353497320193fd96ba56c6f91a1b8885fc28249782a2796204ab307bf00a845"
}
---
dosya.dev sunucu tarafı indirmede yalnızca genel HTTPS kaynaklarını kabul eder. Adres denetimi güvensiz girdiyi iş satırı oluşmadan reddeder. Bu hata tablodaki hatalı öğede değil, **İndirme başlatılamadı** mesajında **This address isn’t allowed** olarak görünür.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" alt="Adres engeli akışı: reddedilen URL, yönlendirme, şema, sunucu, port ve son adresi inceleyin. Yerel/özel hedefleri çıkarıp 443 portunda genel HTTPS isteyin. Genel dosya URL ile Dosyayı getir seçin, mesajı bekleyin. İndirme başlatıldı ve yeni Queued satırını doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita uzaktan indirme adres engelini izler: “Reddedilen URL, yönlendirme, şema, sunucu, port ve son adresi inceleyin.” Ardından “Yerel/özel hedefleri çıkarıp 443 portunda genel HTTPS isteyin.” ve “Genel dosya URL ile Dosyayı getir seçin, mesajı bekleyin.” Son adım “İndirme başlatıldı ve yeni Queued satırını doğrulayın.” <a class="workflow-map-full" href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

Amaçlanan alanda **Entegrasyonlar → Uzaktan indirme** açın. Çalışma alanına üye olmalı ve rolünüz dosya eklemeye izin vermelidir. Sahibinin dosya.dev sunucusuna indirme izni verdiği kaynak URL adresini alın.

Denetim HTTPS dışı şemaları, `443` dışı açık portları, `localhost`, `.local` veya `.internal` sunucularını reddeder. IPv4 için geri döngü, özel, bağlantı yerel, operatör NAT, dosya.dev sunucusunun kendisi ve `224.0.0.0/3` çok noktaya yayın/ayrılmış aralığı engellenir. IPv6 için `::`, `::1`, `fc00::/7`, `fe80::/10` ile iç IPv4 adresi engellenen IPv4 eşlemeli veya uyumlu biçimler engellenir. DNS yanıtları da kontrol edilir. Her yönlendirme yeniden denetlenir. Beş yönlendirmeye izin verilir.

## Adımlar

1. Reddedilen adresi özel nota kopyalayın. İç belirteçleri açığa çıkarmadan şema, sunucu adı, varsa port ve yönlendirme hedefini bulun.
2. `http://` yerine sağlayıcının verdiği gerçek `https://` indirme URL adresini kullanın. HTTPS uç noktası hâlâ engelli adrese çözülüyorsa yalnızca metni değiştirmek yetmez.
3. 443 dışı portu kaldırın. Yerel makine adı, yönlendirici adresi, özel bulut uç noktası veya iç ağa yönlenen URL kullanmayın.
4. Yeni adresi özel tarayıcı penceresinde deneyin. VPN, yerel DNS, çerez veya etkileşimli oturum olmadan genel dosya yanıtı vermelidir.
5. Yeni adresi Uzaktan indirme alanına yapıştırın. Amaçlanan hedef seçili kalsın. **Dosyayı getir** bir kez seçin.
6. **İndirme başlatıldı** mesajı ve yeni **Queued** satırı oluşsun. Aynı ret dönerse asıl URL adresini tekrar göndermek yerine her yönlendirmeyi inceleyin.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="“Uzaktan indirmede adres engelini anlayın” referansı: dosya.dev Uzaktan indirme genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Uzaktan indirmede adres engelini anlayın” referansı: dosya.dev Uzaktan indirme genel bakış sayfası. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

dosya.dev genel HTTPS kaynağını kabul edip kuyrukta iş oluşturur. Aktarım dosya.dev sunucularında çalıştığı için başarı mesajından sonra tarayıcı kapanabilir.

DNS sorgu hatası **Couldn’t reach that URL** olarak bildirilir. Özel hedefe yönlenen genel URL yine güvensiz adres diye reddedilir. İş eklenmediği için engellenen deneme ne bir etkin iş yuvası ne de herhangi bir 24 saatlik uzaktan indirme sayımında yer kaplar.

## İlgili rehberler

- [Uzaktan indirme sorunlarını giderin](/integrations/remote-download-errors)
- [Uzaktan indirme başlatın](/integrations/remote-download-start)
