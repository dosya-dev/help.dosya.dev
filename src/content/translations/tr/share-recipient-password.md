---
{
  "articleId": "hc-share-recipient-password",
  "locale": "tr",
  "revision": 1,
  "title": "Paylaşım bağlantısı parolasını güvenle girin",
  "summary": "Göndericinin verdiği parolayı girin. Ağ ve deneme engeli hatalarını giderin. Tarayıcıya verilen 30 dakikalık erişimi ve tam kilit modunun gizliliğini öğrenin.",
  "category": "sharing",
  "articleSlug": "share-recipient-password",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde güncel kaynak davranışı yerel olarak incelendi. Üretime dağıtım doğrulanmadı. Kaynaklar: src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/unlock.ts, apps/api/src/lib/unlock-throttle.ts, apps/api/src/lib/auth.ts, apps/api/src/lib/share/apply-update.ts. 2026-10-23 tarihli dar kaynak düzeltmesi src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/share/[token]/unlock.ts ve apps/api/src/lib/share/apply-update.ts üzerinden kontrol edildi. Güncel dosya grubu ZIP teslimi ve ağ hatasından kurtarma açıklandı. Yanıtın gelmemesi isteğin işlenmediğini kanıtlamaz. Parola değişikliği ayrı belirteç/IP deneme sınırını sıfırlamaz. Mevcut tam inceleme tarihi ve ekran görüntüleri ilk kapsamını korur. Üretimde alıcı işlemi yapılmadı.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "paylaşım alıcısı parolası",
    "Paylaşım bağlantısına alıcı erişimi",
    "dosya.dev yardım",
    "dosya paylaşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "763f66b10734627a22a5f10f4ac22999261f79c29fb50a3e906e7a6fd663b77e"
}
---
Parolayla erişim dosya.dev hesabından ayrıdır. Sayfa baştaki ve sondaki boşlukları temizler, deneme sıklığını sınırlar ve doğru paroladan sonra kullanılan tarayıcıya 30 dakikalık erişim verir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-password-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-password-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" alt="Parola kontrolünü doğrulama, parolayı ayrı kanaldan alma, beş denemelik engelden kaçınma ve 30 dakikalık açık oturumu kontrol etme için dört adımlı şema." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ayrı kanaldan gelen parolayı tahminleri tekrarlamadan girin. İmzalı tarayıcı erişimi sürerken amaçlanan içeriği doğrulayın. <a class="workflow-map-full" href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-password-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **This file is password protected** veya **This file is fully locked** ekranında markanın göndericiyle eşleştiğini doğrulayın. Tam kilit modunda dosya ayrıntıları kilit açılana kadar bilerek gizlenir.
2. Parolayı göndericiyle kararlaştırdığınız ayrı kanaldan alın. **Password** alanına yapıştırın. Baştaki ve sondaki boşluklar temizlenir.
3. **Unlock** seçeneğini bir kez kullanın. Yanlış parola **Incorrect password** veya yedek ileti **That password is not correct.** gösterir. **Could not reach the server. Try again.** yanıtın tamamlanamadığını veya okunamadığını belirtir. Sunucunun denemeyi hiç işlemediğini kanıtlamaz. Daha sonra bir kez yeniden denemeden önce bağlantıyı kontrol edin.
4. Tahminde bulunmayın. Paylaşım belirteci ve IP başına 15 dakikada beş parola denemesine izin verilir. Art arda beş yanlış deneme bağlantının kendisine 15 dakikalık deneme engeli koyar.
5. **Too many attempts, try again later.** için engelin bitmesini bekleyin veya göndericiden mobil uygulamada parolayı güncellemesini isteyin. Parola değişikliği bağlantının kayıtlı kilit açma engelini temizler. Ayrı belirteç/IP deneme sınırını sıfırlamaz.
6. Başarıdan sonra beklenen içeriği doğrulayın. dosya.dev imzalı, 30 dakikalık tarayıcı çerezi saklar. Süre dolana kadar yenilemelerde parola ekranı atlanır. Yeni gizli pencerede kilit yeniden açılmalıdır.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Kilitli paylaşım açılmadan önce gösterilen alıcı parola ekranı." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Ayrı kanaldan gelen parolayı bu ekranda girin. Tam kilitli bağlantı öncesinde hiçbir dosya üstverisi göstermez. <a href="/screenshots/password-recipient-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Doğru parola amaçlanan paylaşımı açar ve yalnızca o tarayıcıya geçici erişim verir. Tekrarlanan hatalar, belirtilen 15 dakikalık deneme engeliyle durdurulur.

**Hem alıcıyla sınırlı hem parolalı bağlantılarda bu parola ekranından önce e-posta doğrulanır.**
**Parolayı sorun bildirimine eklemeyin veya paylaşım URL’siyle aynı iletide göndermeyin.**

## İlgili kılavuzlar

- [Kullanılamayan bağlantıyı açın](/sharing/unavailable-link)
- [Alıcı doğrulamasını kullanın](/sharing/share-recipient-verification)
