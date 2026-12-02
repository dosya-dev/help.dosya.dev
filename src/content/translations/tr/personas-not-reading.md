---
{
  "articleId": "hc-personas-not-reading",
  "locale": "tr",
  "revision": 2,
  "title": "Fotoğraflar okunmadığında Personas’ı düzeltin",
  "summary": "Fotoğraf sayısı ilerlemediğinde, tarayıcı okuyamadığında, Vault kilitli olduğunda veya beklediğiniz kişiler ve fotoğraflar gruplarda yoksa Personas’ın yeniden okumasını sağlayın.",
  "category": "files",
  "articleSlug": "personas-not-reading",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde apps/web/src/pages/personas/index.tsx, apps/web/src/components/personas/progress-card.tsx, apps/web/src/lib/personas-device/engine-host.ts, apps/web/src/lib/personas-device/reader.ts, apps/web/src/lib/personas-device/ports.ts, apps/mobile/src/personas/ProgressCard.tsx, apps/mobile/src/personas/progress.ts, apps/mobile/src/personas/PersonasSettings.tsx, apps/mobile/src/personas/device/gate.ts, apps/desktop/src/renderer/lib/personas-device/engine-host.ts, packages/personas-engine/src/engine.ts, packages/personas-engine/src/group.ts kaynak dosyaları ile web ve mobil uygulamaların en.json kataloglarıyla yerelde karşılaştırılarak incelendi. Takılan cihaz, kilitli Vault, atlanan klasör veya cihazlar arası senkronizasyon yeniden oluşturulmadı.",
  "related": [
    "hc-personas",
    "hc-personas-read-on-phone",
    "hc-personas-read-on-computer",
    "hc-vault-overview"
  ],
  "keywords": [
    "Personas çalışmıyor",
    "Personas takıldı",
    "Bu tarayıcı fotoğrafları okuyamıyor",
    "Personas duraklatıldı",
    "Personas’ta olmayan fotoğraflar",
    "Personas yeni cihaz"
  ],
  "sourceRevision": 2,
  "sourceHash": "b808e4b3dd5dd6cab8adf5c2f5f589c0b1b439a067814f0f2257dde16fb39f2e"
}
---
Personas fotoğrafları kendi cihazlarınızda okur. Bu yüzden hiçbir şey olmuyor gibi görünüyorsa neden neredeyse her zaman önünüzdeki cihazdadır. Personas sayfasının üstündeki ilerleme kartından başlayın. Kart bu cihazda okunan fotoğraf sayısını ve telefonda okumanın neyi beklediğini gösterir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-not-reading-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/personas-not-reading-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" alt="Dört panel: duraklatılan kartı sürdürme, tarayıcı sekmesini öne getirme, telefonun bekleme nedenini okuma, Vault’u ve atlanan klasörleri kontrol etme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Takılmaların çoğunun nedeni duraklatılmış bir kart, görünmeyen bir sekme ya da şarj cihazı veya Wi-Fi bekleyen bir telefondur. <a class="workflow-map-full" href="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-not-reading-help-workflow-2026-11-27-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Kartta bu tarayıcının veya cihazın fotoğrafları okuyamadığı yazıyor

Mesaj tarayıcıda **Bu tarayıcı fotoğrafları okuyamıyor. Diğer cihazlarınız okuyabilir.**, uygulamalarda **Bu cihaz fotoğrafları okuyamıyor. Diğer cihazlarınız okuyabilir.** şeklindedir.

1. Tarayıcıdaysanız onu en yeni sürüme güncelleyin veya başka bir tarayıcı deneyin. Eski tarayıcılar ve bazı özellikleri kapatılmış tarayıcılar yüz okuyucuyu çalıştıramaz.
2. Bunun yerine başka bir cihazda okuyun. En hızlı seçenek masaüstü uygulamasıdır. [Personas için fotoğrafları bilgisayarda okuyun](/files/personas-read-on-computer) rehberine bakın.

Bu cihaz, diğer cihazlarınızın bulduğu kişileri yine gösterebilir ve adlandırabilir.

## Adımlar: duran sayıyı yeniden ilerletin

Şunları sırayla kontrol edin:

1. **Duraklatıldı.** Kartta **Devam et** görünüyorsa ona basın. Ayrıca **Personas ayarları** bölümünü açıp **Bu cihazda okuma** ayarının açık olduğundan emin olun.
2. **Tarayıcı sekmesi gizli.** Tarayıcı yalnızca dosya.dev sekmesi görünürken okur. Sekmeyi önde tutun ya da açık kaldığı sürece okumayı sürdüren masaüstü uygulamasına geçin.
3. **Telefon bekliyor.** Telefonda kart, bekleme nedenini ilerleme çubuğunun altında gösterir. Aşağıdaki tabloya bakın.
4. **Hâlâ sayıyor.** **Fotoğraflarınız aranıyor** mesajı, cihazın çalışma alanındaki fotoğrafları listelediği anlamına gelir. Büyük kitaplıklarda sayının görünmesi biraz sürer.

