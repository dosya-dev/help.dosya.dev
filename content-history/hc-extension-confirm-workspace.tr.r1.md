---
{
  "articleId": "hc-extension-confirm-workspace",
  "locale": "tr",
  "revision": 1,
  "title": "Uzantı hesabını ve çalışma alanını doğrulayın",
  "summary": "Yakalamadan önce oturum e-postasını ve Saving to hedefini kontrol edin. Kuyruktaki öğenin kullanacağı çalışma alanını ve klasörü doğrulayın.",
  "category": "extension",
  "articleSlug": "extension-confirm-workspace",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/extension/src/entrypoints/popup/components/Header.tsx, apps/extension/src/entrypoints/popup/components/DestinationRow.tsx, apps/extension/src/entrypoints/popup/components/FolderPicker.tsx, apps/extension/src/entrypoints/popup/state.ts, apps/extension/src/lib/store/prefs.ts, apps/extension/src/lib/background/handlers.ts, apps/extension/src/lib/api/routes.ts üzerinden 2026-10-14 tarihinde yerelde kaynak kodu incelendi. “Uzantı hesabını ve çalışma alanını doğrulayın” için üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "uzantı çalışma alanı doğrulama",
    "tarayıcı uzantısı yakalama ayrıntıları",
    "dosya.dev yardım",
    "tarayıcı dosya yükleme"
  ],
  "sourceRevision": 5,
  "sourceHash": "6e3de61f49598016215fec4a7ffc7b1f33ad5be4b9405b0ff7bd8fa558def376"
}
---
Uzantı kimliği ve hedefi iki yerde gösterir. Başlıktaki hesap düğmesi oturum e-postasını içerir. **Saving to**, sonraki yakalamanın kullanacağı çalışma alanını ve klasörü belirtir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" alt="Dört panel: Account e-postasını okuma, Saving to inceleme, amaçlanan hedefi seçme ve tamamlanan test satırını doğrulama." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Tarayıcı profilini Account e-postasıyla eşleştirin. Kuyruktaki yakalamanın incelenen çalışma alanını ve klasörü kullandığını doğrulayın. <a class="workflow-map-full" href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Yakalamanın ait olması gereken tarayıcı profilinde **Save to dosya** penceresini açın. **Account** düğmesindeki e-postayı okuyun.
2. **Saving to** değerini okuyun. `<workspace> / <folder>` biçimindedir. Kayıtlı hedef yoksa düğmede **Choose a folder** yazar.
3. Hedef satırını seçin. **Choose a folder** içinde seçici görünüyorsa çalışma alanını değiştirin. Klasör listesinde arayıp amaçlanan klasörü seçin.
4. Hesabın kayıtlı seçimi yoksa otomatik seçilen kökü dikkatle kontrol edin. Uzantı ilk uygun şifreli olmayan çalışma alanını seçer. Vault çalışma alanları sunulmaz.
5. Hassas olmayan tek test öğesi yakalayın. Sonradan **Saving to** hedefini değiştirmek sonraki yakalamaları etkiler. Kuyruktaki testi taşımaz.
6. Tamamlanan **Recent saves** satırını açın. Klasör etiketinin 3. adımda seçilen çalışma alanı ve klasörle eşleştiğini doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Hesap alanı, Saving to satırı ve yakalama işlemleriyle Save to dosya penceresi." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>E-posta dosya.dev hesabını, birleşik Saving to etiketi hedefi belirtir. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Pencere amaçlanan e-postayı ve `<workspace> / <folder>` hedefini gösterir. Tamamlanan test o hedefte açılır. Seçim pencereyi kapatıp açınca korunur.

Yalnızca son beş hedef tutulur. Tek uygun çalışma alanı varsa klasör seçicinin çalışma alanı seçicisini göstermesi gerekmez.

## İlgili kılavuzlar

- [Tarayıcıdan kaydedin](/extension/save-from-browser)
- [Kaydetme klasörü seçin](/extension/extension-save-folder)
