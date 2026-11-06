---
{
  "articleId": "hc-extension-save-confirmation-missing",
  "locale": "tr",
  "revision": 1,
  "title": "Onay yokken uzantı kaydını doğrulayın",
  "summary": "Bildirim yoksa Recent saves bölümünü kullanın. Tam kuyruk durumunu okuyun. Yeni yakalama oluşturmadan mevcut kaydetme satırını yeniden deneyin.",
  "category": "extension",
  "articleSlug": "extension-save-confirmation-missing",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/extension/src/entrypoints/popup/components/RecentSaves.tsx, apps/extension/src/entrypoints/popup/state.ts, apps/extension/src/lib/upload/one-shot.ts, apps/extension/src/lib/queue/runner.ts, apps/extension/src/lib/background/handlers.ts, apps/extension/src/entrypoints/background.ts üzerinden 2026-10-14 tarihinde yerelde kaynak kodu incelendi. “Onay yokken uzantı kaydını doğrulayın” için üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "uzantı kaydetme onayı eksik",
    "tarayıcı uzantısı sorun giderme ayrıntıları",
    "dosya.dev yardım",
    "tarayıcı dosya yükleme"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebbb33fb36f9995721a42a8a20a3aebc65b8e1add16e0c727d6ddc7b3b14b86d"
}
---
Sistem bildiriminin olmaması kaydetme hatası değildir. Safari uzantı bildirim API’sini sunmaz. Diğer tarayıcılar da yükleme sonucu **Recent saves** içinde kalırken bildirimleri engelleyebilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" alt="Dört panel: üretilen adı bulma, kuyruk durumunu okuma, mevcut satırı yeniden deneme ve tamamlanan dosya kimliğini açma." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bildirim yoksa Recent saves sonucunu esas alın. Sayfayı yeniden yakalamak yerine kayıtlı yüklemeyi yeniden deneyin. <a class="workflow-map-full" href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Pencerede **Recent saves** altında üretilen dosya adını bulun. Önceden girilen ad aramayın. Uzantı kaydetme öncesi adlandırma sunmaz.
2. Etkin **Waiting for network**, **Rate limited** veya **Finishing an earlier attempt** durumunda bekleyin. Pencere kuyruğu yaklaşık iki saniyede yeniler.
3. **Signed out** varsa yeniden oturum açıp satıra dönün. **Capture is gone** ise kayıtlı baytlar artık yoktur. İşlem bitemez.
4. Yeniden denenebilir yükleme hatasında **Retry now** seçeneğini bir kez seçin. Kuyruk öğesinin tekrarlı işlem kimliği korunur. Engellenen görsel izin denemesi kaynağı yeniden yakalar ve başarısız satırın yerini alır. Sayfa işlemini kendiniz tekrarlamak her zaman ayrı öğe oluşturur.
5. Satırda tamamlanma işareti olunca gövdesini açın. Doğrudan `app.dosya.dev/files?view=<fileId>` adresine bağlanır.
6. Tam dosyayı ve hedefi dosya.dev üzerinde doğrulayın. **Saved to dosya** işletim sistemi bildirimi yoksa pencere satırını esas alın.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Signed out kuyruk durumu için yeniden oturum açma sağlayan dosya.dev uzantı yetkilendirme sayfası." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>Oturum açtıktan sonra mevcut başarısız satıra dönüp yeniden yakalamak yerine Retry now seçin. <a href="/screenshots/extension-consent-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Özgün kuyruk satırı tek tamamlanmış dosyayı açar veya işlemi sonlandıran belirli bir neden gösterir. Özellikle Safari üzerindeki engellenmiş bildirim gereksiz ikinci yakalama yaratmaz.

Pencere yalnızca en son on yerel satırı gösterir. Eski sonuçlar bu kısa görünümden çıksa da dosya.dev üzerinde bulunabilir.

## İlgili kılavuzlar

- [Tarayıcı uzantısını yeniden bağlayın](/extension/extension-reconnect)
- [Uzantı izinlerini inceleyin](/extension/extension-permissions)