| Telefondaki mesaj | Ne yapmalı |
| --- | --- |
| **Wi-Fi bekleniyor** | Wi-Fi’ye bağlanın veya **Personas ayarları** içinde **Mobil veri kullan** ayarını açın. |
| **Şarj cihazı bekleniyor** | Telefonu şarja takın veya **Personas ne zaman okur** altında **Her zaman** seçeneğini seçin. Bu, **Yalnızca dosya açıkken** için de geçerlidir. |
| **Bekleniyor: pil %20’nin altında** | Telefonu şarj edin. **Her zaman** seçili olsa bile pil %20’nin altındaysa şarja takılı olmayan telefon okuma yapmaz. |
| **Bekleniyor: Düşük Güç Modu açık** | Düşük Güç Modu’nu kapatın veya şarja takıp **Şarjdayken** seçeneğine geçin. |
| **Telefonun soğuması bekleniyor** | Telefonun soğumasını bekleyin. Okuma kendiliğinden yeniden başlar. |

Telefon uygulama açıkken okuyor ama arka planda hiç okumuyorsa [Personas için fotoğrafları telefonunuzda okuyun](/files/personas-read-on-phone) rehberindeki iPhone ve Android bölümlerini izleyin.

## Personas Vault parolanızı istiyor

Personas kişilerinizi Vault anahtarınızla kilitli tutar. **Bu cihazda kişilerinizi açmak için Vault parolanızla kilidi açın.** (tarayıcıda **Bu tarayıcıda kişilerinizi açmak için Vault parolanızla kilidi açın.**) görürseniz Vault kilidini parolanızla veya kurtarma kodunuzla açın. Siz açana kadar o cihazda hiçbir şey okunmaz veya gösterilmez. Ayrıntılar için [dosya.dev Vault’u anlayın](/files/vault-overview) rehberine bakın.

**Personas, kişilerinizi Vault parolanızla korur. Devam etmek için parolayı oluşturun.** görürseniz hesabınızda henüz Vault yoktur. Vault’u o ekrandan kurun.

## Yeni cihazda henüz kimse görünmüyor

1. Yeni cihazda **Personas** bölümünü açın ve istendiğinde Vault kilidini açın.
2. Biraz bekleyin. Adlarınız, gruplarınız ve düzeltmeleriniz şifreli kişi dizininizden gelir. Böylece diğer cihazlarınızda bulunan kişiler yeniden okunmadan görünür.
3. Personas’ı yeni açtıysanız ve henüz hiçbir cihaz okumadıysa bu cihazda veya başka bir cihazda okumayı başlatın.

## Beklediğiniz kişiler veya fotoğraflar yok

- **3’ten az fotoğraf.** Bir kişi, yüzü en az 3 fotoğrafta bulunduktan sonra görünür. O zamana kadar sayfada **Henüz kişi bulunamadı** görünebilir.
- **Henüz okunmadı.** Önce en yeni fotoğraflar okunur, eskiler sonra gelir. İlerleme kartına bakın.
- **Bilerek dışarıda bırakıldı.** Videolar, Vault dosyaları, gizli veya kilitli fotoğraflar ve klasörler ile çöp kutusu hiçbir zaman okunmaz.
- **Atlanan klasör.** **Personas ayarları** bölümünü açıp **Atlanan klasörler** listesine bakın. Bir klasörün fotoğraflarının okunması için onu listeden kaldırın.
- **Sonradan taşındı veya gizlendi.** Çöp kutusuna, atlanan bir klasöre ya da gizli veya kilitli bir klasöre taşınan fotoğraf, içinde bulunduğu tüm kişilerden çıkar.
- **Yanlış grup.** [Personas ile kişileri bulun ve adlandırın](/files/personas) rehberinde anlatıldığı gibi **Bu kişi değil** veya **Birleştir** seçeneğini kullanın.

## Beklenen sonuç

İlerleme kartı en az bir cihazda yeniden saymaya başlar veya tam olarak neyi beklediğini söyler. Beklediğiniz kişiler, yeterince fotoğrafı okunduğunda görünür.

## İlgili rehberler

- [Personas ile kişileri bulun ve adlandırın](/files/personas)
- [Personas için fotoğrafları telefonunuzda okuyun](/files/personas-read-on-phone)
- [Personas için fotoğrafları bilgisayarda okuyun](/files/personas-read-on-computer)
- [dosya.dev Vault’u anlayın](/files/vault-overview)