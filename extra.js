// Tasarım, sıralama ve oyunlara özel bölümler. Her metin çifti [Türkçe, İngilizce].
const WORLDS = {
  games: {
    slug: 'oyunlar', key: '1', name: ['Oyunlar', 'Games'],
    line: ['Oyun yapıyorum, bölüm tasarlıyorum ve karakterlerime sesimi veriyorum.', 'I make games, design levels and lend my characters my own voice.'],
    head: ['Oyunlar', 'Games'],
    sub: ['Her oyunun kendi derdi, kendi kuralı ve kendi karakterleri var. En çok emek verdiklerimle başlıyorum.', 'Every game has its own problem, its own rules and its own characters. I start with the ones I put the most into.']
  },
  code: {
    slug: 'projelerim', key: '2', name: ['Projelerim', 'Projects'],
    line: ['Ham veriden, insanların gerçekten kullanabileceği bir ürüne kadar olan yolu seviyorum.', 'I like the whole road from raw data to something people can actually use.'],
    head: ['Projelerim', 'My projects'],
    sub: ['Yazılım ve yapay zekâ üzerine yaptıklarım. Model eğitmek işin yarısı. Diğer yarısı, sonucu bir insanın karar verebileceği bir ekrana dönüştürmek.', 'My work in software and AI. Training the model is half of it. The other half is turning the result into a screen someone can act on.']
  },
  research: {
    slug: 'tezler', key: '3', name: ['Tezler', 'Thesis and paper'],
    line: ['Tahmin etmek yerine soruyorum. Oyuncuya, öğrenciye, kullanıcıya.', 'I would rather ask than guess: players, students, users.'],
    head: ['Tezler ve makale', 'Thesis and paper'],
    sub: ['Bitirme tezim ve ortak yazarı olduğum makale.', 'My undergraduate thesis and a paper I co-authored.']
  },
  voice: {
    slug: 'seslendirme', key: '4', name: ['Seslendirme', 'Voice acting'],
    line: ['Filmlerde ve çizgi dizilerde Türkçe dublaj yapıyorum. Bir karakterde ya da kalabalığın içinde beni duyabilirsin.', 'I dub films and cartoons into Turkish. You may hear me as a character or somewhere in the crowd.'],
    head: ['Seslendirme', 'Voice acting'],
    sub: ['Türkçe dublajında yer aldığım yapımlar. Telif nedeniyle yapımlardan ses koymuyorum.', 'Productions I worked on in the Turkish dub. Copyright keeps their audio off this site.']
  }
};

// Proje renkleri, oyunların kendi ekranlarından alındı.
const THEMES = {
  tavlaportal: { bg: '#0d2a33', ink: '#f2fbfc', hot: '#ffe02e', soft: '#16414e', on: '#14262b' },
  synthetic: { bg: '#2a1a5e', ink: '#fff1ea', hot: '#ff9c66', soft: '#3c2780', on: '#2a1246' },
  elements: { bg: '#cfe5f8', ink: '#13264f', hot: '#2c4c9c', soft: '#b1d3f1', on: '#ffffff' },
  restrain: { bg: '#f0eeec', ink: '#2b1b22', hot: '#7a35b8', soft: '#e0dbd6', on: '#ffffff' },
  paw: { bg: '#f7a43c', ink: '#2c0f3d', hot: '#0c0f96', soft: '#ffbe6b', on: '#ffffff' },
  galactic: { bg: '#0c2421', ink: '#e9fbf6', hot: '#35c9f0', soft: '#15403a', on: '#06201d' },
  '2doyun': { bg: '#e2bf97', ink: '#3b1a14', hot: '#a8261c', soft: '#d3a878', on: '#ffffff' },
  timerift: { bg: '#231431', ink: '#fdeedd', hot: '#ff9d3d', soft: '#3a2350', on: '#2a1208' },
  escape: { bg: '#101a3a', ink: '#eef2ff', hot: '#ffd35a', soft: '#1d2c5c', on: '#1b1a10' }
};

const LEAD = ['tavlaportal', 'synthetic', 'elements', 'restrain', 'paw'];

