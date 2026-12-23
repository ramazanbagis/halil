# AdaFest G9 | Festival adasını canlandır

**Diğer yapay zekâya görev** — Bu belgeyi yanında verilen çalışan AdaFest HTML dosyasına uygula. Önce kaynak kodu incele, ardından değişiklikleri ayrı bir kopyada gerçekleştir, oyunu çalıştır ve test et. Sadece öneri sunmakla yetinme. Kaynak eklenmemişse kullanıcıdan güncel HTML’i iste. Ekran görüntüsünden oyunu yeniden kurma.

## 1. Sahnenin vaadi

Sınıfta projeksiyon açıldığında arka sıradaki öğrenci bile üç şeyi hemen seçebilsin. Burası denizin ortasında bir festival kasabası. İnsanlar açılışa hazırlanıyor. Benim karakterimin gitmesi gereken yer belli.

**Görsel fikir — Bir adanın altı günlük hazırlığı.** İlk gün limandan indirilen mor yıldızlı sandıkları sahne arkasında, ilerleyen günlerde de aynı yıldız desenini sahnenin ışıklı dekorunda görelim. Oyuncu tek bir ek işlem yapmadan zamanın geçtiğini hissetsin. Küçük bir görsel öyküyü altı güne yay. Sandıklara etkileşim işareti koyma.

Özgün piksel çizimini, mevcut kamera açısını ve AdaFest kimliğini koru. Turkuaz deniz, güneş sarısı tenteler, mor sahne kumaşları ve sıcak taş cepheler kullan. En parlak vurgu aktif hedefe ait olsun. Yapıları ve karakterleri aynı piksel ölçeğinde çiz. Dekoru bulanıklaştıran filtrelerden ve her yüzeye parıltı eklemekten kaçın.

## 2. Değişmeyecekler

- Altı günün sırası, görevler, tüm şartlar, zorunlu ve isteğe bağlı rotalar, NPC kimlikleri, etkileşim mesafeleri, kontroller, hareket hızı ve kayıt uyumluluğu korunacak.
- Bütçe, vardiya, kalite, risk, token, yatırımlar, kuyrukların oluşma ve çözülme koşulları, yük ölçümleri ve üç finalin karar mantığı aynen kalacak.
- Ön test, son test, soru ve seçenek sırası, doğru cevaplar, puanlama, altı kanıt, ekip metinleri, uzman geri bildirimleri ve yanılgılar değişmeyecek. Yanıta göre renk, bakış veya ışıkla doğru şıkkı önceden belli etme.
- K2, K3, K5, TMMi süreç alanları, Duru’nun geçiş konuşmaları, TAMAR görüşmeleri, saha günlüğü ve “Bugün ne öğrendik?” özetlerini olduğu gibi koru. Dekor ilerlemesi kurumsal olgunluk derecesi anlamına gelmesin. Yeni seviye, rozet veya değerlendirme üretme.
- Yeni görev, etkileşim tuşu, ekonomi, geri sayım, bekleme, zorunlu ara sahne ya da öğretici ekran ekleme. Balıkçılık, kıyafetçi ve diğer yan etkinliklerin kurallarına dokunma. Kronometreyi geri getirme.
- Çalışan dosyayı ve canlı siteyi değiştirme. Yeni sürüm tek HTML olarak çevrimdışı açılabilsin. Harici sunucu, kütüphane, font veya oyun varlığı indirmesi gerekmesin.

## 3. İlk izlenim | İlk sekiz saniye

Mevcut başlangıç ekranını hareketli bir kartpostal gibi düzenle. Aşağıdaki zamanlar üst üste binebilir. Başlat ve devam et kontrolleri ilk kareden itibaren çalışır. Oyuncu tıkladığında animasyonun bitmesini bekletme.

