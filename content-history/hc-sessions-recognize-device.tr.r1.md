---
{
  "articleId": "hc-sessions-recognize-device",
  "locale": "tr",
  "revision": 1,
  "title": "Oturum listenizdeki cihazları tanıyın",
  "summary": "Cihaz ve tarayıcı etiketlerini çözümleyin, uygulama ve web satırlarını karşılaştırın. Sonlandırmadan önce hangi erişim bilgilerinin size ait olduğunu belirleyin.",
  "category": "account",
  "articleSlug": "sessions-recognize-device",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/api/src/pages/api/me/sessions/index.ts ve apps/api/src/lib/share/user-agent.ts üzerinden kaynak kodu yerelde doğrulandı. Canlı oturum işleyişi denenmedi. Dar kapsamlı kaynak düzeltmesi, 2026-10-23 tarihinde apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts ve apps/api/src/lib/kv-cache.ts üzerinden kontrol edildi. Yerel uygulama cihaz etiketleri, classifyDevice ve bilinmeyen sınıflandırmadaki Mobile app yedeğine göre açıklandı. Mevcut tam makale inceleme tarihi ve görüntüler özgün kapsamını korur. Canlı hesap işlemi yapılmadı.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "oturum cihazını tanıma",
    "hesap oturumu ve güvenlik incelemesi",
    "dosya.dev yardımı",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "c96af18d1c2e4a3e7cf73382c305ea06030b9a5b51cc42fce40548b2c47da69d"
}
---
dosya.dev, tarayıcı cihaz etiketlerini kayıtlı kullanıcı aracısı metninden çıkarır. Etiketler doğrulanmış donanım kimliğini değil, yazılımın beyanını anlatır. Gizlilik araçları doğruluklarını azaltabilir.

<figure class="help-screenshot"><a href="/screenshots/sessions-recognize-device-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-recognize-device-help-workflow-2026-10-14.webp" alt="Bu oturum, tarayıcı ve platform etiketleri, mobil satırlar, IP bilgisi ve erişim bilgisi yaşını karşılaştıran cihaz tanıma haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Tanıma sırası, çözümlenen kullanıcı aracısı etiketlerini ipucu sayar. Açıklanamayan satırda parola değişimine veya sonlandırmaya geçer. <a href="/screenshots/sessions-recognize-device-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Profil → Oturumlar** bölümünü açıp önce **Bu oturum** rozetini taşıyan satırı belirleyin.
2. Tarayıcı çözümlemesi Firefox, Edge, Chrome ve Safari’yi tanır. Hiçbiri eşleşmezse tarayıcı alanı **Unknown** olur.
3. Cihaz sınıflandırması iPhone, iPad, Android telefon/tablet, Mac, Windows PC ve Linux’u tanır. Diğerleri **Unknown device** olarak listelenir.
4. Yerel belirteç satırı, iPhone veya Android Phone gibi tanınan platform etiketini korur. Kullanıcı aracısı sınıfı bilinmiyorsa **Mobile app** etiketine döner. Her iki durumda da üstverisinde **dosya.dev app** yazar.
5. Etiketi konum/IP ve zaman bilgisiyle karşılaştırın. Tek bilgisayardaki iki tarayıcı ayrı erişim bilgileri olabilir; yeniden oturum açmak yeni satır oluşturabilir.
6. Sırayı tek başına kimlik kanıtı saymayın. Liste oluşturulma zamanına göre sıralanır; mobil üstveri daha sonraki belirteç etkinliğini kullanabilir.
7. Satırı tanımıyorsanız 30 günlük web süresini veya 60 günlük mobil yenileme aralığını beklemek yerine hesabı koruyun.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="İki Unknown device kaydı, Firefox, Brisbane, IP adresleri, active now ve tek Bu oturum rozetiyle dosya.dev Etkin oturumlar sayfası." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Görselde iki satırın da cihaz etiketi, görünen tarayıcı, şehir, IP ve etkinlik alanlarıyla birlikte sunulur. <a href="/screenshots/sessions-review-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

dosya.dev bu web listesinde seri numaralarını, işletim sistemindeki cihaz adlarını veya kesin donanım modellerini göstermez.

## Beklenen sonuç

Tanıdık her satırın erişim bilgisi türü, cihaz sınıfı, tarayıcı/uygulama etiketi ve zamanı açıklanabilir. Açıklanamayan kayıt güvenlik olayı sayılır; parola değişimi veya toplu sonlandırmayla kaldırılır.

## İlgili kılavuzlar

- [Etkin oturumları inceleyin](/account/sessions)
- [Şüpheli etkinliği bildirin](/account/suspicious-activity)
