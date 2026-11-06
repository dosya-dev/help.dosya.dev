---
{
  "articleId": "hc-trash-delete-selected-permanently",
  "locale": "tr",
  "revision": 1,
  "title": "Seçili test öğelerini kalıcı olarak silin",
  "summary": "Seçili çöp kutusu köklerini kalıcı olarak silin. Klasör ilerlemesini ve iptali anlayın; kısmi sonuçları ve kurtarmanın imkânsız olduğunu doğrulayın.",
  "category": "files",
  "articleSlug": "trash-delete-selected-permanently",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts ve apps/api/src/lib/files/purge.ts ile incelendi. Üretim davranışı sorgulanmadı; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "seçili çöp kutusu öğelerini kalıcı silme",
    "Silinen öğeleri saklama ve temizleme",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "e0080d47ac0b0a8ea8ceb3c83e30dd897288a539b29e9d71d8095dc60d3f1cb0"
}
---
**Kalıcı olarak sil**, seçili çöp kutusu köklerini ve kayıtlı baytlarını kaldırır. Geri alınamaz. Büyük klasör, satırı kaybolmadan önce birkaç sınırlı istekle boşaltılabilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" alt="Çöp kutusu köklerini seçme, kalıcı silme uyarısını okuma, temizleme ilerlemesini izleme ve tam/kısmi sonuçları incelemenin temaya uyumlu dört adımı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, geri alınamaz onayı ve klasör işleminin kısmen ilerleyebileceğini vurgular. <a class="workflow-map-full" href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Dosyalar** bölümünü açıp **Silindi** seçin. Her seçili satırın en üst düzey silinmiş öğe olduğunu doğrulayın. Silinen klasöre dâhil edilen alt öğeler üst klasör üzerinden işlenir.
2. Gözden çıkarılabilir dosya ve klasörleri seçin. Onaydaki ayrı dosya/klasör sayılarını karşılaştırın. Live Photo eşlikçi sayısını not edin.
3. **Kalıcı olarak sil** seçip `This cannot be undone.` uyarısını okuyun. Seçili klasörün içinde kalan her şey de kalıcı olarak silinir.
4. **Kalıcı olarak sil** ile bir kez onaylayın. Tekil dosyalar sınırlı eşzamanlılıkla temizlenir. Klasörlerde tekrarlanan sunucu geçişleri sürerken `N files removed so far…` görünebilir.
5. Uzun kalıcı silme toplu işlemini durdurmak için ilerleme iletişim kutusundaki iptal seçeneğini kullanın. Gönderilmiş istekler tamamlanabilir. Kısmen boşalan klasör **Silindi** bölümünde kalır.
6. Başka seçim yapmadan sonuç bildirimini okuyun. Tamamlananları, başarısız olanları, bitmemiş klasörleri ve hata/iptal öncesi kaldırılan dosyaları ayırır.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Depolama kullanım uyarısı altında eski kampanya klasörü, arşiv ZIP’i ve işleyici PNG’si bulunan Silindi görünümü." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Silinen öğeler, kalıcı temizleme bitene kadar görünür ve depolama alanından sayılır. <a href="/screenshots/deleted-items-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Yaygın retler.** Kilitli dosyalar/alt öğeler, gizli öğe kapsamı, silme izni eksikliği, başka klasörle birlikte silinmiş klasör veya klasöre sınırlandırılmış üye temizliği engelleyebilir. Son durumda yeniden denemeden üyenin klasör erişimini değiştirin.

## Beklenen sonuç

Tamamlanan dosya satırları ve bütünüyle boşalan klasör kökleri **Silindi** bölümünden kaybolur; geri yüklenemez. İptal edilen, bitmemiş veya reddedilen kök, kalan içeriğiyle görünür kalır. Tam sonucu incelenebilir.

## İlgili kılavuzlar

- [**Silindi** bölümündeki kayıtları inceleyin](/files/review-deleted-items)
- [Bunun yerine silinen öğeyi geri yükleyin](/files/restore-deleted)
