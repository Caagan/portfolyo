const games = [
{ id:'tavlaportal', featured:true, title:'TavlaPortal', tag:'Hammer · Portal 2', type:'Mod ve bölüm tasarımı', year:'2024', image:'tavla.webp', video:'tavla.mp4', summary:'Tavla motiflerini Portal 2’nin bulmaca diliyle birleştiren, PixelGoers ekibinin ders projesi.', detail:'Final teslimi oynanış videosunu, düzenlenebilir Hammer haritasını, özel menü varlıklarını ve GLaDOS ile taretler için ses dosyalarını içeriyor.', credit:'PixelGoers · Grup 05 · Game Design Studio 2' },
{ id:'elements', featured:true, title:'Elements', tag:'Unity · Windows', type:'2B platform ve bulmaca', year:'2026', image:'elements.webp', video:'elements.mp4', summary:'Su, doğa ve karanlık formları arasında geçiş yaptığın bir 2B aksiyon ve bulmaca oyunu.', detail:'Her form çevreyle farklı biçimde etkileşiyor. Oyun, uzun sıçramalar, taş taşıma bulmacaları, bitki platformları ve yalnızca belirli bir formla geçilebilen bölümler üzerine kurulu.', credit:'Kolsuzlar Studio · Grup projesi' },
{ id:'synthetic', featured:true, title:'Synthetic Bloodline', tag:'Unity · Windows', type:'2B aksiyon platform', image:'synthetic.webp', video:'synthetic.mp4', summary:'Robot mühendisi Nyra’nın, kız kardeşini geri getirme girişiminin sonuçlarıyla yüzleştiği siberpunk platform oyunu.', detail:'Tasarım belgesi, robot kolunun farklı biçimlerini bölüm ilerleyişine bağlıyor. Teslimde oyun fragmanı, mekanik ve storyboard videosu ile tasarım belgeleri bulunuyor.', credit:'Kolsuzlar Studio · Mezuniyet projesi, birinci dönem teslimi' },
{ id:'restrain', title:'Restrain the Perception', tag:'Unreal Engine · Windows', type:'Birinci şahıs bulmaca', year:'2024', image:'restrain.webp', summary:'Kilitli bir sanat galerisinde uyanıyorsun. Tabloların ve odaların içindeki ipuçlarını çözerek dışarı çıkman gerekiyor.', detail:'Ekipte bölüm ve ses tasarımını üstlendim. Galerinin oda akışı, etkileşim sesleri ve oyuncuyu bir sonraki ipucuna götüren bulmacalar tasarımın merkezinde.', credit:'PixelGoers · DGD205 · Bölüm ve ses tasarımı' },
{ id:'paw', title:'Paw West Showdown', tag:'Unity · Windows', type:'Oyun stüdyosu finali', year:'2025', summary:'LonelyIsle ekibinin Game Design Studio 3 final oyunu.', detail:'Windows teslim arşivi Unity derlemesini içeriyor.', credit:'LonelyIsle · Grup 08' },
{ id:'galactic', title:'Galactic Retribution', subtitle:'The Path of Time', tag:'Unity · C#', type:'Uzay gemisi savaş oyunu', year:'2025', summary:'Uzay gemini klavyeyle yönlendir, fareyle nişan al ve düşman ateşinden kaç. Canın biterse karşılaşmayı kaybedersin.', detail:'Game Engines 2 kapsamında yürüttüğüm proje. GitHub deposunda oyun dosyaları, kontroller ve iki Windows derleme bağlantısı bulunuyor.', credit:'DGD303 · Game Engines 2', links:[['Kaynak kodu ve derleme','https://github.com/Caagan/CaganErdemUstundag-DGD303-GalacticRetribution_ThePathofTime_']] },
{ id:'2doyun', title:'2Doyun2', tag:'Unity · C#', type:'2B platform oyunu', year:'2024', summary:'Game Engines 1 için hazırladığım, Windows çıktısı bulunan Unity platform oyunu.', detail:'Kaynak projede sahneler ve oyun varlıkları, depoda OyunSonBuild klasörü bulunuyor. TurtleSoldier klasörü aynı ürün adını taşıyan bir çalışma kopyası.', credit:'DGD202 · Game Engines 1', links:[['Unity projesi','https://github.com/Caagan/DGD202_CaganErdemUstundag_229913183']] },
{ id:'escape', title:'Escape the Bomb', tag:'C# · Konsol', type:'Metin tabanlı macera', year:'2024', summary:'Süre dolmadan odaları keşfet, ipuçlarını birleştir ve çıkışın anahtarını bul.', detail:'C# ile süre sınırı, eşya envanteri, oda bulmacaları, çatışma ve kayıt yükleme sistemi geliştirdim.', credit:'DGD203 · Bireysel programlama projesi', links:[['Kaynak kodu','https://github.com/Caagan/DGD203_Cagan_Final']] },
{ id:'shader', title:'DGD007 Shader Çalışması', tag:'Unity · Shader Graph', type:'Teknik sanat', year:'2024', summary:'İleri Oyun Programlama dersi için hazırladığım Unity shader ve malzeme çalışması.', detail:'Runtime görsel örneğini bir Unity sahnesinde topladım. Projede Shader Graph, malzemeler, dokular ve bir final sahnesi yer alıyor.', credit:'DGD007 · Advanced Game Programming', links:[['Unity projesi','https://github.com/Caagan/DGD007_Final_Cagan_Erdem_Ustundag']] },
{ id:'timerift', title:'Time Rift', tag:'Oyun tasarımı · Kullanıcı araştırması', type:'Tasarım araştırması', image:'timerift.webp', summary:'Oyun fikrine yönelik kullanıcı araştırması ve tasarım materyalleri.', detail:'Çalışma arşivinde kullanıcı araştırması tabloları ve proje görseli bulunuyor.', credit:'Araştırma ve geliştirme çalışması' },
{ id:'unreal', title:'Game Engines 3', tag:'Unreal Engine 5.5', type:'Motor prototipi', year:'2025', summary:'Üçüncü şahıs şablonu üzerinde geliştirdiğim Unreal Engine ara sınav çalışması.', detail:'Kaynak projede CaganOzel, Variables ve GameMods adlı sahneler bulunuyor.', credit:'Game Engines 3 · Ders projesi' },
{ id:'gameenginecagan', title:'GameEngineCagan', tag:'Unity · C#', type:'Motor alıştırması', summary:'Unity projesi ve C# çözüm dosyaları içeren erken dönem motor çalışması.', detail:'Ürün adı proje ayarlarında GameEngineCagan olarak kayıtlı.', credit:'Unity ders çalışması' },
{ id:'unitypaket', title:'Unity Aksiyon Prototipi', tag:'Unity · C#', type:'Prototip', summary:'Üç bölüm, ana menü, düşman ve boss betikleri içeren Unity proje paketi.', detail:'Paket ayrıca karakter animasyonları, sesler ve prefab’lar içeriyor. Başlık arşiv içeriğini tarif ediyor.', credit:'Çalışma arşivi · gddsesli.unitypackage' },
];
const theses=[
{id:'egitim', title:'Yapay Zekânın Eğitime Etkisi',tag:'İstinye Üniversitesi · Yönetim Bilişim Sistemleri',type:'Bitirme tezi',year:'2025',summary:'Yapay zekâ araçlarının öğrenci başarısını ve kişiselleştirilmiş öğrenmeyi nasıl etkilediğini araştırdım.',detail:'Anketlerden yararlandım ve eğitimde fırsat eşitliği ile ölçme-değerlendirme uygulamalarını inceledim.',credit:'Lisans bitirme çalışması'},
{id:'makale', title:'SözümSöz ve Dijital Öz Düzenleme',tag:'Samsung Innovation Campus · UNDP',type:'Capstone ve ortak yazarlı makale',year:'2026',summary:'Dijital alışkanlıkları inceleyen çalışmada SözümSöz ekibinin geliştirdiği prototip üzerinden kullanıcı kararları ve model sonuçları değerlendirildi.',detail:'Ortak yazarlık: From Prediction to User Benefit: An Evidence-Chain Framework and Five Case Studies in Digital Self-Regulation.',credit:'Hackathon ve Capstone üçüncülüğü',links:[['Proje ve araştırma notları','https://github.com/Caagan/sozumsoz-dijital-aliskanliklar']]}
];
const others=[
{id:'sozumsoz',title:'SözümSöz',tag:'LightGBM · JavaScript',type:'Dijital iyi oluş',year:'2026',summary:'Bir uygulamayı açmadan önce ne kadar kalacağını seç. SözümSöz, seçtiğin süreye uyma olasılığını tahmin eder ve oturum sonunda sonucu gösterir.',detail:'Ekip projesinde süre tahmini, hatırlatma akışı ve tarayıcıda çalışan prototip bir arada. Proje sayfasında model doğrulaması ve pilot çalışmanın özeti yer alıyor.',credit:'Samsung Innovation Campus · UNDP',links:[['Canlı demoyu aç','https://caagan.github.io/sozumsoz-dijital-aliskanliklar/Demo/Live%20Demo/S%C3%B6z%C3%BCmS%C3%B6z.html'],['GitHub','https://github.com/Caagan/sozumsoz-dijital-aliskanliklar']] },
{id:'ito',title:'Fuar ve Pazar Araştırma Asistanı',tag:'İstanbul Ticaret Odası · Softito',type:'Kurumsal yapay zekâ',year:'2026',summary:'İTO için web ve veri tabanı aramalarını bir araya getiren araştırma asistanı.',detail:'Tavily destekli hibrit arama üzerinde çalıştım. Niyet tanıma ve filtreleme modüllerini asistanın API uç noktalarına entegre ettim.',credit:'Softito Yapay Zekâ Yazılımcılığı Eğitimi',links:[['Açık eğitim çalışmaları','https://github.com/Caagan/Softito_Cagan']] },
{id:'efes',title:'Günlük Veri Otomasyonu',tag:'Efes Varlık Yönetim · İş Bankası iştiraki',type:'Bilgi teknolojileri',year:'2023',summary:'Her gün elle yürütülen veri sorgulama ve çekme adımlarını otomatikleştirdim.',detail:'Veri analizi sonuçlarını rapor ve sunumlara dönüştürerek ekiple paylaştım.',credit:'Bilgi Teknolojileri Stajı'},
{id:'akbank',title:'Dogs vs. Cats',tag:'Python · Jupyter · CNN',type:'Derin öğrenme',year:'2025',summary:'Kaggle görüntü verisiyle köpek ve kedi sınıflandırması üzerine çalıştığım bootcamp projesi.',detail:'Veri hazırlığı, sınıflandırma ve model değerlendirme adımları Jupyter Notebook’ta yer alıyor.',credit:'Akbank ve 10 Million AI Derin Öğrenme Bootcamp',links:[['Notebook ve kaynak kodu','https://github.com/Caagan/AkbankDerinOgrenmeBootcamp_CaganErdemUstundag']] },
{id:'dublaj',title:'Seslendirme ve Dublaj',tag:'İmaj Stüdyo · Freelance',type:'Seçili yapımlar',summary:'Avengers: Doomsday, Kıyamet Günü Z ve Spidey and His Amazing Friends.',detail:'Federal Film Akademisi ve TRT başspikerlerinden seslendirme ve dublaj eğitimi aldım.',credit:'Freelance seslendirme sanatçısı'}
];

