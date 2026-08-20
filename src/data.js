export const CATEGORIES = [
  { id: "all", name: "Barchasi" },
  { id: "kranlar", name: "Kranlar (Smesitellar)" },
  { id: "unitazlar", name: "Unitaz va Rakovinalar" },
  { id: "dush", name: "Dush Tizimlari" },
  { id: "quvurlar", name: "Quvurlar va Fitinglar" },
  { id: "isitish", name: "Isitish Uskunalari" },
];

export const PRODUCTS = [
  {
    id: "p1",
    category: "kranlar",
    name: "Moslashuvchan Oshxona Krani (Flex)",
    price: 380000,
    unit: "dona",
    image: "https://images.uzum.uz/d7kamf21146ojv9gr0b0/t_product_540_high.jpg",
    desc: "Zanglamaydigan po'latdan yasalgan, 360 darajaga buriladigan qulay oshxona smesiteli. Ikki xil suv oqimi rejimi mavjud.",
    rating: 4.9,
    reviewsCount: 14,
    inStock: true,
    specs: {
      material: "Zanglamaydigan po'lat (SUS304)",
      rang: "Xrom / Mat qora",
      kafolat: "2 yil",
      ishlab_chiqaruvchi: "Turkiya",
    },
  },
  {
    id: "p2",
    category: "kranlar",
    name: "Termostatik Dush Smesiteli",
    price: 850000,
    unit: "dona",
    image:
      "https://images.unsplash.com/photo-1574634534894-89d7576c8259?auto=format&fit=crop&w=600&q=80",
    desc: "Suv haroratini avtomatik ravishda 38°C da ushlab turuvchi aqlli smesitel. Bolalar va keksalar uchun xavfsiz dizayn.",
    rating: 4.8,
    reviewsCount: 9,
    inStock: true,
    specs: {
      material: "Latun (jez)",
      rang: "Kumushrang xrom",
      kafolat: "3 yil",
      ishlab_chiqaruvchi: "Germaniya",
    },
  },
  {
    id: "p3",
    category: "unitazlar",
    name: "Osma (Podvesnoy) Rimless Unitaz",
    price: 1850000,
    unit: "to'plam",
    image:
      "https://images.unsplash.com/photo-1521207418485-99c705420785?auto=format&fit=crop&w=600&q=80",
    desc: "Yashirin bak (instalyatsiya) uchun mo'ljallangan osma unitaz. Rimless (gardishsiz) texnologiyasi gigiyenani 100% ta'minlaydi, silliq yopiluvchi o'rindiq (microlift) bilan birga.",
    rating: 4.7,
    reviewsCount: 22,
    inStock: true,
    specs: {
      material: "Farfor (Keramika)",
      turi: "Gardishsiz (Rimless)",
      kafolat: "5 yil",
      yuklama: "400 kg gacha",
    },
  },
  {
    id: "p4",
    category: "unitazlar",
    name: "Zamonaviy Mramorli Rakovina",
    price: 950000,
    unit: "dona",
    image:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=600&q=80",
    desc: "Tabiiy mramor kukunidan quyilgan, chizilishlarga chidamli va silliq yuzali ustel usti rakovinasi. Elegant va hashamatli dizayn.",
    rating: 4.9,
    reviewsCount: 8,
    inStock: true,
    specs: {
      material: "Sun'iy mramor",
      o_lchami: "50x40x15 sm",
      kafolat: "3 yil",
      o_rnatish: "Stol ustiga",
    },
  },
  {
    id: "p5",
    category: "dush",
    name: "Tropik Dush Panel Tizimi",
    price: 1450000,
    unit: "to'plam",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80",
    desc: "Yomg'ir effekti, qo'l dushi, gidromassaj va suv harorati ko'rsatkichli LED displeyga ega universal dush paneli. Elektr tokisiz (suv oqimidan quvvat oladi).",
    rating: 4.8,
    reviewsCount: 19,
    inStock: true,
    specs: {
      material: "Alyumin va Latun",
      balandligi: "120 sm",
      displey: "LED (suv harorati)",
      kafolat: "2 yil",
    },
  },
  {
    id: "p6",
    category: "dush",
    name: "Shishali Dush Kabina (90x90)",
    price: 2400000,
    unit: "dona",
    image:
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=600&q=80",
    desc: "8 mm qalinlikdagi zarbga chidamli tozalangan oynadan yasalgan dush kabinasi. Zanglamaydigan po'lat fitinglar va sirpanmaydigan akril poddon bilan.",
    rating: 4.6,
    reviewsCount: 11,
    inStock: false, // Out of stock example
    specs: {
      oyna_qalinligi: "8 mm (Toblangan oyna)",
      profil: "Alyumin (xrom)",
      o_lchami: "90 x 90 x 200 sm",
      poddon_balandligi: "15 sm",
    },
  },
  {
    id: "p7",
    category: "quvurlar",
    name: "PPR Plastik Quvurlar To'plami (Ø20-32)",
    price: 12000,
    unit: "metr",
    image:
      "https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&w=600&q=80",
    desc: "Issiq va sovuq suv tizimlari uchun yuqori bosimli PPR plastik quvurlar. Ekologik toza va 50 yildan ortiq xizmat muddati.",
    rating: 4.9,
    reviewsCount: 31,
    inStock: true,
    specs: {
      material: "Polipropilen (PPR)",
      diametri: "20mm, 25mm, 32mm",
      bosim: "PN25",
      harorat: "95°C gacha",
    },
  },
  {
    id: "p8",
    category: "quvurlar",
    name: "Professional Latun Fiting To'plami",
    price: 45000,
    unit: "dona",
    image:
      "https://images.unsplash.com/photo-1617155093730-a8bf47be792d?auto=format&fit=crop&w=600&q=80",
    desc: "Quvurlarni ishonchli ulash uchun latun (jez) metall fitinglar. Zanglashga chidamli va rezbali ulanish.",
    rating: 4.8,
    reviewsCount: 15,
    inStock: true,
    specs: {
      material: "Yuqori sifatli Latun",
      turi: "Ugolnik, Troynik, Mufta",
      rezba: "1/2, 3/4 dyuym",
      ishlab_chiqaruvchi: "Italiya",
    },
  },
  {
    id: "p9",
    category: "isitish",
    name: "Ikki Konturli Gaz Koteli (24 kW)",
    price: 5900000,
    unit: "dona",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80",
    desc: "200 kv.m. gacha bo'lgan uylarni isitish va issiq suv bilan ta'minlash uchun ikki konturli devor koteli. Tejamkor va shovqinsiz ishlaydi.",
    rating: 5.0,
    reviewsCount: 18,
    inStock: true,
    specs: {
      quvvati: "24 kW",
      isitish_maydoni: "200 kv.m. gacha",
      turi: "Yopiq yonish kamerasi",
      samaradorlik: "93% (F.I.K)",
    },
  },
  {
    id: "p10",
    category: "isitish",
    name: "Alyumin Radiator (10 seksiyali)",
    price: 850000,
    unit: "to'plam",
    image:
      "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=600&q=80",
    desc: "Issiqlik tarqatish koeffitsiyenti yuqori bo'lgan, zamonaviy dizaynli alyumin radiator seksiyalari. Bosimga chidamli.",
    rating: 4.7,
    reviewsCount: 16,
    inStock: true,
    specs: {
      material: "Alyumin",
      seksiyalar: "10 dona",
      issiq_tarqatish: "1900 Watt",
      maks_bosim: "16 bar",
    },
  },
];

