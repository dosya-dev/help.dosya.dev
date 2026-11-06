---
{
  "articleId": "hc-share-change-password",
  "locale": "tr",
  "revision": 1,
  "title": "Paylaşım bağlantısının parolasını değiştirin",
  "summary": "Erişimi hemen kesmek için web’den korunan bağlantıyı değiştirin. Ya da API ile yerinde parola yenilemenin mevcut alıcılara etkisini öğrenin.",
  "category": "sharing",
  "articleSlug": "share-change-password",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/shares/[id].ts, apps/api/src/pages/api/shares/[id].unit.test.ts, apps/api/src/lib/share/apply-update.ts, apps/api/src/lib/share/update.ts, apps/api/src/lib/auth.ts, apps/api/src/lib/share/access.ts ve apps/api/src/pages/api/share/[token]/unlock.ts üzerinden yerelde kaynak incelemesi yapıldı. Web’in oluşturma ve geçersiz kılma sunduğu ama yerinde düzenleme sunmadığı; geçersiz kılmanın anlık ve geri alınamaz olduğu; API PATCH’in URL’yi koruduğu; parola yenilemenin hata sınırını sıfırladığı; açma izinlerinin belirtece bağlı 30 dakika sürdüğü; alıcı doğrulamasının ayrı olduğu ve zorunlu parola/tam kilit ilkelerinin parola kaldırmayı engellediği doğrulandı. Mevcut oluşturma görüntüsü incelendi ve doğru kaldı. Dar kapsamlı kaynak düzeltmesi, 2026-10-23 tarihinde apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/pages/api/share/[token]/download-all.ts ve src/components/share/ShareShell.astro üzerinden kontrol edildi. Güncel dosya grubu alanları ve ZIP davranışı düzeltildi; yok sayılan grup denetimleri veya tüm görsellerde türev sözü vermemek için genel indirme yönergeleri sınırlandırıldı. Mevcut tam makale inceleme tarihi ve görüntüler özgün kapsamını korur. Canlı paylaşım yapılmadı.",
  "related": [
    "hc-password-link",
    "hc-revoke-link",
    "hc-share-preflight-private-window",
    "hc-named-recipients"
  ],
  "keywords": [
    "paylaşım bağlantısı parolasını değiştirme",
    "dosya paylaşımı parolasını yenileme",
    "parolalı bağlantıyı değiştirme",
    "eski paylaşım URL’sini geçersiz kılma",
    "paylaşımda mevcut erişim",
    "dosya.dev bağlantı parolası"
  ],
  "sourceRevision": 4,
  "sourceHash": "1e1a582719ee7f83c5b4bf641b615fb2b73946bc72d3da938204a62f9c288688"
}
---
Güncel web uygulaması mevcut paylaşım bağlantısı parolası için düzenleyici sunmaz. Web’de parola değiştirmek, eski URL’yi geçersiz kılıp yeni bağlantı oluşturmak demektir. Eski belirteçten hizmet hemen kesilir; alıcı erişimi açık biçimde sonlanır.

API, aynı URL’yi koruyarak etkin bağlantının parolasını yerinde değiştirebilir. Erişim sonucu farklıdır: açma izni olan alıcılar 30 dakikalık izin dolana kadar yetkili kalabilir. Değiştirme nedenine uygun akışı seçin.

## Adımlar

### Doğru yenileme yöntemini seçin

- Yanlışlıkla açığa çıkma, alıcı çıkarma veya eski URL’den erişimin hemen bitmesi gereken olayda **geçersiz kılıp yenisini oluşturun**.
- **API ile yerinde güncellemeyi**, yalnızca aynı URL önemliyse ve kalan 30 dakikalık tarayıcı izni kabul edilebiliyorsa kullanın.
- İkisi de önceden indirilmiş, dışa aktarılmış veya görüntüsü alınmış dosyaları geri çekmez.

### Web’de bağlantıyı değiştirmeden önce