const gameEdits = {
  tavlaportal:{
    summary:'PixelGoers ile Portal 2 için sıfırdan tasarladığımız, tavla motifleriyle şekillenen bir bulmaca bölümü.',
    detail:'Portal 2 ve Hammer altyapısı üzerine kendi haritamızı kurduk. Bölüm planı, çizimler, projeye özel modeller ve görsel varlıklar, ses efektleri ve seslendirme ekibimize ait. Bulmaca rotasına küpler, lazerler ve çevresel tetikleyiciler yerleştirdik.',
    credit:'PixelGoers (3 kişilik ekip)',
    image:'tavla.webp',
    gallery:['tavla-map.webp','tavla-puzzle.webp'],
    audio:'tavla-ses.mp3',
    process:[['Harita ve dolaşım','Oda planı, görüş çizgileri ve tetikleyiciler Hammer’da birlikte tasarlandı.'],['Görsel üretim','Tavla temalı çizimler, modeller ve yüzeyler haritanın görsel dilini oluşturdu.'],['Ses ve dublaj','Taret ve GLaDOS için ayrı kayıtlar üretildi, karakter sesleri ve efektler bölüme entegre edildi.']],
    docs:[['Harita ve üretim özeti','docs/tavlaportal.html']]
  },
  elements:{
    credit:'Kolsuzlar Studio (3 kişilik ekip)',
    detail:'Su formunun yüksek sıçraması ve yüzmesi, doğa formunun çevreyi değiştirmesi, karanlık formun ise uzaktan saldırısı var. Bölümler, aynı karakterin farklı formda bambaşka bir rotayı açması üzerine kurulu.',
    process:[['Su','Yüksek sıçrama ve su geçişiyle platform rotaları.'],['Doğa','Ağaç asansörü ve çevre bulmacaları.'],['Karanlık','Uzaktan mücadele ve dalga karşılaşmaları.']],
    docs:[['Oyun tasarım belgesi özeti','docs/elements.html']]
  },
  synthetic:{
    credit:'Kolsuzlar Studio (3 kişilik ekip) · Mezuniyet projesi',
    detail:'Nyra’nın robot kolu, bölüm ilerledikçe farklı biçimler alıyor. Yumruk ve kılıç gibi saldırı biçimleri yeni karşılaşmalar açarken, çift sıçrama ve atılma platform akışını taşıyor. Tasarım, farklı toplumsal katmanları gösteren siberpunk bölgeleri üzerine kurulu.',
    process:[['Hareket','Çift sıçrama, atılma ve platformlar arası geçiş.'],['Karşılaşmalar','Robot kolunun biçimine göre değişen saldırılar ve bölüm sonu düşmanları.'],['Dünya','Nyra ile LY-R1A çatışmasını farklı siberpunk mahalleleri üzerinden anlatan bölüm akışı.']],
    docs:[['Oyun tasarım belgesi özeti','docs/synthetic.html']]
  },
  restrain:{
    credit:'PixelGoers (3 kişilik ekip) · Bölüm ve ses tasarımı',
    gallery:['restrain-level.webp'],
    docs:[['Bölüm planı ve tasarım özeti','docs/restrain.html']]
  },
  paw:{summary:'LonelyIsle ekibinin Windows için geliştirdiği Unity oyunu.',credit:'LonelyIsle',detail:'Teslim arşivinde Windows derlemesi bulunuyor. Proje sayfası, oyun dosyasından doğrulanabilen bilgileri gösteriyor.'},
  galactic:{detail:'Oyuncu, fareyi takip eden gemiyi WASD ile yönlendiriyor. Düşmanların canı var, oyuncu ateş ederek karşılaşmayı tamamlıyor. Proje deposunda sürüm bağlantıları ve oyun dosyaları yer alıyor.',credit:'Oyun geliştirme · Unity ve C#'},
  '2doyun':{summary:'Unity ile geliştirdiğim, kaynak dosyaları ve Windows derlemesi bulunan 2B platform oyunu.',credit:'Oyun geliştirme · Unity ve C#'},
  shader:{title:'Shader ve Malzeme Çalışması',summary:'Unity’de Shader Graph, malzeme ve doku denemelerini bir final sahnesinde bir araya getirdim.',credit:'Teknik sanat · Unity'},
  unreal:{title:'Unreal Gameplay Prototipi',summary:'Üçüncü şahıs kamera, sahneler ve oyun değişkenleriyle bu Unreal prototipinde denemeler yaptım.',credit:'Gameplay prototipi · Unreal Engine 5.5'},
  gameenginecagan:{credit:'Unity prototipi'},
  timerift:{credit:'Oyun tasarımı ve kullanıcı araştırması'}
};
games.forEach(p=>Object.assign(p,gameEdits[p.id]||{}));
Object.assign(theses[0],{
  title:'Eğitimde Yapay Zekânın Etkileri',
  summary:'İstinye Üniversitesi’ndeki lisans bitirme çalışmamda yapay zekânın öğrenciler, öğretmenler, okul yöneticileri ve veliler üzerindeki etkilerini inceledim.',
  detail:'Effects of Artificial Intelligence in Education başlıklı çalışma, kişiselleştirilmiş öğrenme ve erişilebilirlik fırsatlarını, veri gizliliğini, öğretmenlerin dijital okuryazarlığını ve altyapı engellerini ele alıyor. Danışman: Doç. Dr. Okan Yaşar.',
  credit:'İstinye Üniversitesi · Lisans bitirme tezi · 2025',
  links:[['Tezin Word dosyasını indir','docs/egitimde-yapay-zekanin-etkileri.doc']]
});
Object.assign(theses[1],{credit:'Planlanan dergi yayını: Ocak 2027 · Yayın bağlantısı yayımlandığında eklenecek.'});
Object.assign(others[0],{image:'sozumsoz.webp',credit:'Samsung Innovation Campus · UNDP · Hackathon ve Capstone üçüncülüğü'});
others.splice(others.findIndex(p=>p.id==='dublaj'),1);
others.push({id:'softito',title:'Softito Eğitim Projeleri',tag:'Python · GitHub',summary:'Softito Yapay Zekâ Yazılımcılığı programında geliştirdiğim uygulamalar ve teknik çalışmalar.',detail:'Eğitim projeleri ve sunumları ayrı GitHub depolarında yer alıyor.',links:[['Eğitim projeleri','https://github.com/Caagan/Softito_Cagan'],['Sunum deposu','https://github.com/Caagan/SoftitoSunum']]});
const voice=[
  {id:'kiyamet-z',title:'Kıyamet Z: Sonun Başlangıcı',tag:'Prime Video · Film',summary:'Türkçe dublaj çalışması.',credit:'Yayında',links:[['Prime Video’da aç','https://www.primevideo.com/-/tr/detail/0M3G53UPJMR9M2WMN4UO0O41UR']]},
  {id:'spidey',title:'Spidey ve İnanılmaz Arkadaşları',tag:'Disney+ · Animasyon dizisi',summary:'Türkçe dublaj çalışması.',credit:'Yayında',links:[['Disney+’ta aç','https://www.disneyplus.com/tr-tr/browse/entity-cc992c16-e126-4a2b-a039-0b1e7106b727']]},
  {id:'doomsday',title:'Avengers: Doomsday',tag:'Marvel Studios · Film',summary:'Türkçe dublaj çalışması.',credit:'Yayın bağlantısı yayımlandığında eklenecek.',links:[['Resmî film sayfası','https://movies.disney.com/avengers-doomsday']]}
];
games.forEach(p=>{
 const remove={galactic:'DGD303 · Game Engines 2',escape:'DGD203 · Bireysel programlama projesi'};
 if(remove[p.id]===p.credit)p.credit='Bireysel geliştirme';
 p.detail=p.detail?.replace('Game Engines 2 kapsamında yürüttüğüm proje. ','').replace('Ürün adı proje ayarlarında GameEngineCagan olarak kayıtlı.','Unity proje ayarları ve C# çözüm dosyaları bulunuyor.');
});

