---
{
  "articleId": "hc-text-editor-save-changes",
  "locale": "tr",
  "revision": 1,
  "title": "Metin dosyası değişikliklerini kaydedin",
  "summary": "Tarayıcı düzenlemesini yeni sürüm olarak kaydedin. Tam sayfadaki Kaydet’i katmandaki Sürümü kaydet’ten ayırın; başarı veya belirsiz yanıttan sonra güncel içeriği doğrulayın.",
  "category": "files",
  "articleSlug": "text-editor-save-changes",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts ve apps/api/src/pages/api/upload/init.ts ile incelendi. Üretim davranışı sorgulanmadı; bu revizyon yayımlanmayı bekliyor. 2026-10-23 tarihli dar kaynak kontrolü: apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts ve yükleme başlatma yolu. Tam sayfa düz metin/Markdown düzenleyicisi ile görüntüleyici üzerindeki düzenleme katmanı; güncel içerik yükleme, kaydetme, taslak ve istemcide çakışma kontrolleri açısından ayrıldı. İlk tam inceleme tarihi korundu; üretim sorgulanmadı.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "metin düzenleyicisinde değişiklikleri kaydetme",
    "Tarayıcıda metin düzenleme",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "59f64828fe9145213f78fa51e75e37abf9d6af963694b5c1aa40a6bbaca36e18"
}
---
Metin düzenleyicileri, düzenlenen belgenin tamamını aynı dosyanın yeni sürümü olarak yükler. **Dosyalar** bölümündeki düz metin ve Markdown, tam sayfa düzenleyicinin **Kaydet** denetimini kullanır; başarıdan sonra açık kalır. Diğer tanınan metinler, başarıda kapanan görüntüleyici katmanının **Sürümü kaydet** denetimini kullanır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-save-changes-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" alt="Metin düzenlemesini inceleme, Sürümü kaydet’i seçme, Kaydediliyor durumunda bekleme ve en yeni sürümü açmanın temaya uyumlu dört adımı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, görüntüleyici katmanının Sürümü kaydet akışını gösterir. Tam sayfa düz metin/Markdown düzenleyicisi Kaydet kullanır ve kayıttan sonra açık kalır. <a class="workflow-map-full" href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Gerekli erişim.** Çalışma alanı üyeliği, Dosyalar erişimi, `upload_files`, yazılabilir hedef ve yeterli plan/çalışma alanı depolama alanı gerekir. Yükleme uzantı ilkesi, dosya boyutu, üye kotası, eşzamanlılık, gizli öğe kapsamı ve kilitli yedek kuralları geçerlidir.

## Adımlar

1. Desteklenen dosyayı **Düzenle** ile açıp amaçladığınız en küçük değişikliği yapın. Uzun satırlar görünümde kaydırılır; bu, yeniden biçimlendirildikleri anlamına gelmez.
2. Çevredeki satırları yeniden okuyun. dosya.dev yama değil, belgenin tamamını gönderir. Başka yerde yanlışlıkla silinenler de dâhil olur.
3. Tam sayfada **Kaydet**, katmanda **Sürümü kaydet** seçin. İstek sırasında düğme devre dışıdır ve **Kaydediliyor…** yazar. Tam sayfa önce dosyanın değiştiğini bildirebilir. İptal edip birleştirin, ayrı kopya kaydedin veya yalnızca çakışmayı inceledikten sonra bilerek üzerine yazın.
4. Bitene kadar sekmeyi açık tutun. Tarayıcı depolaması varsa tam sayfanın yerel taslakları kurtarma desteğidir; tamamlanmış bulut kaydı değildir. Katman kaydedilmemiş metni yalnızca bellekte tutar.
5. Tam sayfa başarıda **Yeni sürüm olarak kaydedildi** bildirir; kayıt durumunu güncelleyip açık kalır. Katman **Kaydedildi — Dosya yeni sürüm olarak kaydedildi.** bildirir, kapanır ve görüntüleyiciyi yeniler.
6. Değişen metni ve Sürümler bölümündeki en yeni satırı kontrol edin. Tam sayfada **Sürüm geçmişi** açılabilir; katman görüntüleyiciye döner. Kayıt başarısızsa yeniden denemeden yerel kopya saklayın. Belirsiz ağ yanıtından sonra güncel içeriği doğrulayın.

**Hata mesajları.** Tam sayfa, hata ayrıntılarıyla **Bu dosya kaydedilemedi.**; katman **Kaydedilemedi** bildirir. Başlatma veya bayt aktarımında sunucu mesajı, `Could not start upload` veya `Failed to save` görülebilir. Taslağı saklayıp nedeni giderin. Sunucu kaydı tamamlayıp yanıt kaybolmuşsa hata bildirilmesi yeni sürüm olmadığı anlamına gelmez.

## Beklenen sonuç

Onaylanan kayıt, dosyanın ilk kimliğini ve adını koruyup düzenlenen metni güncel yapar. Eski sürümler saklama ve sürüm sınırlarına tabidir. Tam sayfada **Kopya olarak kaydet** bunun yerine ayrı adla dosya oluşturur. Hata bildirilirse yazılmadığını varsaymadan güncel içeriği kontrol edin.

## İlgili kılavuzlar

- [Düzenlenebilir metin dosyalarını öğrenin](/files/edit-text)
- [Sürüm geçmişini açıp inceleyin](/files/version-history)
