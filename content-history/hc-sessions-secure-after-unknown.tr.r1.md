---
{
  "articleId": "hc-sessions-secure-after-unknown",
  "locale": "tr",
  "revision": 1,
  "title": "Bilinmeyen oturumdan sonra hesabınızı koruyun",
  "summary": "Bilinmeyen dosya.dev oturumunda kanıtları saklayın, parolayı değiştirin, diğer erişim bilgilerini sonlandırın ve kimlik güvenliğini inceleyin.",
  "category": "account",
  "articleSlug": "sessions-secure-after-unknown",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/api/src/pages/api/me/password.ts, apps/api/src/pages/api/me/sessions/index.ts ve apps/api/src/lib/notifications/catalog.ts üzerinden kaynak kodu yerelde doğrulandı. Canlı oturum işleyişi denenmedi. Dar kapsamlı kaynak düzeltmesi, 2026-10-23 tarihinde apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts ve apps/api/src/lib/kv-cache.ts üzerinden kontrol edildi. Parola değişimiyle erişim kesme, çağırana bağlı erişim bilgilerinin korunması ve önbelleğe yayılmayla açıklandı. Mevcut tam makale inceleme tarihi ve görüntüler özgün kapsamını korur. Canlı hesap işlemi yapılmadı.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "bilinmeyen oturum sonrası hesabı koruma",
    "hesap oturumu ve güvenlik incelemesi",
    "dosya.dev yardımı",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "d65ccc711691b76c4ed20fee226683540b6b7f1764c4b2ca2a00dcfcce86e53b"
}
---
Bilinmeyen oturum, birinin geçerli çerez veya mobil yenileme belirteci tutabileceği anlamına gelir. Güvenilir cihazdan çalışın. Erişimi kaldırmadan önce bildirimi veya oturum ayrıntılarını saklayın.

<figure class="help-screenshot"><a href="/screenshots/sessions-secure-after-unknown-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-secure-after-unknown-help-workflow-2026-10-14.webp" alt="Cihaz ve IP kanıtını kaydetmeden Parolayı değiştir’e, toplu sonlandırmaya ve iki adımlı doğrulama incelemesine bilinmeyen oturum müdahale haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Düzeltme sırası, diğer erişim bilgilerini sonlandırıp kimlik ve doğrulama etkeni değişimlerini kontrol etmeden önce şüpheli satırın ayrıntılarını saklar. <a href="/screenshots/sessions-secure-after-unknown-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Tanımadığınız satırın cihaz etiketini, tarayıcı/uygulama etiketini, varsa konum veya IP’yi ve görünen yaşı kaydedin. Mutlak zaman ve daha fazla bilgi içeren **New sign-in from …** e-postasını saklayın.
2. VPN, seyahat, başka tarayıcı profili veya yeni kurulmuş uygulamanın bunu açıklayıp açıklamadığını kontrol edin. Yalnızca şehir tanıdık diye olayı önemsiz saymayın.
3. **Profil → Parola ve 2FA → Parolayı değiştir** seçeneğini açın. Mevcut paroladan farklı, en az 8 karakterli yeni parola seçin.
4. Güncelleme mevcut erişim bilginizi ve doğrudan bağlı yerel bilgileri korur. Diğer web ve mobil erişim bilgilerini sonlandırıp önbellek geçersiz kılmayı başlatır. **Parola değiştirildi** bildirimini doğrulayın. Farklı worker örneği veya uç önbellek yetkilendirmeyi kısa süre koruyabilir. Geçersiz kılma tamamlanınca kontrolünüzdeki başka cihazı yeni kimlik doğrulamalı istekle kontrol edin.
5. **Profil → Oturumlar** bölümünü açın. Beklenmeyen satır kalırsa **Diğer tüm oturumları sonlandır** kullanın.
6. E-posta değişikliği bildirimleri için **Profil → Profil bilgileri**, bilinmeyen yöntem değişikliği veya kurtarma kodu yenilemesi için **Parola ve 2FA** bölümünü inceleyin.
7. Hesap e-postası değiştiyse, mevcut cihazı doğrulayamıyorsanız veya şüpheli etkinlik sürüyorsa desteğe başvurun.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="İki Unknown device Firefox satırı, Brisbane, IP adresleri, active now ve altta Bu oturum rozetiyle Etkin oturumlar ekranı." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Görüntülenen listede iki erişim bilgisini karşılaştırmak için tarayıcı, şehir, IP, etkinlik metni ve Bu oturum işareti görünür. <a href="/screenshots/sessions-review-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Parola değişimi, saldırganın önceden indirdiği veriyi silemez. Dosya düzenlemelerini veya paylaşımları da geri almaz. Erişim bilgisinin işlem yapacak zamanı olduysa çalışma alanı etkinliğini ayrıca inceleyin.

## Beklenen sonuç

Önbellek geçersiz kılma tamamlanınca yalnızca güvenilir tarayıcı/mobil erişim bilgisi ve doğrudan bağlı yerel bilgileri etkin kalır. Parola ve iki adımlı doğrulama ayarları seçiminize uyar; zorunlu güvenlik e-postası müdahaleyi kaydeder. Veri denetimi sorunu varsa saklanan cihaz, IP ve zaman kanıtlarıyla desteğe iletin.

## İlgili kılavuzlar

- [Etkin oturumları inceleyin](/account/sessions)
- [Şüpheli etkinliği bildirin](/account/suspicious-activity)
