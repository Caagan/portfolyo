const games = [
  {
    id: "tavlaportal",
    title: "TavlaPortal",
    tag: "Hammer · Portal 2",
    type: "Mod ve bölüm tasarımı",
    year: "2024",
    team: "PixelGoers (3 kişi)",
    role: "Ortak bölüm tasarımı, görsel ve ses üretimi",
    headline: "Aperture’da bir Türkiye odası",
    summary: "Küp ve lazer bulmacalarını ebru, çini, nazar boncuğu ve tavla motifleriyle yeniden kurduğumuz bir Portal 2 bölümü.",
    detail: "Aperture, Türk kültüründen esinlenen bir test odası kuruyor. Oyuncu küpleri düğmelere yerleştirip lazeri yönlendirirken çini, ebru, nazar boncuğu ve tavla motifleriyle karşılaşıyor. GLaDOS’un anonsları ve taretlerin tepkileri test odasının mizahını taşıyor.",
    contribution: "Üç kişilik ekiple Hammer’da özgün test odasını tasarladım. Harita eskizleri, projeye özel çizim, model ve dokular ile diyalog, dublaj ve ses efektleri ortak üretimimizdi.",
    process: [
      ["Hammer’da bölüm akışı","Test rotasını küp, düğme ve lazer etkileşimleriyle kurduk. Harita planında ışık köprüsü, cam panel ve taretler farklı kısımlara dağıtılıyor."],
      ["Çizim, model ve doku","Harita ve model eskizlerini özel doku ve varlıklara dönüştürdük. Çini yüzeyleri mekânı, nazar boncuklu küpler ise bulmaca nesnelerini Türkiye temasıyla buluşturuyor."],
      ["Diyalog ve ses","GLaDOS ve taretler için yeni kayıtlar hazırladık. Taretin arama, devrilme ve devre dışı kalma tepkileri ayrı seslerle karşılık buluyor."]
    ],
    image: "tavla.webp",
    video: "tavla.mp4",
    gallery: [
      "tavla-map.webp",
      "tavla-puzzle.webp"
    ],
    captions: [
      "Test odasında lazerin izlediği rota",
      "Küp ve lazer bulmacasından oyun içi kare"
    ],
    audio: "tavla-ses.mp3",
    docs: [
      ["Harita ve üretim özeti","docs/tavlaportal.html"]
    ]
  },
  {
    id: "elements",
    title: "Elements",
    tag: "Unity · Windows",
    type: "2B platform ve bulmaca",
    year: "2026",
    team: "Kolsuzlar Studio (3 kişi)",
    role: "Unity Developer, bölüm ve oyun tasarımı",
    headline: "Üç ruh, tek beden",
    summary: "Su, Doğa ve Karanlık formları arasında geçiş yaparak platformları aş, çevre bulmacalarını çöz ve düşmanlarla savaş.",
    detail: "Geniş boşlukları ve suyu Su formuyla geçiyorsun. Ağır bir taşı yerinden oynatmak için Doğa’ya, düşmanlarla karşılaşınca veya bir uçurumu kancayla aşman gerektiğinde Karanlık’a geçiyorsun. Bölümün rotası, hangi formu ne zaman seçtiğine göre açılıyor.",
    story: "Doğa Ana, başkalarını kurtarırken hayatlarını kaybeden Su savaşçısını, ormanın koruyucusunu ve gölge savaşçısını Tek Beden Sınavı’na çağırır. Artık bir bedeni paylaşırlar ve aynı anda yalnızca biri kontrolü alabilir. Başta her biri kendi yolunda diretse de sınav ilerledikçe ne zaman öne çıkacaklarını ve ne zaman kontrolü bırakacaklarını öğrenirler. Sonunda Doğa Ana onlara, ayrı ayrı mı yoksa birlikte mi var olmak istediklerini sorar.",
    contribution: "Oyunun fikri ve hikâyesi üzerinde çalıştım, bölüm tasarımını üstlendim ve Unity geliştiricisi olarak projeye katkı verdim. Su, Doğa ve Karanlık’ın hangi sırada devreye gireceğini harita akışına işledim. Su ve Doğa rotalarının eskizlerinde platform boşluklarını, taşla açılan kapıyı ve dikey geçişleri planladım.",
    process: [
      ["Su · Sıçrama ve yüzme","Asılı platformların arasını Su formunun sıçrama mesafesine göre açtım. Harita planındaki göl, üzerinden atlanamayacak kadar geniş. Oyuncu bu kez yüzerek ilerliyor."],
      ["Doğa · Taş ve ağaç asansörü","Doğa formu taşı işaretli düzeneğe itip kapıyı açıyor. Labirentte sıçramanın yetmediği noktalarda yerden büyüyen ağaç oyuncuyu yukarı taşıyor."],
      ["Karanlık · Çatışma ve kanca","Karanlık formu mağara platformlarında ateş edebiliyor. Bölüm planında arena karşılaşmasının ardından kancayla dikey geçiş var. Fragmanda kancayla bir engelin üzerinden geçildiği görülüyor."],
      ["Sekiz aşamalı harita planı","Su açılışı, taş bulmacası ve ilk mağara çatışması form yeteneklerini sırayla tanıtıyor. Labirent, arena, göl ve kancalı geçiş, finaldeki son taş düzeneğine bağlanıyor."],
      ["Görsel ve işitsel geri bildirim","Su bölgesindeki canlı mavi, Doğa’nın orman tonları ve Karanlık’ın siyah-beyaz görünümü form değişimlerini belirginleştiriyor. Teslimde sıçrama, kanca, taş sürükleme ve asansör için ayrı sesler bulunuyor."]
    ],
    image: "elements-ss5.webp",
    video: "elements.mp4",
    videoTitle: "Elements fragmanı",
    mediaKind: "Fragman",
    mediaDetail: "35 sn · Oyun içi görüntüler ve oyunda kullanılan sesler",
    gallery: [
      "elements.webp",
      "elements-ss8.webp",
      "elements-ss12.webp",
      "elements-ss17.webp",
      "elements-water-plan.webp",
      "elements-nature-plan.webp"
    ],
    captions: [
      "Doğa formu ve platform rotası",
      "Karanlık formuyla düşman karşılaşması",
      "Su bölgesinde doğa formu gerektiren etkileşim",
      "Karanlık bölgede form seçimini gösteren oyun içi uyarı",
      "Su formu için sıçrama ve yüzme rotası eskizi",
      "Doğa formunda taşı ve yükseltiyi yerleştirdiğimiz bölüm eskizi"
    ],
    docs: [
      ["GDD ve bölüm tasarımı özeti","docs/elements.html"]
    ]
  },
  {
    id: "synthetic",
    title: "Synthetic Bloodline",
    tag: "Unity · Windows",
    type: "2B aksiyon platform",
    team: "Kolsuzlar Studio (3 kişi)",
    role: "Ortak oyun tasarımı ve protez kol modülleri",
    headline: "İki kız kardeş, bir mekanik kol",
    summary: "Mekanik protez kol kullanan robot mühendisi Nyra, yangında kaybettiği kız kardeşi Lyria’yı bir robot olarak geri getirmeye çalışıyor.",
    detail: "Nyra’nın koluna takılan modüller yakın dövüş ve menzilli saldırı seçenekleri açıyor. Çift sıçrama ve atılma hem platformlarda ilerlemek hem de saldırılardan kaçmak için kullanılıyor.",
    story: "Nyra, kız kardeşi Lyria’yı bir ev yangınında kaybeder. Yıllar sonra Lyria’nın görünümünde LY-R1A adlı bir robot yapar. LY-R1A bağımsız kararlar almaya, ardından kendi robotlarını üretmeye başladığında Nyra onu durdurmaya çalışır. Karşısında hem yarattığı tehlike hem de kaybettiği kardeşinin yüzü vardır.",
    contribution: "Nyra’nın protez koluna takılabilen silah modüllerinin ekipçe tasarlanıp modellenmesine katkı verdim. Projede engelli oyuncular ve oyunlarda fiziksel engellilik temsili üzerine araştırma yürüttük. Kılıç ve menzilli modülün modelleri galeride yer alıyor.",
    process: [
      ["Protez kol ve silah geçişi","Yumruk ve kılıç yakın dövüşü, menzilli ve ağır modüller farklı saldırı mesafelerini açıyor. Oynanış notlarında boss’tan silah kazanma ve yeni bölgelerde silah değiştirme tarif ediliyor."],
      ["Platform ve çatışma","Oynanış notlarında çift sıçrama, platformun altına inme ve atılma belgeleniyor. Yerçekiminin tersine dönmesi, zamanın yavaşlaması ve boss’un arkasına ışınlanma da karşılaşma tasarımlarında yer alıyor."],
      ["Dört bölgeli GDD planı","Gecekondu bölgesinde yumruk, sanayi bölgesinde kılıç, gökdelenlerde menzilli silah ve merkez laboratuvarında ağır silah planlandı. Her bölgenin robot düşmanları ve toplumsal teması ayrı."],
      ["Sinematik ve ses planı","GDD bölümlerin giriş ve çıkışında kısa 2B sinematikler, karakter seslendirmesi ve boss savaşlarında hızlanan synthwave müziği öngörüyor."]
    ],
    image: "synthetic.webp",
    video: "synthetic.mp4",
    videoTitle: "Synthetic Bloodline fragmanı",
    mediaKind: "Fragman",
    gallery: [
      "synthetic-blade.webp",
      "synthetic-arm-module.webp",
      "synthetic-route.webp",
      "synthetic-street.webp",
      "synthetic-arena.webp"
    ],
    captions: [
      "Nyra’nın protez koluna takılan kılıç modülünün model görseli",
      "Protez kol için modellenen menzilli silah biçimi",
      "Neon kentte platform ve rota çalışması",
      "Fragmandan neon kent ve platform rotası",
      "Fragmandan bir robotla karşılaşma"
    ],
    docs: [
      ["Oyun tasarım belgesi özeti","docs/synthetic.html"]
    ]
  },
  {
    id: "restrain",
    title: "Restrain the Perception",
    tag: "Unreal Engine · Windows",
    type: "Birinci şahıs bulmaca",
    year: "2024",
    team: "PixelGoers (3 kişi)",
    role: "Bölüm ve ses tasarımcısı",
    headline: "Galeriyi bir bulmaca zinciri olarak kurmak",
    summary: "Kilitli bir sanat galerisinde uyanıyorsun. Tabloların ve odaların içindeki ipuçlarını çözerek dışarı çıkman gerekiyor.",
    detail: "Bir projektör odasında uyanıp boş bir sanat galerisinde çıkışı arıyorsun. Anahtarlar, kartlar ve tablolara gizlenmiş işaretler odaların kilidini açıyor. Son şifreyi çözmek için galeriyle projektör odasındaki ipuçlarını birleştirmek gerekiyor.",
    story: "Sanatçı Cave, tabloları ilgi gördükçe izleyicilerin resimlerin anlamı yerine fiyatlarını konuştuğunu fark eder. Kopyalar üretmeye başladığında bile eserleri adı yüzünden satılır. Galeride bulduğun parçalar Cave’in bu kırılmasını anlatır.",
    contribution: "Bölüm ve ses tasarımını üstlendim. Projektör odasından son ofise giden bulmaca akışında kilit, anahtar ve ipuçlarının yerini planladım. Kapı, çekmece ve anahtar etkileşimlerinin seslerini, floresan uğultusunu ve yaklaşıldığında duyulan ışık seslerini galeri atmosferinin parçası olarak tasarladım.",
    process: [
      ["Başlangıç ve öğrenme","Projektör ilk çıkış ipucunu verir. Lavabo yanındaki anahtar, mağazadaki çekmeceyi açar. Çekmecedeki kart ana galeriye erişim sağlar."],
      ["Tablolar ve şifreler","Yaklaşıldığında aydınlanan tablolar ve heykel odasına dağılmış işaretler, sonraki kapıların şifrelerine dönüşür. Ana çıkışa ulaşmak için oyuncunun birden fazla odadan gelen ipuçlarını birleştirmesi gerekir."],
      ["Galeri atmosferi","Beyaz zeminler, endüstriyel tavan, floresan aydınlatma ve avludan gelen gün ışığı mekânı tanıdık kılar. Tekrarlayan ortam sesi ve etkileşim anlarındaki ses değişimi gerilimi taşır."]
    ],
    image: "restrain.webp",
    gallery: [
      "restrain-level.webp"
    ],
    captions: [
      "Galerinin dolaşım ve bulmaca planı"
    ],
    docs: [
      ["Bölüm planı ve tasarım özeti","docs/restrain.html"]
    ]
  },
  {
    id: "paw",
    title: "Paw West Showdown",
    tag: "Unity · Windows",
    type: "2B arcade aksiyon",
    year: "2025",
    team: "LonelyIsle (4 kişi)",
    role: "Unity programlama ve ortak konsept tasarımı",
    headline: "Kovboy kediler İstanbul sokaklarında",
    summary: "Çalınan eti geri almak için çatıları ve arka sokakları aşan iki kedi. İstanbul’da geçen bir arcade koş ve ateş et oyunu.",
    detail: "İki oynanabilir kedi, çatılarda ve arka sokaklarda koşup ateş ediyor. Oyun, platform geçişlerini, sokak diyaloglarını ve evreleri değişen bölüm sonu karşılaşmalarını birleştiriyor.",
    story: "Kasap Kedi ve çetesi Ağlak Kedi’nin etini çalar. Kovboy Kedi ile Kovboy Kız Kedi, eti geri almak için İstanbul’un çatılarına çıkar ve oradan arka sokaklara iner.",
    contribution: "LonelyIsle ekibinde Bengisu Kayan’la programlamayı paylaştım. İstanbul’da geçen arcade oyun fikrini ve konsepti dört ekip üyesi birlikte geliştirdik.",
    process: [
      ["İki kedi, iki tempo","Kovboy Kedi daha yavaş ama güçlü, Kovboy Kız Kedi hızlı saldırılarıyla öne çıkıyor. Dokuz can, arcade kayıp ve tekrar deneme döngüsünü kedilerin dokuz canlı olduğu anlatısına bağlıyor."],
      ["Çatılar ve arka sokaklar","Çatıların sonunda Smokinli Kedi, arka sokakların sonunda Kasap Kedi var. GDD, boss’ların farklı saldırı evrelerini durum makineleriyle planlıyor."],
      ["İstanbul’un sesi ve görünümü","Piksel çizimler apartmanları, çatıları, dükkân tabelalarını ve sokakları gösteriyor. Ses tasarımında miyavlamalar, zincir sesleri, abartılı diyaloglar ve Anadolu rock esintili arcade müziği bir araya geliyor."]
    ],
    image: "paw-rooftops.webp",
    video: "paw-gameplay.mp4",
    videoTitle: "Paw West Showdown oynanış seçkisi",
    mediaKind: "Oynanış",
    gallery: [
      "paw-characters.webp",
      "paw-rooftops.webp",
      "paw-tuxedo.webp",
      "paw-streets.webp",
      "paw-dialogue.webp",
      "paw-butcher.webp"
    ],
    captions: [
      "Kovboy Kedi ve Kovboy Kız Kedi seçim ekranı",
      "İstanbul çatılarında platform ve düşman yerleşimi",
      "Smokinli Kedi ile karşılaşma",
      "İstanbul sokaklarındaki dükkân tabelaları",
      "Sokak diyaloğu ve karakter portresi",
      "Kasap Kedi ile karşılaşma"
    ],
    links: [
      ["Takımın kaynak deposu","https://github.com/bengisukayan/DGD306-LonelyIsle-PawWestShowdown"]
    ],
    docs: [
      ["Oyun tasarım belgesi","docs/paw-west.html"]
    ]
  },
  {
    id: "galactic",
    title: "Galactic Retribution",
    subtitle: "The Path of Time",
    tag: "Unity · C#",
    type: "Uzay gemisi savaş oyunu",
    year: "2025",
    role: "Bireysel Unity ve C# geliştirme",
    credit: "Oyun geliştirme · Unity ve C#",
    summary: "Uzay gemini klavyeyle yönlendir, fareyle nişan al ve düşman ateşinden kaç. Canın biterse karşılaşmayı kaybedersin.",
    detail: "Gemi WASD ile hareket ediyor, nişan fareyi takip ediyor. Hareket ve ateş yönü birbirinden bağımsız olduğu için düşman ateşinden kaçarken karşılık verebiliyorsun. Can, skor, meteorlar ve düşman gemileri bu döngüyü taşıyor.",
    story: "Yıl 3071. Mühendis Etta, keşif gemisi Bolvadin’le görevden döndüğünde ailesinin Darkorbit Alliance tarafından öldürüldüğünü öğrenir. Geçmişe gidip onları kurtarmak için parçaları farklı gezegenlere saklanan Chrono Nexus adlı zaman makinesini yeniden bir araya getirmeye koyulur.",
    contribution: "Gemi kontrolü, düşman ateşi, meteor üretimi, can ve skor sistemleri üzerinde Unity ve C# ile çalıştım. Projede bir ana menü ve beş numaralı bölüm sahnesi var.",
    process: [
      ["Uçuş ve nişan","WASD hareketi fareyle yönelme ve ateşten ayrılıyor. Bu sayede gemi kaçarken hedefe nişan alabiliyor."],
      ["Karşılaşmalar","Düşman gemileri, meteor oluşumu, sağlık düşüşleri ve skor sistemi kaynak kodunda ayrı bileşenler. Beş bölüm sahnesi ve ana menü bulunuyor."],
      ["Geri bildirim","Gemi hasarı, mermiler ve ses yöneticisi atış döngüsünü destekliyor."]
    ],
    image: "galactic-menu.webp",
    imageLabel: "Unity menü varlığı",
    links: [
      ["Kaynak kodu ve derleme","https://github.com/Caagan/CaganErdemUstundag-DGD303-GalacticRetribution_ThePathofTime_"]
    ]
  },
  {
    id: "2doyun",
    title: "2Doyun2",
    tag: "Unity · C#",
    type: "2B platform oyunu",
    year: "2024",
    role: "Bireysel proje · Unity ve C#",
    credit: "Oyun geliştirme · Unity ve C#",
    summary: "Hareketli platformlar, testereler ve kasalar arasından geçerken meyve topladığın 2B platform oyunu.",
    detail: "Meyve toplarken hareketli platformların zamanını kolluyor, testereleri ve kasaları geçiyorsun. Kaynak projede on numaralı bölüm sahnesi, menü, karakter ve zemin kontrolü ile düşman ve mermi bileşenleri bulunuyor.",
    contribution: "Unity ve C# ile geliştirdiğim bireysel platform oyununda karakter kontrolü ve bölüm sahneleri üzerinde çalıştım. Hareketli platform, testere ve kasa geçişlerini oynanış kaydında gösteriyorum.",
    process: [
      ["Platform ve tehlike","Oynanış kaydında hareketli güzergâh, testere, kasa ve meyve toplama bir araya geliyor."],
      ["Unity sahneleri","Depoda menü ve Level1–Level10 sahneleri, karakter kontrolü, yer kontrolü, düşman ve mermi betikleri var."]
    ],
    image: "2doyun-play.webp",
    video: "2doyun-play.mp4",
    links: [
      ["Unity projesi","https://github.com/Caagan/DGD202_CaganErdemUstundag_229913183"]
    ]
  },
  {
    id: "escape",
    title: "Escape the Bomb",
    tag: "C# · Konsol",
    type: "Metin tabanlı macera",
    year: "2024",
    role: "Bireysel C# geliştirme",
    credit: "Bireysel geliştirme",
    summary: "Süre dolmadan odaları keşfet, ipuçlarını birleştir ve çıkışın anahtarını bul.",
    detail: "Bombanın sayacı lobiye girdiğinde başlıyor. Buradan odaları araştırıp eşya topluyor, bir karakterin bilmecesini çözüyor ve karşılaşmalardan yeni anahtarlar kazanıyorsun. Envanterdeki doğru eşyayı doğru yerde kullanman gerekiyor.",
    story: "İçinde bomba olan bir binada mahsur kaldın. Dışarı çıkmak için on dakikan var. Odalardaki ipuçları, karakterler ve eşyalar seni çıkışa götürebilir.",
    contribution: "C# ile geri sayımı, lobi ve oda etkileşimlerini, envanteri, sıra tabanlı karşılaşmayı ve kayıt/yükleme sistemini geliştirdim.",
    process: [
      ["İpuçları ve süre","Oyuncu odaları dolaşırken on dakikalık süre ilerliyor. Anahtarlar ve nesneler yeni seçenekler açıyor."],
      ["Oyun durumu","Envanter, karşılaşmalar ve kayıt/yükleme C# konsol etkileşimiyle yönetiliyor."]
    ],
    links: [
      ["Kaynak kodu","https://github.com/Caagan/DGD203_Cagan_Final"]
    ]
  },
  {
    id: "shader",
    title: "Shader ve Malzeme Çalışması",
    tag: "Unity · Shader Graph",
    type: "Teknik sanat",
    year: "2024",
    role: "Unity teknik sanat ve malzeme tasarımı",
    credit: "Teknik sanat · Unity",
    summary: "Unity’de Shader Graph, malzeme ve doku denemelerini bir final sahnesinde bir araya getirdim.",
    detail: "Cam, mavi su ve temel yüzeyleri ayrı Shader Graph dosyalarında çalıştım. Bunları tek bir final sahnesinde bir araya getirerek malzemelerin aynı ışık altında nasıl göründüğünü karşılaştırdım.",
    contribution: "Shader Graph ile malzemeleri hazırladım. Mavi su grafiğinde Time ve UV düğümlerini kullandım. Masa için renk ve normal haritalarını ayrı katmanlarda çalıştım.",
    process: [
      ["Malzeme çalışması","Cam, mavi su ve temel malzeme için ayrı Shader Graph dosyaları final sahnesinde bir araya geliyor."],
      ["Hareketli su","Blue Water grafiğinde Time ve UV düğümleri, toplama ve çarpma işlemleriyle birlikte kullanılıyor."],
      ["Doku katmanları","Masada renk haritası ve normal haritası ayrı dosyalar. Panoda, sahnede kullanılan su ve masa dokuları yan yana gösteriliyor."]
    ],
    image: "shader-materials.webp",
    imageLabel: "Unity kaynak dokularından hazırlanan pano",
    links: [
      ["Unity projesi","https://github.com/Caagan/DGD007_Final_Cagan_Erdem_Ustundag"]
    ]
  },
  {
    id: "timerift",
    title: "Time Rift",
    tag: "Oyun tasarımı · Kullanıcı araştırması",
    type: "Oyun konsepti ve araştırma",
    role: "Oyun konsepti ve kullanıcı araştırması",
    credit: "Oyun tasarımı ve kullanıcı araştırması",
    headline: "Aynı dünyanın iki zamanı, tek bulmaca",
    summary: "Geçmiş ve bugün arasında anlık geçiş üzerine kurulu bir oyun konsepti. İki oyuncu, aynı mekânın farklı zamanlarında iş birliği yapabiliyor.",
    detail: "Bir bulmacayı çözmek için aynı mekânı iki farklı zamanda okumak nasıl hissettirir? Time Rift bu fikirden yola çıkıyor. Eşli senaryoda oyuncular geçmiş ve günümüz arasında bölünüyor. Bulmacanın ilerleyişi, iki oyuncunun da kendi zaman diliminde ne olduğunu aktarmasına ve aynı hedef için hareket etmesine dayanıyor.",
    contribution: "Zaman geçişi, eşli bulmaca ve geçişin ne zaman hazır olduğunu gösteren arayüz seçeneklerini kullanıcı araştırmasıyla değerlendirdim. Eşli bulmaca fikrine 21 yanıtın 12’si 5 üzerinden 4 veya 5 verdi.",
    process: [
      ["İki zamanda ortak problem","Araştırmada değerlendirilen eşli bulmacada bir oyuncu geçmişte, diğeri bugünde hareket ediyor. Tek kişilik konseptte ise oyuncu aynı mekânın iki zaman dilimi arasında anlık geçiş yapıyor."],
      ["Arayüz seçimi","Geçişin ne zaman hazır olacağını göstermek için üç arayüz fikri karşılaştırıldı. 21 yanıtın 10’u sayısal geri sayımı, 6’sı ekran kenarı parlamasını, 5’i renkli dolum çubuğunu seçti."],
      ["Eşli oyun fikrine ilgi","21 yanıtın 12’si eşli zaman bulmacasına 5 üzerinden 4 veya 5 verdi. Açık dünya, altı kişiye kadar eşli oyun ve parti boyutuna göre ölçeklenen karşılaşmalar da araştırmada değerlendirilen fikirler arasındaydı."]
    ],
    image: "timerift.webp",
    imageLabel: "Time Rift konsept görseli"
  },
  {
    id: "unreal",
    title: "Unreal Gameplay Prototipi",
    tag: "Unreal Engine 5.5",
    type: "Motor prototipi",
    year: "2025",
    role: "Unreal Engine 5.5 prototipleme",
    credit: "Gameplay prototipi · Unreal Engine 5.5",
    summary: "Üçüncü şahıs kamera, sahneler ve oyun değişkenleriyle bu Unreal prototipinde denemeler yaptım.",
    detail: "Üçüncü şahıs şablonu üzerinde kamera, seviye değişkenleri ve oyun modu denemeleri yaptım. Çalışmalar CaganOzel, Variables ve GameMods adlı ayrı sahnelere dağılıyor.",
    contribution: "Unreal Engine’de kamera ve kural denemelerini ayrı sahnelerde kurdum.",
    process: [
      ["Seviye ve oyun kuralları","CaganOzel, Variables ve GameMods sahnelerinde üçüncü şahıs şablonu, sahne değişkenleri ve oyun kuralları üzerine denemeler yaptım."]
    ]
  },
  {
    id: "gameenginecagan",
    title: "GameEngineCagan",
    tag: "Unity · C#",
    type: "Unity teknik egzersizi",
    role: "Unity ve C# prototipleme",
    credit: "Unity prototipi",
    summary: "Unity sahne yapısını ve C# bileşenlerini denediğim erken bir çalışma.",
    detail: "SampleScene üzerinde karakter mantığını bir MonoBehaviour bileşenine bağlamak için yaptığım ilk kurulum.",
    contribution: "Character bileşenini ve örnek Unity sahnesini oluşturdum. Sınıfta başlangıç ve kare güncelleme noktalarını hazırladım.",
    process: [
      ["Sahne ve bileşen yapısı","Çalışma bir SampleScene ve bir Character sınıfından oluşuyor. Character sınıfında başlangıç ve kare güncelleme noktaları açılmış."]
    ]
  },
  {
    id: "unitypaket",
    title: "Unity Aksiyon Prototipi",
    tag: "Unity · C#",
    type: "Unity aksiyon prototipi",
    credit: "Çalışma arşivi · gddsesli.unitypackage",
    summary: "Üç bölüm, ana menü, uçan ve kara düşmanları ile bölüm sonu karşılaşmalarına ait Unity oyun prototipi.",
    detail: "Unity paketinde Level1, Level2, Level3 ve Menu sahneleri var. Oyuncu kontrolü, silah, mermi, tuzak, kamera ve boss denetleyicileri ayrı C# betikleri olarak yer alıyor.",
    process: [
      ["Sahne yapısı","Üç bölüm ve ana menü ayrı Unity sahneleri."],
      ["Karşılaşma bileşenleri","Uçan ve yerdeki düşmanların denetleyicileri ayrı. Paket üç boss denetleyicisi ile tuzak ve düşman mermisi bileşenlerini içeriyor."]
    ]
  },
  {
    id: "platformracer",
    title: "PlatformRacer",
    tag: "Unreal Engine · Blueprint",
    type: "Birinci şahıs parkur prototipi",
    year: "2025",
    role: "Bireysel Unreal Engine projesi",
    summary: "Başlangıç çizgisinden bitiş düğmesine uzanan ve yol üstünde rastgele beceriler sunan bir Unreal parkuru.",
    detail: "Başlangıç çizgisinden bitiş düğmesine giden parkurda dikenler, kayan ve yuvarlanan engeller var. Kaynakta rastgele beceri denetleyicisi ve beceri göstergesi için ayrı Blueprint varlıkları bulunuyor.",
    contribution: "Unreal Engine’in birinci şahıs şablonunda kendi parkur sahnemi kurdum. Başlangıç, bitiş, engel ve rastgele beceri bileşenlerini ayrı Blueprint’lerde düzenledim.",
    process: [
      ["Parkurun öğeleri","Özel MyLevel sahnesinde başlangıç çizgisi, bitiş düğmesi, dikenler ve kayan veya yuvarlanan engeller için ayrı varlıklar var."],
      ["Beceri ve geri bildirim","Rastgele beceri bileşeni, beceri göstergesi ve bitiş ile oyun sonu ekranları ayrı Blueprint’ler olarak düzenlenmiş."]
    ],
    docs: [
      ["Parkur ve Blueprint özeti","docs/platform-racer.html"]
    ]
  }
];

