---
{
  "articleId": "hc-suspicious-activity",
  "locale": "tr",
  "revision": 1,
  "title": "Şüpheli hesap etkinliğine yanıt verin",
  "summary": "Tanımadığınız oturum açma veya hesap değişikliğinde e-postayı güvene alın. Parolayı değiştirin, oturum ve anahtarları geçersiz kılın, etkinliği inceleyip desteğe ulaşın.",
  "category": "account",
  "articleSlug": "suspicious-activity",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Güncel parola, oturum, API anahtarı, çalışma alanı etkinliği ve özel destek kontrolleri 2026-10-12 tarihinde yerel güncel uygulama ve ilgili otomatik testlerden incelendi. Bu, erişimi durdurma akışıdır. Adli incelemenin eksiksizliğini garanti etmez. Görseller ve tekrarlanan metinler bu kılavuzun mevcut görev adımları ve ekran görüntüsü konusuna göre incelendi. Geçiş: apps/help/scripts/rewrite-task-copy.mjs. Ürün davranışı veya görseller değişmedi. 2026-10-23 tarihli dar kaynak düzeltmesi apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts ve src/pages/contact.astro üzerinden kontrol edildi. Uygun durumlarda önbelleğe yansıma ve işlemi yapanla bağlantılı erişim bilgilerinin korunması açıklandı. Web geçersiz kılma ve oturum kapalı iletişim adımları güncellendi. Üç adımlık TOTP aralığı saat sapması toleransından ayrıldı. Tam inceleme tarihi ve ekran görüntüleri ilk kapsamını korur. Üretimde hesap işlemi yapılmadı.",
  "related": [
    "hc-sessions",
    "hc-api-key",
    "hc-workspace-activity",
    "hc-contact-support"
  ],
  "keywords": [
    "şüpheli etkinlik",
    "hesabın ele geçirilmesi",
    "kayıp cihaz",
    "oturumu geçersiz kılma",
    "API anahtarını yenileme",
    "güvenlik olayı"
  ],
  "sourceRevision": 3,
  "sourceHash": "e1097eb6903dc69f2f57cdeeeab9931bdc7ffcc2d459b334d2db03c0e0cdcd11"
}
---
Oturum açma, parola sıfırlama iletisi, API işlemi veya çalışma alanı değişikliği tanıdık gelmiyorsa güvenilir cihazdan hesabı güvene alın. Erişimi durdurmayı geciktirmeden ve gizli bilgileri açıklamadan yararlı ayrıntıları koruyun.

## Başlamadan önce

- Güvendiğiniz cihazı kullanıp dosya.dev’e bağlı e-posta hesabını güvene alın.
- Zamanı, görünen işlemi ve etkilenen çalışma alanı veya kaynağı kaydedin. Parola, tek kullanımlık kod, kurtarma kodu, API anahtarı gizli değeri veya özel bağlantı kopyalamayın.
- Oturum açamıyorsanız önce parola ve ikinci adım kurtarma kılavuzlarını kullanın.

## Adımlar: hesaba erişimi kontrol altına alın

