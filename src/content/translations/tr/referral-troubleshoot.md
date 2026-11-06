---
{
  "articleId": "hc-referrals-troubleshoot",
  "locale": "tr",
  "revision": 1,
  "title": "Eksik referans ödülünün nedenini bulun",
  "summary": "Eksik referans ödülünü görünen durum, yedi gün ve 50 MiB koşulları, günlük hesaplama ve 25 GB ödül sınırı üzerinden inceleyin.",
  "category": "troubleshooting",
  "articleSlug": "referral-rewards",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/referrals.tsx, apps/web/src/api/referrals.ts, apps/api/src/pages/api/referrals.ts, apps/api/src/lib/referrals.ts, apps/api/src/lib/referral-rules.ts, apps/api/src/lib/referral-bonus.ts, apps/cron/src/index.ts kaynakları yerel olarak incelendi. “Eksik referans ödülünün nedenini bulun” işleminin üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-referrals-earn",
    "hc-free-plan",
    "hc-billing-troubleshoot",
    "hc-contact-support"
  ],
  "keywords": [
    "eksik referans ödülü",
    "bekleyen referans",
    "ödül eklenmedi",
    "referans sorun giderme",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "b06320d4f0cc1013e3b03fedc6f20a3097f0478ad6dce00852fe462fbb7f4499"
}
---
Referans ödülleri kaydın davete bağlanmasına, hesap yaşına, doğrulanmış e-postaya, sahip olunan depolamaya, günlük hesaplamaya ve kötüye kullanım incelemesine bağlıdır. Görünen satır özel kural ayrıntılarını bilerek gizler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-rewards-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/referral-rewards-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" alt="Dört panelde gizlenmiş davetliyi bulma, görünen durumu okuma, günlük taramayı bekleme, Sayıldı ile Referans ödülünü doğrulama." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ödül alanını karşılaştırmadan veya özel desteğe başvurmadan önce kaydın davete bağlanmasını ve yayımlanan koşul sürelerini izleyin. <a class="workflow-map-full" href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-rewards-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. **Arkadaşlara öner** açıp **Davet edilen arkadaşlar** altında gizlenmiş davetli e-postasını bulun. Satır yoksa hesabın ilk kaydında tam davet URL adresinin kullanılıp kullanılmadığını özel olarak doğrulayın.
2. Görünen etiketi okuyun: **Etkinlik bekleniyor**, **İnceleniyor**, **Sayıldı** veya **Koşulları karşılamıyor**. İç sistemdeki pending veya credited adları davet edene gösterilmez.
3. **Etkinlik bekleniyor** için davetlinin kendi e-postasını doğrulamasını, hesabın yedi günlük süreyi doldurmasını ve en az 50 MiB kayıtlı dosyaya sahip olmasını bekleyin. Parolasını veya özel dosya bağlantılarını istemeyin.
4. Günde bir çalışan koşul taramasını bekleyin. Referans yanıtı özel önbellekte 30 saniyeye kadar kalabilir. Hemen tekrarlanan yenilemeler hesaplamayı zorlamaz.
5. Satır **Sayıldı** olunca ilerlemeyi Faturalandırma dökümünün **Referans ödülü** satırıyla karşılaştırın. Uygun arkadaş başına 5 GB, en fazla beş arkadaş ve toplam 25 GB verilir.
6. Sonuç tutarsızsa gizlenmiş e-posta, yaklaşık kayıt zamanı, kullanılan davet URL ve görünen etiketle özel desteğe başvurun. Personel incelemesinde de kötüye kullanım nedenleri özel kalır.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Referans satırı Sayıldı olduktan sonra kullanılan dosya.dev hesap kotası paneli." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Kapasiteyi ancak görünen referans durumu Sayıldı olduktan ve günlük hesaplama çalıştıktan sonra doğrulayın. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Eksik ödül; kaydın davete bağlanmaması, **Etkinlik bekleniyor**, **İnceleniyor**, **Koşulları karşılamıyor**, günlük zamanlama, ödül sınırı veya döküm farkıyla açıklanır. Sayılan ödül **Referans ödülü** olarak görünür.

Koşulları hiç sağlamayan referans 30 gün sonra sona erer. Davetli hesap engellenirse veya silme isterse sayılmış ödül 30 günlük geri alma süresinde geçersiz kılınabilir.

Bilinmeyen kodlar, kişinin kendini davet etmesi ve yinelenen davetli hesaplar kayıtta sessizce etkisiz kalır. Hesap oluşturulduktan sonra bağlantıya gitmek eski kaydı sonradan davete bağlamaz.

## İlgili rehberler

- [Referans depolama alanı kazanın](/account/referral-storage)
- [Ücretsiz plan kotalarını anlayın](/account/free-plan-allowances)
- [Faturalandırma sorunlarını giderin](/troubleshooting/billing)
- [Desteğe başvurun](/troubleshooting/contact-support)
