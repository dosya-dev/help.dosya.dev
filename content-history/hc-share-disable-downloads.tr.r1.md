---
{
  "articleId": "hc-share-disable-downloads",
  "locale": "tr",
  "revision": 1,
  "title": "Paylaşım bağlantısında indirmeyi kapatın",
  "summary": "Etkin URL yerine salt görüntüleme bağlantısı oluşturun. Dosya ve klasör indirmesinin engellendiğini doğrulayıp alıcılara yeni adresi gönderin.",
  "category": "sharing",
  "articleSlug": "share-disable-downloads",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/share-modal.tsx, apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/api/src/lib/share/access.ts, apps/api/src/lib/share/lock-gate.ts, apps/api/src/lib/share/view-only-image.ts, apps/api/src/lib/share/view-only-image.unit.test.ts, apps/api/src/lib/share/download-session.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts ve ilgili paylaşım indirme testleriyle yerelde kaynak incelemesi yapıldı. Web denetiminin yalnızca oluştururken kullanıldığı, anlık sonlandırıcı geçersiz kılma, hedefte etkin salt görüntüleme, önizleme aileleri, biçime göre türev/doğrudan bayt/ret davranışı, klasör ZIP reddi, önizleme bayt oturumu sayımı, kalıcı alıcı izinleri, ayrı bağlantı sonucu/e-posta tamamlanması ve ayarlı kilitle kişisel açmanın farkı doğrulandı. Gerçek Gelişmiş ayarlar görüntüsü doğru kaldı. Dar kapsamlı kaynak düzeltmesi, 2026-10-23 tarihinde apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/pages/api/share/[token]/download-all.ts ve src/components/share/ShareShell.astro üzerinden kontrol edildi. Güncel dosya grubu alanları ve ZIP davranışı düzeltildi; yok sayılan grup denetimleri veya tüm görsellerde türev sözü vermemek için genel indirme yönergeleri sınırlandırıldı. Mevcut tam makale inceleme tarihi ve görüntüler özgün kapsamını korur. Canlı paylaşım yapılmadı.",
  "related": [
    "hc-create-link",
    "hc-folder-link",
    "hc-revoke-link",
    "hc-share-preflight-private-window"
  ],
  "keywords": [
    "dosya paylaşımında indirmeyi kapatma",
    "salt görüntüleme bulut bağlantısı",
    "indirme düğmesiz dosya paylaşma",
    "indirmeye açık bağlantıyı değiştirme",
    "salt görüntülemeyle klasör paylaşma",
    "güvenli önizleme bağlantısı"
  ],
  "sourceRevision": 4,
  "sourceHash": "43918f00ce7c0ae3205667bb5c4bd3c44058d09ba516100e45ec3b1c4c87f68c"
}
---
Web uygulaması **Salt görüntüleme** ayarını bağlantı oluşturulurken yapar. Mevcut URL’de indirmeyi kaldırmak için geçersiz kılıp aynı hedefe **Salt görüntüleme** seçili yeni bağlantı oluşturun. Adres farklıdır; her alıcı yeni URL’yi almalıdır. Bu oluşturma akışı tek dosya veya klasör içindir. Güncel grup uç noktası salt görüntüleme alanını yok sayar. Dosya grubunda göndermeden önce mobil düzenleyiciyle ayarlayıp doğrulayın.

## Başlamadan önce

- **Paylaşıldı → Paylaştıklarım** içinde tam etkin satırı belirleyin. Hedef, alıcı, parola, süre ve indirme sınırını not edin. Yeni bağlantıya otomatik kopyalanmazlar.
- Alıcıları eski URL’nin hemen biteceği konusunda uyarın. Geçersiz kılma geri alınamaz.
- Dosya türünün tarayıcı önizlemesinde açıldığını doğrulayın. Salt görüntüleme ek olarak indirme baytlarını reddeder; desteklenen önizlemesi olmayan öğe alıcı için kullanılamaz olabilir.
- Sınırı anlayın: düğmeyi kaldırmak olağan kaydetmeyi azaltır. Görünen bilgi yine fotoğraflanabilir, yazıya geçirilebilir veya ekrandan alınabilir.

## Adımlar