- Ayrıntıyı açıp hedef adı, URL, durum, **Erişim**, **Parola**, süre ve indirme ayarını doğrulayın.
- Onaydan hemen sonra eski URL’nin kapanacağını etkin alıcılara bildirin.
- En az sekiz karakterli yeni parola seçin. Eski bağlantıdan ve hesap parolanızdan farklı olsun.
- Yeni bağlantıda korunacak tüm denetimleri kaydedin: belirli alıcılar, süre, salt görüntüleme, üstveri kaldırma, indirme sınırı ve başlık.
- Mümkünse yeni URL ve parolayı ayrı kanallardan gönderin.

### Eski URL’yi geçersiz kılın

1. **Paylaşıldı → Paylaştıklarım** bölümünü açıp doğru satırı bulun.
2. Ayrıntı sayfasında **Parola: Ayarlı** bilgisini doğrulayın.
3. **Geçersiz kıl** veya **Bağlantıyı geçersiz kıl** seçin.
4. Onayı okuyun: onayladığınız anda URL’yi taşıyan herkes erişimi kaybeder, erişim günlüğü kalır ve işlem geri alınamaz.
5. **Bu bağlantıyı geçersiz kıl** içinde **Bağlantıyı geçersiz kıl** seçin. Pencere erişimin hemen bittiğini ve geri alınamadığını belirtir.
6. Eski URL’yi gizli pencerede açıp **Link revoked** gösterdiğini doğrulayın.

Geçersiz kılma, önceden açmış tarayıcıda da belirteci bitirir. İçerik veya indirmeden önce bağlantı durumu yeniden kontrol edildiği için eski parola izni geçersiz bağlantıyı diriltemez.

### Yeni parolalı bağlantıyı oluşturun

1. **Dosyalar** bölümünü açıp aynı dosya, klasör veya seçili dosya grubunu bulun.
2. Paylaşımı açın. Belirli alıcılar için **E-postayla**, URL’yi alan herkes için **Bağlantıyla** seçin.
3. Gereken süreyi ayarlayıp **Gelişmiş ayarlar** bölümünü açın.
4. **Parola (isteğe bağlı)** altına yeni değeri girin. Yer tutucu **En az 8 karakter** der.
5. Gereken **Salt görüntüleme**, **Fotoğraf üstverilerini kaldırın.**, **İndirme sınırı**, **Başlık** ve alıcı listesini yeniden uygulayın.
6. **Bağlantı oluştur** veya **Gönder** seçin.
7. Yeni URL’yi yeni gizli pencerede açın. Eski parolanın **Incorrect password** döndürdüğünü, yenisinin açtığını doğrulayın.
8. Yeni URL ve parolayı amaçlanan alıcılara gönderin. Geçersiz adresi tutan mesaj, belge veya otomasyonu güncelleyin.

Dosya grubunu değiştirirken güncel oluşturma uç noktası parola, süre, alıcılar, başlık ve mesajı uygular; salt görüntüleme, üstveri kaldırma ve indirme sınırını yok sayar. Gereken salt görüntüleme veya sınırı göndermeden önce mobil bağlantı düzenleyicisinden ayarlayıp doğrulayın. Oluşturma kutularının uyguladığını varsaymayın.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp"><img src="/screenshots/share-password-2026-10-10.webp" alt="Gelişmiş ayarlar açık, yeni parola girilmiş ve Bağlantı oluştur hazır dosya.dev Paylaşım penceresi." width="454" height="748" loading="lazy" decoding="async" /></a>
  <figcaption>Yeni sırrı <strong>Gelişmiş ayarlar</strong> altında girip <strong>Bağlantı oluştur</strong> seçin. Bu, web akışında yeni URL oluşturur. <a href="/screenshots/share-password-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Değiştirme sonrası mevcut alıcı erişimi

Geçersiz URL, parola çerezi olan alıcıda da hemen durur. Yeni bağlantının belirteci farklıdır; eski alıcı doğrulama ve parola izinleri taşınmaz. Belirli alıcılar yeni kısıtlı URL’de adreslerini doğrulamalı; iki denetim açıksa sonra yeni parolayı girmelidir.

