/* ============================================================
   CONCERN DATA — Konten Artikel, Gejala, Tips
   Untuk 12 Concern Rambut
   ============================================================ */

const concernData = {
  sensitive: {
    title: "Sensitive Scalp",
    subtitle: "Perawatan lembut untuk kulit kepala sensitif",
    heroImage: "../img/concern/hero/sensitive.jpg",
    article: `
      <p>Kulit kepala sensitif adalah kondisi di mana kulit kepala mudah bereaksi terhadap produk, cuaca, atau stres. Gejala yang sering muncul meliputi rasa gatal, kemerahan, hingga sensasi perih saat disentuh.</p>
      <p>Kondisi ini bisa dipicu oleh penggunaan sampo yang terlalu keras, polusi, air keras, atau bahkan stres hormonal. Perawatan yang tepat dengan produk lembut dan bebas sulfat sangat penting untuk menenangkan kulit kepala.</p>
      <p>House Of David merekomendasikan rangkaian <strong>Kérastase Specifique</strong> yang diformulasikan khusus untuk kulit kepala sensitif dengan bahan-bahan menenangkan seperti <em>Aminexil</em> dan <em>Vitamin C</em>.</p>
      <p>Rangkaian <strong>Kérastase Specifique</strong> diciptakan khusus dengan inovasi teknologi untuk mengatasi masalah kulit kepala, seperti kulit kepala yang sensitif, gatal-gatal, berketombe, rontok, dan berminyak. Rangkaian ini merupakan salah satu solusi dari Kérastase untuk menghasilkan kondisi kulit kepala yang seimbang dan tetap sehat.</p>
    `,
    symptoms: [
      { icon: "🔴", text: "Kulit kepala kemerahan" },
      { icon: "😣", text: "Rasa gatal berlebihan" },
      { icon: "💧", text: "Terasa perih saat disentuh" },
      { icon: "🌡️", text: "Sensasi panas di kulit kepala" },
      { icon: "⚠️", text: "Mudah iritasi setelah styling" },
    ],
    tips: [
      "Hindari sampo dengan sulfat (SLS/SLES) yang terlalu keras",
      "Gunakan air hangat, bukan air panas saat keramas",
      "Pijat kulit kepala dengan lembut, jangan digaruk",
      "Kurangi penggunaan alat styling panas (catok, hair dryer suhu tinggi)",
      "Lakukan treatment kulit kepala minimal 1x seminggu",
    ],
    recommendedProducts: "sensitive",
  },

  dandruff: {
    title: "Dandruff",
    subtitle: "Atasi ketombe dengan perawatan tepat",
    heroImage: "../img/concern/hero/dandruff.jpg",
    article: `
      <p>Ketombe adalah kondisi umum yang disebabkan oleh jamur <em>Malassezia</em> yang tumbuh berlebihan di kulit kepala. Kondisi ini menyebabkan sel kulit mati mengelupas lebih cepat dari biasanya, menghasilkan serpihan putih yang mengganggu.</p>
      <p>Faktor pemicu ketombe antara lain: kulit kepala berminyak, stres, perubahan hormon, cuaca dingin, atau sistem imun yang lemah. Ketombe bukan masalah kebersihan, tapi masalah keseimbangan kulit kepala.</p>
      <p>Rangkaian <strong>Kérastase Symbiose </strong> untuk jenis ketombe kering dengan kondisi kulit kepala kering & jenis ketombe basah dengan kondisi kulit kepala berminyak. Aman digunakan kulit kepala sensitif mudah berketombe. Menghidrasi kulit kepala dan rambut dan membuat rambut terasa lembut. Mampu membuat ketombe berkurang sejak pemakaian ke-3*.</p>
      <p><em>*visible dandruff - hasil studi klinis pemakaian Bain Pureté/Crème + Serum Symbiose selama 3x dalam waktu 1 minggu.</em></p>
    `,
    symptoms: [
      { icon: "❄️", text: "Serpihan putih di rambut & bahu" },
      { icon: "😣", text: "Gatal intens di kulit kepala" },
      { icon: "🔴", text: "Kulit kepala kemerahan" },
      { icon: "💧", text: "Kulit kepala berminyak berlebih" },
      { icon: "⚠️", text: "Rambut mudah rontok karena garukan" },
    ],
    tips: [
      "Keramas secara rutin (2-3x seminggu) dengan sampo anti-ketombe",
      "Diamkan sampo 3-5 menit sebelum dibilas agar bahan aktif bekerja",
      "Hindari menggaruk kulit kepala dengan kuku",
      "Kurangi makanan berminyak dan tinggi gula",
      "Kelola stres dengan baik karena stres memicu ketombe",
    ],
    recommendedProducts: "dandruff",
  },

  oily: {
    title: "Oily Hair",
    subtitle: "Kontrol minyak berlebih untuk rambut segar lebih lama",
    heroImage: "../img/concern/hero/oily.jpg",
    article: `
      <p>Rambut berminyak terjadi ketika kelenjar sebum di kulit kepala memproduksi minyak berlebihan. Kondisi ini membuat rambut terlihat lepek, berat, dan cepat kotor meski baru saja dicuci.</p>
      <p>Penyebab rambut berminyak bisa karena faktor genetik, hormon, penggunaan produk yang salah, terlalu sering keramas (yang justru memicu produksi minyak), atau pola makan tidak sehat.</p>
      <p>Produk <strong>Kérastase Specifique Bain Divalent</strong> diformulasikan khusus untuk menyeimbangkan produksi sebum dengan <em>Glycine</em> dan <em>Vitamin B6</em>.</p>
    `,
    symptoms: [
      { icon: "💧", text: "Rambut lepek dalam 1 hari" },
      { icon: "⚖️", text: "Rambut terasa berat" },
      { icon: "✨", text: "Kilau berlebihan di akar" },
      { icon: "🌫️", text: "Kulit kepala terasa lengket" },
      { icon: "⚠️", text: "Mudah bau meski baru keramas" },
    ],
    tips: [
      "Jangan keramas setiap hari — bisa memicu produksi minyak berlebih",
      "Fokus sampo hanya di kulit kepala, bukan batang rambut",
      "Hindari conditioner di area akar rambut",
      "Bilas dengan air dingin untuk menutup kutikula",
      "Kurangi menyentuh rambut dengan tangan",
    ],
    recommendedProducts: "oily",
  },

  hairloss: {
    title: "Hair Loss",
    subtitle: "Cegah kerontokan parah dengan perawatan intensif",
    heroImage: "../img/concern/hero/hairloss.jpg",
    article: `
      <p>Kerontokan rambut parah (hair loss) berbeda dengan rambut rontok normal. Kondisi ini ditandai dengan penipisan rambut yang signifikan, munculnya area botak, dan rambut yang mudah putus.</p>
      <p>Penyebab hair loss sangat beragam: faktor genetik (androgenetic alopecia), stres berat, perubahan hormon (pasca melahirkan, menopause), kekurangan nutrisi, atau efek samping obat-obatan tertentu.</p>
      <p><strong>Kérastase Genesis</strong> dan <strong>Specifique</strong> dengan <em>Aminexil</em>, <em>Edelweiss Native Cells</em>, dan <em>Ginger Root</em> membantu memperkuat akar rambut dan mengurangi kerontokan hingga 73%.</p>
    `,
    symptoms: [
      { icon: "💇", text: "Rambut menipis secara signifikan" },
      { icon: "🕳️", text: "Muncul area botak atau jarang" },
      { icon: "🪮", text: "Banyak rambut rontok di sisir" },
      { icon: "🚿", text: "Rambut rontok berlebihan saat keramas" },
      { icon: "⚠️", text: "Rambut mudah putus saat disentuh" },
    ],
    tips: [
      "Konsultasi ke dokter jika kerontokan sangat parah",
      "Konsumsi makanan kaya protein, zat besi, dan biotin",
      "Hindari styling rambut yang menarik (ponytail ketat, braids)",
      "Gunakan sampo lembut dan hindari panas berlebihan",
      "Lakukan scalp treatment rutin untuk stimulasi folikel",
    ],
    recommendedProducts: "hairloss",
  },

  hairfall: {
    title: "Hair Fall",
    subtitle: "Kurangi kerontokan dan perkuat rambut dari akar",
    heroImage: "../img/concern/hero/hairfall.jpg",
    article: `
      <p>Rambut rontok (hair fall) adalah kondisi di mana rambut mudah lepas dari akar. Setiap orang normalnya kehilangan 50-100 helai rambut per hari, namun jika jumlahnya berlebihan, ini tanda masalah.</p>
      <p>Penyebab hair fall antara lain: stres fisik/emosional, perubahan hormon, kekurangan nutrisi (terutama zat besi dan vitamin D), perawatan rambut yang terlalu keras, atau efek dari diet ketat.</p>
      <p>Rangkaian <strong>Kérastase Genesis</strong> dengan <em>Edelweiss</em> dan <em>Ginger Root</em> diformulasikan untuk memperkuat rambut dari akar dan mengurangi kerontokan akibat patah.</p>
    `,
    symptoms: [
      { icon: "🪮", text: "Rambut rontok saat disisir" },
      { icon: "🚿", text: "Banyak rambut di saluran air" },
      { icon: "🛏️", text: "Rambut berserakan di bantal" },
      { icon: "📉", text: "Volume rambut berkurang" },
      { icon: "️", text: "Rambut mudah patah di tengah" },
    ],
    tips: [
      "Sisir rambut dengan lembut dari ujung ke akar",
      "Gunakan sisir bergigi lebar untuk rambut basah",
      "Hindari handuk kasar — gunakan microfiber towel",
      "Konsumsi suplemen rambut jika diperlukan",
      "Lakukan treatment penguat akar 2x seminggu",
    ],
    recommendedProducts: "hairfall",
  },

  colored: {
    title: "Colored Hair",
    subtitle: "Jaga warna rambut tetap cerah dan tahan lama",
    heroImage: "../img/concern/hero/colored.jpg",
    article: `
      <p>Rambut yang diwarnai membutuhkan perawatan khusus karena proses coloring membuka kutikula rambut dan membuatnya lebih porous. Tanpa perawatan tepat, warna akan cepat pudar dan rambut jadi kering.</p>
      <p>Faktor yang mempercepat pudarnya warna rambut: sampo dengan sulfat, air panas, sinar UV, chlorine di kolam renang, dan penggunaan alat panas tanpa pelindung.</p>
      <p><strong>Kérastase Chroma Absolu</strong> dengan <em>Lactic Acid</em> dan <em>Centella Asiatica</em> dirancang khusus untuk merawat rambut berwarna agar warna tetap vibrant hingga 8 minggu.</p>
    `,
    symptoms: [
      { icon: "🎨", text: "Warna rambut cepat pudar" },
      { icon: "", text: "Rambut kering dan kusam" },
      { icon: "⚡", text: "Mudah patah dan bercabang" },
      { icon: "🌫️", text: "Warna tidak merata" },
      { icon: "️", text: "Tekstur rambut berubah kasar" },
    ],
    tips: [
      "Tunggu 48-72 jam setelah coloring sebelum keramas",
      "Gunakan sampo khusus rambut berwarna (sulfate-free)",
      "Bilas dengan air dingin untuk mengunci warna",
      "Lindungi rambut dari sinar UV dengan serum atau topi",
      "Lakukan treatment deep conditioning 1x seminggu",
    ],
    recommendedProducts: "colored",
  },

  thinner: {
    title: "Thinner Hair",
    subtitle: "Berikan volume dan kepadatan pada rambut tipis",
    heroImage: "../img/concern/hero/thinner.jpg",
    article: `
      <p>Rambut tipis (thinner hair) bisa disebabkan oleh faktor genetik, penuaan, atau kondisi medis. Rambut tipis cenderung lepek, kurang volume, dan mudah terlihat kulit kepala.</p>
      <p>Perbedaan rambut tipis dan rambut rontok: rambut tipis berarti diameter setiap helai kecil, sedangkan rambut rontok berarti jumlah helai berkurang. Keduanya butuh pendekatan perawatan berbeda.</p>
      <p><strong>Kérastase Densifique</strong> dengan <em>Stemoxydine</em> dan <em>Hyaluronic Acid</em> membantu menciptakan ilusi rambut lebih tebal dan padat dengan teknologi filling.</p>
    `,
    symptoms: [
      { icon: "📏", text: "Diameter rambut kecil" },
      { icon: "🪞", text: "Kulit kepala mudah terlihat" },
      { icon: "💨", text: "Rambut lepek tanpa volume" },
      { icon: "⚖️", text: "Rambut terasa sangat ringan" },
      { icon: "⚠️", text: "Sulit di-styling dan cepat turun" },
    ],
    tips: [
      "Gunakan produk volumizing di akar rambut",
      "Hindari conditioner di area akar",
      "Potong rambut secara rutin untuk menjaga kesehatan",
      "Blow dry dengan kepala terbalik untuk volume",
      "Konsumsi protein dan biotin untuk kekuatan rambut",
    ],
    recommendedProducts: "thinner",
  },

  dry: {
    title: "Dry Hair",
    subtitle: "Kembalikan kelembapan dan kilau alami rambut",
    heroImage: "../img/concern/hero/dry.jpg",
    article: `
      <p>Rambut kering terjadi ketika kutikula rambut tidak mampu menahan kelembapan. Kondisi ini membuat rambut terlihat kusam, kasar, dan mudah kusut.</p>
      <p>Penyebab rambut kering: terlalu sering keramas, penggunaan alat panas, paparan sinar matahari, air keras, sampo dengan sulfat keras, atau kurangnya produksi sebum alami.</p>
      <p><strong>Kérastase Nutritive</strong> dengan <em>Irisome Complex</em> dan <em>Niacinamide</em> memberikan nutrisi intensif untuk mengembalikan kelembapan dan kilau rambut kering.</p>
    `,
    symptoms: [
      { icon: "🌾", text: "Rambut kasar dan kusam" },
      { icon: "⚡", text: "Mudah kusut dan sulit disisir" },
      { icon: "✨", text: "Tidak ada kilau alami" },
      { icon: "", text: "Ujung rambut bercabang" },
      { icon: "⚠️", text: "Mudah patah saat disisir" },
    ],
    tips: [
      "Keramas maksimal 2-3x seminggu",
      "Selalu gunakan conditioner setelah sampo",
      "Gunakan hair mask 1-2x seminggu",
      "Hindari air panas — gunakan air hangat atau dingin",
      "Aplikasikan serum atau oil di ujung rambut",
    ],
    recommendedProducts: "dry",
  },

  damaged: {
    title: "Damaged Hair",
    subtitle: "Perbaiki rambut rusak dengan treatment intensif",
    heroImage: "../img/concern/hero/damaged.jpg",
    article: `
      <p>Rambut rusak (damaged hair) adalah kondisi di mana struktur rambut telah mengalami kerusakan signifikan. Kutikula terbuka, korteks terekspos, dan rambut kehilangan kekuatan alaminya.</p>
      <p>Penyebab utama kerusakan rambut: bleaching berulang, coloring terlalu sering, penggunaan alat panas tanpa pelindung, chemical treatment (smoothing, perming), atau paparan lingkungan keras.</p>
      <p><strong>Kérastase Résistance</strong> dengan <em>Vita-Ciment</em> dan <em>Ceratamide</em> bekerja seperti "semen" untuk mengisi celah di rambut rusak dan mengembalikan kekuatan hingga 99%.</p>
    `,
    symptoms: [
      { icon: "⚡", text: "Rambut mudah patah" },
      { icon: "🪢", text: "Ujung bercabang parah" },
      { icon: "🌫️", text: "Tekstur kasar dan tidak rata" },
      { icon: "", text: "Rambut seperti 'karet' saat basah" },
      { icon: "⚠️", text: "Tidak bisa di-styling dengan baik" },
    ],
    tips: [
      "Hentikan semua chemical treatment sementara",
      "Gunakan heat protectant sebelum styling panas",
      "Potong ujung rambut yang bercabang secara rutin",
      "Lakukan treatment repair 2x seminggu",
      "Tidur dengan sarung bantal satin untuk mengurangi gesekan",
    ],
    recommendedProducts: "damaged",
  },

  "anti-aging": {
    title: "Anti Aging Hair",
    subtitle: "Lawan tanda penuaan pada rambut dan kulit kepala",
    heroImage: "../img/concern/hero/anti-aging.jpg",
    article: `
      <p>Seperti kulit, rambut dan kulit kepala juga mengalami penuaan. Seiring bertambahnya usia, produksi sebum menurun, rambut menipis, uban muncul, dan kulit kepala menjadi lebih sensitif.</p>
      <p>Tanda penuaan rambut: rambut menipis, uban bertambah, kulit kepala kering, rambut kehilangan elastisitas, dan waktu styling lebih lama karena rambut sulit diatur.</p>
      <p><strong>Kérastase Chronologiste</strong> dengan <em>Abysine</em> dan <em>Hyaluronic Acid</em> adalah rangkaian premium anti-aging yang meremajakan rambut dan kulit kepala secara menyeluruh.</p>
    `,
    symptoms: [
      { icon: "⚪", text: "Uban muncul lebih banyak" },
      { icon: "📉", text: "Rambut menipis seiring usia" },
      { icon: "🌾", text: "Tekstur rambut berubah kasar" },
      { icon: "⏱️", text: "Styling membutuhkan waktu lebih lama" },
      { icon: "⚠️", text: "Kulit kepala lebih sensitif" },
    ],
    tips: [
      "Gunakan produk dengan antioksidan untuk lawan radikal bebas",
      "Lakukan scalp massage rutin untuk stimulasi sirkulasi",
      "Konsumsi makanan kaya omega-3 dan vitamin E",
      "Lindungi rambut dari polusi dan sinar UV",
      "Pertimbangkan treatment profesional anti-aging",
    ],
    recommendedProducts: "anti-aging",
  },

  frizzy: {
    title: "Frizzy Hair",
    subtitle: "Kontrol rambut kusut untuk hasil smooth sepanjang hari",
    heroImage: "../img/concern/hero/frizzy.jpg",
    article: `
      <p>Rambut kusut (frizzy) terjadi ketika kutikula rambut terbuka dan menyerap kelembapan dari udara. Kondisi ini membuat rambut mengembang, tidak rata, dan sulit diatur.</p>
      <p>Penyebab rambut frizzy: kelembapan tinggi, rambut kering (yang mencari kelembapan dari udara), kerusakan kutikula, penggunaan produk yang salah, atau gesekan dengan handuk/bantal.</p>
      <p><strong>Kérastase Discipline</strong> dengan <em>Aminopropyl Triethoxysilane</em> dan <em>Morpho-Kératine</em> membantu mengontrol frizz hingga 72 jam bahkan di cuaca lembap.</p>
    `,
    symptoms: [
      { icon: "🌊", text: "Rambut mengembang tidak terkendali" },
      { icon: "⚡", text: "Kusut terutama di cuaca lembap" },
      { icon: "🌫️", text: "Tekstur tidak rata" },
      { icon: "", text: "Sulit disisir dan di-styling" },
      { icon: "⚠️", text: "Hasil styling cepat hilang" },
    ],
    tips: [
      "Gunakan leave-in conditioner atau anti-frizz serum",
      "Hindari menggosok rambut dengan handuk — tekan-tekan saja",
      "Tidur dengan sarung bantal satin atau silk",
      "Gunakan diffuser saat blow dry untuk rambut keriting",
      "Hindari menyentuh rambut terlalu sering",
    ],
    recommendedProducts: "frizzy",
  },

  curly: {
    title: "Curly Hair",
    subtitle: "Definisikan dan rawat rambut keriting dengan tepat",
    heroImage: "../img/concern/hero/curly.jpg",
    article: `
      <p>Rambut keriting memiliki struktur unik yang membutuhkan perawatan khusus. Kutikula rambut keriting lebih terbuka, membuatnya lebih mudah kering dan rentan terhadap kerusakan.</p>
      <p>Tantangan utama rambut keriting: mempertahankan definisi curl, mengontrol frizz, menjaga kelembapan, dan menghindari kerusakan akibat styling. Metode <em>Curly Girl Method</em> sangat direkomendasikan.</p>
      <p><strong>Kérastase Curl Manifesto</strong> dengan <em>Manuka Honey</em> dan <em>Edelweiss Flower</em> dirancang khusus untuk mendefinisikan curl, mengontrol frizz, dan memberikan kelembapan intensif.</p>
    `,
    symptoms: [
      { icon: "🌀", text: "Definisi curl tidak jelas" },
      { icon: "🌾", text: "Rambut kering dan kusam" },
      { icon: "⚡", text: "Frizz berlebihan" },
      { icon: "⚖️", text: "Curl cepat turun/lepas" },
      { icon: "⚠️", text: "Sulit di-styling konsisten" },
    ],
    tips: [
      "Gunakan metode <em>Curly Girl Method</em> (hindari sulfat & silikon)",
      "Sisir rambut hanya saat basah dengan conditioner",
      "Gunakan teknik <em>scrunching</em> untuk definisi curl",
      "Tidur dengan <em>pineapple method</em> atau satin bonnet",
      "Refresh curl di pagi hari dengan water + leave-in",
    ],
    recommendedProducts: "curly",
  },
};