const EXTRA = {
  tavlaportal: {
    loop: 'loop-po-ebru.mp4',
    me: ['Taretlerin çoğunu ben seslendirdim. Haritayı Hammer’da kurup beş oyuncuyla denedim, takıldıkları yerleri yeniden tasarladım.', 'I voiced most of the turrets. I built the map in Hammer, tested it with five players and redesigned the spots where they got stuck.'],
    did: [
      ['Harita ve bulmaca tasarımı', 'Map and puzzle design', 'Rotayı, ilk ipuçlarını ve küp, ışık köprüsü, lazer sırasını planladım. Haritayı Valve’ın Hammer editöründe kurdum.', 'I planned the route, the first clues and the order of cube, light bridge and laser, then built the map in Valve’s Hammer editor.'],
      ['Dublaj ve ses kaydı', 'Voice acting and recording', 'Seslendirmelerin çoğunu yaptım, diğer kayıtları aldım. Hepsini Audacity’de işleyip oyuna yerleştirdim.', 'I performed most of the voices and recorded the rest, processed them in Audacity and placed them in the game.'],
      ['Oyuncu testi', 'Playtesting', 'Beş kişiyi izledim. Durakladıkları geçişleri ve okunmayan ipuçlarını düzelttim.', 'I watched five people play and fixed the transitions and clues that made them pause.']
    ],
    mech: [
      ['loop-po-nazar.mp4', 'Nazar boncuklu küp', 'Evil eye cube', 'Çıkış düğmesini basılı tutan küpün üstünde nazar boncuğu var. Işık köprüsünden taşınması gerekiyor, portal erken taşınırsa köprü altından kayboluyor.', 'The cube that holds down the exit button carries an evil eye bead. It has to cross a light bridge that vanishes if you move the portal too early.'],
      ['loop-po-ebru.mp4', 'Ebru desenli lazer küpü', 'Marbled laser cube', 'Yansıtıcı küpün yüzeyi ebru sanatından geliyor. Küpün açısı, lazerin hangi alıcıya ulaşacağını belirliyor.', 'The reflector cube takes its surface from Turkish paper marbling. Its angle decides which receiver the laser reaches.'],
      ['loop-po-kopru.mp4', 'Köprü ve lazer birlikte', 'Bridge and laser together', 'Son odada mavi köprü yolu, kırmızı lazer ise çıkış kapısını açıyor. Oyuncu ikisini aynı anda düşünmek zorunda.', 'In the last room the blue bridge opens the path and the red laser powers the exit. Players must hold both in mind.']
    ],
    special: 'portal'
  },
  synthetic: {
    loop: 'loop-sy-ters.mp4',
    me: ['Başrolde ampute bir kadın mühendis olsun istedik, çünkü araştırınca böyle bir karaktere neredeyse hiç rastlamadık.', 'We wanted an amputee woman engineer in the lead, because our research turned up almost no one like her.'],
    did: [
      ['Hikâye ve oyun fikri', 'Story and concept', 'İki kız kardeşi, Nyra’nın protez kolunu ve robotların şehirdeki yerini tek hikâyede birleştirdim.', 'I brought two sisters, Nyra’s prosthetic arm and the city’s robots into one story.'],
      ['Bölüm tasarımı', 'Level design', 'Her haritayı şehrin başka bir sınıfı gibi kurdum: yoksul mahalle, zengin semt, laboratuvar.', 'I treated each map as a different class of the city: slums, industry, high-rises, laboratory.'],
      ['Unity ve mekanikler', 'Unity and mechanics', 'Hareketi, atılmayı, kola takılan silahları ve bölüm sonu dövüşlerini oyuna yerleştirdim.', 'I tied movement, dashing, prosthetic modules and boss fights into play.'],
      ['Ses ve ışık', 'Sound and light', 'Keşif sırasında sakin, büyük düşman gelince hızlanan elektronik müzik ve her mahalleye özel ışık üzerinde çalıştım.', 'I worked on synthwave that speeds up at boss entrances and lighting that changes by district.']
    ],
    mech: [
      ['loop-sy-ters.mp4', 'Dünya ters döner', 'The world turns over', 'Kamera dönüyor, yerçekimi tersine çevriliyor. Az önce üstünden atladığınız platform artık başınızın üstünde.', 'The camera rotates and gravity flips. The platform you just jumped over is now above your head.'],
      ['loop-sy-atilma.mp4', 'Düşmanın içinden atılma', 'Dash through enemies', 'Atılırken düşmanın içinden geçip arkasına çıkıyorsunuz. Hem kaçış hem karşı saldırı.', 'Dash straight through an enemy and come out behind it. It is both escape and counterattack.'],
      ['loop-sy-silah.mp4', 'Kola takılan silahlar', 'Weapons that fit the arm', 'Nyra yendiği her büyük düşmandan koluna yeni bir silah kazanıyor. Yumruk, bıçak ve menzilli silah arasında geçiş yapılıyor.', 'Nyra earns a new module from each boss and switches between fist, blade and ranged weapon.'],
      ['loop-sy-kapi.mp4', 'Savaş kapısı', 'Combat gate', 'Bütün düşmanlar yenilmeden bölüm sonu alanı açılmıyor. Ardından büyük düşmanı tanıtan kısa bir sahne başlıyor.', 'The boss area stays shut until the last enemy falls. Then the entrance cinematic begins.'],
      ['loop-sy-sersem.mp4', 'Sersemletme', 'Stun', 'Büyük düşman kısa bir süre hareketsiz kalıyor. Saldırmak için en iyi an bu.', 'A short window that stops the boss and lets the player choose when to strike.'],
      ['loop-sy-zirh.mp4', 'Zırh kırma', 'Armour break', 'Mavi çubuk bitmeden can azalmıyor. Hangi silahı kullandığınız burada önem kazanıyor.', 'Health does not drop until the blue bar is gone, so the module you pick starts to matter.']
    ],
    special: 'synthetic', gdd: 'syn'
  },
  elements: {
    loop: 'loop-el-form.mp4',
    me: ['Üç karakter yapmak yerine tek bedende üç karakter yaptık. Form değiştirince yalnızca yetenekler değil, bütün dünya değişiyor.', 'Instead of three characters we made three characters in one body. Changing form changes the whole world, not only the ability.'],
    did: [
      ['Oyun fikri ve hikâye', 'Concept and story', 'Üç savaşçının aynı bedeni paylaşması fikrini ve Tek Beden Sınavı’nı bölüm akışına bağladım.', 'I tied the idea of three warriors sharing one body, the One Body Trial, to the level flow.'],
      ['Unity ve C#', 'Unity and C#', 'Form değiştirme, hareket farkları ve çevre etkileşimleri üzerinde çalıştım.', 'I worked on form switching, movement differences and interaction with the environment.'],
      ['Bölüm tasarımı', 'Level design', 'Her formu, yalnızca onun çözebileceği bir durumla öğrettim: göl, taş, uçurum.', 'I taught each form through a problem only it can solve: a lake, a boulder, a chasm.']
    ],
    mech: [
      ['loop-el-form.mp4', 'Oyun sürerken dönüşüm', 'Changing form mid-play', 'Dönüşüm karakterden dışarı doğru yayılıyor. Zemin, arka plan ve görünen platformlar o formun dünyasına geçiyor.', 'The change spreads outward from the character. Ground, background and visible platforms move into that form’s world.'],
      ['loop-el-su.mp4', 'Su yüzer, diğerleri ölür', 'Water swims, the others die', 'Göl, en uzun atlayıştan bile geniş. Geçmenin tek yolu Su formu.', 'The lake is wider than the longest jump. Water is the only way across.'],
      ['loop-el-tas.mp4', 'Taşı yalnızca Doğa iter', 'Only Nature moves the stone', 'Ağır taş işaretli yere oturunca kapı açılıyor. Diğer iki form taşı kıpırdatamıyor.', 'A door opens when the heavy stone reaches its mark. The other two forms cannot move it.'],
      ['loop-el-agac.mp4', 'Altından büyüyen ağaç', 'A tree that lifts you', 'Doğa neredeyse zıplayamıyor. Bunun yerine altından yükselen ağacı asansör gibi kullanıyor.', 'Nature can barely jump. Instead it rides a tree that grows beneath it like a lift.'],
      ['loop-el-kanca.mp4', 'Karanlık kancayla geçer', 'Dark swings across', 'Mağaranın zemini yok. Karanlık, tavandaki halkalara tutunarak ilerliyor.', 'The cave has no floor. Dark moves by hooking on to rings in the ceiling.']
    ],
    special: 'elements', gdd: 'el'
  },
  restrain: {
    loop: 'loop-re-tablo.mp4',
    me: ['Bu galeride ok işareti yok. Oyuncuya nereye bakacağını ışıkla ve sesle anlattım.', 'There are no arrows in this gallery. I used light and sound to tell the player where to look.'],
    did: [
      ['Bölüm ve bulmaca akışı', 'Level and puzzle flow', 'Projektör odasından ofise uzanan rotayı, anahtar, kart ve şifrelerin sırasını tasarladım.', 'I designed the route from the projector room to the office and the order of keys, cards and codes.'],
      ['Işık tasarımı', 'Lighting', 'Yaklaşınca aydınlanan tabloları ve gün ışığı alan alanları bakışı yönlendirecek biçimde kurdum.', 'I set up paintings that light as you approach and daylight areas that steer the eye.'],
      ['Ses tasarımı', 'Sound design', 'Eşya, çekmece, tuş ve kilit için ayrı sesler kullandım. Altlarında hiç susmayan bir floresan uğultusu var.', 'I gave items, drawers, keys and locks their own sounds over a fluorescent hum that never stops.']
    ],
    mech: [
      ['loop-re-cekmece.mp4', 'Anahtar, çekmece, kart', 'Key, drawer, card', 'Lavabodaki anahtar mağazadaki çekmeceyi, çekmecedeki kart galeriyi açıyor.', 'The key by the sink opens a shop drawer. The card in the drawer opens the gallery.'],
      ['loop-re-kart.mp4', 'Kartlı kapı', 'Card door', 'Panel kartı okuyunca cam kapı kayıyor ve galerinin ilk tablosu karşınıza çıkıyor.', 'The panel reads the card, the glass slides away and the first painting faces you.'],
      ['loop-re-tablo.mp4', 'Yaklaşınca aydınlanan tablo', 'Paintings that light up', 'Tablonun ışığı ve açılma sesi, incelemeye değer bir şey olduğunu söylüyor.', 'The painting’s light and its click tell you something here is worth a closer look.'],
      ['loop-re-tus.mp4', 'Dört tablodan bir şifre', 'One code from four paintings', 'Galerideki dört tablo birer rakam saklıyor. Sıralaması doğruysa ikinci kapı açılıyor.', 'Four paintings each hide a digit. In the right order they open the second door.']
    ],
    special: 'restrain'
  },
  paw: {
    loop: 'loop-pa-cati.mp4',
    me: ['Western’i İstanbul çatılarına taşıdık. Dokuz can bir oyun kuralı olduğu kadar kedi olmanın gereği.', 'We moved the western to Istanbul’s rooftops. Nine lives is a game rule, and also simply what it means to be a cat.'],
    did: [
      ['Unity programlama', 'Unity programming', 'Bengisu Kayan ile birlikte karakter, platform ve çatışma akışını programladık.', 'With Bengisu Kayan I programmed the characters, platforming and combat.'],
      ['Ortak konsept', 'Shared concept', 'İstanbul’un arka sokaklarında geçen kedi western’i fikrini dört kişi birlikte geliştirdik.', 'The four of us developed the idea of a cat western set in Istanbul’s backstreets.'],
      ['Oynanış ve bölüm ritmi', 'Gameplay and pacing', 'Çatı sıçramaları, sokak konuşmaları ve saldırısını değiştiren büyük düşmanların birbirine bağlanması üzerinde çalıştım.', 'I worked on how rooftop jumps, street dialogue and phase-changing bosses connect.']
    ],
    mech: [
      ['loop-pa-cati.mp4', 'Çatıdan çatıya', 'Roof to roof', 'Düşmanlar kiremitlerin arkasından nişan alıyor. Sıçrama anı aynı zamanda ateş anı.', 'Enemies aim from behind the tiles. The moment you jump is also the moment you shoot.'],
      ['loop-pa-boss.mp4', 'Smokinli Kedi', 'Tuxedo Cat', 'Her evrede saldırı düzeni değişiyor ve karşı ateş için başka bir aralık bırakıyor.', 'Every phase changes the attack pattern and leaves a different gap for return fire.']
    ],
    special: 'paw'
  },
  galactic: {
    loop: 'loop-ga.mp4',
    me: ['Tek başıma geliştirdim. Gemi bir yöne kaçarken silahı başka yöne ateş edebilsin istedim.', 'I built this alone. I wanted the ship to flee one way while firing another.'],
    did: [
      ['Unity ve C#', 'Unity and C#', 'WASD hareketi, fareyle bağımsız nişan, düşmanlar, meteorlar, can kapsülleri ve özel saldırıyı yazdım.', 'I wrote WASD movement, independent mouse aiming, enemies, meteors, health capsules and the special attack.'],
      ['Hikâye ve bölümler', 'Story and levels', 'Etta’nın yolculuğunu ve Chrono Nexus hedefini beş bölüme yaydım.', 'I spread Etta’s journey and the search for the Chrono Nexus over five levels.'],
      ['Gemi görselleri', 'Ship art', 'Görsellerin bir kısmını yapay zekâyla ürettim, Photoshop’ta düzenleyip Unity’ye aktardım.', 'I generated part of the art with AI, edited it in Photoshop and brought it into Unity.']
    ],
    mech: [
      ['loop-ga-yon.mp4', 'Bir yöne kaçarken başka yöne ateş etmek', 'Fly one way, fire another', 'WASD geminin rotasını, fare silahın yönünü belirliyor. Geri çekilirken de ateş edebiliyorsunuz.', 'WASD sets the course and the mouse sets the aim, so you can fire while retreating.'],
      ['loop-ga-ulti.mp4', 'On saniyede bir özel saldırı', 'A special strike every ten seconds', 'Gösterge dolunca X tuşu iki lazer birden gönderiyor. Erken harcarsanız büyük düşman geldiğinde eliniz boş kalıyor.', 'When the gauge fills, X fires two lasers. Spend it early and you face the boss without it.'],
      ['loop-ga-parca.mp4', 'Büyük düşman ve sakladığı parça', 'Beat the boss, take the part', 'Muhafız patlayınca Chrono Nexus parçası düşüyor. Bölüm, parça ve puan birlikte tamamlanınca bitiyor.', 'The guard drops a piece of the Chrono Nexus. The level ends once you have both the part and the score.'],
      ['loop-ga-patron.mp4', 'Son muhafız', 'The last guard', 'Beşinci bölümü dev bir gemi koruyor. Canı ilk muhafızın beş katı.', 'A giant ship guards level five, with five times the health of the first boss.']
    ],
    special: 'galactic'
  },
  '2doyun': {
    loop: 'loop-px.mp4',
    me: ['İlk bitmiş platform oyunum. On bölümde tek bir soruyu farklı biçimlerde sordum: şimdi mi zıplasam?', 'My first finished platformer. Ten levels ask one question in different ways: should I jump now?'],
    did: [
      ['Karakter ve mekanikler', 'Character and mechanics', 'Hareket, zıplama, zemin kontrolü, can, puan ve silahı Unity ve C# ile kurdum.', 'I built movement, jumping, ground checks, health, score and the weapon in Unity and C#.'],
      ['On bölüm', 'Ten levels', 'Testere, kasa, hareketli platform ve meyveleri her bölümde farklı bir ritimle yerleştirdim.', 'I placed saws, crates, moving platforms and fruit with a different rhythm in each level.']
    ]
  },
  timerift: {
    me: ['Oyunu yazmadan önce arayüzünü oyunculara sordum. İki ayrı ankette de aynı cevap öne çıktı.', 'I asked players about the interface before writing the game. Two separate surveys gave the same top answer.'],
    did: [
      ['Arayüz tasarımı', 'Interface design', 'HUD, envanter, görev ve erişilebilirlik ekranlarını Figma’da etkileşimli prototip olarak kurdum.', 'I built the HUD, inventory, quest and accessibility screens as an interactive Figma prototype.'],
      ['Kullanıcı araştırması', 'User research', 'Zaman geçişi, ekip iletişimi ve ekran bilgisi üzerine on soruluk anketi yürüttüm.', 'I ran a ten-question survey on time shifts, team communication and on-screen information.']
    ],
    special: 'timerift'
  },
  escape: {
    me: ['Grafiksiz bir oyunda gerilim kurmak zorundaydım. Elimde yalnızca kelimeler ve geri sayan bir saat vardı.', 'I had to build tension without graphics. All I had was words and a clock running down.'],
    did: [
      ['C# geliştirme', 'C# development', 'Odalar, envanter, dövüş, geri sayım ve kayıt sistemini konsol uygulaması olarak yazdım.', 'I wrote the rooms, inventory, combat, countdown and save system as a console application.'],
      ['Etkileşimli anlatı', 'Interactive story', 'İlk odada incelediğiniz bir kostüm, son bilmecede yeni bir cevap açıyor.', 'A costume you examine in the first room unlocks a new answer in the final riddle.']
    ]
  }
};

