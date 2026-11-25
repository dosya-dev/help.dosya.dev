---
{
  "articleId": "hc-referrals-earn",
  "locale": "tr",
  "revision": 3,
  "title": "Arkadaşlarınızı davet ederek depolama alanı kazanın ve ödüllerinizi kontrol edin",
  "summary": "Koşulları sağlayan beş arkadaşın her birinden 5 GB kazanın. Yedi gün ve 50 MiB koşullarını öğrenip görünen uygunluk durumlarını izleyin.",
  "category": "account",
  "articleSlug": "referral-storage",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/referrals.tsx, apps/api/src/lib/referral-bonus.ts, apps/api/src/lib/referral-rules.ts ve apps/api/src/lib/referrals.ts kaynaklarıyla yerel doğrulama yapıldı. Üretimde referans ödülü eklenmesi denenmedi. Görünen referans durumları ve boyut eşiği ifadeleri 2026-10-22 tarihinde apps/web/src/api/referrals.ts, apps/web/src/pages/referrals.tsx, apps/api/src/lib/referral-rules.ts, apps/api/src/lib/constants.ts ve packages/i18n/web/en.catalog.json kaynaklarından doğrulandı. Sayfa eşiği şu anda 50 MB olarak gösterir. Uygulanan eşik 50 MiB.",
  "related": [
    "hc-referrals-troubleshoot",
    "hc-free-plan",
    "hc-storage-usage",
    "hc-plan-choose"
  ],
  "keywords": [
    "referans depolama alanı",
    "arkadaş davet etme",
    "referans bağlantısı",
    "ek depolama alanı",
    "referans durumu",
    "bulut depolama"
  ],
  "sourceRevision": 7,
  "sourceHash": "21cdcf41f889bd518b1bd65375a8a9847e6f68e3e434dc2d7a40fe0e16a0401a"
}
---
Referans programı, en fazla beş uygun arkadaş için kişi başı 5 GB ekler. Böylece hesap toplam 25 GB kazanabilir.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-storage-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/referral-storage-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/referral-storage-workflow-map-2026-10-14.webp" alt="Davet bağlantınız, Kopyala ve Kopyalandı durumları, arkadaşın koşulları ve kazanılan depolama ilerlemesiyle referans sayfası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Koşullar tamamlanıp 5 GB eklenene kadar e-posta adresi gizlenmiş her davetliyi izleyin. Sonra beş arkadaş sınırına doğru ilerlemeyi doğrulayın. <a class="workflow-map-full" href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-storage-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. **Arkadaşlara öner** açıp **Davet bağlantınız** yanındaki **Kopyala** seçin. Etiket iki saniye **Kopyalandı** olur.
2. Arkadaşınızdan bu bağlantıyla kendi hesabını oluşturmasını, e-postasını doğrulamasını, hesabı en az yedi gün tutmasını ve en az 50 MiB kayıtlı veriye sahip olmasını isteyin. Sayfada şu anda 50 MB yazar. Uygulanan eşik 50 MiB.
3. **Davet edilen arkadaşlar** bölümüne dönün. dosya.dev koşulları günlük kontrol eder. Gizlenmiş e-posta ve durum olarak **Etkinlik bekleniyor**, **İnceleniyor**, **Sayıldı** veya **Koşulları karşılamıyor** gösterir. İç sistem durum adları gösterilmez.
4. **5 arkadaştan [count] tanesi sayıldı** ve **Kazanılan: +[size]** ilerleme metinlerini kontrol edin.
5. Faturalandırma açıp **Depolama alanı dökümü** içinde **Referans ödülü** bulun. Kalın yazılan toplama katkıda bulunur.

Koşulları tamamlanmayan referanslar 30 gün sonra sona erer. Aynı ağdan referans engellenebilir. Bir saatte üç kayıt incelemeye alınabilir. Davetli, ödül eklendikten sonraki 30 günde engellenirse veya hesabının silinmesini isterse eklenen ödül geçersiz kılınabilir.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Eklenen Referans ödülünün ücretli abonelik oluşturmadan hesap toplamını artırdığı ücretsiz plan depolama görünümü." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Referans katkısı dökümde ayrı satırdır. Koşullar tamamlanınca temel kotaya eklenir. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Her uygun arkadaş beş ödül sınırına kadar tam 5 GB ekler. Faturalandırma toplamı eklenen ödülü içerir.

**Arkadaş davetleriniz yüklenemedi. Yeniden deneyin.** özet isteğinin hata verdiğini gösterir. Yedi gün veya 50 MiB koşulu tamamlanmadan **Etkinlik bekleniyor** satırı beklenir. **İnceleniyor** referansın inceleme beklediğini gösterir. **Koşulları karşılamıyor** özel uygunluk nedenini açıklamaz. Daveti tekrarlamak iki durumu da çözmez.

## İlgili rehberler

- [Depolama alanı kullanımını anlayın](/uploading/storage-usage)
- [Plan seçin](/account/choose-plan)
