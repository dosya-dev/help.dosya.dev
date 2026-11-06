---
{
  "articleId": "hc-share-recipient-email-verification",
  "locale": "tr",
  "revision": 1,
  "title": "Adı belirtilen alıcının doğrulamasını tamamlayın",
  "summary": "Davet edilen adresle altı haneli kod isteyin. 15 dakika ve beş deneme içinde girin. Alıcı listesinde kimlerin olduğunu açığa çıkarmadan sorunları giderin.",
  "category": "sharing",
  "articleSlug": "share-recipient-email-verification",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde güncel kaynak davranışı yerel olarak incelendi. Üretime dağıtım doğrulanmadı. Kaynaklar: src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/request-code.ts, apps/api/src/pages/api/share/[token]/verify-code.ts, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/auth.ts.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "paylaşım alıcısı e-posta doğrulama",
    "Paylaşım bağlantısına alıcı erişimi",
    "dosya.dev yardım",
    "dosya paylaşımı"
  ],
  "sourceRevision": 5,
  "sourceHash": "7e6fb91b394e963b827416aa80191b8e30214574a71901a977905d0bab3434f8"
}
---
Özel paylaşımlar, davet edilen gelen kutusuna erişimin kanıtlanmasını gerektirir. dosya.dev kod gönderimine her zaman aynı yanıtı verir. Sayfa, adresin alıcı listesinde olup olmadığını açığa çıkarmaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" alt="Davet edilen adresi girme, genel kod yanıtını okuma, 15 dakika ve beş deneme içinde doğrulama, 30 dakikalık erişim alma için dört adımlı şema." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Davet edilen gelen kutusunu ve en yeni altı haneli kodu kullanın. Ardından Verify ile sınırlı paylaşımın geçici tarayıcı erişimiyle yeniden yüklenmesini bekleyin. <a class="workflow-map-full" href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **This file was shared privately** ekranında davetin geldiği e-posta adresini aynen girip **Send code** seçeneğini seçin.
2. Her adrese gösterilen onayı okuyun: **If address was invited, a 6-digit code is on its way. It expires in 15 minutes.** Davet edilmemiş adres aynı ekran yanıtını alır ama e-posta almaz.
3. En yeni **Your dosya.dev access code** iletisini açıp beklenen gönderici veya paylaşılan öğeyi anlattığını doğrulayın. Yeni kod istemek, hâlâ geçerli önceki kodun yerini alır.
4. 15 dakika dolmadan altı haneyi girip **Verify** seçin. Kod beş yanlış denemeye izin verir. Sonrasında sayfa yeni kod ister.
5. **That code has expired. Request a new one.** için **Use a different email** seçip adresi yeniden girin ve tekrar isteyin. **That code is not correct** için alanı temizleyip yalnızca en yeni iletideki kodu kullanın.
6. Başarıdan sonra sayfanın paylaşımı yeniden yüklemesini bekleyin. Tarayıcıya 30 dakikalık alıcı erişimi verilir. Gönderici adresin doğrulandığını görebilir. Tek tek açma ve indirme kayıtları ise anonim kalır.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Kilitli paylaşım açılmadan önceki erişim kontrolünü gösteren alıcı sayfası." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Özel bağlantıda ilk kontrol **This file was shared privately** ekranıdır. Parola istenmeden önce davet edilen gelen kutusunu ve güncel altı haneli kodu kullanın. <a href="/screenshots/password-recipient-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Davet edilen adres, 30 dakikalık tarayıcı erişimiyle paylaşılan içeriğe ulaşır. İstek yanıtı da erişim günlüğü de alıcı listesinde kimlerin olduğunu açıklamaz.

**Kod istekleri bağlantı ve IP başına 15 dakikada beşle sınırlıdır. Aynı sürede kod doğrulama isteği sınırı bağlantı ve IP başına ondur.**
**Kod yalnızca bu amaç içindir. Paylaşana veya desteğe göndermeyin.**

## İlgili kılavuzlar

- [Kullanılamayan bağlantıyı açın](/sharing/unavailable-link)
- [Alıcı doğrulamasını kullanın](/sharing/share-recipient-verification)