| An | Ekrandaki hareket | Görsel odak |
|---|---|---|
| 0–2 sn | İskeleye yanaşan teknenin izi kıvrılır, bir martı suyun üstünden geçer. | Ada silueti ve okunaklı AdaFest logosu |
| 2–5 sn | Bir görevli sandığı karşılar. Meydanda bir tentenin gölgesi hareket eder. | Limandan meydana uzanan renkli flamalar |
| 5–8 sn | Sahne ekibi iki ışığı sırayla dener. Yakındaki iki kişi kısa süreliğine sahneye döner. | Festival alanı ve mevcut başlangıç seçeneği |

Sonrasında sakin bir döngüye geç. Her sekiz saniyede aynı tekne yeniden yanaşmasın. Oyuna geçişte renkler ve mekân düzeni tutarlı kalsın. Mevcut kamera konumunu koru. Hareket azaltma açıksa en iyi sabit kareyi göster.

## 4. Şehri büyüt, yürüyüşü uzatma

Hedef, aynı yakınlaştırmada mevcut yerleşimin çevresine yaklaşık %30 daha fazla **görünür kent dokusu** eklemek. Bu bir sanat hedefi. Oyuncuyu küçültme, merkezdeki mesafeleri açma. Yeni mahalleleri var olan yolların kenarlarına ve kamera sınırında görülen arka plana işle. Erişilemeyen bölgeleri su, kot farkı veya surla doğal biçimde ayır. Sahte görev kapıları oluşturma.

| Bölge | Yapılacak çevre çalışması | Yaşadığı nasıl anlaşılır? |
|---|---|---|
| Liman | Ahşap iskele, halat, baba, balıkçı barınağı, teraslı kıyı evleri. Mevcut tekneleri farklılaştır. | Bağlı tekne ipinin çevresinde hafif döner. Hareket eden tekne iz bırakır. Dalgalar kıyıda kısa köpüğe dönüşür. |
| Banka meydanı | Bankaya iki kat yüksekliğinde belirgin siluet, kemerli giriş, saat ve taş merdiven ver. Kapıyı sabit tut. | Kuyruk varsa insanlar sırayla ilerler, biri fişine bakar. Sorun çözüldüğünde sıradan çıkanlar farklı sokaklara dağılır. |
| Çarşı | Kıyafetçi vitrini, yan yana farklı çatı çizgileri, balkonlar, saksılar, çamaşır ipleri ve sokak araları ekle. | Terzi vitrini düzeltir, iki arkadaş durup bakar, bir kedi tente gölgesine kıvrılır. |
| Teknik bölge | Kablo kanalları, soğutma fanları, havalandırma, küçük servis avlusu ve bakım ekibi ekle. | Mevcut sistem durumuna bağlı olarak ekipman ve çalışanların hareketi değişir. Ölçüm alınmadan sonuç gösterme. |
| Konser alanı | Turnikelerin arkasında kesintisiz yürüyüş çizgisi, bariyerler, ses masası, hoparlör kuleleri ve sahne derinliği oluştur. | Prova ekibi kablo taşır. Geçerli geçişte mevcut animasyonu bariyerin ötesinde sürdür. Reddedilen geçişte karakter içeride görünmesin. |

Yüksek bina arkasına giren oyuncu kaybolmasın. Ayak hizasına göre çizim sırasını belirle. Gerekirse yalnızca örten çatı parçasını saydamlaştır. Yeni cephe görseli yürünebilir yolu kapatıyorsa cepheyi geri çek.

## 5. NPC’ler birbirlerini fark etsin

Mevcut günlük rutinleri genişlet. Her figür için bir uğraş, bir durma nedeni ve bir sonraki hedef olsun. Basit döngü yeterli. **Yürü → yavaşla → nesneye dön → kısa iş yap → yoluna devam et.** Başlangıç zamanlarını, yürüyüş hızlarını ve duraklamaları çeşitlendir. Yön değiştirirken ayaklar kaymasın.

