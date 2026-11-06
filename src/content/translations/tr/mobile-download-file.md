---
{
  "articleId": "hc-mobile-download-file",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde dosya.dev dosyası indirin",
  "summary": "Mobilde bulut dosyası indirin. Büyük aktarımları izleyin veya iptal edin. İzinleri, önbellek sınırlarını, yeniden denemeyi ve kayıt konumlarını öğrenin.",
  "category": "files",
  "articleSlug": "mobile-download-file",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/ViewerActions.tsx, apps/mobile/src/viewer/ViewerSheet.tsx, apps/mobile/src/files/byteStore.ts, apps/mobile/src/files/saveToDevice.ts, apps/api/src/lib/files/download-grant-core.ts ve packages/test-harness/tests/roles-enforcement.int.test.ts üzerinden yerel olarak incelendi. Bu belge güncellemesinde üretim davranışı denenmedi. 2026-10-23 dar hata etiketi kontrolü: apps/mobile/src/files/byteStore.ts:265,357, HTTP 403 için common.error.downloadFailedStatus ile Download failed: 403 biçimler. Aktarım davranışı iddiası değişmedi.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "mobil dosya indirme",
    "mobil dosya işlemleri",
    "dosya.dev yardımı",
    "bulut depolama",
    "dosya yedekleme"
  ],
  "sourceRevision": 7,
  "sourceHash": "0cfccd8c9870543e6bb67c9c02402f0890119f3b29a0db26b291954509d61b93"
}
---
Mobil **İndir**, güncel bulut sürümünü dosya.dev yerel önbelleğine alıp telefonun kaydetme akışına verir. Bulut dosyasını kaldırmaz veya taşımaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-download-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-download-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-download-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-download-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-download-file-workflow-map-2026-10-14.webp" alt="Hazırlanıyor’dan Kaydedildi’ye indirme ilerleme durumlarıyla dosya.dev mobil görüntüleyicisi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Görüntüleyici dosya başına tek aktarım tutar. Aynı işlemden ilerleme, iptal ve yeniden denemeyi sunar. <a class="workflow-map-full" href="/screenshots/mobile-download-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-download-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-download-file-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- **Dosyalar** içinden doğru dosyayı açın. Görüntüleyicide alanı ve güncel sürümü doğrulayın.
- **İndir** kullanılabilirliği kilit durumuna bağlıdır. **Salt görüntüleme** indirmeyi kapatır ve “Sahibi indirmeyi kapattı. Görüntüleyip bağlantı paylaşabilirsiniz, ancak kopyasını kaydedemezsiniz.” gösterir. **Tam kilit** dosyasında parola güncel kilit açma belirteci üretmeden indirme açılmaz.
- İşlem rolü önceden denetlemez. Basılınca indirme izni API’si erişim, üyelik ve klasör sınırından sonra `download_files` ister. Rol reddinde **You don't have download permission** aynen korunur.
- Telefonda dosya ve hedef kopyası için yer ayırın. Normal dosya önbelleği en fazla 1 GiB tutar; en uzun süredir kullanılmayanı çıkarır. Dışa aktarılan kopya ayrıca yer kullanır.

## Adımlar

1. Görüntüleyicide **İndir** düğmesine dokunun. Etiket **Hazırlanıyor**, **İndiriliyor**, **Kaydediliyor**, **Kaydedildi** sırasıyla ilerler.
2. En az 25 MiB dosyada aktarılan bayt, ortalama hız ve tahmini kalan süreyi okuyun. Küçüklerde de dairesel ilerleme vardır.
3. Etkin indirmeye dokunup paneli yeniden açın. Süren yerel aktarımı durdurmak için **İptal** seçeneğini seçin.
4. Kaydetme aşamasında platform istemini tamamlayın:
   - Görsel/video, arşive ekleme izni isteyip Fotoğraflar veya Galeri’ye kaydeder.
   - Android’de diğer dosyalar 64 MiB dâhil sınıra kadar klasör seçici açıp seçili klasöre yazılır.
   - iOS’ta medya dışı dosyalar sistem paylaşım panelini açar. **Save to Files** seçeneğini seçin.
   - Android’de 64 MiB üstü medya dışı dosyalar da arabellekli doğrudan yazma yerine akışlı sistem paylaşım panelini kullanır.
5. Sonucu Fotoğraflar, Galeri, Dosyalar, İndirilenler, SD kart veya seçilen sağlayıcıdan açın. Adı ve içeriği dosya.dev öğesiyle karşılaştırın.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="İndirme akışında kullanılan iPhone ve Android istemcileri için dosya.dev mobil kullanılabilirlik kartları." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Android ve iOS aynı bulut indirmesini farklı yerel hedef denetimleriyle tamamlar. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Telefon, seçilen dış konuma şifrelenmemiş kopyayı kaydeder. dosya.dev özgün bulut nesnesini, sürüm geçmişini, paylaşım durumunu ve çalışma alanı depolamasını olduğu gibi bırakır. Önbellek, dosyanın kısıtlamasız güncel sürümünü daha hızlı yeniden açmak için tutabilir; bu kopya önbellekten atılana, önbellek temizlenene veya oturum kapatılana kadar kalabilir.

## Sorun giderme

**İndir soluk.** Dosya **Salt görüntüleme** durumundadır veya **Tam kilit** için güncel belirteç yoktur. Eksik `download_files` izni düğmeyi soldurmaz; basmak **You don't have download permission** döndürür. Çalışma alanı sahibinden veya rolü yöneten kişiden rol iznini değiştirmesini isteyin.

**“Durdu: … · devam için dokunun” yazıyor.** **Tekrar** düğmesine dokunun. Arayüz alınan bayt sayısını korur. Gerçek devam ise yerel devam edilebilir göreve ve sunucu URL’sine bağlıdır. Kısmi kopyayı tamam saymak yerine son dosyayı doğrulayın.

**Baytlar aktarılmadan API reddi var.** URL isteği **You don't have download permission**, **This file is locked. Enter the lock password to access it.** veya **Invalid or expired unlock token. Please re-enter the password.** gibi sunucu metnini aynen korur. Yeniden denemeden belirtilen rol/kilit koşulunu düzeltin.

**“Dosya indirilemedi: 403” yazıyor.** Yerel aktarım, URL alındıktan sonra HTTP 403 almıştır. Örneğin önceden imzalanmış URL geçersiz veya süresi dolmuş olabilir. Bu, eksik belirteç veya rol reddi mesajı değildir. Yeni URL için dosyayı yenileyip indirmeyi başlatın.

**Hedef görünmüyor.** Android’de klasör seçilmezse “Klasör seçilmedi.” yazar. Fotoğraf/videoda arşiv izni reddi “Galerinize fotoğraf eklemek için dosya.dev'e izin verin.” üretir. Sistemden gereken izni verin veya desteklenen başka yol seçin.

**Kaydedildi yazıyor ama bulunamıyor.** Galeri sonucu **Galeriye kaydedildi**, Android klasör yazması **Telefona kaydedildi**, paylaşım paneli devri **Nereye kaydedileceğini seçin** der. Sonuncusu, sistem panelinde hedef seçene kadar tamam değildir.

## İlgili rehberler

- [Mobilde dosyalara göz atma](/files/mobile-browse-files)
- [Mobil izinler](/account/mobile-permissions)
