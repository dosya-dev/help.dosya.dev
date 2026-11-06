---
{
  "articleId": "hc-change-display-name",
  "locale": "tr",
  "revision": 1,
  "title": "Hesabınızın görünen adını değiştirme",
  "summary": "Her çalışma alanında görünen Ad soyad alanını güncelleyin, 80 karakter sınırını öğrenin ve e-posta adresinizi ya da parolanızı değiştirmeden kaydedilen adı doğrulayın.",
  "category": "account",
  "articleSlug": "change-display-name",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/profile/identity.tsx, apps/api/src/pages/api/me/name.ts, packages/shared/src/validation/policy.ts ve apps/api/src/pages/api/me/name.unit.test.ts dosyaları ve ilgili testler üzerinden yerel olarak incelendi. Üretim hizmetlerine veya bir kimlik sağlayıcısına istek gönderilmedi.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "görünen adı değiştirme",
    "dosya.dev profilinde ad soyad",
    "hesap profil adı",
    "bulut depolama hesabı"
  ],
  "sourceRevision": 6,
  "sourceHash": "a21f275c32bdebad7598a8fc022c1b4fcfdaea8caa1da5bf29edec9c4d3c56ef"
}
---
dosya.dev görünen adınız, **Ad soyad** alanının **Profil → Profil bilgileri** sayfasındaki değeridir. Tüm çalışma alanlarında ekip arkadaşlarınıza görünür; bu nedenle bir kez kaydettiğinizde bu hesapla ilişkilendirilen ad, gösterildiği her yerde değişir. Hesap e-postasını, oturum açma parolasını, çalışma alanı sahipliğini veya dosya sahipliğini değiştirmez.

Adlar boşluk, kesme işareti, kısa çizgi ve Unicode alfabeleri içerebilir. dosya.dev adın başındaki ve sonundaki boşlukları kırpar, görünmez biçimlendirme karakterlerini kaldırır, metni normalleştirir ve **80 karakterle** sınırlar. Değer boşsa veya yalnızca görünmez karakter içeriyorsa **Ad gerekli**; fazla uzunsa **Ad çok uzun (en fazla 80 karakter)** iletisi döner.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-light-href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/change-display-name-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/change-display-name-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/change-display-name-workflow-map-2026-10-14.webp" alt="Profil kimlik bilgilerinde Ad soyad alanını değiştirip hesap genelindeki görünen adı kaydetme akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption><strong>Ad soyad</strong> alanını düzenleyip bir kez kaydedin; ardından <strong>E-posta adresi</strong> değerini değiştirmeden hesap başlığını doğrulayın. <a class="workflow-map-full" href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-light-href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/change-display-name-workflow-map-2026-10-14-dark.webp">Tam boyutlu ekran görüntüsünü açın</a>.</figcaption></figure>

## Adımlar

1. **Profil → Profil bilgileri** sayfasını açın. Dar web düzeninde **Profil** menüsünü açıp **Profil bilgileri** seçeneğini belirleyin.
2. Doğru hesabı düzenlediğinizden emin olmak için geçerli adın altında gösterilen e-posta adresini doğrulayın.
3. **Ad soyad** alanına ekip arkadaşlarınızın görmesini istediğiniz adı girin. Normalleştirilmiş sonuç 80 karakteri aşmamalıdır.
4. Alanın yanındaki **Kaydet** seçeneğini belirleyin.
5. **Kaydedildi — Adınız güncellendi.** onayını bekleyin.
6. **Profil bilgileri** sayfasını yeniden yükleyin ve başka bir üyenin hesap adınızı görebildiği bir çalışma alanını açın.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Profil bilgileri ayarlarında Ad soyad alanı, Kaydet denetimi ve değişmeden kalan E-posta adresi satırı." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption><strong>Ad soyad</strong> alanı, hesap genelinde paylaşılan adı belirler; ayrı <strong>E-posta adresi</strong> satırı ise oturum açma ve faturalandırma adresi olarak kalır. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Tam boyutlu ekran görüntüsünü açın</a>.</figcaption></figure>

## Kaydettikten sonra neler değişir?

Güncellenen değer üye hesabına yazılır; tarayıcı ve mobil kimlik doğrulama için önbelleğe alınmış Profil bilgileri kayıtları geçersiz kılınır. Sonraki kimlik okumasında yeni ad tüm istemcilerde gösterilebilir. Mevcut oturumlar açık kalır.

Adınız çalışma alanı üye listelerinde, davetlerde, paylaşım etkinliğinde veya diğer ortak çalışma görünümlerinde görünebilir. Bu hesap özelliği olduğundan her çalışma alanı için ayrı bir kişisel görünen ad belirleyemezsiniz.

## Sorun giderme

**Kaydet** seçildiğinde hiçbir şey olmuyorsa yalnızca boşluk içeren metni kaldırın. Uzun ad reddedilirse 80 karaktere veya daha azına kısaltın. İstek başarısız olduğunda **Güncellenemedi** iletisini ve ardından sunucu mesajını görürsünüz; belirli bir neden yoksa **Değişiklik kaydedilemedi.** gösterilir.

Başarı bildiriminden sonra açık bir görünümde eski ad kalırsa o görünümü yenileyin. E-posta adresi değiştiyse veya doğrulama kodu isteniyorsa farklı e-posta değiştirme denetimini kullanıyorsunuz; devam etmeden önce o akışı iptal edin.

## Beklenen sonuç

Yenilemeden sonra yeni görünen adınız ortak hesap görünümlerinde yer alır; oturum açma e-postası ve etkin oturumlar değişmeden kalır.

## İlgili kılavuzlar

- [Profil ayarlarını güncelleyin](/account/profile-settings)
- [Oturumları inceleyin](/account/sessions)
