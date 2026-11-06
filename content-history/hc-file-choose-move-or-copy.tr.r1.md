---
{
  "articleId": "hc-file-choose-move-or-copy",
  "locale": "tr",
  "revision": 1,
  "title": "Dosyayı taşımayı veya kopyalamayı seçin",
  "summary": "Tek dosyanın klasörü değişecekse Taşı, ayrı kayıt gerekiyorsa Kopyala seçin. İzin, kota ve kimlik kontrollerini net yapın.",
  "category": "files",
  "articleSlug": "file-choose-move-or-copy",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/move.ts, apps/api/src/pages/api/files/[id]/copy.ts ve apps/api/src/lib/repo/file-copy.ts ile incelendi. Üretimde veri değişikliği yapılmadı.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "dosya taşıma veya kopyalama seçimi",
    "Dosya taşıma ve kopyalama önlemleri",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "64857593ac1bc76630062cb380f9a95619549760ee1efbe361103c906c636b16"
}
---
Aynı dosya başka klasörde bulunacaksa **Taşıma hedefi seç…** seçeneğini seçin. İkinci bağımsız öğe gerekiyor ve tam nesne için alanınız varsa **Kopyala** seçeneğini seçin.

<figure class="help-screenshot"><a href="/screenshots/file-choose-move-or-copy-help-workflow-2026-10-14.webp"><img src="/screenshots/file-choose-move-or-copy-help-workflow-2026-10-14.webp" alt="Klasör değişimi için Taşı ile ayrı ikinci öğe için Kopyala’yı karşılaştırıp sonuç sayısını kontrol eden dört adımlı karar haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Harita, taşıma ve kopyalamanın kimlik ve öğe sayısı farkını vurgular. <a href="/screenshots/file-choose-move-or-copy-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Taşıma davranışı.** Kimlik, baytlar, sürümler ve depolama kullanımı korunur; klasör referansı değişir. Dosya eski yolda artık listelenmez. Web’de **Klasöre taşı** açılır. Klasör arayabilir, ağacı genişletebilir, **Kök** seçebilir, klasör oluşturabilir, **İptal** veya **Taşı** kullanabilirsiniz.

**Kopyalama davranışı.** Web’de **Kopyala** mevcut klasörde hemen çalışır; sonucu `Copy of {filename}` olarak adlandırır. Yeni kimlik ve depolama nesnesi oluşturur. Mevcut kişiyi ve istemciyi kopyanın yükleyeni/kaynağı olarak kaydeder; tam bayt boyutunu ayırır. Kaynak değişmez.

## Adımlar

1. Bağlantı, yorum, sürüm ve kimliğin tek dosyaya ait kalıp kalmayacağına karar verin. Kalacaksa **Taşıma hedefi seç…**; iki öğe bağımsız adlandırılacak, taşınacak veya silinecekse **Kopyala** kullanın.
2. `upload_files` izninizi doğrulayın. Hedef aynı çalışma alanında, görünür, kilidi açık ve klasör kısıtı içinde olmalıdır.
3. Taşımak için bağlam menüsünden **Taşıma hedefi seç…**, ardından **Klasöre taşı** içinde klasörü seçip **Taşı** düğmesine basın. Başarıda **Taşındı — Dosya taşındı.** görünür.
4. Kopyalamak için istenen kaynak klasörde kalıp **Kopyala** seçeneğini seçin. Başarıda **Kopyalandı — Bu klasöre bir kopya eklendi.** görünür.
5. Taşımada yeni yolda aynı kimlikli tek öğeyi; kopyalamada ayrı kimlikli iki öğeyi ve artan depolama kullanımını doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Dosyalar üzerinde Klasöre taşı; Klasör arayın, Kök, Projects, Brand assets, Client contracts, İptal ve Taşı denetimleri." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Görsel, taşımanın hedef seçicisini gösterir. Web Kopyala işlemi bu iletişim kutusunu açmaz. <a href="/screenshots/move-file-picker-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Kısıtlar.** Kilitli dosya ve üst klasör iki işlemi de engeller. Kilitli hedefe taşıma `Target folder is locked` bildirir. Kopya kilitli WordPress yedeğinden çıkabilir ama içine oluşturulamaz. Taşıma, kilitli mevcut yedeğin içine ve dışına reddedilir. İkisi de aynı adlı hedefin üzerine yazmaz.

**Live Photo.** Web kopyalama fotoğrafı ve eş videosunu ayrı işler. Fotoğraf tamamlanıp video olmazsa **Kopyalandı — Fotoğraf kopyalandı ancak videosu kopyalanamadı.** bildirir. Çifti tamamlanmış saymadan ikisini inceleyin.

## Beklenen sonuç

Taşıma, ek depolama kullanmadan aynı kimlikli tek dosyayı başka klasörde bırakır. Kopyalama, kaynak yanında tam dosya boyutunda alan kullanan bağımsız yeni öğe bırakır.

## İlgili kılavuzlar

- [Mevcut öğeyi taşıyın veya yeniden adlandırın](/files/move-and-rename)
- [Bağımsız dosya kopyası oluşturun](/files/copy-file)
