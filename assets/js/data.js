/* =========================================================
   Ürün kataloğu, kategoriler ve sertifikalar.
   Ürün bilgileri üreticinin yayımladığı katalogdan (greenleaf-global.com)
   derlenmiştir; görseller de aynı katalogdan alınmış olup
   assets/products/ klasöründe <ürün-id>.webp adıyla durur.
   Stok durumu bu dosyada DEĞİL, data/stock.json içindedir (admin paneli).
   ========================================================= */
(function () {
  var IMG = 'assets/products/';
  var SRC = 'https://greenleaf-global.com/shop/';

  window.GL_CATEGORIES = [
    { id: 'cilt',    name: 'Cilt Bakımı',     desc: 'Serum, krem, tonik, maske ve temizleyiciler', cover: 'greenleaf-cift-serum' },
    { id: 'makyaj',  name: 'Makyaj',          desc: 'Fondöten, cushion, ruj, far ve kaş kalemi', cover: 'moon-flore-kordisepsli-kadife-bb-cushion' },
    { id: 'sac',     name: 'Saç Bakımı',      desc: 'Şampuan, saç kremi, maske ve saç yağı', cover: 'greenleaf-aromatik-sampuan' },
    { id: 'agiz',    name: 'Ağız Bakımı',     desc: 'Diş macunu, diş fırçası ve diş ipi', cover: 'carich-probiyotik-dis-macunu' },
    { id: 'kisisel', name: 'Kişisel Bakım',   desc: 'Duş jeli, sabun, el ve vücut kremi', cover: 'greenleaf-kiraz-cicegi-besleyici-bakim-dus-jeli' },
    { id: 'kadin',   name: 'Kadın Hijyeni',   desc: 'Hijyenik ped ve intim bakım', cover: 'ilife-qinqingmian-gunluk-ped' },
    { id: 'cocuk',   name: 'Anne & Bebek',    desc: 'Bebek bezi, çocuk bakımı ve ıslak mendil', cover: 'yibeile-cocuk-sampuan-dus-jeli' },
    { id: 'kagit',   name: 'Mendil & Kâğıt',  desc: 'Bambu peçete, ıslak mendil, rulo kâğıt', cover: 'carich-agartilmamis-bambu-lifli-pecete' },
    { id: 'parfum',  name: 'Parfüm & Koku',   desc: 'Parfüm, katı parfüm, oda ve araç kokusu', cover: 'altin-ruzgar-ve-yesim-ciyi-eau-de-parfum' },
    { id: 'ev',      name: 'Ev Bakımı',       desc: 'Çamaşır, bulaşık, yüzey temizliği ve haşere', cover: 'ilife-enzimli-beyazlatici-camasir-jeli' },
    { id: 'saglik',  name: 'Sağlıklı Yaşam',  desc: 'Fonksiyonel içecek, çay ve bitkisel bantlar', cover: 'nilrich-kolajen-icecek' },
    { id: 'tekstil', name: 'Ev Tekstili',     desc: 'Nevresim ve çorap', cover: 'maiweis-nevresim-takimi' }
  ];

  window.GL_PRODUCTS = [
    /* ---------------- CİLT BAKIMI ---------------- */
    {
      id: 'sealuxe-kolajen-serum', brand: 'SEALUXE', cat: 'cilt', featured: true,
      name: 'SEALUXE Kolajen Serum', size: '190 ml',
      img: IMG + 'sealuxe-kolajen-serum.webp',
      desc: 'Derinlemesine nem ve yenilenme için hafif dokulu, hızla emilen yoğun bakım serumu. Hidrolize kolajen ve heksapeptit-2 cildin elastikiyetini ve dolgunluğunu destekler; niasinamid cilt tonunu eşitlemeye yardımcı olur; sodyum hyaluronat farklı katmanlarda uzun süreli nem sağlar. Baykal kafatası otu ve perilla özleri antioksidan ve yatıştırıcı etki katar.',
      features: ['Derin ve uzun süreli nemlendirme', 'Elastikiyet ve dolgunluğu destekler', 'Cilt tonunu ve dokusunu eşitler', 'Kuruluk ve nem kaybını azaltır', 'Sağlıklı, ışıltılı görünüm'],
      ingredients: 'Hidrolize kolajen, heksapeptit-2, niasinamid, sodyum hyaluronat, gliserin, ksilitol, biyosakkarit gum-2, Scutellaria baicalensis kök özü, perilla yaprağı özü, Japon biberi meyve özü, biotin.',
      usage: 'Sabah ve akşam, temizlenmiş cilde; yüz ve boyna hafifçe vurarak emilene kadar uygulayın. Ardından nemlendirici krem kullanın.',
      storage: 'Serin ve kuru yerde, doğrudan güneş ışığından uzak saklayın. Raf ömrü: 3 yıl.',
      source: SRC + 'point_products/staraya-produkciya/sealuxe-kollagenovaya-syivorotka-190ml/'
    },
    {
      id: 'sealuxe-bose-krem', brand: 'SEALUXE', cat: 'cilt', featured: true,
      name: 'SEALUXE Bose Kırışıklık Karşıtı Krem', size: '50 g',
      img: IMG + 'sealuxe-bose-krem.webp',
      desc: 'Cildi daha pürüzsüz ve sıkı göstermeye, mimik ve yaş çizgilerinin görünümünü azaltmaya yönelik yaşlanma karşıtı bakım kremi. Formülünde asetil heksapeptit-8, niasinamid, hyaluronik asit, çözünür kolajen ve Boswellox bulunur. Hafif kremsi dokusu yapışkanlık bırakmadan emilir.',
      features: ['Mimik ve yaş çizgilerinin görünümünü azaltır', 'Elastikiyeti artırmaya yardımcı olur', 'Yoğun nemlendirme', 'Doğal cilt bariyerini destekler', 'Sabah ve akşam kullanım için'],
      ingredients: 'Niasinamid, Boswellox (hidroksipropil tetrahidropirantriol), asetil heksapeptit-8, sodyum hyaluronat, çözünür kolajen, asetil glukozamin, bisabolol, kafein, fosfatidilkolin, fitosteroller, şeftali ağacı reçinesi özü, Chondrus crispus (İrlanda yosunu) özü.',
      usage: 'Temizleme ve tonik sonrası yüz ve boyna az miktarda uygulayın, emilene kadar hafifçe masaj yapın. Sabah ve akşam kullanın.',
      storage: 'Kuru ve serin yerde, doğrudan güneş ışığından ve yüksek sıcaklıktan uzak saklayın.',
      note: 'Asetil heksapeptit-8 "botoks benzeri peptit" olarak da bilinir; botoks değildir.',
      source: SRC + 'point_products/care_cosmetics/sinos-bose-krem-protiv-morshin-50g_n/'
    },
    {
      id: 'sealuxe-amino-temizleme-sutu', brand: 'SEALUXE', cat: 'cilt',
      name: 'SEALUXE Amino Asitli Yüz Temizleme Sütü', size: '285 ml',
      img: IMG + 'sealuxe-amino-temizleme-sutu.webp',
      desc: 'Nazik yüz temizleyici. Glikolik asit ölü hücreleri uzaklaştırarak bakım ürünlerinin daha iyi emilmesine yardımcı olur; amino asitler cildin elastikiyetini ve yapısını destekler, çevresel etkilere karşı korur; hidrolize polisakkaritler koruyucu bir film oluşturarak nem kazandırır. Gözenekleri kurutmadan ve tahriş etmeden temizler.',
      features: ['Günlük kullanım için', 'Kurutmadan gözenek temizliği', 'Hassas ciltler dahil tüm cilt tipleri'],
      ingredients: 'Glikolik asit, amino asitler, hidrolize polisakkaritler.',
      source: SRC + 'point_products/care_cosmetics/sealuxe-285-ml-ochishayushee-molochko-dlya-lica-s-aminokislotami_n/'
    },
    {
      id: 'sealuxe-makyaj-temizleme-yagi', brand: 'SEALUXE', cat: 'cilt',
      name: 'SEALUXE Kamelya Yağlı Makyaj Temizleme Yağı', size: '100 ml',
      img: IMG + 'sealuxe-makyaj-temizleme-yagi.webp',
      desc: 'Güneş kremi dahil makyajı ve günlük kirleri yağlı his bırakmadan çözen ipeksi temizleme yağı. Bitkisel yağlar, skualan ve E vitamini nem dengesini korumaya, cildi yumuşatmaya ve cilt bariyerini desteklemeye yardımcı olur.',
      features: ['Makyajı ve güneş kremini çözer', 'Yağlı film bırakmaz', 'Tüm cilt tipleri, günlük kullanım'],
      ingredients: 'Japon kamelya tohumu yağı, ayçiçeği tohumu yağı, jojoba yağı, deniz iğdesi yağı, skualan, bisabolol, tokoferol (E vitamini).',
      usage: 'Kuru yüze uygulayıp makyajı çözmek için masaj yapın. Az miktarda su ekleyerek hafif bir emülsiyon oluşana kadar masaja devam edin ve ılık suyla durulayın. İsterseniz köpük veya jel temizleyiciyle tamamlayın.',
      storage: 'Oda sıcaklığında, güneş ışığından ve yüksek sıcaklıktan uzak saklayın. Raf ömrü: 3 yıl.',
      source: SRC + 'point_products/staraya-produkciya/sealuxe-ochishayushee-sredstvo-dlya-snyatiya-makiyaja-s-maslom-semyan-kamelii-100-ml/'
    },
    {
      id: 'sealuxe-niasinamid-tonik', brand: 'SEALUXE', cat: 'cilt',
      name: 'SEALUXE Niasinamid & Soğan Özlü Yatıştırıcı Tonik', size: '120 ml',
      img: IMG + 'sealuxe-niasinamid-tonik.webp',
      desc: 'Temizlik sonrası cildi hazırlayan ve dengesini geri kazandıran temel bakım adımı. Su bazlı hafif dokusu hızla emilir; niasinamid ve 4D hyaluronik asit kompleksi cildi farklı katmanlarda nemlendirir, kuruluk ve gerginlik hissini azaltır.',
      features: ['Çok katmanlı nem', 'Kuruluk ve gerginliği azaltır', 'Daha yumuşak ve pürüzsüz cilt', 'Günlük kullanım'],
      ingredients: 'Su, bütilen glikol, niasinamid, 4D hyaluronik asit kompleksi, bitki özleri (zerdeçal, melisa, nane, civanperçemi), amino asitler, enzimler.',
      usage: 'Temizlikten sonra sabah ve akşam, elle veya pamukla az miktarda uygulayın.',
      storage: 'Oda sıcaklığında, güneş ışığından uzak saklayın. Raf ömrü: 3 yıl.',
      source: SRC + 'point_products/staraya-produkciya/sealuxe-120-ml-smyagchayushiy-uspokaivayushaya-toner-s-niacinamidom-i-ekstraktom-luka/'
    },
    {
      id: 'sealuxe-goz-kremi', brand: 'SEALUXE', cat: 'cilt',
      name: 'SEALUXE Hyaluronik Asitli Göz Çevresi Kremi', size: '20 g',
      img: IMG + 'sealuxe-goz-kremi.webp',
      desc: 'Göz çevresindeki kuruluğu gidermek, nemlendirmek ve daha dinç bir görünüm kazandırmak için hafif, hızla emilen krem. Hyaluronik asit ve şeker izomerleri nemi tutmaya yardımcı olur; Salicornia ve bitki özleriyle desteklenmiştir.',
      ingredients: 'Sodyum hyaluronat, Salicornia özü, bitki özleri.',
      usage: 'Temizlenmiş ve tonik uygulanmış göz çevresine sabah ve akşam parmak uçlarıyla uygulayın, emilene kadar hafifçe masaj yapın.',
      warnings: 'Haricen kullanılır. Gözle temasından kaçının. Rahatsızlık olursa kullanımı bırakın. Çocukların ulaşamayacağı yerde, sıcaktan ve güneşten uzak saklayın.',
      source: SRC + 'point_products/staraya-produkciya/sealuxe-20-g-osvejayushiy-uvlajnyayushiy-krem-dlya-oblasti-vokrug-glaz-s-gialuronatom-natriya/'
    },
    {
      id: 'sealuxe-salatalik-krem', brand: 'SEALUXE', cat: 'cilt',
      name: 'SEALUXE Salatalıklı Nemlendirici Krem', size: '50 g',
      img: IMG + 'sealuxe-salatalik-krem.webp',
      desc: 'Yoğun nemlendirici ve besleyici krem. Salatalık özü cildi yatıştırır ve ferahlatır; sodyum hyaluronat nemi tutar; orkide özü ve centella asiatica cildin genel görünümünü iyileştirerek daha pürüzsüz ve sıkı hissettirir.',
      ingredients: 'Salatalık özü, sodyum hyaluronat, orkide özü, centella asiatica.',
      source: SRC + 'point_products/staraya-produkciya/sealuxe-krem-ogurechnyiy-uvlajnyayushiy-50g/'
    },
    {
      id: 'sealuxe-yuz-peelingi', brand: 'SEALUXE', cat: 'cilt',
      name: 'SEALUXE Yüz Peelingi', size: '100 g',
      img: IMG + 'sealuxe-yuz-peelingi.webp',
      desc: 'Ölü hücreleri, kiri ve fazla sebumu nazikçe uzaklaştıran yüz peelingi. Doğal ceviz kabuğu tozu cilt yüzeyini pürüzsüzleştirir; E vitamini, allantoin ve bisabolol temizlik sırasında cildi rahatlatır ve nem dengesini destekler.',
      features: ['Gözenekleri derinlemesine temizler', 'Daha pürüzsüz ve eşit doku', 'Mat görünen cilde canlılık'],
      ingredients: 'Ceviz kabuğu tozu (Juglans regia), gliserin, shea yağı, pirinç mayası fermenti, şeker izomerleri, tokoferol (E vitamini), bisabolol, allantoin, stevia yaprağı özü, zencefil kökü özü.',
      usage: 'Nemli yüze, göz çevresinden kaçınarak az miktarda uygulayın. 1–2 dakika dairesel hareketlerle masaj yapın ve ılık suyla iyice durulayın. Haftada 1–2 kez kullanın.',
      source: SRC + 'point_products/staraya-produkciya/sealuxe-skrab-dlya-lica-100-g/'
    },
    {
      id: 'sealuxe-ferahlik-emulsiyon', brand: 'SEALUXE', cat: 'cilt',
      name: 'SEALUXE Ferahlık & Işıltı Emülsiyonu', size: '100 ml',
      img: IMG + 'sealuxe-ferahlik-emulsiyon.webp',
      desc: 'Nem ve doğal ışıltı için geliştirilen "Ferahlık ve Işıltı" serisinin emülsiyonu. Seri ürünleri alkol, esansiyel yağ, silikon ve mineral yağ içermez; bu nedenle hassas ciltlere uygundur ve gözenekleri tıkamaz. Hızla emilerek cildi besler.',
      features: ['Alkol, silikon ve mineral yağ içermez', 'Hassas ciltlere uygun', 'Hızlı emilim'],
      source: SRC + 'point_products/care_cosmetics/sealuxe-100-ml-emul-siya-pridayushaya-koje-svejest--i-siyanie_n/'
    },
    {
      id: 'pinkpoint-dudak-balsami', brand: 'PINK POINT', cat: 'cilt',
      name: 'PINK POINT Gül Kokulu Nemlendirici Dudak Balsamı', size: '3 g',
      img: IMG + 'pinkpoint-dudak-balsami.webp',
      desc: 'Dudakları derinlemesine nemlendiren balsam. Dudakları yumuşatır, kuruluk ve soyulmayı hafifletir; nemi tutan hafif koruyucu bir film oluşturur. Hafif, taze gül kokusu vardır.',
      features: ['Besler ve nem kaybına karşı korur', 'Doğal yağlar ve E vitamini içerir', 'Günlük kullanım için'],
      ingredients: 'Kuşburnu tohumu yağı (Rosa rubiginosa), balmumu, ayçiçeği tohumu yağı, tokoferol (E vitamini), biberiye yaprağı özü.',
      usage: 'Gün içinde gerektiğinde temiz dudaklara uygulayın; özellikle dışarı çıkmadan, ruj öncesi ve yatmadan önce.',
      source: SRC + 'coupon_items/staraya-produkciya_2/pink-point-bal-zam-dlya-gub-s-effektom-glubokogo-uvlajneniya--aromat-rozyi--3-g_2/'
    },

    /* ---------------- SAÇ BAKIMI ---------------- */
    {
      id: 'greenleaf-aromatik-sampuan', brand: 'Greenleaf', cat: 'sac', featured: true,
      name: 'Greenleaf Aromatik Yumuşatıcı Şampuan', size: '500 ml',
      img: IMG + 'greenleaf-aromatik-sampuan.webp',
      desc: 'Pürüzsüz saçlar için parfümlü şampuan. Argan yağı, Japon kamelya tohumu yağı ve ayçiçeği yağı saçı korur; gliserin nemlendirir; antistatik bileşenler elektriklenmeyi azaltır; E vitamini saçın gücünü ve parlaklığını destekler.',
      ingredients: 'Su, sodyum laureth sülfat, oleamidopropil betain, gliserin, parfüm, polikuaternium-10, koko glukozit, sitrik asit, disodyum EDTA, argan yağı, kamelya tohumu yağı, ayçiçeği tohumu yağı, tokoferol (kısmi liste).',
      source: SRC + 'point_products/zagrujennyie-tovaryi/green-leaf-aromatnyiy-razglajivayushiy-shampun--500ml_n/'
    },
    {
      id: 'yuezhonggui-kepek-sampuan', brand: 'Yue Zhonggui', cat: 'sac',
      name: 'Yue Zhonggui Kepek Karşıtı Şampuan "Deniz Esintisi"', size: '450 ml',
      img: IMG + 'yuezhonggui-kepek-sampuan.webp',
      desc: 'Kepeğe karşı saç derisi bakımı. Saç derisindeki kiri ve ölü hücreleri nazikçe uzaklaştırır; kepeği gidermeye ve tekrarını önlemeye, kuruluk ve tahrişi azaltmaya, saç derisinin dengesini korumaya yardımcı olur. Saçları yumuşak ve kolay taranır bırakır.',
      features: ['Kepeği giderir, tekrarını önlemeye yardımcı olur', 'Saç derisini nazikçe temizler', 'Kuruluk ve tahrişi azaltır', 'Gün boyu ferahlık'],
      ingredients: 'Çinko pirition, salisilik asit, pantenol, hidrolize mısır nişastası, gliseril oleat, Pseudoalteromonas ferment özü, Cladosiphon novae-caledoniae özü, ayçiçeği yağı, koko glukozit.',
      usage: 'Islak saç derisine uygulayın, nazik masajla köpürtün ve ılık suyla durulayın; gerekirse tekrarlayın. Düzenli kullanım önerilir.',
      storage: 'Oda sıcaklığında, güneş ışığından uzak saklayın. Raf ömrü: 3 yıl.',
      source: SRC + 'point_products/hair_products/shampun--ot-perhoti--morskoy-briz---yue-zhonggui--450-ml_n/'
    },
    {
      id: 'greenleaf-kepek-sampuan', brand: 'Greenleaf', cat: 'sac',
      name: 'Greenleaf Arındırıcı Kepek Karşıtı Şampuan', size: '500 ml',
      img: IMG + 'greenleaf-kepek-sampuan.webp',
      desc: 'Arındırıcı ve ferahlatıcı kepek karşıtı şampuan. Kepeği gidermeye ve saç derisindeki yağlanmayı kontrol etmeye yardımcı olur; saçlara hafiflik ve hacim kazandırır, taramayı kolaylaştırır.',
      ingredients: 'Kepeğe karşı: çinko pirition. Nem: hidrolize sodyum hyaluronat, sodyum hyaluronat. Ferahlık: mentol, glisirizik asit. Bitki özleri: centiyana, hayıt meyvesi, Polygonum multiflorum kökü; ayrıca zeytinyağı ve hint yağı.',
      note: 'Üreticinin tüketici testine göre katılımcıların %88\'i kepek karşıtı etkiyi, %85\'i yağ kontrolünü olumlu değerlendirmiştir.',
      source: SRC + 'point_products/staraya-produkciya/green-leaf-ochishayushiy-shampun--protiv-perhoti-500ml_2/'
    },
    {
      id: 'greenleaf-sprey-sac-kremi', brand: 'Greenleaf', cat: 'sac',
      name: 'Greenleaf Çift Bitki Özlü Sprey Saç Kremi', size: '90 ml',
      img: IMG + 'greenleaf-sprey-sac-kremi.webp',
      desc: 'Su ve yağ fazlı, çift fazlı sprey saç kremi. Derin deniz çoban çantası tohumu yağı ve gül suyu saçı besler, kırılmayı azaltmaya yardımcı olur; kökten uca pürüzsüzlük ve parlaklık kazandırır. Kalıcı, hoş bir kokusu vardır.',
      ingredients: 'Çoban çantası tohumu yağı, gül suyu, esansiyel yağlar.',
      usage: 'İyice çalkalayın; doğrudan saça veya avuca püskürterek eşit şekilde dağıtın. Yıkama öncesi (dolaşmayı önlemek için), soğuk havalarda (elektriklenmeye karşı), boya/perma sonrası ve fön öncesi kullanılabilir.',
      warnings: 'Gözle temasından kaçının, ateşten uzak tutun, çocukların ulaşamayacağı yerde saklayın. Kuru ve havadar yerde, güneşten uzak muhafaza edin.',
      source: SRC + 'point_products/staraya-produkciya/greenleaf-90-ml-sprey-kondicioner-s-dvoynyim-rastitel-nyim-ekstraktom/'
    },

    /* ---------------- AĞIZ BAKIMI ---------------- */
    {
      id: 'carich-probiyotik-dis-macunu', brand: 'CARICH', cat: 'agiz', featured: true,
      name: 'CARICH Probiyotikli Diş Macunu (Eğrelti Otu & Yasemin)', size: '120 g',
      img: IMG + 'carich-probiyotik-dis-macunu.webp',
      desc: 'Diş ve diş etleri için günlük bakım. ADP-1 gıda probiyotiği ağız florasının doğal dengesini ve ferahlığı destekler. Mikron silika aşındırıcılar plağı uzaklaştırır; çinko iyonları ve florür içeren bileşen diş minesini güçlendirmeye ve çürüklere karşı korumaya yardımcı olur.',
      features: ['Plağı temizler', 'Nefesi ferahlatır', 'Ağız florası dengesini destekler', 'Çinko iyonları içerir', 'Günlük kullanıma uygun'],
      ingredients: 'Laktobasiller (probiyotik ADP-1), çinko sitrat, hidrate silika, florür içeren bileşen.',
      usage: 'Fırçaya az miktarda alın; günde en az 2 kez, 2–3 dakika fırçalayın ve suyla iyice çalkalayın.',
      storage: 'Oda sıcaklığında, güneş ışığından ve yüksek sıcaklıktan uzak saklayın.',
      source: SRC + 'point_products/oral_hygiene/cca024_n/'
    },
    {
      id: 'carich-florursuz-dis-macunu', brand: 'CARICH', cat: 'agiz', featured: true,
      name: 'CARICH Florürsüz Deniz Yosunlu Diş Macunu', size: '200 g',
      img: IMG + 'carich-florursuz-dis-macunu.webp',
      desc: 'Deniz yosunu özlü, ferahlatıcı florürsüz diş macunu. Nane aromalıdır, yeşil çay özü kokusu taşır. Florür içermediği için daha geniş bir kullanıcı grubuna uygundur. Dikey tüp ve folyo mühürlü ağız ile sunulur.',
      features: ['Florür içermez', 'Deniz yosunu özü ve dipotasyum glisirizat', 'Nefesi ferahlatır', 'Kalıcı nane ferahlığı'],
      ingredients: 'Deniz yosunu özü, dipotasyum glisirizat (kısmi liste).',
      source: SRC + 'point_products/zagrujennyie-tovaryi/carich-cool-algal-fluoride-free-toothpaste-carich--zubnaya-pasta-bez-ftora-200g_n/'
    },

    /* ---------------- KİŞİSEL BAKIM ---------------- */
    {
      id: 'ilife-papatya-kopuk-sabun', brand: 'iLiFE', cat: 'kisisel', featured: true,
      name: 'iLiFE Papatyalı Köpük El Sabunu', size: '500 ml',
      img: IMG + 'ilife-papatya-kopuk-sabun.webp',
      desc: 'Papatya özlü, nazik köpük el sabunu. Yumuşak ve hafif köpüğü kiri uzaklaştırır, cildi ferah ve yumuşak bırakır. Kolay durulanır ve gerginlik hissi bırakmaz. Tüm aile için günlük kullanıma uygundur.',
      features: ['Nazikçe temizler', 'Cildin nemini korumaya yardımcı olur', 'Gerginlik hissi bırakmaz'],
      ingredients: 'Papatya özü (Chamomilla recutita), bisabolol, gliserin, sorbitol, sodyum kokoil glutamat, PEG-40 hidrojenize hint yağı.',
      usage: 'Islak ellere yeterli miktarda uygulayın, ovarak köpürtün ve suyla durulayın.',
      storage: 'Oda sıcaklığında, güneş ışığından uzak saklayın. Raf ömrü: 3 yıl.',
      source: SRC + 'coupon_items/staraya-produkciya_2/ilife-jidkoe-myilo-penka-dlya-ruk-s-romashkoy-500-ml/'
    },
    {
      id: 'greenleaf-mentollu-dus-jeli', brand: 'Greenleaf', cat: 'kisisel',
      name: 'Greenleaf Mentollü Ferahlatıcı Duş Jeli', size: '580 ml',
      img: IMG + 'greenleaf-mentollu-dus-jeli.webp',
      desc: 'Serinletici ve canlandırıcı his veren, derinlemesine temizleyen duş jeli. Bol köpüğü kiri ve fazla sebumu uzaklaştırır. Mentol ve mentil laktat serinlik verir, niasinamid cilt tonunu eşitlemeye yardımcı olur, deniz yosunu özü cildi yumuşak tutar.',
      ingredients: 'Mentol, mentil laktat, niasinamid, gliserin, tokoferol (E vitamini), Cladosiphon novae-caledoniae yosun özü, 1,3-propandiol.',
      usage: 'Islak cilde veya süngere uygulayın, masajla köpürtün ve suyla durulayın.',
      storage: 'Oda sıcaklığında, güneş ışığından uzak saklayın. Raf ömrü: 3 yıl.',
      source: SRC + 'point_products/staraya-produkciya/greenleaf-580-ml-osvejayushiy-bodryashiy-gel--dlya-dusha-mentol/'
    },
    {
      id: 'yibeile-cocuk-sampuan-dus-jeli', brand: 'YIBEILE', cat: 'cocuk',
      name: 'YIBEILE Çocuk Şampuanı ve Duş Jeli 2\'si 1 Arada', size: '300 ml',
      img: IMG + 'yibeile-cocuk-sampuan-dus-jeli.webp',
      desc: 'Süt kokulu, bitkisel formüllü 2\'si 1 arada çocuk şampuanı ve banyo köpüğü. Bol köpüğüyle nazikçe temizler, saçı yumuşatır, hassas cildi yatıştırır ve nemlendirir.',
      features: ['Hafif formül (üreticiye göre hipoalerjenik)', 'Nazik ve derinlemesine temizlik', 'Banyo sonrası besleyici bakım'],
      ingredients: 'Hindistan cevizi yağı bazlı temizleyici, hidrolize buğday proteini, trehaloz, amino asitler, aynısefa (kalendula) özü, yulaf özü, centiyana özü.',
      usage: 'Köpüğü avuca alın, saça ve vücuda uygulayıp nazikçe masaj yapın ve suyla durulayın. Çocuklar yetişkin gözetiminde kullanmalıdır.',
      source: SRC + 'coupon_items/staraya-produkciya_2/yibeile-300-ml-detskiy-penyashiysya-shampun--i-gel--dlya-dusha-2-v-1--molochnyiy-aromat-_2/'
    },
    {
      id: 'ilife-ic-camasiri-sabunu', brand: 'iLiFE', cat: 'kisisel',
      name: 'iLiFE Antibakteriyel İç Çamaşırı Sabunu', size: '2 × 100 g',
      img: IMG + 'ilife-ic-camasiri-sabunu.webp',
      desc: 'İç çamaşırı ve hassas kumaşlar için nazik antibakteriyel sabun. Papain formülü liflere işleyerek leke ve kokuları giderir; doğal yağlar yıkama sırasında kumaşı yumuşatır; çay ağacı ve lavanta yağları ferahlık verir. Çocuk giysileri ve hassas kumaşlar için de uygundur.',
      features: ['Leke ve kokuları giderir', 'Antibakteriyel bileşenler', 'Ellere nazik', 'Kumaşı yumuşak ve ferah bırakır'],
      ingredients: 'Papain, shea yağı, çuha çiçeği yağı, zeytinyağı, papatya özü, hanımeli özü, nano gümüş, çay ağacı yağı, lavanta yağı.',
      usage: 'Kumaşı ve sabunu ıslatın, köpürtüp kirli bölgeleri ovun; gerekirse birkaç dakika bekletin ve iyice durulayın.',
      storage: 'Oda sıcaklığında, güneş ışığından uzak saklayın. Raf ömrü: 3 yıl.',
      source: SRC + 'coupon_items/-kupon--lichnaya-gigiena/ilife-antibakterial-noe-myilo-dlya-stirki-nijnego-bel-ya_n/'
    },

    /* ---------------- EV BAKIMI ---------------- */
    {
      id: 'ilife-meyve-sebze-yikama', brand: 'iLiFE', cat: 'ev', featured: true,
      name: 'iLiFE Meyve ve Sebze Yıkama Deterjanı', size: '500 g',
      img: IMG + 'ilife-meyve-sebze-yikama.webp',
      desc: 'Meyve ve sebzelerdeki pestisit kalıntılarını, kiri ve bakterileri temizlemeye yardımcı olur. Üreticiye göre sert kimyasal içermez; koku ve tat bırakmaz.',
      usage: 'Meyve veya sebzeye az miktarda uygulayın, ardından akan su altında iyice durulayın.',
      source: SRC + 'point_products/household_goods/dac043_n/'
    },
    {
      id: 'ilife-meyve-sebze-bulasik-1kg', brand: 'iLiFE', cat: 'ev',
      name: 'iLiFE Meyve, Sebze ve Bulaşık Deterjanı (Dezenfektan)', size: '1 kg',
      img: IMG + 'ilife-meyve-sebze-bulasik-1kg.webp',
      desc: 'Meyve, sebze, bulaşık ve çatal-bıçak yıkamak için çok amaçlı, dezenfekte edici temizlik ürünü. Ayrıntılı bilgi için bizimle iletişime geçebilirsiniz.',
      source: SRC + 'coupon_items/-kupon--tovaryi-dlya-doma/-kol-vo-v-korobke-20-sht--ilife-1-kg-sredstvo-dlya-myit-ya-fruktov--ovoshey--posudyi-i-stolovyih-priborov--dezinficiruyushee-/'
    },
    {
      id: 'ilife-meyveli-bulasik-sabunu', brand: 'iLiFE', cat: 'ev',
      name: 'iLiFE Meyve Kokulu Bulaşık Sabunu', size: '500 g',
      img: IMG + 'ilife-meyveli-bulasik-sabunu.webp',
      desc: 'Yağ ve yemek artıklarını hızla temizleyen meyve kokulu bulaşık sabunu. Yumuşak, yoğun köpük oluşturur; ekonomiktir, yapışkanlık bırakmadan durulanır ve ellere naziktir.',
      features: ['Yağı ve kiri temizler', 'Yoğun köpük, ekonomik kullanım', 'Kolay durulanır', 'Meyve kokulu'],
      ingredients: 'Yüzey aktif maddeler, temizleyici bileşenler, parfüm, koruyucular.',
      usage: 'Süngere az miktarda alın veya suda çözün; bulaşıkları yıkayın ve iyice durulayın.',
      storage: 'Oda sıcaklığında, güneş ışığından uzak saklayın. Raf ömrü: 3 yıl.',
      source: SRC + 'point_products/staraya-produkciya/ilife-myilo-dlya-myit-ya-posudyi-fruktovoe--500g_2/'
    },
    {
      id: 'ilife-yer-temizleyici', brand: 'iLiFE', cat: 'ev',
      name: 'iLiFE Parfümlü Yer ve Banyo Temizleyici', size: '500 ml',
      img: IMG + 'ilife-yer-temizleyici.webp',
      desc: 'Kötü kokuları giderir ve hoş bir koku bırakır. Nane, hanımeli ve pelin otu özleri ferahlık verir; temizleyici bileşenler zemindeki kiri uzaklaştırır. Evler ve ortak kullanım alanları için uygundur.',
      ingredients: 'Noniyonik yüzey aktif maddeler, alkol, bakterisitler, nane özü, hanımeli özü, pelin otu özü, esans, renklendirici, deiyonize su.',
      usage: '1:160 oranında suyla seyreltin. Paspası veya bezi ıslatıp zemini silin. İnatçı lekeler için bezi seyreltilmemiş ürüne batırıp silin.',
      warnings: 'Ateşten uzak, serin yerde saklayın. Hassas ciltler, hamileler ve bebekler dikkatli olmalıdır. Çocukların ulaşamayacağı yerde saklayın. Yutulmamalıdır. Göze temas ederse bol suyla yıkayın.',
      source: SRC + 'coupon_items/-kupon--drugoe/asg044_n/'
    },
    {
      id: 'ilife-yag-cozucu', brand: 'iLiFE', cat: 'ev',
      name: 'iLiFE Çok Amaçlı Yağ Çözücü', size: '',
      img: IMG + 'ilife-yag-cozucu.webp',
      desc: 'Yağlı lekeleri ve inatçı kirleri temizler. Davlumbaz, zemin, masa ve sandalyeler için uygundur. Az köpürür, kolay durulanır ve ferah kokuludur.',
      ingredients: 'Deiyonize su, noniyonik yüzey aktif madde, katyonik yüzey aktif madde, şelatlayıcı ajan, koku, çözücüler.',
      usage: 'İnatçı lekelere püskürtün, birkaç saniye bekleyin, nemli süngerle ovun ve durulayın. Ağır yağ lekeleri için %10\'luk çözeltide bekletip durulayın.',
      warnings: 'İyi havalandırın. Çamaşır suyu veya diğer kimyasallarla karıştırmayın. Seyreltilmemiş ürünle uzun süreli cilt temasından kaçının; gerekirse eldiven kullanın. Çocukların ulaşamayacağı yerde saklayın.',
      source: SRC + 'point_products/staraya-produkciya/ilife-mnogofunkcional-nyiy-ochistitel--masla/'
    },
    {
      id: 'carich-mutfak-mendili', brand: 'CARICH', cat: 'ev',
      name: 'CARICH Mutfak Temizleme Islak Mendili', size: '56 adet · 20 × 25 cm',
      img: IMG + 'carich-mutfak-mendili.webp',
      desc: 'Mutfak yüzeyleri ve cihazlar için nemli temizlik mendili. Yağı ve günlük kiri ek temizleyiciye gerek kalmadan temizler. Büyük boyutu tezgâh, ocak, davlumbaz ve ev aletleri için idealdir.',
      ingredients: 'Arıtılmış su (EDI), spunbond nonwoven kumaş, polisorbat-20, yüzey aktif madde, hindistan cevizi yağı.',
      usage: 'Paketi açıp bir mendil alın ve kir çıkana kadar silin. Kurumaması için kullanımdan sonra paketi sıkıca kapatın.',
      storage: 'Oda sıcaklığında, güneş ışığından uzak saklayın.',
      source: SRC + 'coupon_items/staraya-produkciya_2/carich-ochishayushie-vlajnyie-salfetki-dlya-kuhni/'
    },
    {
      id: 'carich-oda-kokusu-boncuk', brand: 'CARICH', cat: 'parfum',
      name: 'CARICH Fragrant Pearl Oda Kokusu Boncukları', size: '330 g',
      img: IMG + 'carich-oda-kokusu-boncuk.webp',
      desc: 'Taze gardenya kokusu yayan aromatik boncuklar. Rahatlatıcı ve sakin bir ortam oluşturmaya yardımcı olur. Yatak odası, banyo veya oturma odasında kullanılabilir.',
      source: SRC + 'point_products/zagrujennyie-tovaryi/carich-fragrant-pearl---osvejitel--vozduha--aromatnaya-jemchujina-aromaticheskie-shariki--330gr---18-sht-v-korobke-_n/'
    },

    /* ---------------- SAĞLIKLI YAŞAM ---------------- */
    {
      id: 'nilrich-kolajen-icecek', brand: 'Nilrich', cat: 'saglik', featured: true,
      name: 'Nilrich Kolajenli Kırmızı Portakal İçeceği (C Vitaminli)', size: '500 ml',
      img: IMG + 'nilrich-kolajen-icecek.webp',
      desc: 'Meyve ve sebze bileşenleri, kolajen peptitleri ve C vitamini içeren meyve sulu fonksiyonel içecek. %11 kırmızı portakal suyu konsantresi, %1 kolajen peptidi ve mor havuç konsantresi içerir; tatlandırıcı olarak eritritol ve steviozit kullanılmıştır.',
      ingredients: 'Su, kırmızı portakal suyu konsantresi (%11), eritritol, kolajen peptitleri (%1), mor havuç suyu konsantresi, uskumru elastini, C vitamini, sodyum karboksimetilselüloz, pektin, potasyum sorbat, steviozit.',
      nutrition: '100 g\'da: enerji 119 kJ · protein 1 g · yağ 0 g · karbonhidrat 16 g · sodyum 16 mg',
      usage: 'İçmeye hazırdır. Kullanmadan önce çalkalayın; soğuk servis edildiğinde tadı daha belirgindir.',
      storage: 'Kapağı kapalı olarak buzdolabında saklayın. Raf ömrü: 12 ay.',
      source: SRC + 'point_products/health_products/-korboka-18-sht-nilrich-kollagenovyiy-napitok-krasnyiy-apel-sin-s-vitaminom-c_n/'
    },
    {
      id: 'nilrich-prebiyotik-icecek', brand: 'Nilrich', cat: 'saglik',
      name: 'Nilrich Kuru Erikli Prebiyotik Meyve İçeceği', size: '500 ml',
      img: IMG + 'nilrich-prebiyotik-icecek.webp',
      desc: 'Kuru erik konsantresi bazlı, 7 çeşit prebiyotik içeren fonksiyonel içecek. En az %60 meyve-sebze suyu içerir. Dengeli beslenmenin bir parçası olarak günlük tüketim için hazırlanmıştır.',
      ingredients: 'Kuru erik suyu konsantresi, fruktooligosakkaritler (FOS), ksilooligosakkaritler (XOS), inülin, polidekstroz, L-arabinoz, stakiyoz, galaktomannan, laktitol, sorbitol (aktif bileşenler).',
      nutrition: '100 g\'da: enerji 336 kJ · protein 0 g · yağ 0 g · karbonhidrat 24,3 g · sodyum 6 mg',
      usage: 'Günde 1–2 kez, 100–150 ml.',
      warnings: 'Bileşenlere karşı hassasiyeti olanlar tüketmemelidir. Küçük çocuklar için önerilmez.',
      storage: 'Oda sıcaklığında, güneş ışığından uzak saklayın; açıldıktan sonra buzdolabında muhafaza edin. Raf ömrü: 18 ay.',
      source: SRC + 'point_products/health_products/-korboka-18-sht-nilrich-prebioticheskiy-fruktovyiy-napitok-s-chernoslivom-i-kletchatkoy_n/'
    },

    /* ---------------- EV TEKSTİLİ ---------------- */
    {
      id: 'maiweis-nevresim-takimi', brand: 'MAIWEIS', cat: 'tekstil',
      name: 'MAIWEIS %100 Pamuk Nakışlı Nevresim Takımı (4 Parça, Mavi)', size: '4 parça',
      img: IMG + 'maiweis-nevresim-takimi.webp',
      desc: '%100 pamuk, A kalite, nakış desenli 4 parçalı nevresim takımı.',
      features: ['Yastık kılıfı: 48 × 74 cm', 'Çarşaf: 245 × 250 cm', 'Nevresim: 200 × 230 cm'],
      ingredients: '%100 pamuk.',
      source: SRC + 'point_products/household_goods/komplekt-postel-nogo-bel-ya-maiweis-iz-100--hlopka--kategoriya-a--s-vyishityim-risunkom--4-predmeta--siniy-cvet--anglo-russkaya-versiya-/'
    },
    {
      id: 'kardli-erkek-corap', brand: 'KARDLI', cat: 'tekstil',
      name: 'KARDLI Erkek Çorap (3 Çift)', size: '3 çift',
      img: IMG + 'kardli-erkek-corap.webp',
      desc: 'Antibakteriyel ve koku önleyici özellikli erkek çorabı. Nane lifi kokuya karşı etki eder; doğal lifli yapısı yumuşak, dayanıklı ve nefes alabilir.',
      features: ['Nane lifi ile koku kontrolü', 'Sıkmayan elastik bant', 'Güçlendirilmiş topuk dikişleri', 'Floresan ağartıcı içermeyen bitkisel boyama'],
      ingredients: '%42,5 polyester, %37,3 pamuk, %16 viskon, %4,2 elastan.',
      source: SRC + 'point_products/other/kardli-mujskie-noski-myatnogo-cveta--3-paryi-_n/'
    }
  ];

  /* ---------------- SERTİFİKALAR ----------------
     Belgeler, Greenleaf'in resmi sertifika arşivinden alınmıştır:
     https://global.green-leaf.shop/?route=account%2Fvoucher
     Süresi dolmuş belgeler (ISO 45001, SGS GMP 2021–2024, eski Helal) listeye eklenmemiştir. */
  var CERT_SRC = 'https://global.green-leaf.shop/files/certificates/source/';
  window.GL_CERT_ARCHIVE = 'https://global.green-leaf.shop/?route=account%2Fvoucher';

  window.GL_CERTIFICATES = [
    {
      id: 'iso-9001', code: 'ISO 9001:2015', title: 'Kalite Yönetim Sistemi',
      img: 'assets/certificates/iso-9001.jpg',
      pdf: CERT_SRC + '2502121114MnudCxTRCM.pdf',
      holder: 'Suzhou Greenleaf Daily Commodity Co., Ltd.',
      number: '112405006',
      body: 'Intertek Certification Limited (Birleşik Krallık)',
      accreditation: 'UKAS akreditasyonlu — no. 014',
      firstCertified: '2015-06-12', issued: '2024-05-22', validUntil: '2027-06-11',
      scope: 'Kişisel bakım ve temizlik, saç bakımı ve temizliği, ev ve çamaşır bakım ürünlerinin geliştirilmesi ve üretimi.',
      verify: 'Intertek: certificate.validation@intertek.com · Çin CNCA kayıt sistemi: www.cnca.gov.cn'
    },
    {
      id: 'iso-22716', code: 'ISO 22716:2007', title: 'Kozmetik İyi Üretim Uygulamaları (GMP)',
      img: 'assets/certificates/iso-22716.jpg',
      pdf: CERT_SRC + '2502121117g7KbpdjbFK.pdf',
      holder: 'Suzhou Greenleaf Daily Commodity Co., Ltd. (苏州绿叶日用品有限公司)',
      number: 'SZ2406A8',
      body: 'Intertek Testing Services — Certification Administration Centre',
      accreditation: '',
      firstCertified: '2024-05-06', issued: '2024-06-11', validUntil: '2027-06-10',
      scope: 'Genel sıvı ürün ünitesi (saç temizleme, cilt bakım suyu ve jel ürünleri) ile krem-losyon ünitesi (cilt temizleme ve bakım ürünleri). Çocuk cilt bakımı ve göz çevresi bakım ürünleri üretim koşullarını kapsar.',
      verify: 'Intertek sorgulama: certs.intertek.com.cn'
    },
    {
      id: 'iso-14001', code: 'ISO 14001:2015', title: 'Çevre Yönetim Sistemi',
      img: 'assets/certificates/iso-14001.jpg',
      pdf: CERT_SRC + '2502121112QKskW1C76E.pdf',
      holder: 'Suzhou Greenleaf Daily Commodity Co., Ltd.',
      number: '122405001',
      body: 'Intertek Certification Limited (Birleşik Krallık)',
      accreditation: 'UKAS akreditasyonlu — no. 014',
      firstCertified: '2015-06-06', issued: '2024-05-22', validUntil: '2027-06-05',
      scope: 'Kişisel bakım ve temizlik, saç bakımı ve temizliği, ev ve çamaşır bakım ürünlerinin geliştirilmesi ve üretimi.',
      verify: 'Intertek: certificate.validation@intertek.com · Çin CNCA kayıt sistemi: www.cnca.gov.cn'
    },
    {
      id: 'helal', code: 'Helal Sertifikası', title: 'Helal uygunluk — 179 ürün',
      img: 'assets/certificates/helal-ara-2026.jpg',
      pdf: CERT_SRC + '2603191327STWa3nwa9S.pdf',
      holder: 'Suzhou Greenleaf Daily Commodity Co., Ltd.',
      number: 'ARA-601265120076',
      body: 'ARA Halal Certification Services Centre Inc. (Zhengzhou, Çin)',
      accreditation: '',
      firstCertified: '', issued: '2026-03-02', validUntil: '2028-03-01',
      scope: 'Toplam 179 ürün. Ürün listesi sertifikanın eklerinde (ARA-601265120076-1 … -8) yer alır; tam listeyi PDF belgesinde görebilirsiniz.',
      verify: 'Belge üzerindeki QR kod ile'
    }
  ];
})();
