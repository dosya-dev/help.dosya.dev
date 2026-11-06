---
{
  "articleId": "hc-folder-set-password-safely",
  "locale": "tr",
  "revision": 1,
  "title": "Klasör parolasını güvenle ayarlayın",
  "summary": "Sekiz karakter alt sınırıyla klasör parolası ayarlayın; bir saatlik görüntüleyici erişimini anlayın. Alt öğe, paylaşım, senkronizasyon ve tekrar denemeyi test edin.",
  "category": "files",
  "articleSlug": "folder-set-password-safely",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/lock-modal.tsx, apps/api/src/pages/api/folders/[id]/lock.ts, apps/api/src/pages/api/folders/[id]/unlock.ts ve apps/api/src/lib/folder-lock-gate.unit.test.ts ile yerelde kaynak incelendi. Üretim denenmedi; revizyon yayımlanmayı bekliyor. 2026-10-23 tarihli dar kaynak kontrolü: apps/api/src/lib/download-guard.ts filesBlockedByFolderLock/folderBlocksNewContent ve apps/api/src/lib/workspace-do/repo/gates.ts, folder-lock-write-gate.unit.test.ts dahil kişisel mevcut klasör izinlerini doğruladı. Kilit açma sonrası yazma testi sınırlandı: izin o üst koşulunu karşılar; diğer kilit/izinler geçerlidir. Genel paylaşım ve senkronizasyon kişisel izni devralmaz. İlk tam inceleme tarihi korundu; üretim kilidi değişmedi.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "klasör parolasını güvenle ayarlama",
    "Klasör koruması ve erişim ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "ae18c83a81e124f78067bf663d6c21457fe1a508dcc5a997b6d0466c29ed1ca2"
}
---
Parola kilidi, izinli görüntüleyen gizli bilgiyi girene kadar klasörü ve alt öğeleri kapatır. Ortak erişim bilgisi sayıp dosya.dev dışında iletin.

<figure class="help-screenshot"><a href="/screenshots/folder-set-password-safely-help-workflow-2026-10-14.webp"><img src="/screenshots/folder-set-password-safely-help-workflow-2026-10-14.webp" alt="Ayarları açma, güçlü parola seçme, test etme ve yenilemeyle güvenli klasör parolası akışının dört adımlı haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Görsel, onaylı parolayı seçme/kaydetme, başka hesapla test ve yeniden açma sırasını gösterir. <a href="/screenshots/folder-set-password-safely-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Bilinmesi gereken kurallar**

Parola ayarlamak/değiştirmek için çalışma alanında **Dosya ve klasörleri kilitle** izni gerekir. Baş/son boşluklar çıkınca en az sekiz karakter kalmalıdır. İç boşluklar sayılır. Web formu **En az 8 karakter kullanın.**, API **Password must be at least 8 characters** diyebilir.

## Adımlar

1. Doğru klasörü açıp tam yolu doğrulayın. Alt ağaca bağlı yükleme, taşıma, paylaşım teslimi veya senkronizasyon işi olmadığını kontrol edin.
2. Kilit iletişim kutusunda **Parola** seçeneğini seçin. Baş/son boşluklar çıkarılınca en az sekiz karakterlik benzersiz parola girin. Yorum, dosya adı, ekran görüntüsü veya paylaşım mesajı yerine onaylı parola yöneticisinde saklayın.
3. Uygulayın. Yeni kilit **Parolayla kilitlendi**, mevcut parolanın değişmesi **Parola güncellendi** bildirir. Yeni parola sonraki denemelerde hemen geçerlidir.
4. Yenileyip normal üye olarak açın. Yeni parolayı girerek açıldığını doğrulayın. Başarı o kişiye bağlıdır; 3.600 saniye sürer.
5. Açtıktan sonra bir alt dosyayı ve izin verilen bir yazma işlemini test edin. Kişisel klasör izni o üst klasörün gezinme ve yeni içerik koşulunu karşılayabilir. Öğenin kilidi, diğer üst klasörler ve işleme özel izinler geçerlidir. Geçerli izni olmayan üye kilitli alt ağaçta gezinemez/yazamaz. Paylaşım ve senkronizasyonu ayrı test edin. Mevcut paylaşımlar kişisel izni devralmaz; kilitli ağaçlar senkronizasyondan dışlanır.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Launch review.pdf için Kilitsiz/Salt görüntüleme yanında Parola gösteren dosya.dev dosya kilidi örneği." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Dosya iletişim kutusu Parola’yı diğer modlardan ayırır. Klasör iletişim kutusu aynı seçimle tüm alt ağacı korur. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Yanlış parola sınırları**

Beş yanlış parola, sunucuda saklanan ve 15 dakika süren bir deneme engeli oluşturur. Beşincide hâlâ **Incorrect password**, sonrakilerde **Too many attempts, try again later.** döner. Ayrı işlem örneği sınırı aynı klasör/IP için 900 saniyede beş istek kabul eder; sonra `Retry-After` başlığıyla **Too many requests** verir. Tekrar tekrar test etmek yerine belirtilen süreyi bekleyin.

Parola değiştirmek dosyaları silmez; alt ağaca her yolu kesebilir. Kurtarma için sahip hazır bulunsun. Kilit yönetme izni olan kişi eski parolayı bilmeden **Kilitsiz** seçebilir. Rol ataması da güvenlik sınırına dâhildir.

## Beklenen sonuç

Klasör ve alt öğeler yeni parolayı ister. Doğru giriş o görüntüleyene bir saat tarayıcı erişimi verir. Yetkisiz paylaşım, yazma, indirme ve senkronizasyon gezinmesi engelli kalır.

## İlgili kılavuzlar

- [Klasörü kilitleyin](/files/lock-folder)
- [Klasörden devralınan kısıtları anlayın](/files/folder-restriction-inheritance)
