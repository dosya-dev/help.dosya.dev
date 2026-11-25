---
{
  "articleId": "hc-link-activity",
  "locale": "tr",
  "revision": 3,
  "title": "Bağlantıya erişim ve indirme etkinliğini inceleyin",
  "summary": "Paylaşım bağlantısı analizinde ilk açılma, indirme, cihaz, ülke ve alıcı doğrulamasını inceleyin. Veriyi kesin kimlik kanıtı saymayın.",
  "category": "sharing",
  "articleSlug": "link-activity",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Güncel İngilizce Paylaşıldı analiz sayfası, web/API kaynakları ve odaklı analiz testleri 2026-10-12 tarihinde doğrulandı. Ekran görüntüleri yalıtılmış yerel örnekler, kurmaca alıcılar ve erişim olayları kullanır. 7/30/90 günlük çizelgeler, ilk açılmada IP özetiyle tekilleştirme, tekilleştirilmeyen indirmeler, sekiz karakterli ziyaretçi tanıtıcıları, ülke ve kullanıcı aracısı alanları, 5.000 satırlık erişim sınırı, 25 satırlık erişim günlüğü sayfası, alıcı doğrulama zamanları, alıcı başına olay ilişkilendirmesi olmaması, sahiplik/tümünü görüntüleme izinleri ve geçersiz kılma denetimleri doğrulandı. Üretim trafiği oluşturulmadı.",
  "related": [
    "hc-create-link",
    "hc-named-recipients",
    "hc-link-expiry",
    "hc-revoke-link"
  ],
  "keywords": [
    "paylaşım analizi",
    "bağlantı görüntülenmeleri",
    "indirme etkinliği",
    "erişim günlüğü",
    "ilk açılmalar",
    "alıcı doğrulaması",
    "ziyaretçi cihazı",
    "bağlantıyı geçersiz kıl"
  ],
  "sourceRevision": 1,
  "sourceHash": "473d4d81e1b67c84d2f2b6bf55d5108fbd4759f72d4c35211d728b3b663d8fe2"
}
---
**Paylaşıldı** sayfasında bağlantıyı seçin. Analizde ilk açılmaları, indirmeleri ve son erişimleri inceleyin. Veriyi tam kimlik kaydı değil, teslimat kanıtı olarak değerlendirin. Herkese açık ziyaretçiler, geri döndürülemez adres özeti tanıtıcısıyla gösterilir. Özel bağlantı olayları bile adı verilen alıcıya bağlanmaz.

## Başlamadan önce

- Bağlantının oluşturulduğu çalışma alanını seçin.
- Kendi bağlantılarınız için **Kendi paylaşım bağlantılarını görüntüle**, ekip arkadaşlarının bağlantıları için **Tüm paylaşım bağlantılarını görüntüle** izni gerekir. Klasör kısıtlaması ve gizli öğe kuralları yine uygulanır.
- Bilinen işlemin nasıl göründüğünü öğrenmek için yeni tarayıcıda kontrollü test yapın.
- Bu sayaçları Yardım Merkezi veya web sitesi analizleriyle doğrudan karşılaştırmayın. Farklı sistemlerde farklı olayları ölçerler.

## Adımlar: bağlantı analizini açın

1. **Paylaşıldı** sayfasını açın.
2. **Paylaştıklarım** altında dosya adı, durum veya geçerlilik süresiyle bağlantıyı bulun.
3. Satırı veya bağlı dosya adını seçin.
4. Tam olarak doğru bağlantı olduğunu başlık ve URL çubuğuyla doğrulayın. Aynı dosyanın farklı URL’lerinin geçmişleri ayrıdır.
5. Grafiği yorumlamadan önce erişim özetini, bağlantı denetimlerini ve erişim ayarlarını inceleyin.

<figure class="help-screenshot">
  <a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Kurmaca Launch review PDF için dosya.dev paylaşım analizi: üç davetliden ikisinin doğrulanması, zamana göre erişim grafiği ve bağlantı denetimleri." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Genel görünüm; erişimi, ilk açılmaları ve indirmeleri güncel güvenlik ayarlarıyla birleştirir. Belirtilen alıcı doğrulaması anonim olay satırlarından ayrı gösterilir. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Ölçüm sınırları ve grafiği yorumlama

- **Erişim özeti**, herkese açık bağlantıda farklı ilk ziyaretçilerin sayısını; kısıtlı bağlantıda doğrulamayı tamamlayan davetli adres sayısını bildirir.
- **Zamana göre erişim**, **İlk açılmalar** ve **İndirmeler** sayılarını günlere ayırır. Dönemi değiştirmek için **7 gün**, **30 gün** veya **90 gün** seçeneğini seçin.
- Tekrar gelen ziyaretçi, IP adresi özetiyle tekilleştirilir. Yeni ilk açılma sayılmaz. Sistem ham adresi değil özetini saklar. Adres bu özetten geri elde edilemez.
- İndirmeler ayrı sayılır ve benzersiz kişi kanıtı değildir. Bir ziyaretçi birden fazla indirme olayı oluşturabilir.
- Cihaz ve tarayıcı özetleri, isteğin kullanıcı aracısı metninden çıkarılır. Yazılım bu değeri gizler veya değiştirirse eksik veya yanıltıcı olabilir.
- Erişim dökümü en fazla 5.000 satır okur. Sınır sonucu kesiyorsa bunu işaretler.

Kısıtlı bağlantıda **Davet edilenler**, her adresi ve doğrulanıp doğrulanmadığını gösterir. Doğrulama zaman damgası, o anda ilgili gelen kutusuna erişilebildiğini kanıtlar. Sonraki her açılmanın kaydı değildir.

## Erişim günlüğünü okuyun