1. **Paylaşıldı** bölümünü açıp **Paylaştıklarım** üzerinde kalın. İndirmesi duracak bağlantıyı bulun.
2. Ayrıntıda **İndirmeler** değerinin **İzinli** olduğunu doğrulayın. Başvuru için URL’yi değil hedef adını kopyalayın.
3. Listeye dönüp **Geçersiz kıl** seçin, uyarıyı onaylayın. Eski belirteç hemen **This share link has been revoked** döndürür; geri yüklenemez.
4. **Dosyalar** bölümünü açıp aynı dosya/klasörü bulun; **Paylaş** seçin.
5. Herkese açık URL için **Bağlantıyla** kullanın. Belirli adresler doğrulanmalıysa **E-postayla** ve **Yalnızca bu kişiler açabilir.** seçili kalsın.
6. **Bağlantı süresi** ayarını inceleyip **Gelişmiş ayarlar** bölümünü genişletin; **Salt görüntüleme.** seçin. Olağan ek indirmeyi engeller. Pencere görselleri düşük çözünürlüklü önizleme olarak özetler; gerçek bayt davranışı aşağıdaki gibi biçime bağlıdır.
7. Eski gönderimin **Paylaşıldı** ayrıntısından gereken parola, süre, belirli alıcı modu ve üstveri seçimini yeniden girin. Hiçbiri otomatik taşınmaz.
8. Alıcı moduna göre eski gönderim yerine **Bağlantı oluştur** veya **Gönder** kullanın:
   - **Bağlantıyla** için **Bağlantı oluştur** seçin. **Paylaşım bağlantısı oluşturuldu** altındaki adresi kopyalayıp **Tamam** kullanın; kopyayı gizli açın.
   - **E-postayla** için **Gönder** seçin. Gönderim sayısını ve hatalı adresleri not edin. Pencerenin sıfırlanıp kapanmasını bekleyin. **Paylaşıldı → Paylaştıklarım** bölümünü açıp yeni satırdan URL alın. Davetli posta kutusuyla gizli test yapın; e-posta modu oluşturulan bağlantı sonucu göstermez.
9. Önizlenebilir dosyanın indirme olmadan açıldığını doğrulayın. Uygun salt görüntüleme önizlemesi, ilk baytlar sunulunca ayarlı indirme hakkından birini yine kullanır. Aynı dosyanın Range istekleri bu kullanımı yalnızca aynı bir saatlik imzalı oturumda paylaşır. Başkasına ayrılmış tek indirmelik bağlantıda bu bayt testini yapmayın. Klasörde görünür ağaca göz atıp **Download all** olmadığını doğrulayın.
10. **Bağlantıyla** bağlantısını elle dağıtın. **E-postayla** davetleri **Gönder** ile gitmiştir; bildirilen hataları düzeltin. İki modda da **Geçersiz kılındı** belirtecine giden mesaj, yer imi ve belgeleri güncelleyin.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp">
    <img src="/screenshots/share-password-2026-10-10.webp" alt="Yeni bağlantı oluşturmak için Paylaşım Gelişmiş ayarlar görünümü; parola alanının altında Salt görüntüleme denetimi." width="454" height="748" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Salt görüntüleme.</strong> seçeneğini yeni URL’yi oluşturmadan işaretleyin. Ayar yeni bağlantıya aittir; mevcut olanı değiştirmez. <a href="/screenshots/share-password-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Beklenen sonuç

Özgün adres kalıcı olarak geçersizdir. Yeni bağlantı desteklenen önizlemeleri dosya veya klasör arşivi indirmeden açar. Sahip ayrıntısında **İndirmeler: Salt görüntüleme** görünür; gelecekteki erişim için yalnızca yeni URL gönderilir.

## Beklenen alıcı davranışı

- Olağan indirme isteği **This file is view-only. Downloads are not allowed.** ile reddedilir.
- Klasör arşivi isteği **This folder is view-only. Downloads are not allowed.** ile reddedilir.
- Önizlenebilir belge, medya ve görseller satır içinde açılabilir. JPEG, PNG ve HEIC; uzun kenarı en fazla 1.600 px olan WebP türevine yeniden kodlanır.
- Bu yolda WebP, AVIF, GIF, SVG, BMP ve ICO çözücüsü yoktur; tarayıcı özgün baytları satır içinde alır. Salt görüntüleme, her önizlenebilir görselde özgün baytların saklanacağını garanti edemez.
- ZIP engelliyken klasörlere göz atılabilir. İndirme sınırı varsa uygun alt öğe önizlemesi açmak yine bir indirme sayılır. Salt görüntüleme sayacı aşmaz.
- Desteklenmeyen türler yalnızca URL alıcıda olduğu için indirilebilir olmaz.
- Geçersiz kılmadan önce indirilenler alıcının cihazında kalır. Salt görüntüleme kopyaları geri çekemez.