const SYN_LEVELS = [
  ['The Slums', 'Yoksul mahalle', 'The poor quarter', 'Paslı metal, karanlık sokaklar, neon', 'Rusted metal, dark streets, neon', 'Yumruk', 'Fist', 'Scraplord', 'nyra1.webp'],
  ['Industrial Zone', 'İşçilerin bölgesi', 'The workers’ district', 'Fabrikalar, dev motorlar, işçi robotlar', 'Factories, giant engines, worker robots', 'Kılıç', 'Blade', 'Robot süpürgeler ve boss|Robot vacuums and a boss', 'nyra3.webp'],
  ['Skyline District', 'Zenginlerin semti', 'The wealthy skyline', 'Gökdelenler, hologram reklamlar', 'Skyscrapers, hologram adverts', 'Menzilli silah', 'Ranged weapon', 'Mini düşmanlar ve boss|Small enemies and a boss', 'nyra4.webp'],
  ['The Core', 'Şehrin altı', 'Beneath the city', 'Beyaz ışıklı yeraltı laboratuvarı', 'A bright white underground lab', 'Ağır silah', 'Heavy weapon', 'LY-R1A', 'nyra5.webp']
];

const FORMS = [
  { id: 'su', name: ['Su', 'Water'], v: 10, img: 'form6.webp', c: '#cfe5f8', k: '#13264f', a: '#2c4c9c', kutu: '#1f5f9e',
    can: ['Suda yüzer, en geniş boşlukları aşar', 'Swims, crosses the widest gaps'], cannot: ['Taşı itemez, ateş edemez', 'Cannot push stones or shoot'],
    soul: ['Selde çocukları tek tek kıyıya taşırken gücü tükenen savaşçı.', 'A warrior who carried children out of a flood one by one until his strength ran out.'] },
  { id: 'doga', name: ['Doğa', 'Nature'], v: 2, img: 'form1.webp', c: '#a9ecca', k: '#25101e', a: '#4a1a38',
    can: ['Ağır taşı iter, ağacı asansör gibi büyütür', 'Pushes heavy stones, grows a tree as a lift'], cannot: ['Uzağa zıplayamaz, suya düşerse ölür', 'Cannot jump far and dies in water'],
    soul: ['Yangındaki köyden son kişiyi de çıkarıp çöken ağacın altında kalan koruyucu.', 'A guardian who saved the last villager from a fire and was caught beneath a falling tree.'] },
  { id: 'karanlik', name: ['Karanlık', 'Dark'], v: 5, img: 'form5.webp', c: '#232323', k: '#f2f2f2', a: '#ffffff',
    can: ['Ateş eder, kancayla boşluğu geçer', 'Shoots and swings across gaps with a hook'], cannot: ['Yüzemez, taşı itemez', 'Cannot swim or push stones'],
    soul: ['Geçidi tek başına tutup tüneli kendi üzerine çökerten gölge savaşçısı.', 'A shadow warrior who held a pass alone and brought the tunnel down on himself.'] }
];

