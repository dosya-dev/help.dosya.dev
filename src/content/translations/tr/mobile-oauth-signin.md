---
{
  "articleId": "hc-mobile-oauth-signin",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde Google, Apple veya GitHub ile oturum açın",
  "summary": "Mobilde Google, GitHub veya Apple ile oturum açın. Sağlayıcı ve iki adımlı doğrulamayı tamamlayın. İptal veya ret durumunda güvenle yeniden başlayın.",
  "category": "account",
  "articleSlug": "mobile-oauth-signin",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/app/(auth)/login.tsx, apps/mobile/src/ui/AuthProviders.tsx, apps/mobile/src/ui/OAuthButton.tsx, apps/mobile/src/auth/oauth.ts, apps/mobile/src/auth/authStore.ts ve mobil doğrulama yolları/testleriyle yerel kaynakta doğrulandı. Kimlik sağlayıcısı veya üretim oturumuyla iletişim kurulmadı.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions"
  ],
  "keywords": [
    "mobil OAuth oturum açma",
    "mobil hesap güvenliği",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "eeacbb1a990c2a8f8eec104755559e28e0b136447d3fce396669f18371fc5d94"
}
---
dosya.dev mobil oturum açma ve kaydolma ekranlarında **Google ile devam et**, **GitHub ile devam et**, **Apple ile oturum aç** seçeneklerini sunar. Apple için iOS yerel panel, Android güvenli tarayıcı akışı kullanır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" alt="Sağlayıcı seçimi, PKCE dönüş doğrulaması, isteğe bağlı iki adımlı doğrulama ve hesap denetimiyle mobil OAuth oturum açma haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>OAuth doğrulama değeri ve tek kullanımlık dönüş doğrulanabilsin diye her sağlayıcı denemesini dosya.dev’den başlatın. <a class="workflow-map-full" href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Tekrar hoş geldiniz** ekranında varsa **Son kullanım** işaretini denetleyin. Doğru dosya.dev hesabına bağlı sağlayıcıyı seçin.
2. Google/GitHub veya Android’de Apple için sistem doğrulama oturumunda sağlayıcı sayfasını tamamlayın. iOS’ta Apple yerel panelini onaylayın.
3. `dosya://auth/callback` bağlantısıyla dönün. Uygulama OAuth doğrulama değerini bekleyen akışla karşılaştırır. Tek kullanımlık kod değişimini PKCE ile yapar.
4. İki adımlı doğrulama istenirse doğrulayıcı uygulama veya e-posta kodunu girin veya kurtarma kodunu seçin. OAuth hesabın 2FA koşulunu atlamaz.
5. Dosyalar açılınca **Ayarlar** hesap kartında e-postayı denetleyip **Çalışma alanlarım** bölümünü inceleyin.

Tarayıcıyı kapatırsanız veya Apple panelini iptal ederseniz hata gösterilmeden geri dönülür; oturum oluşturulmaz. Apple adı yalnızca ilk yetkilendirmede verebilir. Sağlayıcı erişim bilgileri ve PKCE doğrulayıcısı arayüzde gösterilmez.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Mobil OAuth sağlayıcısının döndürdüğü hesabı doğrulamak için dosya.dev profil kimliği görünümü." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Çalışma alanlarına erişmeden doğrulanan e-postayı sağlayıcı kimliğiyle karşılaştırın. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Başarılı oturum açma, mobil erişim/yenileme belirteci çiftini güvenli depolamada tutar. Yenileme oturumu sunucu ilkesinin süresine kadar geçerli kalabilir. Açıkça çıkış yapmak bu cihazın oturumunu sonlandırmayı dener. Başka hesap kayıtlı kimliğin yerini alırsa yanıt önbelleği hemen temizlenir; hesaba özel yerel veri silinir.

## Beklenen sonuç

Sağlayıcı dosya.dev’e döner. Gerekli 2FA tamamlanır. Ayarlar kartı doğru hesabı gösterir. Yalnızca doğrulamayla çalışma alanı dosyaları değişmez.

## Sorun giderme

**Tarayıcı açılamıyor.** **Oturum açma sayfası açılamadı.** gösterilir. Varsayılan tarayıcıyı, ağı ve içerik kısıtlarını denetleyip yeniden deneyin.

**Dönüş yarıda kesildi.** **Oturum açma işlemi yarıda kesildi. Yeniden deneyin.** sonrasında yeniden deneyin. Sağlayıcı kodu tek kullanımlıktır. İlk kabul edilen kod değişiminden sonra Android tarayıcı/derin bağlantıdan yinelenen teslim yok sayılır.

**Bağlantı reddediliyor.** **Bu oturum açma bağlantısı bu uygulamadan gelmedi. Yeniden oturum açmayı deneyin.**, kayıtlı OAuth doğrulama değerinin olmadığı veya farklı olduğu anlamına gelir. Eski dönüş URL’sini açmak yerine dosya.dev’den yeni sağlayıcı akışı başlatın.

**Apple tamamlayamıyor.** Eksik belirteçte **Apple ile oturum açılamadı. Yeniden deneyin.**, yerel kullanılabilirlik hatasında **Bu cihazda Apple ile oturum açılamıyor.** yazar.

## İlgili rehberler

- [Tam mobil oturum açma işlemini kullanma](/account/mobile-sign-in)
- [Etkin oturumları inceleme](/account/sessions)