- **İkili davranış** — Fotoğrafçı iskelede kadraj alır, arkadaşı durup poz verir, çekimden sonra birlikte yürürler. Flaş kullanma. Bir oyuncu aralarına girerse doğal biçimde beklesinler.
- **Ekip işi** — Bir sahne çalışanı sandığı diğerine teslim eder. Sandık aynı anda yalnızca birinin elinde görünsün. Çalışanların kask, eldiven, kulaklık ve duruşları farklı olsun.
- **Küçük ayrıntılar** — Banka müşterisi fişini katlar, balıkçı misinayı toplar, turist haritasını açıp meydana bakar. Bir sahnede aynı anda en fazla iki dikkat çekici hareket olsun.
- **Önemli kişiler** — Duru, Can ve Selin’i mevcut portreleriyle tutarlı saç, kıyafet ve aksesuarla ayırt et. Oyuncu yaklaştığında yüzlerini ona çevir. Konuşma sırasında uzaklaşmasınlar. Yalnızca mevcut önemli kişi ve hedef etiketlerini kullan. Kalabalığın üstüne isim yazma.
- **Sokak hayvanları** — Kediler kısa koşu, pati temizleme, esneme ve güneşte uyuma arasında geçiş yapsın. Martılar kıyı çizgisini takip etsin. Hayvanlar kapılardan, sudan ve duvarlardan geçmesin.
- **Oyuncunun evcil hayvanı** — Oyuncunun son yürüdüğü güvenli noktaları küçük bir gecikmeyle takip etsin. Köşeleri kesmesin. Oyuncu durunca yanına yerleşsin, bazen etrafı koklasın, hızlanınca kısa adımlarla yetişsin. Evcil hayvan seçilmediyse görünmesin.

Dekoratif NPC’ler oyuncuyu itmesin, konuşma alanını ve turnikeyi kapatmasın. Kalabalık duvara çarparsa aynı yerde titreşmek yerine güvenli bir sonraki rota noktasına yönelsin.

## 6. Altı günlük görsel hikâye

Gün bazlı dekoru mevcut gün bilgisinden türet. Oyun tekrar açıldığında aynı hazırlık aşaması görünsün. Hatalar ve kuyruklar gün dekorundan bağımsız olarak gerçek kayıtlara bağlı kalsın.

| Gün | Oyuncunun fark edeceği ayrıntı |
|---|---|
| 1 | Limanda mor yıldızlı sandıklar, sahnede boş taşıyıcı iskelet ve katlı afişler görülür. |
| 2 | Sandıklar servis avlusuna taşınır. Çarşıya ilk flamalar asılır. |
| 3 | Sahne arkasında sandıklar açılır. Meydanda yıldız desenli afişler belirir. |
| 4 | Işık kuleleri tamamlanır. Teknik ekip sahneye giden kabloları düzenler. |
| 5 | Sahne fonunda büyük yıldız açılır. Ekip kısa bir ışık provası yapar. |
| 6 | Karar öncesinde sahne hazırdır. Seyircinin içeri girişi ve kutlama görüntüsü mevcut final sonucunu bekler. |

**Finalin üç görünümü** — Tam açılışta ışık dalgası sahneden meydana yayılır. Sınırlı açılışta mevcut izin verilen geçişler ve kontrollü gruplar görünür. Ertelemede ekip çalışmayı sürdürür, sahne iş ışıkları açık kalır. Üçünde de final metni ve puanlar aynı okunaklılıkta sunulur. Ertelemeyi otomatik bir başarısızlık gibi resmetme.

## 7. Eğitim anlarının sahneyle bağlantısı

Mevcut kaydın başarıyla oluştuğu anda, örneğin masadaki dosyaya kısa bir mühür hareketi ver. Gün sonu özeti açıldığında aynı dosya desenini panelde kullan. Selin’in TAMAR görüşmesinde yalnızca ekranda zaten sunulan kanıtın simgesini eşleştir. Öğrencinin vereceği cevabı işaretleme.

