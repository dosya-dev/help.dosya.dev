---
{
  "articleId": "hc-extension-edit-save-name",
  "locale": "tr",
  "revision": 1,
  "title": "Tarayıcıdan kaydedilen öğeyi yeniden adlandırın",
  "summary": "Uzantının ürettiği adla kaydedin. Tamamlanan öğeyi dosya.dev üzerinde açın. Yükleme sonrası uzantısını koruyarak Yeniden adlandır seçeneğini kullanın.",
  "category": "extension",
  "articleSlug": "extension-edit-save-name",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/extension/src/lib/capture/filename.ts, apps/extension/src/entrypoints/popup/components/RecentSaves.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/rename.ts üzerinden 2026-10-14 tarihinde yerelde kaynak kodu incelendi. “Tarayıcıdan kaydedilen öğeyi yeniden adlandırın” için üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "uzantı kayıt adını düzenleme",
    "tarayıcı uzantısı yakalama ayrıntıları",
    "dosya.dev yardım",
    "tarayıcı dosya yükleme"
  ],
  "sourceRevision": 5,
  "sourceHash": "0903815c4e959d07599e1862bb3d3a46e2be8187d5b0f449cf8fcb10dac13038"
}
---
Uzantı yükleme öncesinde dosya adı alanı sunmaz. Öğeyi üretilen adla kaydedin. Tamamlanma kaydını dosya.dev üzerinde açıp orada yeniden adlandırın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-edit-save-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" alt="Dört panel: üretilen adı kabul etme, tamamlanan dosya kimliğini açma, dosya.dev üzerinde Yeniden adlandır seçme ve sonucu kontrol etme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Özgün adı uzantı üretir. Tamamlanan dosyayı dosya.dev üzerinde yeniden adlandırın. Uzantısını, içeriğini ve hedefini doğrulayın. <a class="workflow-map-full" href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Uzantı hedefini seçin. Ekran görüntüsünü, seçimi veya web görselini bir kez kaydedin. Kaydetme öncesi başlık alanı aramayın. Yoktur.
2. **Recent saves** altında üretilen adı not edin. Ekran görüntüleri sayfa başlığı ve yerel tarih-saat içerir. Seçimler sayfa başlığıyla `.txt` kullanır. Görseller kaynak dosya adını tercih eder.
3. Satırda tamamlanma işareti görünmesini bekleyin. Tam dosyayı kimliğiyle dosya.dev üzerinde açmak için satır gövdesini seçin.
4. Dosya işlem menüsünden **Yeniden adlandır** seçeneğini seçin. Çalışma alanı izni `rename_files` gerekir.
5. Amaçlanan uzantıyı tutarak yararlı yeni adı girin. **Yeniden adlandır** penceresinde işlemi onaylayın. Web uygulaması **Yeniden adlandırıldı** veya **Yeniden adlandırılamadı.** bildirir.
6. Başka yakalama oluşturmadan dosyayı yeniden açın. Yeni adı, uzantıyı, önizlemeyi ve hedefi doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Dosya adı alanı bulunmayan Save to dosya penceresi. Hedefi ve yakalama işlemlerini gösterir." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Pencere adları otomatik üretir. Yeniden adlandır işlemi yükleme sonrası dosya.dev üzerinde yapılır. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Uzantının yüklediği özgün öğe tek dosya olarak kalır. Başarılı **Yeniden adlandır** sonrası dosya.dev girilen adı gösterir. İçeriği ve hedefi değişmez.

**Yeniden adlandır** yoksa veya API izin hatası döndürüyorsa çalışma alanı yöneticisinden `rename_files` içeren rol isteyin ya da üretilen adı tutun.

## İlgili kılavuzlar

- [Tarayıcıdan kaydedin](/extension/save-from-browser)
- [Kaydetme klasörü seçin](/extension/extension-save-folder)
