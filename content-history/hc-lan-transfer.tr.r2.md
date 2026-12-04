---
{
  "articleId": "hc-lan-transfer",
  "locale": "tr",
  "revision": 2,
  "title": "Aynı ağdaki cihazlar arasında dosya gönderin",
  "summary": "İki tarayıcıyı oda koduyla eşleştirip aynı ağda dosya gönderin. Alınan dosyaları kaydedin ve bağlantı sorunlarını çözün.",
  "category": "sharing",
  "articleSlug": "lan-transfer",
  "status": "published",
  "lastReviewed": "2026-12-04",
  "verification": "Türkçe taslak 08.11.2026 tarihinde İngilizce rehberin 1. sürümüyle karşılaştırılarak hazırlandı. Ürün davranışına ilişkin kaynak incelemesi İngilizce rehberin doğrulama alanında belirtilmiştir. Bu çeviri gerçek hesapta veya fiziksel cihazda sınanmadı; ana dilde insan incelemesi henüz yapılmadı.",
  "related": [
    "hc-share-file-bundle",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "LAN aktarımı",
    "aynı ağda dosya aktarımı",
    "oda kodu",
    "yakındaki cihaza dosya gönder"
  ],
  "sourceRevision": 1,
  "sourceHash": "135237ed447f822ce30a56de261df3bab64a9d7d0bdf1567eaf42e0ab004ba03"
}
---
Aynı ağdaki cihazlar arasında yerel dosya göndermek için her cihazın tarayıcısında [LAN File Transfer](https://dosya.dev/lan-transfer/) açın. dosya.dev hesabı gerekmez. Tarayıcıları oda koduyla eşleştirirsiniz; yakındaki cihazların seçileceği bir liste yoktur.

Dosya içerikleri cihazlar arasında doğrudan gider. Oda ve bağlantı kurulumu dosya.dev sunucularından geçer; bağlanırken internet erişimini açık tutun. Alınan dosya çalışma alanına eklenmez, tarayıcı üzerinden kaydedilir.

## Adımlar: dosya gönderin ve alın

1. İki cihazı aynı ağa bağlayın ve tarayıcılarında [LAN File Transfer](https://dosya.dev/lan-transfer/) açın.
2. Gönderen cihazda **Send Files** seçin.
3. Gösterilen oda kodunu alıcıyla paylaşın. Gerekirse **Copy code** kullanın.
4. Alıcı cihazda **Receive Files** seçin, kodu **Enter Room Code** alanına girin ve **Connect** seçin.
5. İki cihazda da **Connected** görünmesini bekleyin.
6. Gönderen cihazda **Drop files here or click to select** seçip dosyaları belirleyin. Bilgisayarda dosyaları alana sürükleyebilirsiniz.
7. Aktarım sürerken iki sayfayı açık tutun. Alınan dosyada **Done** görünce alıcı tarayıcının indirme veya kaydetme istemini kontrol edip dosyayı açın.
8. Bitince **Disconnect** seçin.

Gönderen dosyaları cihazdaki dosya seçiciden seçer. Dosya yalnızca bulut çalışma alanındaysa başlamadan önce cihaza indirin.

## Diğer cihaz bağlanmıyorsa

**Yakındaki cihaz görünmüyor.** Bu araç otomatik keşif yerine ortak oda kodu kullanır. **Send Files** ile oda oluşturun, ikinci cihazda **Receive Files** kullanın.

**Room not found. Check the code and try again.** Kodu eksiksiz yeniden kopyalayın. Kullanılmayan oda yaklaşık on dakika sonra sona erer; gerekirse yenisini oluşturun. Kod harf ve sayı içerebilir.

**Someone has already joined this room. Ask the sender for a new code.** Odaya bir alıcı katılabilir. Başka alıcı için yeni oda açın.

**Oda bekliyor veya bağlantı kurulamıyor.** İki cihazın aynı ağda olduğunu kontrol edin. Biri Wi-Fi, diğeri mobil veri kullanmamalı. Konuk veya yönetilen ağlar cihazlar arası doğrudan bağlantıyı engelleyebilir. İzin veren bir ağ ya da paylaşım bağlantısı kullanın. Bu sayfada ağ engelini aşacak bir aktarıcı ayarı yoktur.

**Aktarım durdu veya indirme yok.** İki sayfayı açık tutun, alıcı tarayıcının indirmelerini inceleyin ve yeniden bağlanıp deneyin. Büyük dosyaların birleştirilmesi için tarayıcıda yeterli bellek gerekir. Tarayıcı tamamlayamıyorsa daha küçük dosya veya bulut paylaşım bağlantısı kullanın.

## Beklenen sonuç

Alıcı **Done** durumunu görür ve tarayıcının kaydettiği dosyayı açabilir. LAN aktarımı bulut çalışma alanına yükleme oluşturmaz.

## İlgili rehberler

- [Dosya paketi paylaşın](/sharing/share-file-bundle)
- [Masaüstü klasörünü eşitleyin](/desktop/sync-folder)
