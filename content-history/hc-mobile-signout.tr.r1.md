---
{
  "articleId": "hc-mobile-signout",
  "locale": "tr",
  "revision": 1,
  "title": "Çıkış yapıp mobil hesap verilerini temizleyin",
  "summary": "dosya.dev mobil uygulamasından çıkın. Dört saniyelik sunucuda iptal denemesini ve yerel temizliği anlayın; sonraki hesabın temiz başladığını doğrulayın.",
  "category": "account",
  "articleSlug": "mobile-signout",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/app/(tabs)/settings.tsx, apps/mobile/src/auth/authStore.ts, apps/mobile/src/auth/api.ts, apps/mobile/src/auth/purge.ts, apps/mobile/app/_layout.tsx ve çıkış/temizlik testleriyle yerel olarak incelendi. Üretim oturumu iptal edilmedi.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions"
  ],
  "keywords": [
    "mobil çıkış yapma",
    "mobil hesap güvenliği",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "a8b3b45a543ccea4b226d9bb104eb82c8ee7a6be9b4308ca0e2f82b76e9476b0"
}
---
**Çıkış yap**, oturum açılmamış ekranı göstermeden önce süre sınırlı çıkış akışını başlatır. Ardından başka hesabın önbelleği devralmaması için kapsamlı yerel temizlik planlar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-signout-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-signout-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" alt="Bildirim kaydını silme, süre sınırlı sunucu iptali, belirteç kaldırma ve hesaba ait yerel verileri temizleme üzerinden mobil çıkış." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ağ sunucuda iptali doğrulayamasa da yerel çıkış tamamlanır. <a class="workflow-map-full" href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-signout-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Etkin yüklemeleri tamamlayın veya bilinçli olarak durdurun. Sonra gerekecek yedek ayarlarını not edin. Çıkış bu cihazdaki kuyrukta ve kalıcı kayıtta tutulan aktarım durumunu temizler.
2. **Ayarlar** bölümünde hesap kartının e-postasını doğrulayın.
3. **Çıkış yap** seçeneğine kaydırıp dokunun. Mevcut mobil arayüzde onay penceresi yoktur.
4. dosya.dev önce kayıtlı çıkış öncesi işlemlere, erişim belirteci çalışırken anlık bildirim kaydını silmek için en fazla **3 saniye** verir.
5. Sonra son kayıtlı yenileme belirtecini `/api/auth/mobile/logout` yoluna gönderir. Sunucuda iptal için en fazla **4 saniye** bekler. Çevrimdışı olma, zaman aşımı veya sunucu hatası telefonda oturumu açık tutmaz.
6. Uygulamanın **Tekrar hoş geldiniz** ekranına ya da yeni kurulumda cihaz başına bir kez gösterilen karşılama ekranlarına döndüğünü doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Mobil oturumu bitirmeden önce hesabı doğrulamak için dosya.dev profil kimlik görünümü." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Çıkış, geri alınamayan yerel temizliği başlatmadan önce hesap e-postasını kontrol edin. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Yerel belirteçler ve önbellekteki API yanıtları oturum açılmamış ekran gösterilmeden temizlenir. Ardından ses ve yedek durdurulmaya; arka plan yüklemeleri iptal edilmeye; yükleme kuyrukları, etkin alan, yedek kayıtları/geçmişi/ayarları, kişi durumu, CarPlay geçmişi, Vault oturumu/çözülmüş önbelleği, dosya baytları, görsel önbellekleri, hesap karşılama kaydı ve bağlı iOS Dosyalar konumu temizlenmeye çalışılır. Cihaz teması, biyometri tercihi, okuyucu görünümü ve **Son kullanım** ipucu kalır.

Erişilebiliyorsa sunucudan çıkış, bu mobil oturumu ve bağlı Dosyalar sağlayıcısı alt oturumunu iptal eder. dosya.dev hesabını, çalışma alanlarını, bulut dosyalarını, paylaşımları veya diğer cihazların bağımsız oturumlarını silmez.

## Beklenen sonuç

Hesap arayüzünün yerini oturum açma ekranı alır. Bu cihazda kullanılabilir yerel hesap belirteci kalmaz. Sonradan açılan başka hesap, önceki hesabın önbellekteki çalışma alanı durumunu devralmaz.

## Sorun giderme

**Telefon çevrimdışıydı.** Yerel çıkış yine tamamlanır. Sunucuda iptal denemesi başarısız olmuş olabilir. Oturumları merkezi olarak iptal etmeniz gerekiyorsa çevrimiçi olduğunuzda web oturum yönetimi sayfasını kullanın.

**Yeniden oturum açınca yedek tercihleri kayboldu.** Bu, belgelenen yerel temizliğin sonucudur. Gerektiği gibi hedefleri, klasörleri, ağ ilkesini ve fotoğraf iznini yeniden seçin. Yüklenmiş bulut yedekleri kalır.

**Anahtarlık kilitliyken açılışta uygulama çıkış yapılmış görünüyor.** Arka planda başlatma güvenli depolamayı geçici olarak okuyamayabilir. Bu yol açık bir çıkış kaydetmez ve hesap verilerini temizlemez. Oturumun iptal edildiğini varsaymadan kilidi açıp yeniden başlatın.

## İlgili rehberler

- [Yerel temizlikten sonra yeniden oturum açın](/account/mobile-sign-in)
- [Etkin oturumları inceleyin](/account/sessions)
