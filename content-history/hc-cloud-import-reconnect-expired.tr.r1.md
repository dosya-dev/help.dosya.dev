---
{
  "articleId": "hc-cloud-import-reconnect-expired",
  "locale": "tr",
  "revision": 1,
  "title": "Süresi dolan bulut hesabını yeniden bağlayın",
  "summary": "Uzak hizmetin reddettiği sağlayıcı bağlantısını yeni OAuth akışıyla yenileyin. Aynı hesapla yeniden göz atılabildiğini doğrulayın.",
  "category": "integrations",
  "articleSlug": "cloud-import-reconnect-expired",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/api/src/pages/api/cloud/browse.ts, apps/api/src/lib/cloud-import/tokens.ts ve apps/api/src/pages/api/cloud/callback/[provider].ts kaynakları yerelde incelendi. “Süresi dolan bulut hesabını yeniden bağlayın” akışı üretimde denenmedi; bu sürüm yayımlanmayı bekliyor. İçe aktarma denetimi etiketi, 2026-10-22 tarihinde apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx ve apps/web/src/pages/integrations/dropbox.tsx üzerinden dar kapsamla yeniden kontrol edildi: sağlayıcı sayfaları sağlayıcıya özgü içe aktarma etiketleri kullanır. Tam makalenin lastReviewed tarihi değişmedi.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "süresi dolan bulut hesabını yeniden bağlama",
    "buluttan içe aktarma işlemleri",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 6,
  "sourceHash": "fd35f3d0f0d9c53b7f27e612cfa9e2f6ae891c4defe892f47873d7f62ae3b3d0"
}
---
dosya.dev yeniden bağlanma durumunu yalnızca göz atma isteğine `RECONNECT_REQUIRED` ile 401 döndüğünde gösterir. Sağlayıcının olağan istek sıklığı sınırı, zamanlı otomatik yeniden deneme gösterir. Geçici listeleme hatasında **Yeniden dene** görünür. İkisinde de OAuth başlatılmamalı.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" alt="Yeniden bağlanma için dört adım: İçe aktarmadan önce hesabın yeniden bağlanması gerektiği mesajını doğrulayın. Yeniden bağlan ile yeni sağlayıcı iznini başlatın. Bağlı hesaplarda aynı e-postanın bir kez göründüğünü doğrulayın. Bilinen öğeye göz atıp yenilenen belirteci uçtan uca deneyin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “İçe aktarmadan önce hesabın yeniden bağlanması gerektiği mesajını doğrulayın.” adımıyla başlar. “Bilinen uzak öğeye göz atıp yenilenen belirtecin uçtan uca çalıştığını doğrulayın.” adımıyla biter. <a class="workflow-map-full" href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Sağlayıcı sayfasındaki sağlayıcıya özgü içe aktarma düğmesiyle seçiciyi açıp tam olarak **İçe aktarmadan önce bu hesabı yeniden bağlamanız gerekiyor.** mesajını doğrulayın.
2. **Yeniden bağlan** seçeneğini belirleyin. Yeni bağlantıda kullanılan aynı imzalı OAuth akışı başlar.
3. Bulut sağlayıcısında dosya.dev’deki eski satırın e-postasını seçip okuma erişimini onaylayın.
4. Sağlayıcı sayfasına dönüp **Bağlı hesaplar** altında bu e-postanın bir kez göründüğünü doğrulayın. Geri dönüşün tek başına başarıyı kanıtladığını varsaymayın.
5. O satırda **İçe aktar** seçeneğini belirleyip **Ana klasör** listesinin yeniden bağlanma uyarısı olmadan yüklenmesini bekleyin.
6. Uzakta bilinen bir öğeye göz atın. Ardından seçiciyi iptal edin veya küçük bir aktarım yaparak yenilenen belirtecin uçtan uca çalıştığını doğrulayın.

Hesap kaydı, yenilenmiş erişim ve yenileme belirteçleriyle birlikte sağlayıcının sabit kimliğine göre eklenir veya güncellenir. Aynı sağlayıcı hesabını yeniden bağlamak, bilerek kopya oluşturmak yerine mevcut satırı günceller. Farklı sağlayıcı kimliği ayrı bağlı hesap satırı oluşturur.

## Beklenen sonuç

Seçici, yeniden izin verilen hesabın kökünü listeler; artık **Yeniden bağlan** seçeneğini göstermez. Bağlı hesabın e-postası amaçlanan kimlik olarak kalır. Göz atma veya test aktarımı başarılıdır.

## İlgili kılavuzlar

- [Bulut hesabı bağlayın](/integrations/connect-cloud-account)
- [İçe aktarmayı izleyin](/integrations/import-progress)