Hedefin ayarlı kilidi de sonucu belirleyebilir. Çalışma alanında **Salt görüntüleme** ayarlı dosya, bağlantısında seçilmemiş olsa da salt görüntülenir. Hedef veya üst klasör **Full lock** olursa alıcıdan çalışma alanı parolası istemek yerine herkese açık bağlantı kullanılamaz olur.

## Kilitler ve açma izinleri

Üyenin kişisel klasör/dosya açması o oturum açmış üye için geçerlidir; herkese açık paylaşımı zayıflatmaz. Tam kilitli hedefi paylaşılabilir yapamaz, salt görüntülemede indirmeyi açamaz ve ayarlı hedef kilidi sürerken genel bağlantıyı diriltemez.

Ayarlı kilidi değiştirmek daha geniş etkili çalışma alanı işlemidir. Yetkili sahibin karar vermesini isteyin veya hedefi koruyup uygun kopyayı paylaşın.

## Sorun giderme

**Salt görüntüleme yok.** Güncel **Paylaşım** penceresinde **Gelişmiş ayarlar** bölümünü genişletin. Bağlantı oluşturulamıyorsa rolün **Paylaşım bağlantısı oluştur** iznini ve çalışma alanı ilkesini kontrol edin.

**Eski URL açık sekmede içerik gösteriyor.** Önceden çizilmiş sayfa geçerli sonlandırma testi değildir. Tam URL’yi yenileyin veya gizli açın; yeni API erişimi reddedilmelidir.

**Alıcıda indirme düğmesi var.** Tam adresi **Paylaşıldı → Paylaştıklarım** içindeki yeni bağlantıyla karşılaştırın. Ayrıntıda **İndirmeler: Salt görüntüleme** bilgisini doğrulayın. Aynı hedefe birden fazla bağlantı olabilir; birini değiştirmek diğerlerini değiştirmez.

**Alıcı öğeyi önizleyemiyor.** Bağlantı doğru biçimde salt görüntüleme olsa da türün uygun satır içi görüntüleyicisi olmayabilir. JPEG, PNG ve HEIC’de 32 MiB üstü veya sunucunun çözemediği kaynak, özgüne dönmek yerine reddedilir. İndirme kapalı kalmalıysa dönüştürün veya önizlenebilir kopya sağlayın.

**Klasör ZIP’i yok ama tekil önizlemeler çalışıyor.** Salt görüntüleme klasöründe beklenir. Her ilk mantıksal önizleme bayt oturumu ayarlı indirme hakkını yine tüketebilir. Salt görüntüleme değilse indirme sayısını, ücretsiz plan aktarım kotasını ve arşivin 10.000 kayıt/5 GiB sınırını da kontrol edin.

## Sık sorulan sorular

### Aynı URL’de indirmeyi geri açabilir miyim?

Güncel web akışı bu alanı yerinde düzenlemez. **Salt görüntüleme** kapalı yeni bağlantı oluşturup eskiyi geçersiz kılın. Kimlik doğrulamalı paylaşım API’sinin daha geniş güncelleme yetenekleri, mevcut web denetimlerinin sunduklarını değiştirmez.

### Salt görüntüleme ekran görüntüsünü önler mi?

Hayır. dosya.dev’in sunduğu bayt ve denetimleri değiştirir. Kişinin cihazında görünen içeriği kaydetmesini önleyemez.

### Parola da indirmeyi kapatır mı?

Hayır. Parola girişi sınırlar. Kilidi açan alıcı indirmeden önizlemeliyse ayrıca **Salt görüntüleme** seçin.

## İlgili kılavuzlar

- [Paylaşım bağlantısı oluşturup deneyin](/sharing/create-link)
- [Klasörü tek URL ile paylaşın](/sharing/folder-link)
- [Paylaşım bağlantısını kalıcı geçersiz kılın](/sharing/revoke-link)
- [Alıcı görünümünü gizli pencerede deneyin](/sharing/share-preflight-private-window)