1. **Profil → Parola ve 2FA** üzerinden dosya.dev parolasını değiştirin. Hesaba giremiyorsanız parola sıfırlama isteyin.
2. İki adımlı doğrulamanın etkin olduğunu kontrol edin. Açığa çıkmış olabilecek kurtarma kodlarını yenileyin.
3. **Profil → Oturumlar** bölümünü açıp **Bu oturum** satırını belirleyin. Web sayfasında tek oturumu geçersiz kılma yoktur. **Diğer tüm oturumları sonlandır** ile işlemi yapanı ve doğrudan bağlantılı yerel erişim bilgilerini koruyarak diğerlerini sonlandırın. Önbellek değişikliği yansıdıktan sonra listeyi yenileyin. Kontrolünüzde başka cihaz varsa orada yeni kimlik doğrulamalı istekle reddi doğrulayın.
4. **Profil → API anahtarları** bölümünü açın. Kayıp cihazdakiler dâhil tanımadığınız veya açığa çıkmış olabilecek anahtarları önce geçersiz kılın. Yalnızca hâlâ güvendiğiniz entegrasyonlar için yeni erişim oluşturun. API yetkilendirme önbellekleri değişiklik yansırken eski erişimi kısa süre koruyabilir.
5. Bağlı entegrasyonları ve yapay zekâ uygulamalarını inceleyin. Tanımadıklarınızın bağlantısını kesin.
6. Her önemli çalışma alanında **Etkinlik** bölümünü açıp ilgili zaman, üye ve işleme göre süzün.
7. Üyeler, davet bağlantıları, paylaşım bağlantıları ve dosya isteklerinde beklenmeyen erişimi kontrol edin.
8. Kaynak veya etki belirsizse gizli bilgileri çıkarılmış kanıtlarla özel destek kanalına başvurun.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Hesap erişimini inceleme kontrolleriyle geçerli ve diğer açık cihazları gösteren dosya.dev etkin oturum listesi." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Önce açık cihazları inceleyip tanımadığınız oturumları geçersiz kılın. Bu işlem API anahtarı yenilemenin yerini tutmaz. <a href="/screenshots/sessions-review-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Otomatik erişimi inceleme ve geçersiz kılma kontrolleriyle adlandırılmış erişim bilgilerini gösteren dosya.dev API anahtarı listesi." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>API anahtarlarını ayrıca inceleyin. Etkilenen cihaz veya hizmetten kopyalanmış olabilecek erişim bilgilerini geçersiz kılıp yenileyin. <a href="/screenshots/api-key-listed-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Önbellek değişikliği yansıdıktan sonra geçersiz kılınmış oturumlar ve erişim bilgileri yeni istekleri yetkilendiremez. Parolayla oturum açma değişmiş parolayı gerektirir. Kurulu ikinci adım geçerliliğini korur. Bağlı OAuth oturum açma yöntemleri ayrıdır. Çalışma alanı etkinliği ve kaynakların güncel durumu, destek talebine eklenebilecek kayıtlı işlemlerin sınırlı görünümünü verir.

## Sınırlar ve inceleme kapsamı

- Oturumu geçersiz kılmak API anahtarlarını geçersiz kılmaz. API anahtarını geçersiz kılmak tarayıcı oturumlarını sonlandırmaz.
- Parola değişikliği tamamlanmış dosya, bağlantı, üye veya ayar değişikliklerini geri almaz.
- Etkinlik günlüğü desteklenen olay ve üstveriyi kaydeder. Dosya içeriği inceleme aracı veya eksiksiz adli inceleme garantisi değildir.
- IP konumu VPN, vekil sunucu, operatör veya kurum ağ geçidini yansıtabilir.
- Vault anahtarlarının ve açık kilit durumunun ayrı kurtarma ve yok etme sınırları vardır.
- Özel URL, IP adresi veya hesap kimliği içeren olay kanıtını herkese açık yayımlamayın.

## Sorunları giderin

**Hesaba erişemiyorum.** E-posta gelen kutusunu güvene alıp parolayı sıfırlayın. Kimlik doğrulama uygulamasıyla 2FA etkinse kayıtlı kurtarma kodunu kullanın.

**Cihazımı kaybettim.** Güvenilir cihazdan diğer oturumları ve kayıp cihazda saklanan, açığa çıkmış olabilecek anahtarları geçersiz kılın. Tanımadığınız entegrasyonların bağlantısını kesip son çalışma alanı etkinliklerini inceleyin. Geçersiz kılınmış erişim bilgisinin yenilenmiş listede bulunmadığını doğrulayın. Kayıp donanımda test gerekmez.

**Tanımadığım üye katıldı.** Etkin davet bağlantılarını geçersiz kılıp üyeyi kaldırın. Rol ve klasör değişikliklerini inceleyip etkinlik zamanlarını koruyun.

**Dosya veya ayarlar değişti.** İlgili geri yükleme veya yönetim akışını kullanın. Etkinlik günlüğünün kendisi değişiklikleri geri almaz.

**Destek kanıt istiyor.** [Özel destek](https://app.dosya.dev/support) üzerinden yaklaşık zaman, hesap e-postası, çalışma alanı adı, işlem, sonuç ve varsa istek veya oturum kimliğini iletin. Gizli bilgileri talebe eklemeyin.

## İlgili kılavuzlar

- [Etkin oturumları inceleyin](/account/sessions)
- [API anahtarlarını yönetin](/developers/api-key)
- [Çalışma alanı etkinliği ve denetim ayrıntılarını okuyun](/workspaces/activity)
- [Yararlı bilgilerle desteğe ulaşın](/troubleshooting/contact-support)
