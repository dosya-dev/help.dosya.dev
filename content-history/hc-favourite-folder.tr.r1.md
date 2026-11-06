---
{
  "articleId": "hc-favourite-folder",
  "locale": "tr",
  "revision": 1,
  "title": "Klasörü Favoriler’e ekleyin",
  "summary": "Klasör kısayolunu dosya.dev REST API’siyle ekleyin. Mevcut web/mobil istemciler dosya favorileri sunar; klasör favorileme denetimi sunmaz.",
  "category": "files",
  "articleSlug": "favourite-folder",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde yerel kaynakla doğrulandı: apps/api/src/pages/api/favourites.ts, apps/api/src/pages/api/favourites.unit.test.ts, apps/api/src/lib/access/rest-scope.ts, apps/web/src/components/files-sidebar.tsx, apps/web/src/pages/files.tsx, apps/mobile/src/files/FolderActionsSheet.tsx, apps/mobile/src/files/api.ts ve apps/mobile/app/favourites.tsx. Üretime API veri değişikliği isteği gönderilmedi.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "klasörü favorilere ekleme",
    "favoriler ve gruplar",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "9fb3526238870cb021450bc10e6a4dbce0a6e3a033a554698259ec3e1f9eef64"
}
---
Veri modeli kişisel klasör favorilerini destekler. Ancak incelenen web/mobil menüler klasörlerde **Favorilere ekle** sunmaz. Tamamen grafik arayüz için kişisel grup kullanın. İleri düzey kullanıcılar REST API’siyle klasör kısayolu oluşturabilir.

Klasör favorisi mevcut klasöre başvurur. İçeriği kopyalamaz, üst klasörünü değiştirmez, ek depolama alanı tüketmez veya başkasına erişim vermez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/favourite-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/favourite-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/favourite-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/favourite-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/favourite-folder-workflow-map-2026-10-14.webp" alt="Çalışma alanı ve klasör kimliklerinden mobil liste veya API yanıtıyla doğrulanan kişisel kısayola klasör favorileme REST akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Tam kapsamlı, çalışma alanına sabitlenmiş API erişim bilgisiyle tek klasör kısayolu oluşturun. Ağacı değiştirmeden geri okuyun. <a class="workflow-map-full" href="/screenshots/favourite-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/favourite-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/favourite-folder-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Yalnızca istemciden kısayol gerekiyorsa **Gruba ekle** seçeneğini tercih edin. Tarayıcı/mobil menüler klasörlere grup sunar.
- POST için çalışma alanı ve mevcut klasör kimliğini alın. `full` kapsamlı, API erişimli ve aynı çalışma alanına sabitlenmiş taşıyıcı API anahtarı kullanın. Kısıtlı `read`, `upload`, `clipper` veya `wp_site` kapsamı bu POST’u yapamaz.
- Anahtar sahibi klasöre sınırlandırılmamış üye olmalıdır. POST üyelik, görünürlük ve üst tam kilit zincirini kontrol eder. Rolün Dosyalar sayfası iznini istemez.
- Sonucu okumak daha sıkıdır. GET `/api/favourites`, sınırlandırılmış üyeyi reddeder; görünür ve kilidi açık satırları döndürmeden Dosyalar erişimi ister.
- Erişim bilgisini terminal geçmişinden, görsellerden ve destek mesajlarından uzak tutun.

## Adımlar

1. Gizli değeri korunan ortam değişkenine koyun. Gerçek kimliklerinizle şu isteği gönderin:

       curl --fail-with-body --request POST "https://api.dosya.dev/api/favourites" \
         -H "Authorization: Bearer $DOSYA_API_KEY" \
         -H "Content-Type: application/json" \
         --data '{"workspace_id":"ws_...","folder_id":"fld_..."}'

2. İlk ekleme başarıda HTTP 201 ve ok: true ile yeni favori satırı kimliğini içeren nesne döndürür.
3. GET /api/favourites?workspace_id=ws_... ile doğrulayın. Rolde Dosyalar erişimi varsa eşleşen nesne folders dizisinde gerçek folder_id, folder_name, üst kimliği ve oluşturulma zamanıyla görünür.
4. Mobilde **Ayarlar → Favoriler**, API’nin döndürdüğü klasör satırlarını gösterebilir. Tarayıcı kenar çubuğu yalnızca yanıtın files dizisini okur; klasör kaydını göstermez.
5. Klasörü mobilde veya normal Dosyalar yolundan açın. İlk gezinti yolunu ve içeriği doğrulayın.

Aynı hesap/klasör için ikinci POST, HTTP 409 ile “Already in favourites.” döndürür. Bilinmeyen veya gizli hedef “Folder not found.” yanıtlar. Üst tam kilit “folder_locked,”; başka çalışma alanına bağlı bilgi “This API key is pinned to a different workspace.” döndürür.

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Grafik arayüzde favori denetimi olmayan klasör için desteklenen Gruba ekle alternatifini gösteren düzenleme denetimleri." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Günlük gezinme için kişisel grup, mevcut grafik istemcilerde klasör kısayolunu gösterir. <a href="/screenshots/organize-create-group-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Sunucu klasör için tek kişisel favori satırı saklar. Kaynak klasör eski konumunda; içerik ve izinleri değişmeden kalır. GET üyelik ve Dosyalar erişimi koşullarını geçen çağıran okuyabilir; mobil dönen satırı gösterebilir. Mevcut tarayıcı kenar çubuğu gösteremez.

Kaldırmak geri alınabilir; yalnızca kısayolu etkiler. Aynı workspace_id ve folder_id ile DELETE /api/favourites çağırın. Tekrar gerekirse POST ile geri ekleyin.

## Sorun giderme

**Dosyalar’da klasör yıldızı yok.** Mevcut istemcide beklenen davranıştır. **Gruba ekle** veya yukarıdaki REST isteğini kullanın.

**POST klasöre ulaşmadan reddediliyor.** Taşıyıcı anahtarın `full` kapsamı ve API erişimini doğrulayın. GET dışı REST, açık dar kapsam istisnası yoksa varsayılan tam kapsam ister. Favoriler POST’unda böyle istisna yoktur.

**GET “Not a member” veya Dosyalar erişim reddi döndürüyor.** Çalışma alanı kimliğini, anahtar sabitlemesini, etkin üyeliği, klasör kısıtı bulunmadığını ve rolün Dosyalar iznini doğrulayın. GET kuralları, başarılı POST kısayolunu geriye dönük geçersiz kılmaz.

**İstek tekrar kaydı bildiriyor.** Yeniden denemeyin. Mevcut favori satırını okuyun. Sunucu hesap ve klasör başına tek kısayol uygular.

## İlgili kılavuzlar

- [Dosyaları düzenleyin](/files/organize-files)
- [Dosya arayın](/files/search-files)