const caseStudies={
 tavlaportal:{headline:'Aperture’da bir Türkiye odası',summary:'Küp ve lazer bulmacalarını ebru, çini, nazar boncuğu ve tavla motifleriyle yeniden kurduğumuz bir Portal 2 bölümü.',detail:'Aperture Cultural Appreciation Program çerçevesinde oyuncu, Türk kültüründen esinlenen bir test rotasına giriyor. Üç kişilik ekip olarak haritayı, rota planını, özgün doku ve çizimleri, projeye özel modelleri, diyalogları, seslendirmeyi ve efektleri geliştirdik.',
 process:[['Bölüm akışı','Küp, düğme, lazer ve yansıtıcı küpün bağlantısını önce görüş çizgileriyle kurduk. Oyuncu lazer rotasını takip ederek bir sonraki etkileşimi bulabiliyor.'],['Ebru, tavla, çini','Ebru ve çiniyi dekoratif yüzeylerde, tavla ve nazar motiflerini bulmaca nesnelerinde kullandık. Kültürel detaylar oda kimliğini ve hangi nesneyle etkileşileceğini belirginleştiriyor.'],['Diyalog ve etkileşim','Taret davranışları için arama, devrilme ve devre dışı kalma kayıtları ayrı hazırlandı. GLaDOS anonsları ve kahve diyaloğu testin mizahını taşıyor.']]},
 elements:{headline:'Form değiştir, yeni bir rota aç',image:'elements-ss5.webp',gallery:['elements.webp','elements-ss8.webp','elements-ss12.webp','elements-ss17.webp'],
 process:[['Su formu','Yüksek sıçrayış, su yüzeyleri ve su altında ilerleme, bir sonraki platforma farklı yoldan ulaşmayı sağlıyor.'],['Doğa formu','Taşı baskı mekanizmasına itmek, ağaç asansörünü kullanmak ve zehirli bölgelerden geçmek çevreyi okuma ve form değiştirme gerektiriyor.'],['Karanlık form','Menzilli saldırı ve dalga karşılaşmaları, platform bulmacalarının arasına mücadele temposu ekliyor.']]},
 synthetic:{headline:'Robot kolu, bölümün kurallarını değiştiriyor',process:[['Hareket katmanı','Koşu, çift sıçrama, platformdan aşağı inme ve atılma aynı kontrol şemasında bir arada.'],['Bölüm ve mücadele','Yumruk ve kılıç gibi kol biçimleri yeni saldırılar açıyor. Bölgelerin düşmanları ve bölüm sonu karşılaşmaları farklı hamleleri öne çıkarıyor.'],['Anlatı','Nyra ile LY-R1A arasındaki çatışmayı fabrika ve neon kent gibi farklı alanlar üzerinden ilerlettik.']]},
 restrain:{headline:'Galeriyi bir bulmaca zinciri olarak kurmak',process:[['Galerinin planı','Ana galeri, yan odalar ve son çıkışın ilişkisini dolaşım planıyla kurdum. Anahtar, kod ve tablolar arasındaki bağlantı oyuncuyu odadan odaya taşıyor.'],['Ses tasarımı','Nesne alma ve kapı etkileşimlerinin sesleri geri bildirim verir. Ortam uğultusu ve ışık yakınına bağlanan sesler galerinin gerilimini destekler.']]},
 galactic:{image:'galactic-menu.webp',imageLabel:'Unity menü varlığı',process:[['Uçuş ve nişan','WASD hareketi fareyle yönelme ve ateşten ayrılıyor. Bu sayede gemi kaçarken hedefe nişan alabiliyor.'],['Karşılaşmalar','Düşman gemileri, meteor oluşumu, sağlık düşüşleri ve skor sistemi kaynak kodunda ayrı bileşenler. Beş bölüm sahnesi ve ana menü bulunuyor.'],['Geri bildirim','Gemi hasarı, mermiler ve ses yöneticisi atış döngüsünü destekliyor.']]},
 '2doyun':{image:'2doyun-play.webp',video:'2doyun-play.mp4',process:[['Platform ve tehlike','Oynanış kaydında hareketli güzergâh, testere, kasa ve meyve toplama bir araya geliyor.'],['Unity sahneleri','Depoda menü ve Level1–Level10 sahneleri, karakter kontrolü, yer kontrolü, düşman ve mermi betikleri var.']]},
 escape:{process:[['İpuçları ve süre','Oyuncu odaları dolaşırken on dakikalık süre ilerliyor. Anahtarlar ve nesneler yeni seçenekler açıyor.'],['Oyun durumu','Envanter, karşılaşmalar ve kayıt/yükleme C# konsol etkileşimiyle yönetiliyor.']]},
 shader:{image:'shader-materials.webp',imageLabel:'Unity kaynak dokularından hazırlanan pano',process:[['Malzeme çalışması','Cam, mavi su ve temel malzeme için ayrı Shader Graph dosyaları final sahnesinde bir araya geliyor.'],['Hareketli su','Blue Water grafiğinde Time ve UV düğümleri, toplama ve çarpma işlemleriyle birlikte kullanılıyor.'],['Doku katmanları','Masada renk haritası ve normal haritası ayrı dosyalar. Panoda, sahnede kullanılan su ve masa dokuları yan yana gösteriliyor.']]},
 timerift:{headline:'Aynı dünyanın iki zamanı, tek bulmaca',summary:'Geçmiş ve bugün arasında anlık geçiş üzerine kurulu bir oyun konsepti. İki oyuncu, aynı mekânın farklı zamanlarında iş birliği yapabiliyor.',detail:'21 yanıtlık konsept araştırması, zaman değişiminin çekiciliğini, hazır olma göstergesini, eşli bulmacaları ve savaş sırasında ekran arayüzünü sorguladı.',process:[['Zaman değiştirme göstergesi','21 katılımcının 10’u sayısal geri sayımı, 6’sı ekran kenarı parlamasını, 5’i renkli dolum çubuğunu seçti.'],['Eşli bulmaca','21 katılımcının 12’si, geçmiş ve bugündeki iki oyuncunun birlikte çözdüğü bulmaca fikrine 5 üzerinden 4 veya 5 verdi.'],['Geliştirme yönü','Araştırma açık dünya, altı kişiye kadar eşli oyun, görev akışı ve parti boyutuna göre ölçeklenen karşılaşma fikirlerini de değerlendirdi. Bunlar konsept ve araştırma bulguları.']],imageLabel:'Time Rift konsept görseli'},
 unreal:{process:[['Seviye ve oyun kuralları','CaganOzel, Variables ve GameMods sahnelerinde üçüncü şahıs şablonu, sahne değişkenleri ve oyun kuralları üzerine denemeler yaptım.']]},
 unitypaket:{process:[['Aksiyon paketi','Seviyeler ve menüye ek olarak uçan ve yerdeki düşmanlar, ayrı boss denetleyicileri, mermiler, tuzaklar ve kamera betikleri bulunuyor.'],['Animasyon ve ses','Koşu, atılma, kılıç, hançer ve yumruk için animasyon veya ses dosyaları paket arşivinde yer alıyor.']]}
};
games.forEach(p=>Object.assign(p,caseStudies[p.id]||{}));