1. **Erişim günlüğü** bölümüne inin.
2. Yüklü olayları filtrelemek için **Tümü**, **Açılmalar** veya **İndirmeler** filtrelerini kullanın.
3. **Zaman**, **Olay**, **Ziyaretçi**, **Ülke**, **Cihaz** alanlarını birlikte okuyun.
4. Sekiz karakterli ziyaretçi değeri, içeriği anlaşılamayan gruplama tanıtıcısıdır. Kısaltılmış özettir. Hesap kimliği veya geri elde edilebilir IP adresi değildir.
5. Ülke alanındaki çizgi, ağ ucunun olayı konumlandıramadığını veya satırın ülke toplamadan önceye ait olduğunu belirtir.
6. Güncel yanıt günlüğün en yeni 25 satırını yükler. Toplam olay sayısını ayrıca bildirir.

<figure class="help-screenshot">
  <a href="/screenshots/share-access-log-2026-10-12.webp"><img src="/screenshots/share-access-log-2026-10-12.webp" alt="Kurmaca açılma/indirme olaylarını, ziyaretçi özeti tanıtıcılarını, ülke kodlarını ve cihaz etiketlerini gösteren dosya.dev erişim günlüğü." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Açılmaları, indirmeleri ve genel istemci bağlamını doğrulamak için günlüğü kullanın. Satırlar adı verilen kişiyi tanımlamaz. <a href="/screenshots/share-access-log-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Kontrollü test yapın

1. Geçerli ilk açılma ve indirme toplamlarını not edin.
2. Tam URL’yi yeni gizli tarayıcıda veya kontrol ettiğiniz ayrı ağda açın.
3. Varsa e-posta veya parola kontrolünü tamamlayın.
4. Dosyayı açın. İndirme açıksa bir kez indirin.
5. Analize dönüp yenileyin. İlk açılma yaklaşık bir dakikada görünebilir. İndirme ayrı olay olmalıdır.
6. Proxy, VPN ve tarayıcı kullanıcı aracısı farklarını hesaba katarak ziyaretçi tanıtıcısını, saati, ülkeyi ve cihazı testle karşılaştırın.

Aynı adres özetinden tekrar açmak ilk açılma sayısını artırmaz. Bu yüzden elle üç yenileme, tek ilk açılma üretebilir.

## Beklenmedik etkinlikte geçersiz kılın

Bağlantı istemediğiniz yerde görünüyorsa veya etkinlik endişe veriyorsa başlıkta **Geçersiz kıl** seçeneğini seçin. Onayı okuyup bağlantıyı geçersiz kılın. URL çalışmayı durdurur. Önceki etkinliği inceleyebilmeniz için analiz kaydı kalır. Ancak geçersiz kılmak, indirilen kopyaları kaldıramaz.

## Beklenen sonuç

Analiz; seçili bağlantının durumunu, güvenlik denetimlerini, ilk açılma çizelgesini, indirmeleri, genel istemci bağlamını ve kısıtlı bağlantılarda alıcı doğrulamasını gösterir. Ölçüm boşluklarını da açıklar. Böylece veri, belirli bir kişinin işleminin kanıtı sanılmaz.

## Sorun giderme

**Bilinen açılma sayıyı artırmıyor.** Aynı adres özeti bağlantıyı daha önce açmış olabilir. Sayacın güncellenmesi henüz tamamlanmamış olabilir. Ya da çalışma alanı geçici olarak taşınırken alıcıyı engellemek yerine istatistik yazımı atlanmış olabilir.

**İndirme toplamı ziyaretçi sayısından büyük.** İndirmeler benzersiz kişiler olarak tekilleştirilmez. Bir ziyaretçi birden çok indirme yapabilir.

**Ülke yok veya beklenmedik.** Ülke, olay anındaki ağ ucundan gelir. VPN, kurum ağ geçitleri veya eksik ağ ucu verisi bunu değiştirebilir veya kaldırabilir.

**Özel bağlantıda alıcılar doğrulanmış ama günlük anonim.** Beklenen davranıştır. Alıcı listesi kod kontrolünü tamamlayanları kaydeder. Erişim olaylarında alıcı sütunu yoktur. Olaylar tek bir davetli adrese atanamaz.

**Bağlantı sayıları Yardım Merkezi’nden farklı.** Paylaşım analizi, tek teslimat URL’sine erişimi kaydeder. Yardım Merkezi görüntülenmeleri, ayrı sistemde belge sayfası ziyaretlerini ölçer. Tanımlar ve tekilleştirme ilişkili değildir.

## Sık sorulan sorular

### Görüntülenme ve indirme sayıları belirli bir kişiyi tanımlar mı?

Hayır. Herkese açık ziyaretçi adres özeti tanıtıcısıyla gösterilir. Kısıtlı bağlantı olayları adı verilen alıcıyla birleştirilmez. Alıcı doğrulaması ayrı gösterilir.

### Bağlantıyı yenilemek neden yeni görüntülenme eklemiyor?

Görüntülenme ölçütü, adres özetine göre ilk açılmadır. Aynı adresten dönen ziyaretler tekilleştirilir.

### Geçersiz kılınca geçmişi tutabilir miyim?

Evet. Herkese açık URL geçersiz kılınma yanıtı verirken yetkili çalışma alanı üyeleri analiz kaydına erişebilir.

## İlgili rehberler

- [Paylaşım bağlantısı oluşturma](/sharing/create-link)
- [Belirtilen e-posta alıcılarıyla paylaşma](/sharing/named-recipients)
- [Bağlantı süresi ve gerçek son tarihi kontrol etme](/sharing/link-expiry)
- [Paylaşım bağlantısını geçersiz kılın](/sharing/revoke-link)