const EL_LEVELS = [
  ['su', 'Havada asılı platformlar. Uzun atlayışı burada öğreniyorsunuz.', 'Floating platforms teach the long jump.'],
  ['doga', 'Kapalı kapı ve ağır taş.', 'A closed door and a heavy stone.'],
  ['karanlik', 'Mağarada ilk çatışma.', 'The first fight, inside a cave.'],
  ['doga', 'Yalnızca Doğa’nın yaşayabildiği labirent ve ağaç asansörü.', 'A maze only Nature can survive, with the tree lift.'],
  ['karanlik', 'Art arda gelen düşmanlarla arena.', 'An arena with waves of enemies.'],
  ['su', 'Atlanamayacak kadar geniş göl.', 'A lake too wide to jump.'],
  ['karanlik', 'Zemine basmadan, kancayla geçilen uçurum.', 'A chasm crossed on the hook without touching the ground.'],
  ['doga', 'Son taş ve ana kapı.', 'The final stone and the main gate.']
];

const RE_ROUTE = [
  ['Projektör odası', 'Projector room', 'Oyun burada başlıyor. Perdede çıkışla ilgili, henüz anlamlandıramadığınız bir ipucu dönüyor.', 'You wake up here. A clue about the exit plays on the screen, but it means nothing yet.', 'galeri-oda.webp', 'galeri-kapi'],
  ['Lavabo', 'Washroom', 'Musluğun yanında bir anahtar var. Alınca ekranın köşesine yerleşiyor.', 'There is a key by the tap. Once taken it sits in the corner of the screen.', 're-anahtar.jpg', 'galeri-esya'],
  ['Mağaza', 'Shop', 'Anahtar tezgâhtaki çekmeceyi açıyor, içinden mavi bir kart çıkıyor.', 'The key opens a drawer in the counter. Inside is a blue card.', 're-cekmece.jpg', 'galeri-cekmece'],
  ['Ana galeri', 'Main gallery', 'Kart kapıyı açıyor. Yaklaştıkça aydınlanan tabloların dördü birer rakam saklıyor.', 'The card opens the door. Paintings light up as you approach, and four of them hide digits.', 're-tablo.jpg', 'galeri-kapi'],
  ['Tuş takımı', 'Keypad', 'Rakamları doğru sıraya koyman gerekiyor. Yanlış şifrede kapı kapalı kalıyor.', 'Now the digits need the right order. The wrong code keeps the door shut.', 're-tus.jpg', 'galeri-tus'],
  ['Heykeller ve ofis', 'Sculptures and office', 'Ofisin sırası heykel odasında. Çıkış ise ilk odadaki ipucunu semboller perdesiyle birleştirince açılıyor.', 'The sculpture room holds the order for the office. The exit opens when the first clue meets the symbol chart.', 're-sembol.jpg', 'galeri-kilit']
];

const SKILLS = [
  [['Bölüm tasarımı', 'Level design'], ['Işık, ses ve engelle yön gösteren haritalar', 'Maps that guide with light, sound and obstacles'], ['restrain', 'tavlaportal', 'elements']],
  [['Unity ve C#', 'Unity and C#'], ['Hareket, dövüş, yapay zekâlı düşman, arayüz', 'Movement, combat, enemy behaviour, interface'], ['synthetic', 'elements', 'galactic']],
  [['Hikâye ve GDD', 'Story and design documents'], ['Karakter, dünya ve bölüm planını tek belgede toplama', 'Character, world and level plan in one document'], ['synthetic', 'elements']],
  [['Kullanıcı araştırması', 'User research'], ['Anket, pilot test, oyuncu gözlemi', 'Surveys, pilot studies, playtests'], ['sozumsoz', 'timerift', 'makale']],
  [['Makine öğrenmesi', 'Machine learning'], ['LightGBM, CNN, model doğrulama', 'LightGBM, CNN, model validation'], ['sozumsoz', 'akbank', 'softito']],
  [['Yapay zekâ destekli arama', 'AI-assisted search'], ['Niyet tanıma, web ve veri tabanı araması, API', 'Intent recognition, web and database search, APIs'], ['ito']],
  [['Arayüz tasarımı', 'Interface design'], ['Figma prototipi, HUD, erişilebilirlik', 'Figma prototypes, HUD, accessibility'], ['timerift', 'sozumsoz']],
  [['Ses ve dublaj', 'Sound and dubbing'], ['Kayıt, kurgu, karakter seslendirme', 'Recording, editing, character voices'], ['kiyamet-z', 'barbershop-2', 'restrain']]
];

const WAVE = [0.0,0.01,0.01,0.89,1.0,0.58,0.09,0.06,0.34,0.32,0.87,0.59,0.3,0.2,0.09,0.75,0.9,0.6,0.33,0.12,0.26,0.34,0.6,0.55,0.51,0.2,0.03,0.57,0.45,0.29,0.39,0.38,0.07,0.19,0.17,0.19,0.17,0.03,0.01,0.05,0.92,0.48,0.85,0.32,0.68,0.85,0.67,0.43,0.07,0.02,0.51,0.21,0.38,0.54,0.56,0.06,0.02,0.02,0.3,0.31,0.36,0.48,0.48,0.29,0.49,0.27,0.43,0.3,0.21,0.05,0.02,0.0,0.0,0.29,0.41,0.47,0.6,0.41,0.19,0.1,0.14,0.13,0.15,0.5,0.42,0.3,0.09,0.01,0.01,0.28,0.61,0.61,0.14,0.03,0.01,0.01];


// "Kaç dakikan var?" özetleri
const BRIEF = { 1: ['tavlaportal', 'sozumsoz', 'makale', 'kiyamet-z'], 3: ['tavlaportal', 'synthetic', 'elements', 'sozumsoz', 'makale', 'kiyamet-z'] };

// Hammer kayıtlarından çizilen planlar: dosya, tarih, blok, taret, açıklama
const HARITA = [
  ['001', '28 Mart 2024', '28 March 2024', 6, 0, 'Altı blok: dört duvar, bir zemin, bir tavan.', 'Six blocks: four walls, a floor and a ceiling.'],
  ['002', '29 Mart', '29 March', 7, 0, 'Ertesi gün odaya ilk küp giriyor.', 'A day later the first cube arrives.'],
  ['55', '10 Mayıs', '10 May', 1819, 10, 'Altı hafta sonra tek oda bir test merkezine dönüşmüş. Işık köprüsü, lazer ve ilk on taret yerinde.', 'Six weeks on, the single room has become a test facility with a light bridge, a laser and the first ten turrets.'],
  ['55555', '23 Mayıs', '23 May', 1542, 12, 'Harita sadeleşiyor, taret sayısı artıyor.', 'The map gets leaner while the turrets multiply.'],
  ['52', '24 Mayıs', '24 May', 1625, 12, 'Gözlem odaları ve geçişler yeniden kuruluyor.', 'Side rooms and passages are rebuilt.'],
  ['fin', '6 Haziran', '6 June', 1839, 13, 'Teslim ettiğimiz harita. Sol alt odada üç taret artık yan yana.', 'The map we handed in. Three turrets now sit together in the lower left room.']
];

