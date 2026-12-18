---
{
  "articleId": "hc-album-create",
  "locale": "tr",
  "revision": 1,
  "title": "Albüm oluşturup yönetin",
  "summary": "Galeri, Gezi, Hikâye veya Pano albümü oluşturun, fotoğraf ekleyin veya yükleyin, fotoğrafları güvenle çıkarın ve dosyaları kaybetmeden albümü silin.",
  "category": "files",
  "articleSlug": "album-create",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18 tarihinde apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* ve apps/desktop/src/renderer/pages/album/AlbumLayout.tsx kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Özel bir albümün klasörünün Dosyalar’da diğer üyelere nasıl göründüğü yalnızca kodda doğrulandı, canlı bir çalışma alanında denenmedi.",
  "related": [
    "hc-album-get-started",
    "hc-album-share",
    "hc-album-places",
    "hc-restore-deleted"
  ],
  "keywords": [
    "albüm oluşturma",
    "yeni albüm",
    "fotoğraf albümü",
    "albüm silme",
    "albümden fotoğraf çıkarma",
    "albüm türü",
    "gezi albümü",
    "hikâye albümü",
    "pano albümü"
  ],
  "sourceRevision": 1,
  "sourceHash": "fffb39a32e12dd3db7d46fb52afb69abb8f76dedbfb4314e125e0e23be200497"
}
---
Albüm, çalışma alanının herhangi bir yerindeki fotoğraf ve videoları taşımadan bir araya getirir. Bir gezi, etkinlik veya proje için albüm oluşturabilir, görünümünü sonradan değiştirebilir ve hazır olduğunuzda paylaşabilirsiniz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-create-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-create-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-create-help-workflow-2026-12-18.webp" alt="Dört panel: albüm türünü seçme, albüme ad verme, kitaplıktan fotoğraf ekleme ve tamamlanan albümü kontrol etme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fotoğraf eklemek yalnızca onlara bağlantı kurar. Albüme yükleme yapmak ise dosyayı albümün kendi klasörüne kaydeder. <a class="workflow-map-full" href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-create-help-workflow-2026-12-18-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Bir tür seçin

**Yeni albüm** seçtiğinizde açılan pencere, albümün nasıl görüneceğini sorar. Bunu istediğiniz zaman **Türü değiştir** ile değiştirebilirsiniz. Fotoğraflarınız aynı kalır.

- **Galeri:** tüm fotoğraflar tarihe göre bir ızgarada.
- **Gezi:** fotoğrafların yere göre dizildiği bir rota haritası. Konumu olmayan fotoğraflar sonda “Konumsuz” başlığı altında durur.
- **Hikâye:** gün gün büyük fotoğraflar ve alt yazılar. Sahipler ve editörler her fotoğrafa en fazla 280 karakterlik bir alt yazı ekleyebilir.
- **Pano:** tarihsiz bir fikir mozaiği, en son yüklenen önce.

Her albümün kendi klasörü olduğu için (aşağıya bakın) albüm oluşturmak klasör oluşturma iznini gerektirir.

## Adımlar

1. Albüm’de **Albümler** sekmesini açıp **Yeni albüm** seçin.
2. Galeri, Gezi, Hikâye veya Pano’yu seçin.
3. Bir **Ad** girin (en fazla 120 karakter). İsterseniz bir açıklama da ekleyin.
4. **Galeri oluştur** gibi oluşturma düğmesini seçin. Albüm açılır.
5. Kitaplığınızdan seçmek için **Fotoğraf ekle**, bu bilgisayardan yeni fotoğraf göndermek için **Yükle** seçin.
6. Başlıktaki fotoğraf sayısını kontrol edin ve doğru fotoğraf olduğunu doğrulamak için bir fotoğrafı açın.

Yeni albümler özeldir. Pencerede **Paylaşana kadar albümü yalnızca siz görürsünüz** yazar. Paylaşmak için [Albümü ekibinizle veya bağlantıyla paylaşın](/files/album-share) rehberine bakın.

## Albümün klasörü

Her albümün Dosyalar’da **Albums** altında bir klasörü vardır. Albüm özel olduğu sürece başlığı gizli kalsın diye klasörün adı yalnızca “Album” olur. Albümü ilk kez paylaştığınızda klasör albümün adını alır.

- **Fotoğraf ekle** hiçbir dosyayı taşımaz veya kopyalamaz. Albüm, fotoğrafa zaten bulunduğu yerde işaret eder.
- **Yükle**, yeni fotoğrafları albümün klasörüne kaydeder.
- Bu klasör sıradan bir klasördür. Dosyalar’da Albums klasörünü açabilen üyeler, albümün kendisi özel olsa bile bu klasöre yüklediğiniz fotoğrafları görebilir. Özel fotoğrafları kısıtlanmış bir klasörde tutun ve albüme oradan ekleyin.

## Fotoğrafları çıkarın

Albümde fotoğrafları seçip **Albümden çıkar** seçin. Dosyalar, Dosyalar’da kalır. Albümün kendi klasöründe duran fotoğraflar doğrudan çıkarılamaz. **Bu albümün klasöründe saklanıyor** başlıklı bir pencere iki seçenek sunar: **Bu albümden taşı** onları seçtiğiniz bir klasöre taşır, **Sil** ise Silindi bölümüne taşır.

## Albümü silin

Albümü yalnızca sahibi silebilir. Çöp kutusu simgesini, ardından **Albümü sil** seçin. **Albümün klasörünü ve dosyalarını koru** seçeneği varsayılan olarak işaretlidir, bu yüzden hiçbir fotoğraf silinmez. Klasörü de Silindi bölümüne taşımak için işareti kaldırın. Albümdeki tüm paylaşım bağlantıları çalışmayı durdurur.

## Bir üye ayrıldığında

Sahip veya yönetici, Albümler sekmesinde **Ayrılan kişilerin albümleri** bölümünü görür. Albümün sahibi olmak için **Devral** seçin. Böylece albüm yeniden adlandırılabilir, paylaşılabilir veya silinebilir.

## Beklenen sonuç

Albüm seçtiğiniz fotoğrafları listeler, her fotoğraf hâlâ asıl klasöründen açılır ve Albümler sekmesindeki kartta siz paylaşana kadar **Albümü yalnızca siz görürsünüz** yazar.

## İlgili rehberler

- [Albüm’de fotoğraf ve videolarınıza göz atın](/files/album-photos)
- [Fotoğraflarınızı yere ve geziye göre görün](/files/album-places)
- [Silinen dosya ve klasörleri geri yükleyin](/files/restore-deleted)
