---
{
  "articleId": "hc-request-remove-uploader",
  "locale": "tr",
  "revision": 1,
  "title": "Yükleyenin dosya isteği davetini kullanmasını durdurun",
  "summary": "Sonraki davet e-postasını durdurun, alıcı kaldırmanın etkisini anlayın. Mevcut URL artık yükleme kabul etmeyecekse isteği geçersiz kılın.",
  "category": "sharing",
  "articleSlug": "request-remove-uploader",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde güncel kaynak davranışı yerel olarak incelendi. Üretim dağıtımı doğrulanmadı. Kaynaklar: apps/web/src/pages/file-requests.tsx, apps/api/src/pages/api/file-requests/[id]/recipients.ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/upload.ts.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "istek yükleyeni kaldırma",
    "Dosya isteği sahip denetimleri",
    "dosya.dev yardım",
    "dosya paylaşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "d9722cb9c8e90564f759438dcb8c12557c35560cb105cff79e70025e8b25458a"
}
---
İstekten adres kaldırmak **Alıcılar** içinde görünmesini durdurur ama kişinin elindeki URL adresini geçersiz kılmaz. Taşıyana erişim veren bağlantı artık yükleme kabul etmeyecekse tüm isteği geçersiz kılın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-remove-uploader-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" alt="Alıcı satırını bulma, davet kaydını kaldırma, taşıyana erişim veren URL çalışmasını anlama ve erişimi kesmek için isteği geçersiz kılma haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Doğru alıcı kaydını kaldırın. Eski taşıyana erişim veren yükleme URL artık dosya almayacaksa tüm isteği geçersiz kılın. <a class="workflow-map-full" href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Web uygulamasında oturum açıp **Dosya istekleri** içinde ilgili isteği seçin. `view_all_shares` veya `view_own_shares` ve isteğin sahibi olmanız gerekir. Klasörle sınırlı üye yalnızca izinli alt ağaçtaki isteği yönetir.
2. **Alıcılar** içinde tam adresi bulun, **Bekliyor** veya **Yüklendi** durumunu not edin. Satır kaldırma alınmış dosyayı kaldırmaz.
3. Satırdaki kırmızı çöp düğmesini kullanın. Alıcı hemen kaybolur. Onay penceresi yoktur. Başka oturum zaten kaldırdıysa da API başarı döndürür.
4. Bunu alıcıya özel geçersiz kılma saymayın. E-postalı `?r=` artık adresi tanımlamaz ama temel istek belirteci taşıyana erişim veren yükleme URL adresidir, anonim yükleme kabul edebilir.
5. Eski davet çalışmayacaksa istek satırında **Geçersiz kıl** seçin. Tüm alıcı ve sonraki ziyaretçiye kapanır. Genel sayfa **This request was closed** der.
6. Eski daveti özel pencerede açın. Kaldırılan alıcı etkin isteğe erişebilir; geçersiz kılınan istek kapalı görünür. Erişimi kalacak herkese yeni istek oluşturun.

<figure class="help-screenshot"><a href="/screenshots/file-request-overview-2026-10-13.webp"><img src="/screenshots/file-request-overview-2026-10-13.webp" alt="Davet kaydı yönetmek için istek satırları ve Alıcılar denetimiyle Dosya istekleri genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>**Dosya istekleri** içinde davet kaydı için **Alıcılar**, taşıyana erişim veren URL kapanacaksa istek düzeyi **Geçersiz kıl** kullanın. <a href="/screenshots/file-request-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Alıcı kaldırma yalnızca izlenen daveti temizler. Geçersiz kılma herkese kapatır, alınmış dosyaları korur ve geri alınamaz.

**Alıcı silme ancak satır varsa `file_request_recipient_removed` üretir.**
**Genel istek, geçersiz kılmadan sonra gönderilmiş dosyaların isteyende kaldığını açıkça belirtir.**

## İlgili rehberler

- [Dosya isteği oluşturun](/sharing/file-request)
- [İsteği yönetin](/sharing/manage-file-request)
