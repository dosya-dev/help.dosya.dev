---
{
  "articleId": "hc-favourite-file",
  "locale": "tr",
  "revision": 1,
  "title": "Dosyayı Favoriler’e ekleyin",
  "summary": "Dosyalar’dan Favoriler’e dosya kısayolu ekleyin. Görünürlük ve çalışma alanı kurallarını anlayın; yıldız veya liste güncellenmezse sorunu giderin.",
  "category": "files",
  "articleSlug": "favourite-file",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/web/src/components/files-sidebar.tsx, apps/web/src/components/file-viewer.tsx, apps/mobile/src/files/FileActionsSheet.tsx, apps/mobile/src/files/mutationHooks.ts, apps/api/src/pages/api/favourites.ts ve apps/api/src/pages/api/favourites.unit.test.ts ile yerelde incelendi. Üretim hizmetinde favori eklenmedi.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "dosyayı favorilere ekleme",
    "favoriler ve gruplar",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "df1f27526bb4c2e639856b3f79965dfc47634b7e889383120035fb4a0f48cf97"
}
---
Favori, mevcut bulut dosyasına kişisel kısayoldur. Ek depolama alanı tüketmez, dosyayı taşımaz ve diğer çalışma alanı üyeleriyle paylaşılmaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/favourite-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/favourite-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/favourite-file-workflow-map-2026-10-14.webp" alt="Dosyalar işlem menüsü, Favorilere ekle komutu, dolu yıldız ve kenar çubuğu kısayoluyla dosya favorileme akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kısayolu dosyanın kendisinden ekleyin. Dolu yıldızı ve kişisel kenar çubuğu kaydını doğrulayın. <a class="workflow-map-full" href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/favourite-file-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- İstenen çalışma alanını seçip **Dosyalar** bölümünü açın.
- Rolde **Dosyalar** sayfası erişimi olmalıdır. Tek klasöre sınırlandırılmış üye favorileri kullanamaz. Başka çalışma alanına sabitlenmiş API anahtarı reddedilir.
- Mevcut, görünür dosyayı bulun. Sizden gizli dosya “File not found”, kilidi açılmamış tam kilitli klasör altındaki dosya “folder_locked” döndürür.

## Adımlar

1. Tarayıcıda dosyanın işlem menüsünden **Favorilere ekle** seçin. Kart ızgarasındaki veya tam görüntüleyicideki yıldızı da kullanabilirsiniz.
2. Mobilde işlem sayfasından **Favorilere ekle** seçeneğine dokunun. Ses oynatıcısı aynı kişisel kısayol için **Favorilere ekle** erişilebilirlik etiketini kullanır.
3. İstek bitene kadar bekleyin. Tarayıcı yıldızı yalnızca sunucu eklemeyi kabul edince doldurur. Mobil, başarıda Dosyalar ve Favoriler sorgularını yeniler.
4. Tarayıcının sol kenar çubuğunda **Favoriler** bölümünü açıp adı bulun. Mobilde **Ayarlar → Favoriler** bölümünü açın.
5. Kaydı açıp aynı dosya kimliği, ad ve çalışma alanı konumuna gittiğini doğrulayın.

API, hesap ve dosya başına tek favori satırına izin verir. Tekrar istek 409 ile “Already in favourites” döndürür. Normal istemci başarıda denetimi kaldırma durumuna geçirir; sıradan ikinci eklemeyi önler.

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Yıldız eklenmiş dosyanın kişisel Favoriler başlığı altında göründüğü Dosyalar düzenleme kenar çubuğu." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Favori kaydı asıl nesneyi açar. Kopya dosya veya yeni depolama konumu değildir. <a href="/screenshots/organize-create-group-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Seçili dosyanın yıldızı doludur; kişisel Favoriler listenizde görünür. Klasör yolu, baytları, sürümleri, paylaşımı, yorumları ve depolama kullanımı değişmez.

Dosya sonra sizden gizlenir veya kilidini açmadığınız tam kilitli klasör altına konursa kısayol listeden süzülür; kayıtlı favori satırı silinmez. Erişim dönünce yeniden görünebilir.

## Sorun giderme

**Yıldız yok.** Klasör veya çöp kutusu öğesi yerine mevcut dosyayı açın. İncelenen tarayıcı akışı dosyalara favori sunar.

**Bildirimde “Favoriler güncellenemedi. Yeniden deneyin.” yazıyor.** Tarayıcı eski durumu korur. Bağlantıyı, üyeliği, Dosyalar erişimini ve üst klasör kilidini kontrol edip bir kez yeniden deneyin.

**Kenar çubuğu değişmedi.** Dosyalar’ı yenileyin veya çalışma alanından başka yere geçip dönün. Sayfa ve kenar çubuğu ayrı durum tutar; başarılı istekten sonra senkronize olur.

## İlgili kılavuzlar

- [Dosyaları düzenleyin](/files/organize-files)
- [Dosya arayın](/files/search-files)
