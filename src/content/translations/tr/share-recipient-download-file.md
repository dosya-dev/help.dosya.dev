---
{
  "articleId": "hc-share-recipient-download-file",
  "locale": "tr",
  "revision": 1,
  "title": "Paylaşımdan indirmeye izin verilen dosyayı indirin",
  "summary": "Gerekli erişim kontrollerini tamamlayıp Download seçeneğini kullanın. Yalnızca görüntüleme, indirme sayısı, arşiv boyutu ve kesilen aktarım sonuçlarını ayırt edin.",
  "category": "sharing",
  "articleSlug": "share-recipient-download-file",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde güncel kaynak davranışı yerel olarak incelendi. Üretime dağıtım doğrulanmadı. Kaynaklar: apps/api/src/lib/share/access.ts, src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/lib/share/downloads.ts. 2026-10-23 tarihli dar kaynak düzeltmesi src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/share/[token]/unlock.ts ve apps/api/src/lib/share/apply-update.ts üzerinden kontrol edildi. Güncel dosya grubu ZIP teslimi ve ağ hatasından kurtarma açıklandı. Yanıtın gelmemesi isteğin işlenmediğini kanıtlamaz. Parola değişikliği ayrı belirteç/IP deneme sınırını sıfırlamaz. Mevcut tam inceleme tarihi ve ekran görüntüleri ilk kapsamını korur. Üretimde alıcı işlemi yapılmadı.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "paylaşım alıcısı dosya indirme",
    "Paylaşım bağlantısına alıcı erişimi",
    "dosya.dev yardım",
    "dosya paylaşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "9d1bcb396bb183aaa934d54842b8c4e7589d45fd6e677e6510429ab6d5e2b7e7"
}
---
Erişimden sonra indirilebilir öğede **Download · size** görünür. Klasör ve çok dosyalı dosya grubu sayfalarında, erişim ve indirme ilkeleri izin veriyorsa **Download all · size** ile ZIP sunulur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-download-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" alt="Paylaşım kontrollerini tamamlama, kullanılabilir dosya veya klasör indirme işlemini seçme, View only durumunu ele alma ve kaydedilen adla baytları doğrulama için dört adımlı şema." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Yalnızca dosya.dev’in sunduğu alıcı işlemini kullanın. Arşiv ve ilke sınırlarına uyup tamamlanan yerel dosyayı gösterilen öğeyle karşılaştırın. <a class="workflow-map-full" href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Tam paylaşım URL’sini açın. Özelse davet edilen e-postanın kodunu doğrulayın. Parolalıysa göndericinin parolasını girin. dosya.dev hesabı gerekmez.
2. Üst çubuktaki ad, boyut ve dosya türünü doğrulayın. Klasör veya dosya grubunda tümü yerine tek dosya gerekiyorsa önce ilgili kutucuğu açın.
3. Tek öğe için **Download · size** seçin. Klasör veya çok dosyalı dosya grubunda **Download all · size**, görünen paylaşılan dosyaları tek ZIP’e toplar. Sınır 10.000 öğe ve 5 GiB’dir. Yalnızca o dosya için önce kutucuğunu açın.
4. Alt panelde **View only** yazıyorsa indirme işlemi sunulmaz ve alıcı bunu geçersiz kılamaz. Göndericiden indirilebilir yeni bağlantı isteyin. Ekran görüntüsü almak yine mümkündür ama asıl dosyanın yerini tutmaz.
5. **This link has reached the number of downloads its sender allowed.** görünüyorsa denemeyi tekrarlamayın. Gönderici mobil uygulamada sınırı artırmalı veya kaldırmalı ya da başka bağlantı vermelidir.
6. Tarayıcı indirmesi bitene kadar bekleyin. Yerel dosya adı ve bayt boyutunu sayfayla karşılaştırın. Ağ kesintisinden sonra bağlantı etkin kaldığı sürece aynı bağlantıdan yeniden deneyin.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Kilitli veya alıcıyla sınırlı paylaşım indirme kontrollerini göstermeden önceki alıcı erişim ekranı." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Önce gösterilen erişim kontrolünü tamamlayın. Sonra alıcı paneli indirme işlemini veya yalnızca görüntüleme nedeniyle reddi gösterir. <a href="/screenshots/password-recipient-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

İzin verilen dosya veya klasör/dosya grubu arşivi seçili indirme işlemiyle gelir. Kaydedilen dosyaları doğrulayın. Gösterilen toplam kaynak boyutu sıkıştırılmış ZIP boyutu değildir. İlke nedeniyle reddedilen işlemler açıkça belirtilir.

Arşiv reddedilirse **Too many files to archive at once (max 10000)** veya **Archive too large (max 5 GiB)** gösterilir.
**Kaynağın silinmesi, bağlantının geçersiz kılınması, süresinin dolması veya bölge kısıtlaması önceden geçerli URL’yi kullanılamaz yapabilir.**

## İlgili kılavuzlar

- [Kullanılamayan bağlantıyı açın](/sharing/unavailable-link)
- [Alıcı doğrulamasını kullanın](/sharing/share-recipient-verification)
