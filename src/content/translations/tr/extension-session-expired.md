---
{
  "articleId": "hc-extension-session-expired",
  "locale": "tr",
  "revision": 1,
  "title": "Süresi dolan Save to dosya tarayıcı oturumunu düzeltin",
  "summary": "Belirteç yenileme reddinde yeniden oturum açın. Hedefi geri getirin. Yerel yakalamaları atmadan mevcut Signed out satırını yeniden deneyin.",
  "category": "extension",
  "articleSlug": "extension-session-expired",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/extension/src/lib/api/client.ts, apps/extension/src/lib/auth/refresh.ts, apps/extension/src/lib/auth/sign-in.ts, apps/extension/src/lib/store/prefs.ts, apps/extension/src/entrypoints/popup/components/SignedOut.tsx, apps/web/src/pages/connect/extension.tsx üzerinden 2026-10-14 tarihinde yerelde kaynak kodu incelendi. “Süresi dolan Save to dosya tarayıcı oturumunu düzeltin” için üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "uzantı oturumu süresi doldu",
    "tarayıcı uzantısı sorun giderme ayrıntıları",
    "dosya.dev yardım",
    "tarayıcı dosya yükleme"
  ],
  "sourceRevision": 6,
  "sourceHash": "9788e478399dbeb2c2bbe328ab6ea4a7b6b86c6c1a35b547f11ecec974c56477"
}
---
Uzantı süresi dolan erişim belirtecini yenileyip isteği bir kez yeniden dener. Yenileme reddedilirse kayıtlı belirteçler temizlenir. Pencere **Sign in with dosya** durumuna döner.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-session-expired-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-session-expired-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" alt="Dört panel: Signed out tanıma, Sign in with dosya seçimi, Account ve Saving to geri getirme ve özgün satırı yeniden deneme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Başarısız yakalamayı atmadan kimlik doğrulamayı geri getirin. Mevcut kuyruk satırında Retry now kullanın. <a class="workflow-map-full" href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-session-expired-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Pencerede oturum kapalı ekranı veya **Signed out** satırını **Waiting for network** gibi geçici durumlardan ayırın.
2. **Sign in with dosya** seçeneğini seçin. Tarayıcı normal dosya.dev kimlik doğrulamasını açar. Parola, geçiş anahtarı ve iki adımlı kontroller dosya.dev sayfasında kalır.
3. **Save to dosya uzantısını bağla: `<browser>`** sayfasında kaydetme, klasör oluşturma ve tek dosya paylaşımını inceleyip **İzin ver** seçeneğini seçin.
4. Pencereye dönün. Hesap e-postasını ve **Saving to** hedefini doğrulayın. Uzantı dosya silemez, yeniden adlandıramaz, taşıyamaz veya hesap, ekip ve faturalandırma ayarlarını yönetemez.
5. Özgün başarısız satırda **Retry now** seçeneğini seçin. Önceden **Signed out** hatası alan işlem, kimlik doğrulama başarılı diye otomatik sürmez.
6. Diğer yerel durumu temizlemeden önce tamamlanan satırı açın. Amaçlanan hedefte tek dosyaya işaret ettiğini doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Allow ve Cancel kontrolleriyle uzantının sınırlı yetkilerini gösteren Connect Save to dosya yetkilendirme sayfası." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>Sınırlı tarayıcı uzantısı yetkilendirmesi onaylanmadan önce normal dosya.dev kimlik doğrulaması tamamlanır. <a href="/screenshots/extension-consent-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Pencere amaçlanan hesabı ve hedefi gösterir. Özgün başarısız satır **Retry now** sonrası tamamlanır. Uydurulmuş oturum süresi veya var olmayan **Reconnect** kontrolü gerekmez.

Tanılama için açıkça çıkış yaparak sıfırlamayın. Belirteçler, hedef ayarları, önbellekler, bekleyen oturum verileri, kuyruk satırları ve yakalama verileri temizlenir. Yüklenmiş dosyalar dosya.dev üzerinde kalır.

## İlgili kılavuzlar

- [Tarayıcı uzantısını yeniden bağlayın](/extension/extension-reconnect)
- [Uzantı izinlerini inceleyin](/extension/extension-permissions)
