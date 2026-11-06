---
{
  "articleId": "hc-cloud-import-cancel-before-transfer",
  "locale": "tr",
  "revision": 1,
  "title": "Buluttan içe aktarmayı aktarım başlamadan iptal edin",
  "summary": "İş oluşmadan sağlayıcı seçicisinden çıkın. İptal’in neleri temizlediğini öğrenip bulut taraması veya dosya aktarımının başlamadığını doğrulayın.",
  "category": "integrations",
  "articleSlug": "cloud-import-cancel-before-transfer",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/web/src/stores/cloud-imports.ts ve apps/api/src/pages/api/cloud/imports/index.ts kaynakları yerelde incelendi. “Buluttan içe aktarmayı aktarım başlamadan iptal edin” akışı üretimde denenmedi; bu sürüm yayımlanmayı bekliyor. Gönderim sınırıyla ilgili dar kapsamlı düzeltme, 2026-10-22 tarihinde apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/stores/cloud-imports.ts ve apps/api/src/pages/api/cloud/imports/index.ts üzerinden kontrol edildi: sunucu, başarı yanıtından önce işi oluşturur; tarayıcı ise başlama bildirimini yalnızca oluşturma isteği tamamlandıktan sonra gösterir. Gönderimden sonra bildirim görünmemesi, iş oluşmadığını kanıtlamaz. Üç sağlayıcı sayfasındaki sağlayıcıya özgü içe aktarma düğmesi etiketleri de doğrulandı. Tam makalenin lastReviewed tarihi değişmedi.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "buluttan içe aktarmayı aktarım öncesi iptal etme",
    "buluttan içe aktarma sağlayıcısı denetimleri",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 6,
  "sourceHash": "01c9b53253776c9319cec852b07e60555246f323cdc44b548ec2f576381c8d45"
}
---
Bu yöntemi yalnızca **İçe aktar: …** seçicisindeki seçim henüz gönderilmediyse kullanın. **İçe aktar** ile göndermeden önce işaretli satırlar yalnızca tarayıcı durumunda tutulur. Sunucu, tarayıcı **İçe aktarma başladı** bildirimini almadan işi oluşturabilir. Bu nedenle tek başına bildirimin görünmemesi, iş olmadığını kanıtlamaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" alt="Aktarım öncesi iptal için dört adım: İçe aktarma başladı bildirimi olmadığını doğrulayıp oluşturma isteğini göndermeyin. Seçicide İptal seçin; kapanırken İçe aktar seçmeyin. Seçiciyi yeniden açıp Ana klasör ve 0 seçildi durumunu doğrulayın. Başlama bildirimi göründüyse etkin işi iptal edin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “İçe aktarma başladı bildirimi olmadığını doğrulayıp oluşturma isteğini göndermeyin.” adımıyla başlar. “Başlama bildirimi göründüyse etkin işi iptal edin.” adımıyla biter. <a class="workflow-map-full" href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Önce bu seçim için **İçe aktar** ile gönderim yapmadığınızı ve süren bir başlatma isteği olmadığını doğrulayın. Düğmenin açık olması veya başlama bildiriminin bulunmaması, önceki isteğin iş oluşturmadığını tek başına kanıtlamaz.
2. Seçicide daha sonra gerekebilecek uzak adları kaydedin; kapatmak gezinti yolunu ve işaretli satırları siler.
3. Alt kısımdaki **İptal** düğmesini seçin veya pencereyi kapatın. Kapanırken **İçe aktar** seçeneğini kullanmayın.
4. Aynı sağlayıcı sayfasındaki sağlayıcıya özgü içe aktarma düğmesiyle seçiciyi yeniden açın. Gezinti yolunun **Ana klasör** ile başladığını ve **0 seçildi** yazdığını doğrulayın.
5. Sağlayıcı sayfasını ve Entegrasyonlar kenar çubuğunu kontrol edin. İkisinde de bu vazgeçilen seçimden kaynaklanan tarama veya aktarım göstergesi bulunmamalı.
6. **İçe aktar** ile gönderdiyseniz, **İçe aktarma başladı** bildirimini gördüyseniz veya isteğin kabulünden emin değilseniz yeniden denemeden önce sağlayıcı sayfasını yenileyip etkin işleri ve hedefi inceleyin. Mevcut etkin iş için etkin işi iptal etme kılavuzunu kullanın; seçiciyi kapatmak işi iptal etmez.

Gönderilmemiş seçimde seçiciyi kapatmak `/api/cloud/imports` API’sini çağırmaz; klasör, dosya, iş sonuç kaydı veya depolama ücreti oluşturmaz. Yalnızca gönderilmemiş seçim durumu geri alınamaz biçimde sıfırlanır; uzak öğeleri yeniden bulup işaretlemelisiniz. Alt kısımdaki **İptal**, sunucudaki işi durduran ilerleme kartının **İptal** düğmesinden farklıdır.

## Beklenen sonuç

Seçici yeniden açıldığında **Ana klasör** ve **0 seçildi** görünür; hiçbir kutu işaretli değildir. Yeni ilerleme kartı veya içe aktarma tamamlanma bildirimi görünmez. Taslağı iptal etmek OAuth bağlantısını kesmediği için sağlayıcı hesabı bağlı kalır.

## İlgili kılavuzlar

- [Bulut hesabı bağlayın](/integrations/connect-cloud-account)
- [Sağlayıcı dosyalarına göz atın](/integrations/cloud-import-browse-provider)
