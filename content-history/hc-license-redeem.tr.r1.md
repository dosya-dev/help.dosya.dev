---
{
  "articleId": "hc-license-redeem",
  "locale": "tr",
  "revision": 1,
  "title": "Depolama lisansı veya kupon kullanın",
  "summary": "Gumroad lisansı veya dosya.dev kuponunu güvenle kullanın. Paketi ve süresini onaylayıp katkısını hesap depolama alanı dökümünde doğrulayın.",
  "category": "account",
  "articleSlug": "redeem-license",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/redeem.tsx, apps/api/src/pages/api/licenses/redemption-intents.ts, apps/api/src/pages/api/licenses/redemption-claims/[claim].ts ve apps/api/src/pages/api/licenses/redemption-claims/[claim]/activate.ts kaynaklarıyla yerel doğrulama yapıldı. Üretimde kod kullanılmadı.",
  "related": [
    "hc-license-manage",
    "hc-checkout-verify",
    "hc-storage-usage",
    "hc-contact-support"
  ],
  "keywords": [
    "lisans kullanma",
    "Gumroad lisansı",
    "kupon kodu",
    "depolama paketi",
    "kod kullanma",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "9d60b77eae70f48d9c7414a801c7fea75b4a5540917693df4bda5f2a4e1b34ea"
}
---
Kod kullanma sayfası **Gumroad lisansı** veya **Kupon kodu** kabul eder. Gizli kodu içeriği görünmeyen tek kullanımlık taleple değiştirir ve oturum açma boyunca yalnızca bu talebi tutar.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-light-href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/redeem-license-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/redeem-license-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/redeem-license-workflow-map-2026-10-14.webp" alt="Gumroad lisansı veya Kupon kodu, güvenceye alınan talep, hesap onayı ve Depolama alanı etkin aşamalarıyla kod kullanma akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Gizli kodu bir kez girin, içeriği görünmeyen taleple devam edin. İncelenen paketi etkinleştirip amaçlanan hesapta Depolama alanı etkin durumunu doğrulayın. <a class="workflow-map-full" href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-light-href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/redeem-license-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. `/redeem` açın, doğru kaynağı seçip kodu girin. Gumroad girişi 128, kupon girişi 64 karakterle sınırlıdır. İkisi de denetim karakterlerini reddeder. Kuponlar `DOSYA-…` biçimindedir.
2. **Lisans kodunuz güvenceye alınıyor** üzerinden devam edin. Sayfa kodun bir taleple değiştirildiğini ve tarayıcıda saklanmadığını belirtir.
3. Amaçlanan dosya.dev hesabında oturum açın veya hesap oluşturun, e-postayı doğrulayın. Doğrulanmamış adres **Verify your dosya.dev email before redeeming a license.** ile reddedilir.
4. Paket adı, depolama katkısı, sağlayıcı, dönem/sona erme tarihi ve mevcut birleşik toplamı inceleyin. Etkinleştirmeyi bir kez onaylayın.
5. **Depolama alanı etkin** mesajını kontrol edin. Sonra Faturalandırma → **Kullanılmış paketler** açıp katkıyı **Toplam sınır** ile eşleştirin.

İçeriği görünmeyen talep 15 dakika geçerlidir. Beş bilinmeyen kupon denemesi 15 dakikalık kilit uygular. Talep oluşturma IP başına saatte 10 denemeyle sınırlıdır. Sağlayıcı kesintisi **We could not verify this license right now. Please try again.** döndürür, talebi sonraki denemeye saklar. API geçici ayırma çakışmasını veya **This redemption is already in progress. Please try again shortly.** yanıtını yeniden denenebilir sayar. Başka hesaba ayrılmış talep ya da kullanılmış, süresi dolmuş, geçersiz veya bulunmayan kod için sahibi olan hesap veya başka geçerli talep gerekir.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Kullanılan paket katkısı ve kalın Toplam sınır üzerindeki etkisini gösteren depolama alanı dökümü." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Tekrar veya eski kod kullanımını yeni kapasite sanmamak için paketin Eklenen miktarını dökümle eşleştirin. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Paket belirtilen baytları bir kez ekler. Ham kod tarayıcının devam durumunda yoktur. Faturalandırma verilen hakkın yaşam döngüsünü kaydeder.

**This coupon code was already used** veya **Bu etkinleştirme bağlantısının süresi doldu** için yeni geçerli kod alın. **Başka kod kullan** yalnızca farklı paket için kullanın.

## İlgili rehberler

- [Kullanılan paketleri yönetin](/account/manage-license-storage)
- [Yükseltme sonrası depolama alanını doğrulayın](/account/plan-verify-storage-upgrade)
