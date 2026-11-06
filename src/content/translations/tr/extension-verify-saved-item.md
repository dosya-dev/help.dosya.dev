---
{
  "articleId": "hc-extension-verify-saved-item",
  "locale": "tr",
  "revision": 1,
  "title": "Uzantı kaydını dosya.dev üzerinde doğrulayın",
  "summary": "Tamamlanmış Recent saves satırını tam dosya kimliğiyle açın. Üretilen adı, hedefi, dosya türünü ve yakalanan içeriği dosya.dev üzerinde doğrulayın.",
  "category": "extension",
  "articleSlug": "extension-verify-saved-item",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/extension/src/entrypoints/popup/components/RecentSaves.tsx, apps/extension/src/lib/background/handlers.ts, apps/extension/src/lib/store/items.ts, apps/extension/src/lib/capture/selection.ts üzerinden 2026-10-14 tarihinde yerelde kaynak kodu incelendi. “Uzantı kaydını dosya.dev üzerinde doğrulayın” için üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "uzantı kaydedilen öğeyi doğrulama",
    "tarayıcı uzantısı yakalama ayrıntıları",
    "dosya.dev yardım",
    "tarayıcı dosya yükleme"
  ],
  "sourceRevision": 5,
  "sourceHash": "c129ddfe8645624a268e195e75f53a1a0bbdd03e92b305545f2b8ac6f03752bd"
}
---
Tamamlanan **Recent saves** satırı en güçlü uzantı sonuç kaydıdır. Çünkü yüklemenin döndürdüğü tam dosya.dev dosya kimliğini açar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" alt="Dört panel: tamamlanan satırı bulma, tam dosya kimliğini açma, yakalanan pikselleri karşılaştırma ve doğrulamadan sonra paylaşma." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bağlantı kopyalamadan veya nesneye güvenmeden önce tam kayıtlı nesneyi tamamlanmış Recent saves satırından doğrulayın. <a class="workflow-map-full" href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Pencerede **Recent saves** altında hedef adı bulun. Tamamlanmış satırda yeniden deneme mesajı yerine yeşil işaret vardır.
2. Klasör etiketini ve göreli kaydetme zamanını okuyun. Satır gövdesini seçin. dosya.dev tam sonuç için `app.dosya.dev/files?view=<fileId>` açar.
3. Hedefi ve üretilen adı doğrulayın. Ekran görüntüsü `.png`, seçim `.txt` ile biter. Web görselleri kaynakta belirtilen veya belirlenen türü kullanır.
4. Ekran görüntüsünde kayıtlı pikselleri o anda yakalanan görünür alanla karşılaştırın. PNG ayrı kaynak URL kaydı içermez.
5. Seçimde `Title:`, `Source:`, boş ayırıcı satır ve seçilen metni doğrulayın. Görselde kayıtlı gerçek boyutları ve içeriği karşılaştırın.
6. Tüm kontroller uyuşuyorsa dosyayı saklayın. **Copy link** seçeneğini yalnızca doğrulamadan sonra kullanın. Paylaşım bağlantısı oluşturmak veya kopyalamak kayıtlı baytları doğrulamaz.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Tamamlanan yüklemeleri ve hedeflerini Recent saves satırlarıyla gösteren Save to dosya penceresi." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Tamamlanmış satır dosyayı kimlikle açar. Yinelenen veya üretilen adlardan doğan belirsizliği önler. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Tamamlanmış satır adı, türü, klasörü ve içeriği yakalama yöntemiyle eşleşen tek dosyayı açar. Tam dosya kimliği bağlantısı yükleme sonuç kaydıdır.

Pencere yalnızca en yeni on satırı gösterir. Yerel öğe kayıtları 30 gün kalır. Başarısız satırlara bağlı yakalama verileri ise yedi gün sonra kaldırılır.

## İlgili kılavuzlar

- [Tarayıcıdan kaydedin](/extension/save-from-browser)
- [Kaydetme klasörü seçin](/extension/extension-save-folder)