export const SERVICES = [
  {
    id: "s1",
    name: "Santexnika Montaji",
    price: "150,000 UZS dan",
    icon: "wrench",
    desc: "Unitaz, rakovina, vanna, dush kabinalari va boshqa barcha jihozlarni professional o'rnatish. Tez va ishonchli montaj.",
    details:
      "Ustalarimiz barcha zarur asbob-uskunalar bilan kelib, o'rnatish ishlarini standartlar asosida amalga oshiradilar.",
  },
  {
    id: "s2",
    name: "Quvurlar Tizimini Yangilash",
    price: "300,000 UZS dan",
    icon: "git-branch",
    desc: "Eski metall quvurlarni zamonaviy plastik (PPR, PPR-GF, PEX-a) quvurlarga almashtirish. Suv va kanalizatsiya tizimini qayta yotqizish.",
    details:
      "Devor ichidagi yashirin montaj ishlari va sizib chiqishlarni bartaraf etish kafolati bilan.",
  },
  {
    id: "s3",
    name: 'Isitish Tizimlari ("Tyopliy pol")',
    price: "80,000 UZS / kv.m dan",
    icon: "thermometer",
    desc: "Uyingiz yoki ofisingiz uchun zamonaviy isitish tizimlari, radiatorlar va issiq pol montaji. Gaz kotellarini o'rnatish.",
    details:
      "Loyihalashdan tortib, kotelni ishga tushirishgacha bo'lgan barcha jarayonlarni bajaramiz.",
  },
  {
    id: "s4",
    name: "Favqulodda Chaqiruv (Tezkor yordam)",
    price: "100,000 UZS dan",
    icon: "alert-circle",
    isEmergency: true,
    desc: "Suv sizib chiqishi, quvur yorilishi yoki tiqilib qolishlarni zudlik bilan bartaraf etish uchun 24/7 tezkor usta chaqirish xizmati.",
    details:
      "Chaqiruvdan so'ng 30-40 daqiqa ichida yetib borish kafolatlanadi (Toshkent shahri bo'ylab).",
  },
];

