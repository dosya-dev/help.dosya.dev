---
{
  "articleId": "hc-extension-popup-not-opening",
  "locale": "tr",
  "revision": 1,
  "title": "Açılmayan uzantı penceresini düzeltin",
  "summary": "Yüklemesi güvenle tamamlanmamış yerel yakalamaları koruyarak tarayıcıya özgü etkinleştirme kontrolleriyle Save to dosya penceresini geri getirin.",
  "category": "extension",
  "articleSlug": "extension-popup-not-opening",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "src/lib/extension-stores.ts, apps/extension/README.md, apps/extension/wxt.config.ts, apps/extension/src/entrypoints/popup/App.tsx, apps/extension/src/lib/auth/sign-in.ts üzerinden 2026-10-14 tarihinde yerelde kaynak kodu incelendi. “Açılmayan uzantı penceresini düzeltin” için üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "uzantı penceresi açılmıyor",
    "tarayıcı uzantısı sorun giderme ayrıntıları",
    "dosya.dev yardım",
    "tarayıcı dosya yükleme"
  ],
  "sourceRevision": 5,
  "sourceHash": "9d4337cd7126a3af71c4264dc82bfdb77b141ec60c5e403a40e94f8a934a01e5"
}
---
Hiç görüntülenmeyen pencere dosya.dev tanılama mesajı gösteremez. Önce kurulu tarayıcı hedefini ve profili kontrol edin. Uzantıyı sıfırlamadan önce tamamlanmamış yerel yakalamaları koruyun.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" alt="Dört panel: tarayıcı profilini doğrulama, uzantıyı açıp sabitleme, Safari gereksinimleri ve sıfırlama öncesi kuyruktaki yakalamaları koruma." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Tarayıcıya özgü kontrollerle pencereyi geri getirin. Yerel yakalamaları kaldıracak sıfırlamadan önce bağlamı kaydedin. <a class="workflow-map-full" href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Etkin tarayıcı profilinde yayımlanmış Chrome, Edge, Firefox veya Safari kaydından **Save to dosya** sürüm 0.1.3 bulunduğunu doğrulayın.
2. Chrome araç çubuğunda uzantılar menüsünü açın. Uzantıyı etkinleştirip sabitleyin. Edge uzantılar bölümünde etkinleştirip araç çubuğu simgesini sabitleyin.
3. Firefox 140 veya üstünde eklentiyi açıp sabitleyin. Chrome ve Edge için yerelde belirtilmiş minimum sürüm yoktur.
4. Safari için macOS 13 veya üstünü kullanın. Kurulu kapsayıcı uygulamayı bir kez açın. Safari ayarlarındaki uzantılar bölümünde **Save to dosya** uzantısını etkinleştirin.
5. Normal sekmeye dönüp araç çubuğu simgesini seçin. Çalışan hedef üstte **Save to dosya** bulunan 360 × 560 penceresini açar.
6. Hâlâ görünmüyorsa devre dışı bırakmadan veya yeniden kurmadan önce tarayıcı/sürüm/profil ayrıntılarını kaydedin. Rozet veya önceki pencere bitmemiş kayıt gösteriyorsa sıfırlamayın.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Uzantı oturum açma akışını başarıyla açtıktan sonra görünen dosya.dev bağlantı sayfası." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>Bağlantı sayfasına ulaşmak, kurulu uzantının desteklenen yetkilendirme akışını açabildiğini kanıtlar. <a href="/screenshots/extension-consent-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Araç çubuğu işlemi amaçlanan profilde pencereyi açar. Tarayıcı etkinleştirmesi veya platform gereksinimleri sorunu açıklar. Pencere hiç görünmüyorsa içinde hata mesajı da gösterilemez.

Çıkış yerelde kuyrukta kalan satırları ve yakalama verilerini temizler. Tamamlanmış dosya.dev dosyaları web uygulamasında erişilebilir kalır.

## İlgili kılavuzlar

- [Tarayıcı uzantısını yeniden bağlayın](/extension/extension-reconnect)
- [Uzantı izinlerini inceleyin](/extension/extension-permissions)
