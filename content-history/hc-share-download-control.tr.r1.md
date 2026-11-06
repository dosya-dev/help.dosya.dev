---
{
  "articleId": "hc-share-download-control",
  "locale": "tr",
  "revision": 1,
  "title": "Paylaşım bağlantısının indirme erişimini seçin",
  "summary": "Paylaşım oluştururken olağan indirme, Salt görüntüleme veya indirme sayısı sınırını seçin. Sonra alıcı sonucunu deneyin.",
  "category": "sharing",
  "articleSlug": "share-download-control",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde güncel web Paylaşım penceresi, salt görüntüleme/indirme sınırı, Paylaşıldı listesi, analiz ayrıntısı, alıcı indirme denetimi ve oluşturma API’si yerel kaynak ve ilgili testlerle incelendi. Mevcut web bağlantısı yerinde düzenlenmez; ilke değişimi geçersiz kılma ve yeni bağlantı gerektirir. Görsel yalıtılmış örnek dosya kullanır. Dar kapsamlı kaynak düzeltmesi, 2026-10-23 tarihinde apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/pages/api/share/[token]/download-all.ts ve src/components/share/ShareShell.astro üzerinden kontrol edildi. Güncel dosya grubu alanları ve ZIP davranışı düzeltildi; yok sayılan grup denetimleri veya tüm görsellerde türev sözü vermemek için genel indirme yönergeleri sınırlandırıldı. Mevcut tam makale inceleme tarihi ve görüntüler özgün kapsamını korur. Canlı paylaşım yapılmadı.",
  "related": [
    "hc-create-link",
    "hc-share-disable-downloads",
    "hc-share-preflight-private-window"
  ],
  "keywords": [
    "dosya paylaşımı indirme denetimi",
    "salt görüntüleme paylaşım bağlantısı",
    "dosya indirmelerini sınırlama",
    "dosyaları indirmesiz paylaşma",
    "güvenli bulut dosyası paylaşımı"
  ],
  "sourceRevision": 3,
  "sourceHash": "e33aa68d870f36455ba4ccd67b1e16b88b925364e9b3fb610c52a4a04288ece4"
}
---
dosya.dev, alıcının dosya veya klasörü nasıl alacağını seçmenizi sağlar. Bağlantıyı oluşturmadan indirme ilkesini ayarlayıp son alıcı sayfasını deneyin. Web, etkin bağlantının ilkesini yerinde düzenlemez; değiştirmek yeni URL gerektirir.

## Başlamadan önce

- Etkin çalışma alanını ve tam dosya/klasörü doğrulayın. Bu oluşturma akışının indirme denetimleri dosya grubuna uygulanmaz; uç nokta salt görüntüleme ve sayı alanlarını yok sayar. Tek dosya/klasör bağlantısı kullanın veya oluşan grubu mobilde düzenleyip göndermeden kayıtlı denetimleri doğrulayın.
- Alıcının özgün dosyaya mı, önizlemeye mi, sınırlı indirmeye mi ihtiyacı olduğunu belirleyin.
- Yeni gönderim ilkesini doğrularken gizli olmayan test içeriği kullanın.
- Parolaları ve yayımlanmamış URL’leri görüntü ve destek mesajlarına koymayın.

## Doğru denetimi seçin

| Ayar | Alıcı davranışı | Ne zaman kullanılır? |
| --- | --- | --- |
| Olağan bağlantı | Alıcı mevcut indirme denetimlerini kullanabilir. | Özgün yerel kopya gerektiğinde. |
| **Salt görüntüleme** | Desteklenen içerik indirme düğmesi olmadan açılır. Görsel davranışı biçime bağlıdır: desteklenen çözücüler küçültülmüş önizleme üretir; bazı biçimler özgün baytları satır içinde sunar. | İnceleme yeterliyse ve özgünün indirme olarak sunulmasını istemiyorsanız. |
| **İndirme sınırı** | Bağlantı ayarlı tam sayı sınırına ulaşana kadar indirme çalışır. | Belirli sayıda mantıksal bayt oturumundan sonra erişim bitecekse; uygun önizleme de sayaç kullanabilir. |

İndirme sınırını diğer oluşturma ayarlarıyla birleştirebilirsiniz. **Salt görüntüleme** ile alıcının özgünü indireceği beklentisini birleştirmeyin.

## Adımlar: yeni bağlantıda indirme erişimini ayarlayın