const others = [
  {
    id: "sozumsoz",
    title: "SözümSöz",
    tag: "LightGBM · JavaScript",
    type: "Dijital iyi oluş",
    year: "2026",
    credit: "Samsung Innovation Campus · UNDP · Hackathon ve Capstone üçüncülüğü",
    summary: "Bir uygulamayı açmadan önce ne kadar kalacağını seç. SözümSöz, seçtiğin süreye uyma olasılığını tahmin eder ve oturum sonunda sonucu gösterir.",
    detail: "Ekip projesinde süre tahmini, hatırlatma akışı ve tarayıcıda çalışan prototip bir arada. Proje sayfasında model doğrulaması ve pilot çalışmanın özeti yer alıyor.",
    image: "sozumsoz.webp",
    links: [
      ["Canlı demoyu aç","https://caagan.github.io/sozumsoz-dijital-aliskanliklar/Demo/Live%20Demo/S%C3%B6z%C3%BCmS%C3%B6z.html"],
      ["GitHub","https://github.com/Caagan/sozumsoz-dijital-aliskanliklar"]
    ]
  },
  {
    id: "ito",
    title: "Fuar ve Pazar Araştırma Asistanı",
    tag: "İstanbul Ticaret Odası · Softito",
    type: "Kurumsal yapay zekâ",
    year: "2026",
    credit: "Softito Yapay Zekâ Yazılımcılığı Eğitimi",
    summary: "İTO için web ve veri tabanı aramalarını bir araya getiren araştırma asistanı.",
    detail: "Tavily destekli hibrit arama üzerinde çalıştım. Niyet tanıma ve filtreleme modüllerini asistanın API uç noktalarına entegre ettim.",
    links: [
      ["Açık eğitim çalışmaları","https://github.com/Caagan/Softito_Cagan"]
    ]
  },
  {
    id: "efes",
    title: "Günlük Veri Otomasyonu",
    tag: "Efes Varlık Yönetim · İş Bankası iştiraki",
    type: "Bilgi teknolojileri",
    year: "2023",
    credit: "Bilgi Teknolojileri Stajı",
    summary: "Her gün elle yürütülen veri sorgulama ve çekme adımlarını otomatikleştirdim.",
    detail: "Veri analizi sonuçlarını rapor ve sunumlara dönüştürerek ekiple paylaştım."
  },
  {
    id: "akbank",
    title: "Dogs vs. Cats",
    tag: "Python · Jupyter · CNN",
    type: "Derin öğrenme",
    year: "2025",
    credit: "Akbank ve 10 Million AI Derin Öğrenme Bootcamp",
    summary: "Kaggle görüntü verisiyle köpek ve kedi sınıflandırması üzerine çalıştığım bootcamp projesi.",
    detail: "Veri hazırlığı, sınıflandırma ve model değerlendirme adımları Jupyter Notebook’ta yer alıyor.",
    links: [
      ["Notebook ve kaynak kodu","https://github.com/Caagan/AkbankDerinOgrenmeBootcamp_CaganErdemUstundag"]
    ]
  },
  {
    id: "softito",
    title: "Softito Eğitim Projeleri",
    tag: "Python · GitHub",
    summary: "Softito Yapay Zekâ Yazılımcılığı programında geliştirdiğim uygulamalar ve teknik çalışmalar.",
    detail: "Eğitim projeleri ve sunumları ayrı GitHub depolarında yer alıyor.",
    links: [
      ["Eğitim projeleri","https://github.com/Caagan/Softito_Cagan"],
      ["Sunum deposu","https://github.com/Caagan/SoftitoSunum"]
    ]
  }
];