TMMi geçişinde önce mevcut konuşmacıya, ardından ilgili yapının cephesine kısa bir ışık vurgusu ver. Yeni metin veya tıklama ekleme. Öğrenci hocaya ekranı gösterirken konuşma kutusu sabit kalsın. Karakterin yüzü, süreç alanı adı ve kanıt kodu aynı anda okunabilsin.

## 8. Teknik uygulama sırası

1. Kaynak adında V14 yazsa bile içerikte V15 değişikliklerini kontrol et. Başlangıç, liman, banka, turnike, gün sonu ve finalin aynı çözünürlükte önce görüntülerini al. Mevcut kayıtla temiz kaydı ayrı test et.
2. Çalışan son fonksiyonları ve çağrı yerlerini doğrula. Kaynakta başlangıç için `intro9`, dünya için `town71`, `world73`, `daylight67`, kamera için `updateCamera65`, hedefler için `doors62`, mini harita için `mini11` ve `locate11` noktalarını incele. İsimler değişmişse güncel karşılıklarını bul.
3. Önce açılış, banka, liman ve sahne siluetlerini tamamla. Sonra `routes71`, `walkers71`, `routine11`, `avoid11`, `staff11` ve `follow71` üzerinden mevcut hareketi iyileştir. İkinci bir bağımsız hareket sistemi kurma. `lesson15` ve `recap15` içeriğini koru.
4. Görseller oyun durumunu yalnızca okusun. Animasyonlar oyun rastgelelik dizisini, zamanını ve kayıtlarını değiştirmesin. Dekor katmanlarına `pointer-events: none` ve uygun yerlerde `aria-hidden="true"` uygula. Aynı sahneye tekrar girildiğinde nesne ve olay dinleyicisi sayısı artmasın.
5. Sabit arka planı önceden çiz. Görüş dışındaki ayrıntıları durdur. Mevcut hareket döngüsünden yararlan. Düşük performansta önce köpük, gölge ve uzak figürleri azalt. Görevler ve metinler her zaman öncelikli. Hareket azaltma tercihini uygula. Hızlı yanıp sönme, ekran sarsıntısı ve otomatik kamera turu kullanma.

## 9. Teslimden önce kanıtla

- [ ] Kaynak ve yeni sürümde aynı seçimlerle altı günü tamamla. Her gün sonunda bütçe, risk, kalite, kanıtlar, açılan görevler ve test sonuçlarını karşılaştır. Fark varsa teslimden önce düzelt.
- [ ] Banka kuyruğu olan ve olmayan iki kaydı dene. Kuyruğun çözülmesini, festival girişindeki yoğunluğu, kabul ve ret geçişlerini kontrol et. Üç finalin görüntüsünü ayrı doğrula.
- [ ] Görev hedeflerine aynı yoldan erişilebildiğini, mini harita ile kapıların örtüştüğünü, hareketli NPC’lerle konuşulabildiğini ve evcil hayvanın köşelerde takılmadığını kontrol et.
- [ ] 1366×768 ve 1920×1080 ekranlarda, ayrıca dar mobil görünümde isim, rehber, diyalog ve butonların çakışmadığını doğrula. Projeksiyon için küçük görüntüde oyuncu ve aktif hedef bir bakışta seçilebilsin.
- [ ] Eski kayıttan devam et, iç mekâna on kez girip çık, çevrimdışı açılışı ve hareket azaltma tercihini dene. En yoğun meydanda 30 saniye performans ölç. Hedef 60 FPS, test cihazında 30 FPS altına kalıcı düşüş olmasın.
- [ ] Kullanıcıya tek dosyalık yeni HTML, aynı açıdan önce/sonra görüntüleri ve kısa bir test özeti ver. Deneyemediğin maddeleri açıkça yaz. Yayına alma.

**Zaman sınırlıysa** önce açılış kartpostalı, liman–banka–sahne hattı ve insan davranışlarını bitir. Ardından altı günlük çevre dönüşümünü ve final ışıklarını uygula. Uzak mahalle ayrıntıları en son gelir. Oyunun çalışan bir bölümünü riske atacak görseli geri al.