export const REVIEWS = [
  {
    id: "r1",
    name: "Farrux Karimov",
    rating: 5,
    date: "15.07.2026",
    comment:
      "Uydagi isitish tizimini to'liq yangilatdik. Ustalar o'z vaqtida kelishdi va juda tez, sifatli o'rnatib berishdi. Kotel va radiatorlarni ham shu yerdan sotib oldik, narxlari bozorga qaraganda ancha arzon ekan.",
  },
  {
    id: "r2",
    name: "Dilnoza Axmedova",
    rating: 5,
    date: "28.06.2026",
    comment:
      "Oshxona va vanna xonasi kranlarini almashtirish uchun chaqirtirdim. Smesitellar juda chiroyli va sifatli chiqdi. Ishga ham 1 yil kafolat berishdi. Rahmat sizlarga!",
  },
  {
    id: "r3",
    name: "Jasur Mavlonov",
    rating: 4,
    date: "02.07.2026",
    comment:
      "Osma unitaz va dush paneli sotib oldim. Mahsulotlar juda sifatli ekan. Montaj xizmatidan ham foydalandim. Biroz kechroq kelishdi, lekin ish sifatiga gap bo'lishi mumkin emas. Tavsiya qilaman.",
  },
];

export const PROJECTS = [
  {
    id: "pr1",
    title: "Yunusoboddagi Premium Dush Montaji",
    desc: "Yangi ko'p qavatli uyda osma unitaz, dush kabinasi hamda sensorli smesitellar to'liq o'rnatildi va quvurlar devor ichiga yashirildi.",
    tag: "Xonadon montaji",
    specs: "Muddati: 2 kun | Sifat kafolati: 3 yil",
  },
  {
    id: "pr2",
    title: 'Chilonzorda "Tyopliy Pol" Tizimi',
    desc: "150 kv.m. maydonga ega bo'lgan ikki qavatli hovlida pol isitish tizimi (PEX quvurlar bilan) to'liq yotqizildi va ikki konturli kotelga ulandi.",
    tag: "Isitish tizimi",
    specs: "Muddati: 4 kun | Sifat kafolati: 5 yil",
  },
  {
    id: "pr3",
    title: "Ko'p Qavatli Uyda Tik Quvurlar (Stoyak) Almashtirildi",
    desc: "Eski, zanglagan cho'yan tik quvurlar butun podyezd bo'yicha yangi polipropilen (PPR PN25) quvurlarga muvaffaqiyatli almashtirildi.",
    tag: "Kanalizatsiya & Quvurlar",
    specs: "Muddati: 1 kun | Sifat kafolati: 2 yil",
  },
];

export const FAQS = [
  {
    id: "faq1",
    question: "Usta yetib borishi va diagnostika xizmati bepulmi?",
    answer:
      "Ha, agar usta muammoni aniqlagandan so'ng uni bartaraf etish yoki montaj qilish ishlarini bizga topshirsangiz, diagnostika va usta yetib borishi mutlaqo bepul. Faqat konsultatsiya talab qilinsa, usta kelishi va diagnostikasi 50,000 UZS bo'ladi.",
  },
  {
    id: "faq2",
    question: "Bajarilgan ishlarga rasmiy kafolat shartnomasi beriladimi?",
    answer:
      "Albatta. Har bir bajargan ishimiz uchun mijozga rasmiy 1 yildan 5 yilgacha bo'lgan yozma kafolat taloni taqdim etiladi. Kafolat muddati davomida yuzaga kelgan har qanday muammo bepul bartaraf etiladi.",
  },
  {
    id: "faq3",
    question: "Katalogingizdagi tovarlarni yetkazib berish shartlari qanday?",
    answer:
      "Toshkent shahri bo'ylab mahsulotlarni uyingizgacha yetkazib berish xizmati mavjud. 1,000,000 UZS dan ortiq buyurtmalar uchun yetkazib berish bepul. Undan kam summadagi buyurtmalar uchun yetkazib berish Toshkent shahri bo'ylab 30,000 UZS ni tashkil etadi.",
  },
  {
    id: "faq4",
    question: "Favqulodda chaqiruvlarda usta qancha vaqtda keladi?",
    answer:
      "Avariya holatlarida (masalan, quvur yorilishi, suv toshishi) navbatchi santexnik ustamiz chaqiruvdan so'ng 30-40 daqiqa ichida barcha kerakli maxsus texnika va ulovchi qismlar bilan Toshkent shahri bo'ylab yetib boradi.",
  },
];
