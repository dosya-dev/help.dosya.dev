---
{
  "articleId": "hc-personas-not-reading",
  "locale": "tr",
  "revision": 1,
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
  "sourceRevision": 1,
  "sourceHash": "d2e02891c691e0fe3ab3e1c613af09066ef7a76de39ff0a11e93893aeb207126"
}
---
Personas fotoğrafları kendi cihazlarınızda okur. Bu yüzden hiçbir şey olmuyor gibi görünüyorsa neden neredeyse her zaman önünüzdeki cihazdadır. Personas sayfasının üstündeki ilerleme kartından başlayın. Kart bu cihazın sayısını ve telefonda okumanın neyi beklediğini gösterir.

## Kartta bu tarayıcının veya cihazın fotoğrafları okuyamadığı yazıyor

Mesaj tarayıcıda **Bu tarayıcı fotoğrafları okuyamıyor. Diğer cihazlarınız okuyabilir.**, uygulamalarda **Bu cihaz fotoğrafları okuyamıyor. Diğer cihazlarınız okuyabilir.** şeklindedir.

1. Tarayıcıdaysanız onu en yeni sürüme güncelleyin veya başka bir tarayıcı deneyin. Eski tarayıcılar ve bazı özellikleri kapatılmış tarayıcılar yüz okuyucuyu çalıştıramaz.
2. Bunun yerine başka bir cihazda okuyun. En hızlı seçenek masaüstü uygulamasıdır. [Personas için fotoğrafları bilgisayarda okuyun](/files/personas-read-on-computer) rehberine bakın.

Bu cihaz, diğer cihazlarınızın bulduğu kişileri yine gösterebilir ve adlandırabilir.

## Adımlar: duran sayıyı yeniden ilerletin

Şunları sırayla kontrol edin:

1. **Duraklatıldı.** Kartta **Devam et** görünüyorsa seçin. Ayrıca **Personas ayarları** açıp **Bu cihazda okuma** ayarının açık olduğundan emin olun.
2. **Tarayıcı sekmesi gizli.** Tarayıcı yalnızca dosya.dev sekmesi görünürken okur. Sekmeyi öne getirip orada bırakın ya da açık olduğu sürece okumaya devam eden masaüstü uygulamasına geçin.
3. **Telefon bekliyor.** Telefonda kart, bekleme nedenini ilerleme çubuğunun altında gösterir. Aşağıdaki tabloyu kullanın.
4. **Hâlâ sayıyor.** **Fotoğraflarınız aranıyor**, cihazın çalışma alanındaki fotoğrafları listelediği anlamına gelir. Büyük kitaplıklarda sayının görünmesi biraz sürer.

| Telefondaki mesaj | Ne yapmalı |
| --- | --- |
| **Wi-Fi bekleniyor** | Wi-Fi’ye bağlanın veya **Personas ayarları** içinde **Mobil veri kullan** ayarını açın. |
| **Şarj cihazı bekleniyor** | Telefonu şarja takın veya **Personas ne zaman okur** altında **Her zaman** seçin. Bu, **Yalnızca dosya açıkken** için de geçerlidir. |
| **Bekleniyor: pil %20’nin altında** | Telefonu şarj edin. **Her zaman** seçiliyken de pil %20’nin altındayken şarjsız okuma yapılmaz. |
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
- **Atlanan klasör.** **Personas ayarları** açıp **Atlanan klasörler** bölümüne bakın. Bir klasörün fotoğraflarının okunması için onu listeden kaldırın.
- **Sonradan taşındı veya gizlendi.** Çöp kutusuna, atlanan bir klasöre ya da gizli veya kilitli bir klasöre giden fotoğraf, içinde bulunduğu tüm kişilerden çıkar.
- **Yanlış grup.** [Personas ile kişileri bulun ve adlandırın](/files/personas) rehberinde anlatıldığı gibi **Bu kişi değil** veya **Birleştir** kullanın.

## Beklenen sonuç

İlerleme kartı en az bir cihazda yeniden saymaya başlar veya tam olarak neyi beklediğini söyler. Beklediğiniz kişiler, yeterince fotoğrafı okunduğunda görünür.

## İlgili rehberler

- [Personas ile kişileri bulun ve adlandırın](/files/personas)
- [Personas için fotoğrafları telefonunuzda okuyun](/files/personas-read-on-phone)
- [Personas için fotoğrafları bilgisayarda okuyun](/files/personas-read-on-computer)
- [dosya.dev Vault’u anlayın](/files/vault-overview)