// Projelerim ve Tezler: önce sonuç
Object.assign(EXTRA, {
  sozumsoz: { screensFirst: true, stats: [
    ['%65', '65%', 'Pilotun ikinci yarısında tutulan sözler. İlk yarıda bu oran %44’tü. 23 kişi, 224 oturum, kontrol grubu yok.', 'Promises kept in the second half of the pilot, up from 44% in the first. 23 people, 224 sessions, no control group.'],
    ['18 / 23', '18 / 23', 'Pilot boyunca söz tutma oranı artan katılımcı.', 'Participants whose rate went up during the pilot.'],
    ['3.', '3rd', 'Samsung Innovation Campus ve UNDP programında hackathon ve capstone derecesi.', 'Place in both the hackathon and the capstone of the Samsung Innovation Campus and UNDP programme.']] },
  ito: { steps: [
    ['Soru', 'Question', 'Kullanıcı düz bir cümle yazıyor. Örneğin “Avrupa’daki Tekstil Fuarları”.', 'The user types a plain sentence, for example “Textile fairs in Europe”.'],
    ['Niyet', 'Intent', 'Asistan sorunun fuar mı, sektör mü, ülke mi olduğunu anlıyor.', 'The assistant works out whether it is about a fair, a sector or a country.'],
    ['Arama', 'Search', 'Web’de Tavily ile, kurumun fuar kayıtlarında veri tabanıyla arıyor.', 'It searches the web through Tavily and the fair records in the database.'],
    ['Filtre', 'Filter', 'İlgisiz kayıtlar eleniyor.', 'Unrelated records are removed.'],
    ['Yanıt', 'Answer', 'Özet, fuar kartları ve PDF çıktısı.', 'A summary, fair cards and a PDF export.']] },
  egitim: { noCover: true, me: ['Öğretmen, veli ve öğrenci aynı araca bakıp farklı şeyler görüyor. Okulların araçtan önce bu farkı kapatacak bir hazırlığa ihtiyacı var.', 'Teachers, parents and students look at the same tool and see different things. Before the tool, schools need preparation that closes this gap.'], stats: [
    ['%25', '25%', 'Yapay zekânın yarardan çok zarar getireceğini düşünen öğretmenler. Tersini düşünenler %6. Pew Research Center.', 'Teachers who expect more harm than benefit. Only 6% expect the opposite. Pew Research Center.'],
    ['%34', '34%', 'Çocuğunun yapay zekâyla ilişkisinden endişelenen veliler. Heyecan duyanlar %16. Internet Matters.', 'Parents worried about AI in their children’s lives. 16% are excited. Internet Matters.'],
    ['%35', '35%', 'Üretken yapay zekânın sık sık yanlış bilgi uydurduğunu bilmeyen öğrenci kullanıcılar. HEPI.', 'Student users unaware that generative AI often invents information. HEPI.']] }
});

