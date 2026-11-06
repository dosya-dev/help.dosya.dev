---
{
  "articleId": "hc-lightroom-open-gallery-command",
  "locale": "tr",
  "revision": 1,
  "title": "Lightroom’dan dosya.dev galerisi açın",
  "summary": "Doğru yayımlama koleksiyonunu seçip Lightroom Open dosya gallery komutunu çalıştırın. Galeriyi değiştirmeden eksik URL’yi inceleyin.",
  "category": "integrations",
  "articleSlug": "lightroom-open-gallery-command",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde kaynak incelemesi yapıldı. Komut üretim galerisine karşı çalıştırılmadı. İddialar apps/lightroom/dosya.lrdevplugin/Info.lua, apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua, apps/lightroom/dosya.lrdevplugin/DosyaMenuOpenGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaHttp.lua ve apps/lightroom/README.md ile kontrol edildi. İş akışı ve genel bakış görselleri açıklama amaçlıdır.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "Lightroom galeri açma komutu",
    "Lightroom galeri yaşam döngüsü",
    "dosya.dev galerisi aç",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "bcfa44098563ba93d8f68e3932b103ca425834ab3556c91876c464916f5cb665"
}
---
dosya.dev yayımlama koleksiyonuna kayıtlı herkese açık galeri URL’sini kopyalayıp yapıştırmadan açın. Komut sistem tarayıcısını başlatır. Galeri, dosya veya katalogda değişiklik yapmaz.

<figure class="help-screenshot"><a href="/screenshots/lightroom-open-gallery-command-help-workflow-2026-10-14.webp"><img src="/screenshots/lightroom-open-gallery-command-help-workflow-2026-10-14.webp" alt="Seçili dosya.dev yayımlama koleksiyonundan Plug-in Extras üzerinden tarayıcıdaki galeriye giden Lightroom Classic yolu." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Yayımlama koleksiyonunun kendisini seçip **Open dosya gallery** çağırın. Lightroom o koleksiyonun kayıtlı uzak URL’sini kullanır. <a href="/screenshots/lightroom-open-gallery-command-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Lightroom Classic 10 veya yenisini, kurulu `dosya.dev` eklentisiyle kullanın. Güncel eklenti SDK 14 ve 0.1.0 sürümü bildirir.
- Koleksiyon **dosya.dev** Publish Service’e ait ve en az bir kez yayımlanmış olmalıdır. Normal koleksiyon, başka hizmetin koleksiyonu veya yayımlanmamış dosya.dev koleksiyonunda kullanılabilir galeri URL’si yoktur.
- Kayıtlı bağlantıyı açmak, Lightroom API anahtarının o anda geçerli olmasını gerektirmez. Tarayıcı erişimi yine galerinin güncel parolasına, süresine ve geçersiz kılınma durumuna bağlıdır.

Kaynak kodda, komutun seçim ve URL mantığını doğrulayan Lua testleri vardır. Ancak Lightroom içinde tamamlanmış test kaydı yoktur. Teslimat kontrolüne eklemeden önce kritik olmayan yayımlanmış koleksiyonda deneyin.

## Adımlar

1. Lightroom Classic’in **Library** modülünde **Publish Services → dosya.dev** bölümünü bulun.
2. Galerisini açacağınız yayımlama koleksiyonunu seçin. Yalnızca fotoğrafı veya üst koleksiyon kümesini seçmek, eklentinin koleksiyon kontrolünü karşılamaz.
3. **Library → Plug-in Extras → Open dosya gallery** komutunu seçin.
4. **Open dosya gallery** işlemini, ancak varsayılan tarayıcı o koleksiyona kayıtlı uzak URL’yi yükleyince başarılı sayın.
5. Tarayıcı URL’sini paylaşmadan önce başlığı ve görünen fotoğrafları seçili Lightroom koleksiyonuyla karşılaştırın.

dosya.dev yayımlama koleksiyonuna sağ tıklayıp **Open gallery in browser** komutunu da kullanabilirsiniz. Tek yayımlanmış fotoğrafta Lightroom **Show in dosya gallery** seçeneğini sunar. İkisi de Lightroom’un yayımlanmış öğe için verdiği URL’yi kullanır.

<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Galeri açma komutunun kullandığı dosya.dev yayımlama hizmetini temsil eden Lightroom Classic entegrasyonu görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Komut, Lightroom Classic yayımlama entegrasyonuna aittir. dosya.dev web uygulamasının gezintisinden değil, Lightroom menülerinden kullanılır. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Lightroom, seçili koleksiyonun mevcut uzak URL’sini işletim sistemine verir. Varsayılan tarayıcı o galeriye gider. Yeni bağlantı almak için API isteği gerekmez. Komut bekleyen fotoğrafları yayımlamaz.

## Galeri açılmıyorsa

- Eklenti **Select a dosya.dev published collection in the Publish Services panel first, then publish it at least once.** mesajını gösterir. Koleksiyon satırını seçip ilk **Publish** işlemini tamamlayın.
- Tarayıcı hiç açılmazsa Lightroom veya işletim sisteminden başka normal web bağlantısını test edin. Komut açmayı Lightroom’un tarayıcı API’sine devreder.
- Sayfa bağlantının kullanılamadığını söylüyorsa koleksiyon ayarlarına dönün. Geçersiz kılınmış veya süresi dolmuş galeri bağlantısının kayıtlı URL’si yeniden çalışmadan önce tekrar yayımlama veya yeniden bağlama gerekir.
- Yayımlanmamış değişiklikler varsa bağlantı güncel çevrimiçi galeriyi gösterir. Düzenlemeleri yüklemek için ayrıca **Publish** seçeneğini seçin.

## İlgili rehberler

- [Galeri yayımlama](/integrations/lightroom-publish-gallery)
- [Galeri ayarlarını düzenleme](/integrations/lightroom-edit-gallery-options)
