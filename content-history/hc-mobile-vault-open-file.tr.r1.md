---
{
  "articleId": "hc-mobile-vault-open-file",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde bir Vault dosyası açın",
  "summary": "Mobilde Vault dosyasını açıp şifresini çözün. Yerinde önizlenen biçimleri ve alan, ağ veya bütünlük hatalarından güvenli kurtulmayı öğrenin.",
  "category": "files",
  "articleSlug": "mobile-vault-open-file",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/mobile/app/(tabs)/vault/file.tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/cache.ts, apps/mobile/src/vault/client.ts, packages/e2ee-client/src/file.ts, packages/e2ee-core/src/file.ts, apps/mobile/src/files/saveToDevice.ts ve apps/mobile/src/files/download.ts ile yerel olarak incelendi. Bu belge güncellemesinde üretim davranışı denenmedi.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "mobil Vault dosyası açma",
    "Mobil uygulamada Vault",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "5579c7324fa74d485780108cad09ac7e709d52c2f15ae588ff964525ff8cebec"
}
---
Vault dosyası açmak yerel şifre çözme işlemidir. Telefon şifreli veri parçaları için kısa süreli URL alır. Her veri parçasını SHA-256 kimliğiyle doğrular, XChaCha20-Poly1305 ile özgünlüğünü denetler ve düz metni uygulamaya özel Vault önbelleğine yazar.

<figure class="help-screenshot"><a href="/screenshots/mobile-vault-open-file-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-vault-open-file-help-workflow-2026-10-14.webp" alt="Şifreli klasör satırından veri parçası indirme, yerel şifre çözme ve önizlemeye uzanan mobil Vault dosya akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Görüntüleyici şifrelenmiş veri URL’lerini işletim sistemine vermez. dosya.dev görüntülemeden önce dosyayı çözer. <a href="/screenshots/mobile-vault-open-file-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- **Vault** kilidini açıp doğru alana ve dosyanın klasörüne gidin.
- Hesap hâlâ alan üyesi olmalı ve geçerli alan anahtarı erişim izni bulunmalıdır. Normal çalışma alanı rolleri Vault okumalarını ayrıca denetlemez.
- Çözülmüş bir kopya için cihazda yeterli boş alan tutun. Vault indirmelerinde ayrı 1 GiB uygulama önbelleği kotası yoktur. Pratik sınırlar boş cihaz alanı ve dosyanın gerçek boyutudur.
- Görseller ve videolar yerinde önizlenir. Diğer türler çözüldükten sonra adını, bilinen boyutunu ve **Kaydet**/**Paylaş** işlemlerini gösterir.

## Adımlar

1. Alan klasöründe dosya satırına dokunun. Dosya ekranı önce istenen alanın açık olduğundan emin olur.
2. Aktarım çubuğu indirilen baytları gösterirken ekranı etkin tutun. Şifreli veri içerik tabanlı veri parçalarıyla alınır; düz metin veri parçası boyutu en fazla 4 MiB olur.
3. **Önizleme** görünmesini bekleyin. Görseller görsel sahnesinde, videolar video sahnesinde açılır. Desteklenmeyen tür görüntüleniyormuş gibi yapılmaz; belge kartında açılır.
4. **Cihaza kaydet** seçeneğini yalnızca Vault dışında kalıcı şifrelenmemiş kopya için kullanın. Görsel/video Fotoğraflar veya Galeriye, 64 MiB veya altındaki Android medya dışı dosya klasör seçicisine gider. Yalnızca iOS medya dışı dosyalar veya daha büyük Android belgeleri sistem paylaşım menüsünü açar. Yanındaki **Paylaş** işlemi çözülmüş önbellek dosyasını her zaman sistem paylaşım menüsüyle başka uygulamaya aktarır.
5. Bitince sol üstteki geri kontrolüyle dönün. Oturumun çözülmüş Vault önbelleğini hemen silmek için genel görünümde **Kilitle** seçeneğini kullanın.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Şifreli dosyayı görüntüledikten sonra oturumu bitiren Kilitle kontrolüyle Vault genel görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Kilitleme etkin Vault indirmelerini iptal eder ve görüntüleme için oluşturulan düz metin önbelleğini kaldırır. <a href="/screenshots/vault-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Seçili dosya yerel olarak çözülmüş önbellek yolundan açılır. Bulut nesnesi şifreli kalır. Yalnızca görüntülemek dışa aktarma, paylaşma, yeniden adlandırma, düzenleme veya silme yapmaz. Aynı açık oturumda ikinci açılış önbelleği kullanabilir.

## Sorun giderme

**“Alan açılamadı.” görünüyor.** Ekran baytları istemeden önce istenen alanı açamadı. **Vault** üzerinden yeniden açıp üyeliğin iptal edilmediğini doğrulayın.

**“_dosya adı_ indirilemedi.” görünüyor.** Şifreli aktarım, dosya içerik listesini çözme, veri parçası doğrulama, cihaza yazma veya boş alan sorunu vardır. Ağ ve 5xx veri parçası istekleri 500 ms, 1,5 saniye ve 4 saniye sonra yeniden denenir. 4xx yanıtları denenmez. Bağlantı/alan sorununu giderip klasörden yeniden açın.

**“Bu dosya açılamadı.” görünüyor.** Kullanılabilir yerel yol oluşmamıştır. Dönen simgeyi beklemek yerine geri dönün. Gerekirse kilidi yeniden açıp klasör listesinden deneyin.

**Dosya açıkken Vault kilitlendi.** Arka planda beş dakika, açıkça kilitleme, çıkış veya hesap değişikliği uygulamayı **Vault** bölümüne yönlendirir. İndirmeler iptal edilir ve düz metin önbelleği silinir. Kilidi açıp yeniden açmak şifreli parçaları tekrar indirir.

**Dosyada yalnızca ad ve boyut görünüyor.** Görsel/video sahnesi olmayan biçimlerin alternatif görünümüdür. Yukarıdaki platform hedefine aktarmak için **Kaydet**, uyumlu uygulamaya vermek için **Paylaş** seçeneğini seçin. İki işlem de düz metni Vault dışına taşır.

## İlgili rehberler

- [Vault’u ayarlayın](/files/vault-setup)
- [Vault üyelerini yönetin](/files/vault-member-access)