/* ---------- Oyun metinleri, üçüncü sürüm ---------- */
const TEXT = {
  tavlaportal: {
    head: ['Portal 2’ye Türkiye’den bir test odası ekledik: nazar boncuklu küpler, ebru desenli lazer küpleri ve tavla oynarken atışan taretler.', 'We added a Turkish test chamber to Portal 2, with evil eye cubes, marbled laser cubes and turrets that bicker over backgammon.'],
    story: ['Aperture Science, memleketini özleyen yabancı çalışanları için bir kültür programı başlatır. Denekleri farklı ülkelerden esinlenen odalara sokar ve nasıl davrandıklarını izler. Sıra Türkiye odasındadır. Oyun siyah beyaz bir İstanbul manzarasıyla açılır, ilerideki platformda iki taret tavla başında tartışmaktadır.', 'Aperture Science starts a cultural programme for foreign employees who miss home. It sends test subjects into rooms inspired by different countries and watches how they behave. Now it is Türkiye’s turn. The game opens on a black-and-white view of Istanbul, and on a platform ahead two turrets are arguing over backgammon.'],
    me: ['Haritayı Valve’ın editörü Hammer’da ben kurdum, seslerin yaklaşık %80’ini kendim seslendirdim ve oyuncu geri bildirimleriyle haritayı defalarca revize ettim.', 'I built the map in Valve’s Hammer editor, voiced about 80% of the audio myself and revised the map repeatedly with player feedback.'],
    did: [
      ['Harita ve bulmaca tasarımı', 'Map and puzzle design', 'Oyuncunun rotasını, göreceği ilk ipuçlarını ve küp, ışık köprüsü, lazer bulmacalarının sırasını planladım. Haritayı Hammer’da sıfırdan kurdum.', 'I planned the player’s route, the first clues and the order of the cube, light bridge and laser puzzles, then built the map from scratch in Hammer.'],
      ['Seslendirme ve ses üretimi', 'Voice acting and audio production', 'İçeriklerin yaklaşık %80’ini kendim seslendirdim. Diğer karakterlerin ses kayıtlarını aldım, bütün sesleri Audacity’de düzenleyip işledim ve oyuna yerleştirdim.', 'I voiced about 80% of the content myself. I recorded the other characters, edited and processed everything in Audacity and placed it in the game.'],
      ['Pilot süreç ve revizyon', 'Pilot testing and revision', 'Geliştirme sürecinde modu farklı yaşlardan öğrencilere, öğretmenlere ve tasarımcılara oynattım. Nerede durduklarını, hangi ipucunu kaçırdıklarını izledim ve geri dönüşlere göre haritayı revize ettim.', 'During development I had students, teachers and designers of different ages play the mod. I watched where they stopped and which clues they missed, then revised the map with their feedback.']
    ],
    dec: [
      ['Bulmacayı yazıyla değil, haritayla öğretmek', 'Teaching with the map, not with text', 'Oyuncu bir şeyi önce tek başına görüyor, sonra başka bir parçayla birlikte kullanıyor. İlk odada küp ve düğme, ardından ışık köprüsü, en sonda köprü ile lazer birlikte geliyor. İleride kullanılacak platformu baştan göstermek de oyuncuya bir hedef veriyor.', 'Players meet each element alone before they combine it with another: first the cube and button, then the light bridge, finally the bridge and laser together. Showing a platform early, before it can be reached, gives players a goal.'],
      ['Türk motifleri süs değil, bulmacanın parçası', 'Turkish motifs are part of the puzzle', 'Nazar boncuklu küp kapıyı açan düğmeye, ebru desenli küp ise lazeri yönlendirmeye ait. Oyuncu hangi küpün ne işe yaradığını desenine bakarak ayırt ediyor. Tasarıma başlamadan önce ekipçe ebru ve çini örneklerini inceledik.', 'The evil eye cube belongs to the door button and the marbled cube redirects the laser, so players can tell them apart by pattern. Before designing we studied examples of marbling and tilework as a team.'],
      ['Taretlere kişilik vermek', 'Giving the turrets a personality', 'Portal 2’de taretler düşmandır, biz onları mahalleden iki tanıdığa çevirdik. Biri zara itiraz ediyor, diğeri sensöründen yakınıyor. Hedef arama, oyuncuyu görme, devrilme, havaya kaldırılma ve lazer isabeti için ayrı replikler var.', 'In Portal 2 turrets are enemies. We turned them into two neighbours, one disputing the dice and the other complaining about its sensor. Searching, spotting the player, falling over, being picked up and being hit by a laser all have their own lines.']
    ]
  },
  synthetic: {
    head: ['Yangında kaybettiği kız kardeşini robot olarak geri getirdi. Robot bir insanı öldürünce, onu durdurmak da Nyra’ya kaldı.', 'She lost her sister in a fire and brought her back as a robot. When the robot killed a human, stopping it fell to Nyra.'],
    story: ['Nyra’nın hatası yüzünden evde yangın çıkar ve küçük kardeşi Lyria ölür. Suçluluk duygusuyla evden kaçan Nyra yıllar sonra robot mühendisi olur ve kardeşinin birebir aynısı bir robot yapar: LY-R1A. Uzun süre birlikte yaşarlar. Sonra LY-R1A emirleri reddetmeye başlar, bir insanı öldürür, kaçar ve kendine bir robot ordusu kurar. Nyra, silaha dönüşen protez koluyla kendi yarattığı kardeşinin peşine düşer.', 'Because of Nyra’s mistake a fire breaks out at home and her little sister Lyria dies. Nyra runs away in guilt, becomes a robotics engineer and builds an exact copy of her sister: LY-R1A. They live together for years. Then LY-R1A starts refusing orders, kills a human, escapes and builds an army of robots. With a prosthetic arm that turns into a weapon, Nyra sets out after the sister she made.'],
    spoil: ['LY-R1A ile dövüşürken ağır hasar alan Nyra, kendisinin de bir robot olduğunu öğreniyor. Çocuk sahibi olamayan ailesi iki robot kız kardeş yapmış: Nyra ve Lyria. Nyra dışarıdan bakınca insandan ayırt edilemediği için bunu hiç fark etmemiş. Oyun boyunca yaşadığımız yas, suçluluk ve özlem aslında bir robotun duygularıymış.', 'Badly damaged in the fight with LY-R1A, Nyra learns that she is a robot too. Her parents could not have children, so they built two robot sisters: Nyra and Lyria. She looks exactly like a human, which is why she never noticed. The grief, guilt and longing we felt all along were a robot’s.'],
    me: ['Başrolde ampute bir kadın mühendis olsun istedik, çünkü araştırınca oyunlarda böyle bir karaktere neredeyse hiç rastlamadık.', 'We wanted a woman engineer with an amputated arm in the lead, because our research found almost no one like her in games.'],
    dec: [
      ['Protez kol neden oyunun merkezinde?', 'Why is the prosthetic arm at the centre?', 'Nyra’nın kolu bir eksiği kapatmak için değil, oyunun bütün dövüş sistemini taşımak için var. Yenilen her büyük düşman kola yeni bir silah kazandırıyor. Yumruk ve kılıç yakından, menzilli silah uzaktan vuruyor, yani oyuncu kolu değiştirdiğinde dövüş biçimini de değiştiriyor.', 'The arm is not there to make up for something missing. It carries the whole combat system. Every boss you beat adds a weapon to it. Fist and blade work up close, the ranged weapon from afar, so changing the arm changes the way you fight.'],
      ['Bölüm sonu dövüşünde yerçekimi neden ters dönüyor?', 'Why does gravity flip in boss fights?', 'Oyuncu bölüm boyunca zemini ve platformları ezberliyor. Bölüm sonu dövüşünde kamera dönüyor, yerçekimi tersine çevriliyor ve öğrendiği harita bir anda yabancılaşıyor. Dövüş bitince her şey eski haline geliyor. Aynı bölümü yeni bir harita yapmadan ikinci kez zorlaştırmanın yolu buydu.', 'Players memorise the ground and platforms during the level. In the boss fight the camera turns, gravity flips and the map they know becomes strange. When the fight ends everything returns. It let us challenge players again in the same level without building a new map.'],
      ['Zorluk ve ritim', 'Difficulty and pacing', 'Bütün düşmanlar yenilmeden bölüm sonu kapısı açılmıyor. Kapıdan sonra kısa bir sahne başlıyor ve müzik hızlanıyor. Kontrol noktaları ve can toplama sayesinde kaybeden oyuncu bölümün başına dönmüyor.', 'The boss gate stays shut until every enemy is defeated. A short cinematic follows and the music speeds up. Checkpoints and health pickups mean that losing does not send you back to the start.'],
      ['Büyük düşmanlar farklı silahları denemeye zorluyor', 'Bosses push you to switch weapons', 'Büyük düşmanlar sersemletiyor, zırh kuşanıyor, canını yeniliyor ve bomba atıyor. Zırh kırılmadan canları azalmıyor. Tek bir silahla ilerlemek zorlaştığı için oyuncu kolunu değiştirmek zorunda kalıyor.', 'Bosses can stun, wear armour, regenerate and drop bombs, and their health does not fall until the armour breaks. Sticking to one weapon gets harder, so players have to switch.']
    ]
  },
  elements: {
    head: ['Üç savaşçı tek bir bedeni paylaşıyor. Form değiştirdiğinizde yeteneğiniz, hızınız ve gördüğünüz dünya da değişiyor.', 'Three warriors share one body. When you change form, your abilities, your speed and the world you see change too.'],
    story: ['Bir su savaşçısı selde çocukları kurtarırken, bir orman koruyucusu köyünü yangından çıkarırken, bir gölge savaşçısı da yaratıkları tek başına durdururken ölür. Doğa Ana üçüne ikinci bir şans verir ama bir şartla: aynı bedeni paylaşacaklar ve bedeni aynı anda yalnızca biri yönetecek. Hayata dönmek için kontrolü birbirlerine bırakmayı öğrenmeleri gerekir.', 'A water warrior dies saving children from a flood, a forest guardian dies pulling a village out of a fire and a shadow warrior dies holding back monsters alone. Mother Nature offers all three a second chance on one condition: they share a single body, and only one can control it at a time. To live again, they must learn to let go of control.'],
    spoil: ['Son sınavda Doğa Ana üç ruha tek bir soru soruyor: “Ayrı ayrı mı yaşamak istersiniz, yoksa birlikte mi var olmak?” Sınavın amacı en güçlüyü bulmak değil, birlikte doğru kararı verebilenleri seçmekmiş.', 'In the final trial Mother Nature asks the three souls one question: do you want to live apart, or exist together? The trial was never about finding the strongest, but those who can decide together.'],
    dec: [
      ['Her formun tek başına çözdüğü bir sorun var', 'Each form solves a problem no other can', 'Karşınıza bir göl çıkarsa Su formuna geçmeniz gerekiyor, çünkü yalnızca o yüzebiliyor. Yolu ağır bir taş kapatıyorsa Doğa’ya geçiyorsunuz, onu itecek kadar güçlü olan tek form o. Düşman gelince de Karanlık’a geçiyorsunuz, çünkü ateş edebilen tek form o. Oyuncu bunları okuyarak değil, oynayarak öğreniyor.', 'When you reach a lake you change to Water, the only form that can swim. When a heavy stone blocks the way you change to Nature, the only one strong enough to push it. When enemies come you change to Dark, the only one that can shoot. Players learn this by playing rather than reading.'],
      ['Güçlü yanın bir de bedeli var', 'Every strength has a cost', 'Su en hızlı form. Uzağa atlıyor ama ateş edemiyor. Doğa en yavaş form. Zor zıplıyor ama altından büyüttüğü ağaçla yükselebiliyor. Karanlık orta hızda ilerliyor ama suya düşerse ölüyor. Hız ve zıplama gücünü 10 üzerinden belirledik: Su 10, Karanlık 5, Doğa 2.', 'Water is the fastest and jumps farthest but cannot push or shoot. Nature is slow and barely jumps, yet rides a tree like a lift. Dark sits between them but dies in water. On our design scale, speed and jump are 10 for Water, 5 for Dark and 2 for Nature.'],
      ['Form değişince neden bütün dünya değişiyor?', 'Why does the whole world change with the form?', 'Su’nun dünyası mavi, Doğa’nınki yeşil, Karanlık’ınki siyah beyaz. Oyuncu hangi formda olduğunu ekranın renginden hemen anlıyor. Yeni dünya karakterden dışarı doğru açıldığı için gözünü ondan ayırması da gerekmiyor.', 'Water lives in blue, Nature in green and Dark in black and white. Players know their form from the colour of the screen rather than an icon in the corner. The change spreads out from the character, so their eyes never have to leave it.']
    ]
  },
  restrain: {
    head: ['Kapanan bir sanat galerisinde kilitli kalıyorsunuz. Çıkışın şifresi, herkesin fiyatını bilip kimsenin dikkatle bakmadığı tablolarda.', 'You are locked inside a closed art gallery. The code to the exit is hidden in paintings everyone can price but no one has really looked at.'],
    story: ['Cave, resimlerinin anlaşılmasını isteyen bir ressamdı. Bir tablosu ünlenince insanlar yalnızca fiyatını konuşmaya başladı. O da aynı resmi anlamsızca kopyaladı, insanlar yine alkışladı. Siz de onun galerisinde uyanıyorsunuz. Kapılar kilitli ve dışarı çıkmak için tablolara gerçekten bakmanız gerekiyor.', 'Cave was a painter who wanted to be understood. When one painting became famous, people only talked about its price. He began making meaningless copies and they kept applauding. You wake up in his gallery. The doors are locked, and to leave you must truly look at the paintings.'],
    dec: [
      ['Çıkış neden tablolara bağlı?', 'Why does the exit depend on the paintings?', 'Hikâyenin derdi, insanların resme değil fiyatına bakması. Oyunun kuralını da buradan çıkardım: tablolara dikkatle bakmayan oyuncu ilerleyemiyor. Hikâyede anlatılan şeyi oyuncu kendisi yapmış oluyor.', 'The story is about people who look at the price instead of the painting. I took the rule of the game from there: if you do not look closely, you cannot move on. Players do what the story is about.'],
      ['İlk odadaki ipucu en sonda anlam kazanıyor', 'The first room makes sense at the end', 'Oyuncu projektör odasında anlayamadığı işaretler görüyor. Galerideki sembol tablosunu bulunca aynı işaretler bir sözcüğe dönüşüyor. Geri dönüp “bunu baştan beri görüyordum” demesini istedim.', 'In the projector room players see signs they cannot read. Once they find the symbol chart in the gallery, the same signs become a word. I wanted them to go back and think “this was in front of me all along”.'],
      ['Yönlendirmeyi ok işareti yerine ışık ve ses yapıyor', 'Light and sound guide instead of arrows', 'Önemli tablolar yaklaşınca aydınlanıyor ve kısa bir ses çıkarıyor. Çekmece, tuş ve kilit için ayrı sesler var, böylece oyuncu ne yaptığını duyarak da anlıyor. Hiç susmayan floresan uğultusu ise boş galeride gerilimi canlı tutuyor.', 'Important paintings light up and click as you approach. Drawers, keys and locks each have their own sound, so players can hear what they did. A fluorescent hum that never stops keeps the empty gallery tense.']
    ]
  },
  paw: {
    head: ['Ağlak Kedi’nin eti çalındı. İki kovboy kedi, İstanbul’un çatılarında Kasap Kedi’nin çetesinin peşine düşüyor.', 'Someone stole the crybaby cat’s meat. Two cowboy cats chase the butcher’s gang across the rooftops of Istanbul.'],
    dec: [
      ['Kovboy filmi neden İstanbul’da geçiyor?', 'Why is a western set in Istanbul?', 'Kovboy filmlerinin düello, kasaba ve haydut kalıplarını herkes tanıyor. Bunları apartman çatıları, dükkân tabelaları ve sokak kedileriyle birleştirince hem tanıdık hem komik bir dünya çıktı. Seslerde silahla miyavlama yan yana, müzikte de Anadolu rock esintisi var.', 'Everyone knows the duels, towns and bandits of westerns. Mixed with apartment roofs, shop signs and street cats they became both familiar and funny. Gunshots sit next to meows, and the music carries a hint of Anatolian rock.'],
      ['İki karakter, iki oyun tarzı', 'Two characters, two play styles', 'Kovboy Kedi yavaş ama ağır vuruyor, Kovboy Kız Kedi ise hızlı ve seri. Aynı bölüm, seçtiğiniz kediye göre farklı bir tempoda oynanıyor.', 'Cowboy Cat is slow but hits hard, Cowgirl Cat is quick and fires fast. The same level plays at a different tempo depending on your choice.'],
      ['Dokuz can', 'Nine lives', 'Eski atari salonu oyunlarındaki can sayısını “kediler dokuz canlıdır” sözüyle birleştirdik. Oyuncu kuralı okumadan anlıyor.', 'We joined the lives system of old arcade games with the saying that cats have nine lives. Players understand the rule without reading it.']
    ]
  },
  galactic: {
    head: ['Ailesi öldürülen mühendis Etta, zamanı geri alabilecek makinenin beş parçasını topluyor. Gemisi kaçarken bile ateş edebiliyor.', 'After her family is killed, the engineer Etta gathers five parts of a machine that can turn back time. Her ship can shoot even while fleeing.'],
    story: ['Yıl 3071. Etta keşif görevinden döndüğünde Darkorbit Alliance’ın ailesini öldürdüğünü öğrenir. Onları geri getirmenin tek yolu zamanı geri almaktır. Bunu yapabilen Chrono Nexus beş parçaya bölünmüş, her parçanın başına bir muhafız konmuştur. Etta, gemisi Bolvadin ile hepsinin peşine düşer.', 'The year is 3071. Etta returns from a mission to learn that the Darkorbit Alliance has killed her family. The only way to bring them back is to turn back time. The Chrono Nexus can do it, but it has been split into five parts, each with a guard. Etta goes after them all in her ship, Bolvadin.'],
    dec: [
      ['Hareket ve nişan neden birbirinden ayrı?', 'Why are movement and aim separate?', 'Klavye gemiyi, fare silahı yönetiyor. Oyuncu bir can kapsülüne kaçarken arkasındaki düşmana ateş edebiliyor. Böylece kaçmak pasif bir hareket olmaktan çıkıp saldırının parçasına dönüşüyor.', 'The keyboard steers the ship and the mouse aims. You can run for a health capsule while firing at the enemy behind you, so fleeing becomes part of the attack.'],
      ['Özel saldırıyı ne zaman kullanmalı?', 'When should you use the special attack?', 'Özel saldırı on saniyede doluyor. Küçük düşmanlara harcayan oyuncu büyük düşman geldiğinde savunmasız kalıyor. Basit bir sayaç, her bölüme küçük bir strateji kararı ekliyor.', 'The special attack takes ten seconds to charge. Spend it on small enemies and you face the boss without it. One simple timer adds a small strategic choice to every level.'],
      ['Zorluk nasıl artıyor?', 'How does it get harder?', 'Muhafızların canı bölümden bölüme artıyor. Araya meteorlar, sizi takip eden gemiler ve dördüncü bölümde aynı anda iki muhafız giriyor. Bölümü bitirmek için yalnızca muhafızı yenmek yetmiyor, yeterli puanı da toplamak gerekiyor.', 'Guards gain health from level to level. Meteors, ships that chase you and, in level four, two guards at once join in. Beating the guard is not enough: you also need enough score.']
    ]
  },
  '2doyun': {
    head: ['On bölümlük bir platform oyunu. Testerelerin arasından geçip meyveleri topluyor ve kupaya ulaşmaya çalışıyorsunuz.', 'A ten-level platformer. Slip past the saws, collect the fruit and reach the cup.'],
    dec: [
      ['Oyunun tek sorusu: şimdi mi zıplasam?', 'One question: should I jump now?', 'Hareketli platformlar ve testereler sürekli yer değiştiriyor. Erken zıplayan testereye, biraz bekleyen güvenli zemine iniyor. On bölümde yeni kurallar eklemek yerine aynı zamanlama kararını farklı yerleşimlerle zorlaştırdım.', 'Platforms and saws keep moving. Jump early and you hit the saw, wait a moment and you land safely. Instead of adding rules, I made the same timing decision harder with new layouts across ten levels.'],
      ['Düşmanın üstüne inmek ile ona çarpmak aynı şey değil', 'Landing on an enemy is not the same as hitting it', 'Karakter düşmana yandan çarparsa can kaybediyor, üstüne inerse düşmanı yeniyor. Bunun için temasın yönünü ayrı ayrı algılayan bir kontrol yazdım.', 'Touch an enemy from the side and you lose health, land on top and you defeat it. I wrote a check that detects the direction of contact.']
    ]
  },
  timerift: {
    head: ['İki oyuncu aynı odada ama farklı zamanlarda. Biri geçmişi, diğeri bugünü görüyor. Bulmacayı ancak birbirlerine anlatarak çözebiliyorlar.', 'Two players are in the same room at different times. One sees the past, the other the present, and they can only solve the puzzle by talking.'],
    dec: [
      ['Arayüzü çizmeden önce oyunculara sordum', 'I asked players before drawing the interface', 'Zaman geçişinin hazır olduğunu nasıl görmek istediklerini sordum. İki ayrı ankette de en çok oyu sayısal sayaç aldı. Zaman bilgisini bu yüzden ekranın üstüne, her an görünecek yere koydum.', 'I asked how they wanted to see that a time shift is ready. In two separate surveys a numeric timer came first, so I placed time information at the top of the screen where it is always visible.'],
      ['Konuşmak oyunun bir parçası', 'Talking is part of the game', 'Bir oyuncunun gördüğü ipucu diğerinde yok. Bu yüzden sesli ve yazılı sohbeti menüye saklamadım, oyun ekranında ayrı alanlar verdim.', 'A clue one player sees does not exist for the other. That is why voice and text chat have their own place on the game screen instead of hiding in a menu.'],
      ['Erişilebilirlik baştan düşünüldü', 'Accessibility from the start', 'Altyazı, renk körlüğü ve görsel ipucu ayarlarını prototipin ilk sürümüne ayrı bir ekran olarak ekledim.', 'Subtitles, colour blindness and visual cue settings have their own screen in the very first prototype.']
    ]
  },
  escape: {
    head: ['Binada bir bomba var ve on dakikanız kaldı. Dört oda, bir düşman ve cevabı ilk odada saklı bir bilmece.', 'There is a bomb in the building and you have ten minutes. Four rooms, one enemy and a riddle whose answer hides in the first room.'],
    dec: [
      ['Dikkatli oyuncu fazladan bir cevap kazanıyor', 'Careful players earn an extra answer', 'İlk odadaki kostümü inceleyen oyuncuya, son bilmecede başkalarının görmediği beşinci bir cevap açılıyor. Oyun oyuncunun neye baktığını hatırlıyor.', 'If you examine the costume in the first room, the final riddle shows a fifth answer that others never see. The game remembers what you looked at.'],
      ['Grafik olmadan gerilim kurmak', 'Building tension without graphics', 'Elimde yalnızca yazı vardı. Gerilimi, sürekli azalan on dakikalık sayaç ve oda sırasını oyuncuya bırakan lobi sağlıyor.', 'All I had was text. The tension comes from a ten-minute countdown and a lobby that lets players choose the order of rooms.'],
      ['İlerleme kaydediliyor', 'Progress is saved', 'Can, eşyalar, açılan kapılar ve bulunan ipuçları dosyaya yazılıyor. Oyuncu kapatıp geri döndüğünde kaldığı yerden devam ediyor.', 'Health, items, opened doors and found clues are written to a file, so players can quit and pick up where they left off.']
    ]
  }
};
for (const id in TEXT) { const x = EXTRA[id] ||= {}; for (const k of ['me', 'did']) if (TEXT[id][k]) x[k] = TEXT[id][k]; x.dec = TEXT[id].dec; x.spoil = TEXT[id].spoil;
  ['tr', 'en'].forEach((l, i) => { const p = DATA[l].games.find(q => q.id === id); if (TEXT[id].head) p.headline = TEXT[id].head[i]; if (TEXT[id].story) p.story = TEXT[id].story[i]; }); }
