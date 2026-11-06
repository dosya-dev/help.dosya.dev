---
{
  "articleId": "hc-sessions-compare-last-active",
  "locale": "tr",
  "revision": 1,
  "title": "Oturumların son etkinlik zamanlarını karşılaştırın",
  "summary": "Tarayıcı oturumunun oluşturulma zamanıyla mobil oturumun son kullanımını karşılaştırın. Yaşları cihazı belirlemek için kullanın; canlı etkinlik gibi yorumlamayın.",
  "category": "account",
  "articleSlug": "sessions-compare-last-active",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/profile/sessions.tsx, apps/api/src/pages/api/me/sessions/index.ts ve apps/api/src/lib/auth.ts üzerinden kaynak kodu yerelde doğrulandı. Canlı oturum işleyişi denenmedi. Dar kapsamlı kaynak düzeltmesi, 2026-10-23 tarihinde apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts ve apps/api/src/lib/kv-cache.ts üzerinden kontrol edildi. active now yorumu düzeltildi: formatTimeAgo, 60 saniyeden genç diğer satırlarda da bu etiketi döndürür. İsteği göndereni Bu oturum belirtir. Mevcut tam makale inceleme tarihi ve görüntüler özgün kapsamını korur. Canlı hesap işlemi yapılmadı.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "oturum son etkinlik zamanlarını karşılaştırma",
    "etkin oturum yönetimi ayrıntıları",
    "dosya.dev yardımı",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "aaa99e4851149b3cbf49e0ad1503325e5d77b74e67d76f0d26fc4b6b4ec1d040"
}
---
**Etkin oturumlar** bölümündeki yaş tek tip son etkinlik ölçümü değildir. Tarayıcı satırı oturumun oluşturulma zamanını kullanır. Mobil satır, varsa kayıtlı son kullanım zamanını, yoksa oluşturulma zamanını kullanır. Mevcut erişim bilgisi her zaman **active now** etiketini taşır.

<figure class="help-screenshot"><a href="/screenshots/sessions-compare-last-active-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-compare-last-active-help-workflow-2026-10-14.webp" alt="Tarayıcı oluşturulma yaşı, mobil son kullanım yaşı, active now ve yedi gün sonrası tarihe geçişi ayıran oturum zamanı haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Zaman karşılaştırması önce Bu oturum’u okur; sonra tarayıcı ve mobil yaşlarını farklı sunucu alanlarına göre yorumlar. <a href="/screenshots/sessions-compare-last-active-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Profil → Oturumlar** bölümünü açın. Yaşları karşılaştırmadan **Bu oturum** rozetini bulun.
2. Tarayıcı satırlarında tarayıcı, kayıtlı konum, kayıtlı IP ve yaş görünür. Mobil satırlarda tarayıcı/konum alanları olmadan **dosya.dev app** ve yaş görünür.
3. Bu istekte hangi erişim bilgisinin kullanıldığını **Bu oturum** ile doğrulayın. **active now** tek başına bunu kanıtlamaz. Bir dakikadan kısa süre önce oluşturulan diğer tarayıcı oturumunda veya kayıtlı etkinliği bir dakikadan yeni mobil belirteçte de görünür.
4. Tarayıcı yaşlarını “oturum bu kadar önce oluşturuldu” diye yorumlayın. Her tıklamada güncellenmez; eski görünen tarayıcı hâlâ kullanılabilir.
5. Diğer mobil satırların yaşını son kayıtlı belirteç kullanımı olarak yorumlayın. Kullanım kaydedilmediyse oturum açma zamanı kullanılır.
6. Yaşı giriş geçmişiniz ve cihaz türüyle karşılaştırın. Web oturumları 30 günde dolar. Mobil erişim belirteçleri 1 saat sürer; sonlandırılmadıysa 60 günlük aralıkta yenilenebilir.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="İki Unknown device tarayıcı satırı, Firefox, Brisbane ve IP ayrıntıları, active now metni ve Bu oturum rozetiyle Etkin oturumlar listesi." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Görünür listede iki tarayıcı kaydının yanında da Firefox, Brisbane, IP adresi ve active now bulunur. İkinci kayıtta ayrıca Bu oturum rozeti vardır. <a href="/screenshots/sessions-review-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Görünüm, süreyi dakika, saat veya gün olarak aşağı yuvarlar; yedi günden sonra takvim tarihine geçer. Sınırdaki değeri güvenlik kararında kullanmadan önce yenileyin.

## Beklenen sonuç

Her yaşın neden göründüğünü açıklayabilir, tarayıcı oluşturulma zamanını sürekli etkinlik saymaktan kaçınabilirsiniz. Hâlâ tanımadığınız satırı bilinmeyen erişim bilgisi olarak ele alın; parolayı değiştirip diğer oturumları sonlandırın.

## İlgili kılavuzlar

- [Etkin oturumları inceleyin](/account/sessions)
- [Diğer oturumları sonlandırın](/account/revoke-other-sessions)
