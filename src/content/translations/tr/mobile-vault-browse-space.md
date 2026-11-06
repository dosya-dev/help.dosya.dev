---
{
  "articleId": "hc-mobile-vault-browse-space",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde bir Vault alanına göz atın",
  "summary": "Mobilde kendi Vault alanlarınızı ve paylaşılanları bulun, şifreli klasörleri güvenle açın. Alan adı, anahtar izni veya klasör listesi yüklenemediğinde çözümü uygulayın.",
  "category": "files",
  "articleSlug": "mobile-vault-browse-space",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/mobile/app/(tabs)/vault/index.tsx, apps/mobile/app/(tabs)/vault/space/[id]/[folderId].tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/engine.ts ve apps/api/src/pages/api/e2ee/my-workspaces.ts ile yerel olarak incelendi. Bu belge güncellemesinde üretim davranışı denenmedi.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "mobil Vault alanına göz atma",
    "Mobil uygulamada Vault",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "8ac93b5911a3566e7c7f584589938bf7e18f8661d0da991f2214faa7f784945b"
}
---
Vault alanı uçtan uca şifreli dosya ağacıdır. Keşif, çağıranın alan kimliklerini ve düz metin `globalWorkspaceId`/`createdByMe` gösterim üstverilerini döndürür. Klasör/dosya adları, boyutlar, dosya içerik listeleri ve dosya içerikleri, mobilin telefonda açtığı şifreli kayıtlardır.

<figure class="help-screenshot"><a href="/screenshots/mobile-vault-browse-space-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-vault-browse-space-help-workflow-2026-10-14.webp" alt="Alan açılmadan önce Alanlarım ve Benimle paylaşılanlar bölümlerini ayıran mobil Vault ekranı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Alanı, hesabınızın onu nasıl edindiğini açıklayan bölümden seçin. <a href="/screenshots/mobile-vault-browse-space-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Oturum açın, başlıkta doğru dosya.dev çalışma alanını seçin ve bu telefonda **Vault** kilidini açın.
- Alana göz atmak için hesabınızın güncel üye olması ve mühürlü geçerli alan anahtarı erişim izni bulunması gerekir. Vault üyeliği normal çalışma alanı dosyalarındaki rolden ayrıdır.
- **Alanlarım**, keşif yanıtındaki düz metin `createdByMe` ve `globalWorkspaceId` alanlarıyla seçili depolama çalışma alanındaki kendi alanlarınızı ve eski ya da geçici olarak kapsam atanmamış alanları gösterir. **Benimle paylaşılanlar**, kapsamını başka hesabın oluşturduğu keşfedilmiş kayıtları içerir.
- Alan baytlarının nereye sayılacağını depolama çalışma alanı ve planı belirler. Mevcut şifreli kayıtlara göz atmak ek depolama alanı tüketmez.

## Adımlar

1. **Vault** bölümünde alan keşfinin tamamlanmasını bekleyin. Telefon şifreli adı çözerken yeni keşfedilen alan önce **Alan** veya **Paylaşılan alan** ve kimliğin altı karakteriyle görünebilir.
2. **Alanlarım** veya **Benimle paylaşılanlar** altında istediğiniz alana dokunun. Uygulama kök klasöre gitmeden anahtar erişim iznini açar.
3. Kökte başlığın alan adını gösterdiğini doğrulayın. Klasörler dosyalardan önce sıralanır. Her tür içindeki adlar büyük/küçük harf ayrımı yapmadan alfabetik sıralanır.
4. İçine girmek için adı görünen **klasör satırına** dokunun. Üst klasöre dönerken doğru liste yüklenmeden eski satırlar temizlenir; böylece eski kayıtlar yanlış klasör kimliğiyle açılamaz.
5. Dosyada **Cihaza kaydet** veya bir öğede **Sil** için satırın diğer işlemler kontrolünü kullanın. **+** kontrolü **Fotoğraf veya video yükle**, **Dosya yükle** ve **Yeni klasör** seçeneklerini sunar.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Şifreli alana girip kök klasörüne göz atmak için dosya.dev Vault genel görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Alan geçişi veya liste yenileme başarısızsa genel görünüm güvenli dönüş noktasıdır. <a href="/screenshots/vault-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Seçili klasör, adları veya dosya içeriklerini dosya.dev hizmetine açığa çıkarmadan çözülmüş kayıtları gösterir. Klasör açmak salt okuma işlemidir. Kaydetme dışarıda şifrelenmemiş kopya oluşturur. **Sil** ise ayrı, onaylı ve geri alınamayan Vault işlemidir.

## Sorun giderme

**“Alanlar kontrol edilemedi.” görünüyor.** Alan keşfi başarısızdır. Vault kilidini açık tutun, bağlantıyı düzeltin ve yeniden keşif için Vault sekmesine dönün.

**“Alan açılamadı.” görünüyor.** Anahtar erişim izni eksik, eski, iptal edilmiş veya bu kimlikle okunamıyor olabilir. **Vault** bölümüne dönüp hesap oturumunu yenileyin. Alan paylaşıldıysa mevcut üyeden üyeliğinizi doğrulamasını isteyin.

**“Bu klasör yüklenemedi.” görünüyor.** Alan açılmış ama şifreli klasör dizini açılamamıştır. Kararlı bağlantıda yeniden deneyin. Kurtarma için aynı adlı yeni klasör oluşturmayın; farklı bir şifreli klasör olur.

**Alan, Alanlarım bölümünde yok.** Etkin depolama çalışma alanını kontrol edin. Paylaşılan alanlar **Benimle paylaşılanlar** altında kalır. Başka çalışma alanına bağlı kendi alanınız mevcut **Alanlarım** listesinden bilinçli olarak süzülür.

**Klasör listesi yerine kilit kartı geldi.** Beş dakikalık arka plan süresi, açıkça **Kilitle** seçme, çıkış veya hesap değişikliği oturumu bitirmiştir. Bulunduğunuz ekranda kilidi açın; alan yeniden açılıp mevcut klasör yüklenir.

## İlgili rehberler

- [Vault’u ayarlayın](/files/vault-setup)
- [Vault üyelerini yönetin](/files/vault-member-access)