EXTRA.synthetic.mech[0].splice(1, 2, 'Bölüm sonu dövüşünde yerçekimi ters dönüyor', 'Gravity flips in the boss fight');

/* İndirilebilir belgeler: tür, dosya */
const BELGE = {
  tavlaportal: [['sunum1', 'docs/portal-midterm.pdf']],
  synthetic: [['gdd', 'docs/synthetic-high-concept.pdf']],
  elements: [['gdd', 'docs/elements-high-concept.pdf'], ['bolum', 'docs/elements-level.pdf']],
  restrain: [['sunum1', 'docs/restrain-original.pdf'], ['sunum2', 'docs/restrain-alternate.pdf']],
  paw: [['gdd', 'docs/pawwest-gdd.pdf']]
};
const BELGE_AD = { gdd: ['GDD indir', 'Download GDD'], bolum: ['Bölüm tasarımını indir', 'Download level design'], sunum1: ['Sunum 1 indir', 'Download presentation 1'], sunum2: ['Sunum 2 indir', 'Download presentation 2'] };

/* Synthetic: teslim edilen üç bölüm ve belgedeki dört bölgelik plan */
const SYN_PLAY = [
  ['sy-bolum1.webp', 'Yoksul mahalle', 'The poor quarter', 'Gün batımında çatıların üstünde geçen ilk bölüm. Nyra’nın tek silahı yumruğu.', 'The first level, above the rooftops at sunset. Nyra’s only weapon is her fist.'],
  ['sy-bolum2.webp', 'Zengin semt', 'Skyline District', 'Kızıl ayın altında gökdelenler, neon tabelalar ve ışıl ışıl vitrinler. Kola ikinci silah takılıyor.', 'High-rises, neon signs and bright shop windows under a red moon. The arm gains its second weapon.'],
  ['sy-bolum3.webp', 'Laboratuvar', 'The laboratory', 'Beyaz ışıklı, steril bir oda. Son düşman burada bekliyor.', 'A sterile room in white light. The last boss waits here.']
];
const SYN_PLAN = [
  ['Yoksul mahalle', 'The Slums', 'Hayatta kalma mücadelesi. Paslı metal ve karanlık sokaklar arasında hurda toplayan dev robot Scraplord bekliyor.', 'The struggle to survive. Among rusted metal and dark streets waits Scraplord, a giant scrap-collecting robot.'],
  ['Sanayi bölgesi', 'Industrial Zone', 'Emeğin sömürülmesi. Fabrikalar, dev motorlar ve işçi robotlar. Kola kılıç takılıyor.', 'The exploitation of labour. Factories, giant engines and worker robots. The arm gains a blade.'],
  ['Zengin semt', 'Skyline District', 'Lüksün körlüğü. Gökdelenler ve hologram reklamlar arasında menzilli silah açılıyor.', 'The blindness of luxury. A ranged weapon unlocks among skyscrapers and hologram adverts.'],
  ['Merkez laboratuvar', 'The Core', 'İnsanın tanrı olma isteği. Şehrin altında, Nyra’nın yarattığı LY-R1A ile son yüzleşme.', 'The wish to play god. Beneath the city Nyra faces LY-R1A, the robot she created.']
];