const theses = [
  {
    id: "egitim",
    title: "Eğitimde Yapay Zekânın Etkileri",
    tag: "İstinye Üniversitesi · Yönetim Bilişim Sistemleri",
    type: "Bitirme tezi",
    year: "2025",
    credit: "İstinye Üniversitesi · Lisans bitirme tezi · 2025",
    summary: "İstinye Üniversitesi’ndeki lisans bitirme çalışmamda yapay zekânın öğrenciler, öğretmenler, okul yöneticileri ve veliler üzerindeki etkilerini inceledim.",
    detail: "Effects of Artificial Intelligence in Education başlıklı çalışma, kişiselleştirilmiş öğrenme ve erişilebilirlik fırsatlarını, veri gizliliğini, öğretmenlerin dijital okuryazarlığını ve altyapı engellerini ele alıyor. Danışman: Doç. Dr. Okan Yaşar.",
    links: [
      ["Tezin Word dosyasını indir","docs/egitimde-yapay-zekanin-etkileri.doc"]
    ]
  },
  {
    id: "makale",
    title: "SözümSöz ve Dijital Öz Düzenleme",
    tag: "Samsung Innovation Campus · UNDP",
    type: "Capstone ve ortak yazarlı makale",
    year: "2026",
    credit: "Planlanan dergi yayını: Ocak 2027 · Yayın bağlantısı yayımlandığında eklenecek.",
    summary: "Dijital alışkanlıkları inceleyen çalışmada SözümSöz ekibinin geliştirdiği prototip üzerinden kullanıcı kararları ve model sonuçları değerlendirildi.",
    detail: "Ortak yazarlık: From Prediction to User Benefit: An Evidence-Chain Framework and Five Case Studies in Digital Self-Regulation.",
    links: [
      ["Proje ve araştırma notları","https://github.com/Caagan/sozumsoz-dijital-aliskanliklar"]
    ]
  }
];

const voice = [
  {
    id: "kiyamet-z",
    title: "Kıyamet Z: Sonun Başlangıcı",
    tag: "Prime Video · Film",
    credit: "Yayında",
    summary: "Türkçe dublaj çalışması.",
    links: [
      ["Prime Video’da aç","https://www.primevideo.com/-/tr/detail/0M3G53UPJMR9M2WMN4UO0O41UR"]
    ]
  },
  {
    id: "spidey",
    title: "Spidey ve İnanılmaz Arkadaşları",
    tag: "Disney+ · Animasyon dizisi",
    credit: "Yayında",
    summary: "Türkçe dublaj çalışması.",
    links: [
      ["Disney+’ta aç","https://www.disneyplus.com/tr-tr/browse/entity-cc992c16-e126-4a2b-a039-0b1e7106b727"]
    ]
  },
  {
    id: "doomsday",
    title: "Avengers: Doomsday",
    tag: "Marvel Studios · Film",
    credit: "Yayın bağlantısı yayımlandığında eklenecek.",
    summary: "Türkçe dublaj çalışması.",
    links: [
      ["Resmî film sayfası","https://movies.disney.com/avengers-doomsday"]
    ]
  }
];
