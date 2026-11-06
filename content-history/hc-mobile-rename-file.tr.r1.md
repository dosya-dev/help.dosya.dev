---
{
  "articleId": "hc-mobile-rename-file",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde bir dosyayı yeniden adlandırın",
  "summary": "Mobil ad kurallarına göre bir bulut dosyasını yeniden adlandırın. Rol ve kilit retlerini anlayın; aynı nesnenin içeriğini ve klasörünü koruduğunu doğrulayın.",
  "category": "files",
  "articleSlug": "mobile-rename-file",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/mobile/src/files/FileActionsSheet.tsx, mutations.ts, mutationHooks.ts, packages/shared/src/validation/policy.ts, apps/api/src/pages/api/files/[id]/rename.ts ve uç nokta testleriyle yerel kaynak doğrulaması yapıldı. Üretimde 6. revizyon henüz yayımlanmadı.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "mobil dosya yeniden adlandırma",
    "mobil dosya işlemleri",
    "bulut dosyasını yeniden adlandırma",
    "bulut depolama",
    "dosya yedeği"
  ],
  "sourceRevision": 6,
  "sourceHash": "9aaef4f4b7f40712746b2094cc548eb81ce4f1e606b654ad415792b9a6012d9e"
}
---
Yeniden adlandırma, bulut dosyasının mevcut klasöründeki kayıtlı adını değiştirir. Dosyanın kimliği ve içeriği korunur. Telefon galerisindeki ayrı asıl dosyanın adı değişmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-rename-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" alt="Dosya işlemleri, ad doğrulama, sunucuda izin kontrolü ve yenilenen klasörde doğrulama üzerinden mobil yeniden adlandırma." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bulut nesnesinin işlem menüsünü açın, geçerli ve benzersiz bir ad gönderin. Yenilemeden sonra aynı nesneyi doğrulayın. <a class="workflow-map-full" href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Dosyalar** bölümünde çalışma alanını seçip dosyanın bulunduğu klasörü açın. Klasörle sınırlandırılmış üyeler yalnızca atandıkları alt ağaçta işlem yapabilir.
2. Dosyanın işlem menüsünde **Yeniden adlandır** seçeneğini seçin. Yüklenen rolde `rename_files` açıkça yoksa mobil liste bu işlemi gizler. İzin bilgisi eksik veya eskiyse son kararı yine sunucu verir.
3. **Dosyayı yeniden adlandır** penceresinde hazır gelen adı değiştirip **Yeniden adlandır** seçeneğine basın. Dosya aynı biçimde tanınmaya devam edecekse uzantıyı koruyun.
4. Başındaki ve sonundaki boşluklar kırpıldıktan sonra 1–255 karakterlik bir ad kullanın. `/`, `\`, denetim karakterleri, tek başına `.` ve tek başına `..` reddedilir. Tırnak, kesme işareti, açılı ayraç ve boşluk kullanılabilir.
5. **Yeniden adlandırıldı** bildirimini bekleyin. Klasörü yenileyin veya yeni adı arayın. İçeriğini doğrulamak için sonucu açın.

İstemci doğrulamasında şu iletiler aynen kullanılır:

- Boş veya yalnızca boşluk içeren ad için **Ad boş. Bir ad girin.**
- Uzun ad için **Ad çok uzun. En fazla 255 karakter olabilir.**
- Yol ayırıcı, denetim karakteri, `.` veya `..` için **Ad geçersiz karakterler içeriyor. Geçersiz karakterleri kaldırın.**

API değişikliği **You don't have permission to rename files**, **This file is locked and cannot be renamed** veya **A file with this name already exists in this folder** ile reddedebilir. Gizli veya kullanılamayan nesne için **Dosya bulunamadı.** döner. Klasörle sınırlı üye kökünün dışındaki nesneyi hedeflerse **This file is outside the folder you're confined to** gösterilir. Saklama süresi kilitli WordPress yedeğindeki dosya için kilidin açılma saatini içeren yedek kilidi iletisi döner.

Mobil uygulama istek hatasını bildirimde gösterir ve eski adı korur. İzinler arayüzde 60 saniye önbelleğe alınır. Yeni değişen rol, işlemin kısa süreliğine yanlış gösterilmesine veya gizlenmesine yol açabilir. API bu önbelleğe dayanmaz.

Yeniden adlandırma üstverileri ve klasörün değişiklik durumunu günceller, yol/liste önbelleğini geçersiz kılar ve eski/yeni adlarla `file_renamed` etkinliği kaydeder. İkinci dosya oluşturmaz veya yeni sürüm yüklemez. Paylaşılan bulut üstverileri değiştiği için diğer istemciler listeleri yenilenince yeni adı görür.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Bulut nesnelerini yeniden adlandıran Dosyalar işlem menüsüne erişim için dosya.dev mobil kurulum kartları." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Yeniden adlandırma penceresi, desteklenen iPhone ve Android derlemelerindeki yerel Dosyalar deneyiminin parçasıdır. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Yenilenen klasörde aynı dizinde, verilen adla tek nesne bulunur. Önceki baytları hâlâ okunabilir. Eski ad artık o klasörde çözümlenmez.

Ad çakışırsa başka ad seçin veya önce aynı klasördeki mevcut öğeyi yeniden adlandırın. Ret nedeni rol, klasör sınırı, gizlilik ya da kilitse yetkili çalışma alanı yöneticisi bu koşulu değiştirmelidir. Aynı isteği yinelemek kuralı aşmaz.

## İlgili rehberler

- [Telefonda bulut nesnesini bulun](/files/mobile-browse-files)
- [Uygulama ve rol izinlerini inceleyin](/account/mobile-permissions)