Yeni parola çalışma alanı izinlerini değiştirmez. Yalnızca yeni herkese açık bağlantıdan erişimi denetler. Yerel kopyayı saklamış alıcı onu tutar.

## API ile yerinde parola değişimi

`PATCH /api/shares/:id`, aynı belirteç ve URL’yi koruyarak parola ayarlayabilir. Çağıran bağlantıyı yönetebilmelidir: `view_all_shares` yetkili üye veya rolü `view_own_shares` içeren oluşturan.

Yerinde güncelleme:

- yeni değeri özetler; asla düz metin tutmaz;
- hatalı açma sayacını ve geçici kilitlenmeyi sıfırlar;
- boş olmayan parolada en az sekiz karakter ister;
- URL, indirme sayısı, alıcılar ve dokunulmayan denetimleri korur;
- yeni açma denemesinde yeni parola ister;
- imzalı izin parola özetine değil belirtece bağlı olduğu için mevcut açma çerezini geçersiz kılmaz.

Parola açma izni 30 dakika sürer. Yerinde yenilemeden hemen önce açmış tarayıcı, mevcut izni dolana kadar devam edebilir. Aralık kabul edilemiyorsa geçersiz kılıp yenisini oluşturun.

## Çalışma alanı ve kilit kuralları

- Çalışma alanı her paylaşımda parola isteyebilir. Kaldırmak `share_password_required` reddini döndürür.
- Tam kilit bağlantısı parolalı kalmalıdır. Aynı güncelleme önce kilit modunu değiştirmedikçe parolayı temizlemek `share_lock_mode_needs_password` döndürür.
- Geçersiz bağlantı **This link has been revoked and can no longer be changed** döndürür. Başka bağlantı oluşturun.
- Parola hataları sınırlanır. Herkese açık açma yolu, belirteç ve IP başına 15 dakikada beş deneme tanır; bağlantıya ardışık hata kilitlenmesi de uygular.
- Alıcı e-posta doğrulaması bağımsızdır. Parola değiştirmek davetli adres eklemez veya çıkarmaz.

## Beklenen sonuç

Web’de eski URL’nin geçersiz olduğunu ve yeninin gizli pencerede yeni parolayı istediğini doğrulayın. Yeni satır ve parola göstergesi için **Paylaşıldı → Paylaştıklarım** bölümünü kontrol edin.

API yenilemesinde aynı URL’yi mevcut paylaşım çerezi olmayan tarayıcıdan deneyin. Eski parolanın reddedildiğini ve yeninin çalıştığını doğrulayın. Sonra güncelleme öncesi izinlerin 30 dakikalık süresini hesaba katın.

## Sorun giderme

**Parolayı değiştir düğmesi yok.** Güncel web arayüzünde beklenir. Bağlantıyı geçersiz kılıp yenisini oluşturun.

**API yenilemesi sonrası eski URL hâlâ içerik gösteriyor.** Tarayıcıda mevcut açma izni olabilir. 30 dakikalık süreyi bekleyin veya erişim hemen bitecekse geçersiz kılın.

**Eski parola yeni URL’yi açıyor gibi.** Yeni belirteci kopyaladığınızı doğrulayıp yeni gizli pencere kullanın. Zaten açılmış oturum, aynı URL’li API testini yanıltabilir.

**Yeni bağlantı parolasız açılıyor.** **Paylaşıldı → Paylaştıklarım** altında parola göstergesini kontrol edin. Yoksa o bağlantıyı geçersiz kılıp Parola alanını göndermeden doldurarak yeniden oluşturun.

**Belirli alıcı yeni bağlantıyı açamıyor.** Adresin yeni bağlantının davetli listesinde olduğunu doğrulayın. Önce o e-postayı doğrulayıp sonra bağlantı parolasını girmelidir.

## İlgili kılavuzlar

- [Paylaşım bağlantısına parola ekleyin](/sharing/password-link)
- [Paylaşım bağlantısını geçersiz kılın](/sharing/revoke-link)
- [Bağlantıyı gizli pencerede deneyin](/sharing/share-preflight-private-window)
- [Bağlantıyı belirli alıcılarla sınırlayın](/sharing/named-recipients)