const portfolioStories = {
  tavlaportal: {
    role: 'PixelGoers (3 kişi) · Harita, görsel ve ses üretimi',
    contribution:'Ekip olarak bölümün planını, özel modellerini ve çizimlerini sıfırdan hazırladık. Taret ve GLaDOS için oyun içi diyalogları, seslendirmeyi ve efektleri de ürettik. Galerideki küp ve lazer kareleri, özgün varlıkların bulmacada nerede kullanıldığını gösteriyor.',
    detail: 'Portal 2’nin test odasını Aperture Cultural Appreciation Program kapsamında Türkiye’ye uyarladık. Oyuncu küpleri ve lazerin izlediği yolu okuyarak ilerlerken ebru, çini, tavla ve nazar boncuğu gibi motiflerle karşılaşıyor. Harita planı, özgün görseller, projeye özel modeller, diyaloglar, seslendirme ve efektler üç kişilik ekibimizin üretimi.',
    process: [
      ['Bulmacanın rotası', 'Hammer’da oda geçişlerini, küp ve düğme bağlantılarını, lazerin yönünü ve tetikleyicileri birlikte kurguladık. Lazerin rotası ve odanın görüş çizgileri, oyuncunun bir sonraki etkileşimi çevreden çıkarmasını sağlıyor.'],
      ['Türk motiflerinin işlevi', 'Ebru ve çini desenleri yüzeylere, tavla ile nazar motifleri de bulmaca nesnelerine taşındı. Böylece kültürel tema hem mekânın görünümünü hem oyuncunun baktığı ve kullandığı nesneleri şekillendirdi.'],
      ['Diyalog, efekt ve etkileşim', 'Taretin arama, devrilme ve devre dışı kalma anlarına ayrı kayıtlar hazırladık. GLaDOS anonsları ve kahve diyaloğu, odadaki etkileşimlere Portal’ın kuru mizahıyla eşlik ediyor.']
    ],
    captions: ['Test odasında lazerin izlediği rota', 'Küp ve lazer bulmacasından oyun içi kare']
  },
  elements: {
    role: 'Kolsuzlar Studio (3 kişi) · Ekip projesi',
    contribution:'Üç kişilik ekip olarak haritanın form sırasını ve her forma özgü çevreyi tasarladık. Su ve doğa rotalarının çizimleri ile taş, kanca, sıçrama ve asansör için hazırlanan oyun sesleri final tesliminde yer alıyor.',
    detail: 'Sel, yangın ve mağara çöküşünde hayatını kaybeden üç karakteri Doğa Ana tek bedende bir araya getiriyor. Bir anda yalnızca bir ruh kontrolü devralabiliyor. Hikâyedeki denge sınavı böylece oynanış kuralına dönüşüyor. Her engelde hangi formun işe yarayacağını ve geçişin ne zaman yapılacağını düşünmek gerekiyor.',
    process: [
      ['Suyu okumak', 'Su formu yüksek sıçrayabilir, su yüzeyinde ve su altında ilerleyebilir. Açılış rotası önce sıçrama mesafesine odaklanır. Göl geçişi aynı formun yüzme yeteneğini farklı bir engelde kullanır.'],
      ['Doğayla çevreyi değiştirmek', 'Doğa formu taşı baskı düzeneğine iter, ağaç asansörüyle yükseklik kazanır ve zehirli alanlardan geçer. Rotayı açmak için oyuncunun önce ortamı, sonra doğru etkileşim noktasını bulması gerekir.'],
      ['Karanlıkla mücadele', 'Menzilli saldırı, platform bulmacalarının arasına düşman karşılaşmaları ekliyor. Kanca, mağara tavanındaki halkalara tutunup sivri engellerin üstünden sallanmayı sağlıyor. İkisi de fragmanda görülebiliyor.'],
      ['Sekiz aşamalı bölüm planı', 'GDD; suyla açılış, doğayla ilk bulmaca ve karanlıkla ilk mücadeleyi, labirent, arena, göl, dikey geçiş ve finalle devam ettiriyor. Su için neon mavi, doğa için yeşil ve toprak tonları, karanlık için yüksek kontrastlı siyah-beyaz öngörüldü.']
    ],
    gallery:['elements.webp','elements-ss8.webp','elements-ss12.webp','elements-ss17.webp','elements-water-plan.webp','elements-nature-plan.webp'],
    captions: ['Doğa formu ve platform rotası', 'Karanlık formuyla düşman karşılaşması', 'Su bölgesinde doğa formu gerektiren etkileşim', 'Karanlık bölgede form seçimini gösteren oyun içi uyarı','Su formu için sıçrama ve yüzme rotası eskizi','Doğa formunda taşı ve yükseltiyi yerleştirdiğimiz bölüm eskizi'],
    videoTitle: 'Elements fragmanı',
    mediaKind: 'Fragman',
    mediaDetail: '35 sn · Oyun içi görüntüler ve oyunda kullanılan sesler'
  },
  synthetic: {
    role: 'Kolsuzlar Studio (3 kişi) · Mezuniyet projesi',
    headline:'İki kız kardeş, bir mekanik kol',
    summary:'Mekanik protez kol kullanan robot mühendisi Nyra, yangında kaybettiği kız kardeşi Lyria’yı bir robot olarak geri getirmeye çalışıyor.',
    detail: 'Nyra, kaybının ardından Lyria’nın görünümünü taşıyan LY-R1A’yı inşa eder. LY-R1A kendi kararlarını vermeye başlayınca Nyra, kardeşine duyduğu bağ ile yarattığı tehdidi durdurma sorumluluğu arasında kalır. Engelli oyuncular ve oyunlarda engellilik temsili üzerine yaptığımız araştırma, Nyra’yı ve protez kolun hikâyedeki yerini tasarlarken ekibe yön verdi.',
    contribution:'Ekip olarak Nyra’nın koluna takılan silah biçimlerini modelledik. Kılıç ve menzilli modülün tasarım görselleri, oyun içi bölüm kareleriyle birlikte galeride yer alıyor.',
    process: [
      ['Protez kol ve değiştirilebilir silahlar', 'Yumruk ve kılıç yakın mesafeyi, menzilli ve ağır modüller farklı saldırı mesafelerini açıyor. Oynanış notlarında boss’tan bir silah kazanmak ve sonraki bölgede kullanmak, bölüm ilerleyişinin bir parçası.'],
      ['Hareket ve karşılaşmalar', 'Çift sıçrama, platformun altına inme ve atılma hem bölüm geçişinde hem saldırıdan kaçarken kullanılıyor. Tasarım notlarında yerçekiminin tersine döndüğü, zamanın yavaşladığı ve oyuncunun boss’un arkasına ışınlandığı karşılaşmalar da var.'],
      ['Dört bölümlük dünya', 'Tasarım planı paslı neon sokaklardan sanayi bölgesine, gökdelenlere ve araştırma laboratuvarına uzanıyor. Her bölge ayrı bir toplumsal katmanı, düşman tipini ve kol biçimini öne çıkarıyor.'],
      ['Anlatı ve ses', 'Bölüm başı ve sonu için kısa 2B sinematikler planladık. Seslendirme ve synthwave müziğin temposu, keşif ile boss karşılaşmaları arasındaki geçişi taşıyor.']
    ],
    gallery: ['synthetic-blade.webp','synthetic-arm-module.webp','synthetic-route.webp','synthetic-street.webp','synthetic-arena.webp'],
    captions: ['Nyra’nın protez koluna takılan kılıç modülünün model görseli','Protez kol için modellenen menzilli silah biçimi','Neon kentte platform ve rota çalışması','Fragmandan neon kent ve platform rotası','Fragmandan bir robotla karşılaşma'],
    videoTitle: 'Synthetic Bloodline fragmanı',
    mediaKind: 'Fragman'
  },
  timerift: {
    role: 'Oyun konsepti ve kullanıcı araştırması',
    detail: 'Bir bulmacayı çözmek için aynı mekânı iki farklı zamanda okumak nasıl hissettirir? Time Rift bu fikirden yola çıkıyor. Eşli senaryoda oyuncular geçmiş ve günümüz arasında bölünüyor. Bulmacanın ilerleyişi, iki oyuncunun da kendi zaman diliminde ne olduğunu aktarmasına ve aynı hedef için hareket etmesine dayanıyor.',
    process: [
      ['İki zamanda ortak problem', 'Araştırmada değerlendirilen eşli bulmacada bir oyuncu geçmişte, diğeri bugünde hareket ediyor. Tek kişilik konseptte ise oyuncu aynı mekânın iki zaman dilimi arasında anlık geçiş yapıyor.'],
      ['Arayüz seçimi', 'Geçişin ne zaman hazır olacağını göstermek için üç arayüz fikri karşılaştırıldı. 21 yanıtın 10’u sayısal geri sayımı, 6’sı ekran kenarı parlamasını, 5’i renkli dolum çubuğunu seçti.'],
      ['Eşli oyun fikrine ilgi', '21 yanıtın 12’si eşli zaman bulmacasına 5 üzerinden 4 veya 5 verdi. Açık dünya, altı kişiye kadar eşli oyun ve parti boyutuna göre ölçeklenen karşılaşmalar da araştırmada değerlendirilen fikirler arasındaydı.']
    ]
  },
  restrain: {
    role: 'PixelGoers (3 kişi) · Bölüm ve ses tasarımcısı',
    detail: 'Oyuncu bir projektör odasında uyanıyor. Çıkışı ararken galerideki tabloların sanatçı Cave’e ait olduğunu öğreniyor. Cave, eserleri ilgi gördüğünde insanların tabloların anlamından çok fiyatlarıyla ilgilenmesiyle sarsılmış. Bu hikâyenin parçaları, kilitli odalara ve eserlerin içine dağılmış ipuçlarında saklı.',
    contribution:'Bölüm ve ses tasarımını üstlendim. Oda rotasını projektörden mağazaya, ana galeriye, heykel odasına ve ofise uzanan bir bulmaca zinciri şeklinde kurdum. Nesne alma, çekmece ve kapı etkileşimleri için duyulabilir geri bildirimler; floresan uğultusu, hoparlör ve yakınlıkla tetiklenen ışık sesleriyle de atmosfer tasarladım.',
    process:[['Başlangıç ve öğrenme','Projektör ilk çıkış ipucunu verir. Lavabo yanındaki anahtar, mağazadaki çekmeceyi açar. Çekmecedeki kart ana galeriye erişim sağlar.'],['Tablolar ve şifreler','Yaklaşıldığında aydınlanan tablolar ve heykel odasına dağılmış işaretler, sonraki kapıların şifrelerine dönüşür. Ana çıkışa ulaşmak için oyuncunun birden fazla odadan gelen ipuçlarını birleştirmesi gerekir.'],['Galeri atmosferi','Beyaz zeminler, endüstriyel tavan, floresan aydınlatma ve avludan gelen gün ışığı mekânı tanıdık kılar. Tekrarlayan ortam sesi ve etkileşim anlarındaki ses değişimi gerilimi taşır.']],
    captions: ['Galerinin dolaşım ve bulmaca planı']
  },
  galactic: {
    role: 'Bireysel proje · Unity ve C#',
    detail: 'Gemi WASD ile hareket ederken fare bağımsız olarak nişanı ve atış yönünü belirliyor. Oyuncu bu sayede düşman ateşinden kaçarken karşılık verebiliyor. Beş bölüm sahnesinde meteorlar, düşman gemileri, can ve skor sistemi bu döngüyü taşıyor.',
    contribution:'Unity ve C# ile gemi kontrolü, düşman ateşi, meteor üretimi, sağlık ve skor döngüsü üzerinde çalıştım. Kaynak depoda sahneleri ve Windows derleme bağlantılarını paylaşıyorum.'
  },
  '2doyun': {
    role: 'Bireysel proje · Unity ve C#',
    summary: 'Hareketli platformlar, testereler ve kasalar arasından geçerken meyve topladığın 2B platform oyunu.',
    detail: 'Sıçrama anı ve platformların hareketini okumak, kısa mesafedeki engelleri aşmayı belirliyor. Oynanış kaydı geçişlerin nasıl sıralandığını gösteriyor. Unity kaynak projesi on bölüm sahnesi, menü ve karakter kontrolü, zemin takibi, düşman, mermi gibi bileşenleri içeriyor.'
  },
  escape: {role: 'Bireysel proje · C#', detail: 'On dakikalık bir zaman sınırı içinde iki odayı araştırıyor, ipuçları topluyor ve çıkış anahtarına ulaşmaya çalışıyorsun. Odayı incelemek bir bilmeceye, düşmanı yenmekse ikinci oda anahtarına götürüyor. ASCII çizimler ve değişen terminal renkleri odalara ayrı kimlik veriyor.',contribution:'C# ile sayaç, oda ve eşya etkileşimi, envanter, sıra tabanlı karşılaşma ve kayıt/yükleme sistemini geliştirdim.'},
  paw: {
    role:'LonelyIsle (4 kişi) · Programlama ve ortak konsept tasarımı',
    type:'2B arcade aksiyon',
    headline:'Kovboy kediler İstanbul sokaklarında',
    summary:'Çalınan eti geri almak için çatıları ve arka sokakları aşan iki kedi. İstanbul’da geçen bir arcade koş ve ateş et oyunu.',
    detail:'Ağlak kedinin etini mahallenin kasabı ve çetesi çalınca Kovboy Kedi ve Kovboy Kız Kedi peşlerine düşer. Hikâye İstanbul’un çatılarından arka sokaklarına iner. Her rotanın sonunda farklı saldırı evreleri olan bir bölüm sonu düşmanı bekler.',
    contribution:'Dört kişilik LonelyIsle ekibinde programlama ve ortak konsept tasarımı yaptım. GDD ve ekran kayıtları karakter seçimini, dokuz can sistemini, diyalogları ve boss karşılaşmalarını gösteriyor.',
    process:[
      ['İki kedi, iki tempo','Kovboy Kedi daha yavaş ama güçlü, Kovboy Kız Kedi hızlı saldırılarıyla öne çıkıyor. Dokuz can, arcade kayıp ve tekrar deneme döngüsünü kedilerin dokuz canlı olduğu anlatısına bağlıyor.'],
      ['Çatılar ve arka sokaklar','Çatıların sonunda Smokinli Kedi, arka sokakların sonunda Kasap Kedi var. GDD, boss’ların farklı saldırı evrelerini durum makineleriyle planlıyor.'],
      ['İstanbul’un sesi ve görünümü','Piksel çizimler apartmanları, çatıları, dükkân tabelalarını ve sokakları gösteriyor. Ses tasarımında miyavlamalar, zincir sesleri, abartılı diyaloglar ve Anadolu rock esintili arcade müziği bir araya geliyor.']
    ],
    image:'paw-rooftops.webp',video:'paw-gameplay.mp4',videoTitle:'Paw West Showdown oynanış seçkisi',mediaKind:'Oynanış',
    gallery:['paw-characters.webp','paw-rooftops.webp','paw-tuxedo.webp','paw-streets.webp','paw-dialogue.webp','paw-butcher.webp'],
    captions:['Kovboy Kedi ve Kovboy Kız Kedi seçim ekranı','İstanbul çatılarında platform ve düşman yerleşimi','Smokinli Kedi ile karşılaşma','İstanbul sokaklarındaki dükkân tabelaları','Sokak diyaloğu ve karakter portresi','Kasap Kedi ile karşılaşma'],
    docs:[['Oyun tasarım belgesi','docs/paw-west.html']],links:[['Takımın kaynak deposu','https://github.com/bengisukayan/DGD306-LonelyIsle-PawWestShowdown']]
  },
  gameenginecagan: {
    type:'Unity teknik egzersizi',
    summary:'Unity sahne yapısını ve C# bileşenlerini denediğim erken bir çalışma.',
    detail:'Örnek sahne ve Character adlı MonoBehaviour bileşeni, karakter mantığını bir Unity sahnesine bağlamaya yönelik ilk kurulum adımlarını gösteriyor.',
    process:[['Sahne ve bileşen yapısı','Çalışma bir SampleScene ve bir Character sınıfından oluşuyor. Character sınıfında başlangıç ve kare güncelleme noktaları açılmış.']]
  }
};
games.forEach(p=>Object.assign(p,portfolioStories[p.id]||{}));
games.push({
  id:'platformracer',title:'PlatformRacer',tag:'Unreal Engine · Blueprint',type:'Birinci şahıs parkur prototipi',year:'2025',
  summary:'Başlangıç çizgisinden bitiş düğmesine uzanan ve yol üstünde rastgele beceriler sunan bir Unreal parkuru.',
  detail:'PlatformRacer için birinci şahıs şablonu üzerinde ayrı bir parkur sahnesi kurdum. Kaynakta başlangıç ve bitiş, dikenler, hareketli engeller, rastgele beceri ve oyuncu arayüzü için ayrı Blueprint varlıkları bulunuyor.',
  role:'Bireysel Unreal Engine projesi',
  process:[['Parkurun öğeleri','Özel MyLevel sahnesinde başlangıç çizgisi, bitiş düğmesi, dikenler ve kayan veya yuvarlanan engeller için ayrı varlıklar var.'],['Beceri ve geri bildirim','Rastgele beceri bileşeni, beceri göstergesi ve bitiş ile oyun sonu ekranları ayrı Blueprint’ler olarak düzenlenmiş.']],
  docs:[['Parkur ve Blueprint özeti','docs/platform-racer.html']]
});