1. **Dosyalar** içinde etkin çalışma alanını doğrulayıp tam dosya veya klasörü seçin.
2. **Paylaş** penceresini açıp **Bağlantıyla** veya **E-postayla** seçin.
3. Süreyi ve gereken belirli alıcıları ayarlayın.
4. **Gelişmiş ayarlar** bölümünü açın.
5. Yalnızca önizleme için **Salt görüntüleme** seçin. Açıklama, indirme düğmesi olmadığını ve görünür içeriğin yine kaydedilebildiğini belirtmelidir.
6. İndirme açık ama sayılı olsun istiyorsanız **Salt görüntüleme** kapalı kalsın. **İndirme sınırı** alanına en az 1 tam sayı girin. Ayarlı sayı sınırı istemiyorsanız boş bırakın.
7. Parola, üstveri, başlık ve mesajı inceleyip bağlantıyı oluşturun veya gönderin.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp"><img src="/screenshots/share-password-2026-10-10.webp" alt="Bağlantı öncesi Parola ve Salt görüntüleme kutusunu gösteren, Gelişmiş ayarlar açık dosya.dev Paylaşım penceresi." width="454" height="748" loading="lazy" decoding="async" /></a>
  <figcaption>Bağlantıyı oluşturmadan <strong>Gelişmiş ayarlar</strong> açın. Alıcıda indirme sunulmamalıysa <strong>Salt görüntüleme</strong> seçin. <a href="/screenshots/share-password-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Alıcı deneyimini sınayın

1. Son bağlantıyı sahip olarak oturum açmadığınız gizli tarayıcıda açın.
2. Parola veya belirli alıcı doğrulamasını geçin.
3. **Salt görüntüleme** için öğenin açıldığını ve indirme görünmediğini doğrulayın.
4. Sınırlı indirmede, yalnızca bir sayaç tüketebiliyorsanız zararsız test yapın. İndirmenin bittiğini doğrulayıp analizi inceleyin.
5. **Paylaşıldı** bölümüne dönüp tam bağlantıyı açın. Sağdaki **Bağlantı denetimleri** panelini kontrol edin. Duruma göre **İndirmeler: Salt görüntüleme** veya **İndirmeler: İzinli** göstermelidir.

## Beklenen sonuç

Son bağlantı istenen alıcıya açılır; oluşturma ilkesine uyar. Salt görüntüleme indirmeyi kaldırır. İzinli bağlantı ayarlı sınıra ulaşana kadar dosyayı sunar. Ayrıntı sayfası uygun indirme durumunu bildirir.

## Mevcut bağlantıyı değiştirin

Web, indirme ilkesini bağlantı oluşturulurken kaydeder. Etkin bağlantıyı değiştirmek için:

1. **Paylaşıldı → Paylaştıklarım** bölümünü açın. Kaynak, oluşturma zamanı ve URL ile mevcut bağlantıyı belirleyin.
2. Korunacak alıcı, parola, süre, üstveri kaldırma, indirme sınırı ve başlığı kaydedin.
3. Eski bağlantıyı geçersiz kılın.
4. Özgün öğeden yeni indirme ilkesi ve gereken ayarlarla bağlantı oluşturun.
5. İki URL’yi de deneyin. Eski adres kullanılamaz veya geçersiz olmalı; yenisi amaçlanan alıcı davranışını göstermelidir.
6. Yeni URL’yi alıcılara gönderip öncekinin kaldırıldığını söyleyin.

## Sınırlar ve önemli ayrıntılar

- **Salt görüntüleme**, desteklenen dosya.dev indirme yollarını kaldırır. Ekran görüntüsü, fotoğraf, ekran kaydı veya elle kopyalamayı önleyemez.
- Sınır, uygun önizlemeler dâhil mantıksal bayt oturumlarını sayar; tam yerel dosyanın kaydedildiğinin kanıtı değildir. Alıcı tarafı testiniz sayının bir kısmını tüketebilir.
- Tarayıcı önizlemesi ve tür desteği değişir. Tür önizlenemiyorsa salt görüntüleme beklenenden az yararlı olabilir.
- Geçersiz kılıp yenisini oluşturmak URL’yi değiştirir. Eski adresli yer imi ve mesajlar otomatik güncellenmez.
- Çalışma alanı ilkesi, dosya kilidi, süre, alıcı ve plan sınırları ek denetim getirebilir.

## Sorun giderme

**Salt görüntüleme yok.** Güncel web’de yeni bağlantı oluşturduğunuzu doğrulayıp **Gelişmiş ayarlar** bölümünü açın. Hâlâ yoksa rol ve paylaşım ilkesini kontrol edin.

**Alıcı hâlâ Download görüyor.** Eski yerine yeni URL’yi açtığını doğrulayın. **Paylaşıldı** içinden açıp **İndirmeler** durumunu kontrol edin.

**İndirme beklenenden erken durdu.** Ayarlı sınırı ve analizi kontrol edin. Sahip testi veya tekrar eden alıcı etkinliği sayıyı kullanmış olabilir.

**Dosya önizlenemiyor.** Aynı tür için zararsız test bağlantısı oluşturun. Desteklenmiyorsa salt görüntülemenin çalışacağını söylemeden alıcıya uygun başka yöntem seçin.

## İlgili kılavuzlar

- [Paylaşım bağlantısı oluşturun](/sharing/create-link)
- [Mevcut bağlantıda indirmeyi kapatın](/sharing/share-disable-downloads)
- [Paylaşımı gizli pencerede deneyin](/sharing/share-preflight-private-window)
