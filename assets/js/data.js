/*
 * Here N Home preview: synthetic data.
 * Every home, price, guest, review and booking in this file is invented for
 * the preview. None of it comes from the live platform or its database.
 * Photos are free-licence Unsplash images (Unsplash License).
 */
(function () {
  'use strict';

  // Unsplash photo ids, grouped by what they show.
  var P = {
    hero: '1543489822-c49534f3271f',
    liv0: '1583847268964-b28dc8f51f92', liv2: '1612419299101-6c294dc2901d',
    liv3: '1780427670049-43aa7921e3f0', liv4: '1600493505873-cddd69453072',
    liv6: '1759691555285-74005fcf3ddf', liv7: '1665249934445-1de680641f50',
    liv8: '1758448511320-05d7d28f4298', liv9: '1774311237295-a65a4c1ff38a',
    liv11: '1613575831056-0acd5da8f085',
    bed0: '1618773928121-c32242e63f39', bed1: '1629140727571-9b5c6f6267b4',
    bed2: '1645619200527-c6786729c2da', bed3: '1711059985570-4c32ed12a12c',
    bed4: '1631049421450-348ccd7f8949', bed5: '1578898886225-c7c894047899',
    bed6: '1605346434674-a440ca4dc4c0', bed8: '1731336478850-6bce7235e320',
    bed9: '1578898887932-dce23a595ad4',
    poo0: '1613977257365-aaae5a9817ff', poo6: '1571666402424-c17d7e0cf0dd',
    poo8: '1757503745964-c76d18d947e4', poo9: '1596178067639-5c6e68aea6dc',
    kit0: '1600489000022-c2086d79f9d4', kit1: '1502005097973-6a7082348e28',
    kit2: '1671197244266-73129c97c096', kit3: '1759147960461-b74a7e9a75d4',
    kit4: '1643949915134-73a4c880f7c7', kit5: '1725257928373-dc6d2ac7b145',
    kit6: '1760072513457-651955c7074d', kit7: '1643949915126-7f1812cb7aef',
    bat0: '1584622650111-993a426fbf0a', bat1: '1771681278369-e2a5480b8c29',
    bat2: '1763485956310-55f3c0e822d5', bat3: '1638799869566-b17fa794c4de',
    bat4: '1733426107854-ee00a25d72a7', bat5: '1600488999585-e4364713b90a',
    ter1: '1705095605806-4b2936e90471', ter2: '1767555027401-6829988ca9df',
    ter3: '1758907749704-7ad4e48b2aa0', ter4: '1716172874868-96497ee2a0f6',
    cairo: '1719659018185-8a239c35fb4a', north: '1660074430108-8eb0d51ac629',
    sokhna: '1742821679859-63284a103302', hurghada: '1690548166925-4a461fd5dec0',
    clean: '1758273238415-01ec03d9ef27', chef: '1556911220-dabc1f02913a',
    maid: '1604176354204-9268737828e4'
  };

  // Areas. lon/lat place the pins on the static map; no geocoding service is used.
  var areas = {
    'new-cairo':    { city: 'cairo', en: 'New Cairo', ar: 'القاهرة الجديدة', lon: 31.47, lat: 30.02 },
    'zamalek':      { city: 'cairo', en: 'Zamalek', ar: 'الزمالك', lon: 31.22, lat: 30.06 },
    'maadi':        { city: 'cairo', en: 'Maadi', ar: 'المعادي', lon: 31.26, lat: 29.96 },
    'sheikh-zayed': { city: 'cairo', en: 'Sheikh Zayed', ar: 'الشيخ زايد', lon: 30.98, lat: 30.04 },
    'north-coast':  { city: 'north-coast', en: 'North Coast', ar: 'الساحل الشمالي', lon: 28.95, lat: 30.93 },
    'ain-sokhna':   { city: 'ain-sokhna', en: 'Ain Sokhna', ar: 'العين السخنة', lon: 32.35, lat: 29.58 },
    'hurghada':     { city: 'hurghada', en: 'El Gouna, Hurghada', ar: 'الجونة، الغردقة', lon: 33.68, lat: 27.40 },
    'alexandria':   { city: 'alexandria', en: 'Alexandria', ar: 'الإسكندرية', lon: 29.95, lat: 31.22 }
  };

  var cities = {
    'cairo':       { en: 'Cairo', ar: 'القاهرة', sub: { en: 'The city, year-round', ar: 'المدينة طوال العام' }, photo: P.cairo },
    'north-coast': { en: 'North Coast', ar: 'الساحل الشمالي', sub: { en: 'Summer by the sea', ar: 'صيف على البحر' }, photo: P.north },
    'ain-sokhna':  { en: 'Ain Sokhna', ar: 'العين السخنة', sub: { en: 'The weekend coast', ar: 'شاطئ نهاية الأسبوع' }, photo: P.sokhna },
    'hurghada':    { en: 'Hurghada', ar: 'الغردقة', sub: { en: 'Red Sea escapes', ar: 'إجازات البحر الأحمر' }, photo: P.hurghada },
    'alexandria':  { en: 'Alexandria', ar: 'الإسكندرية', sub: { en: 'The Mediterranean city', ar: 'مدينة المتوسط' }, photo: null }
  };

  var reviewers = [
    { en: 'Nour H.', ar: 'نور ح.' }, { en: 'Karim A.', ar: 'كريم ع.' },
    { en: 'Laila M.', ar: 'ليلى م.' }, { en: 'Omar S.', ar: 'عمر س.' },
    { en: 'Hana R.', ar: 'هنا ر.' }, { en: 'Youssef T.', ar: 'يوسف ت.' },
    { en: 'Mariam K.', ar: 'مريم ك.' }, { en: 'Tarek F.', ar: 'طارق ف.' },
    { en: 'Dina E.', ar: 'دينا إ.' }
  ];

  var reviewTexts = [
    { en: 'Spotless on arrival and exactly like the video tour. Check-in took two minutes with the door code.',
      ar: 'نظيفة تمامًا عند الوصول ومطابقة لجولة الفيديو. استغرق الدخول دقيقتين فقط برمز الباب.' },
    { en: 'The team answered on WhatsApp within minutes when we needed an extra towel set. Felt looked after.',
      ar: 'ردّ الفريق على واتساب خلال دقائق عندما احتجنا مناشف إضافية. شعرنا بالاهتمام.' },
    { en: 'We added a chef dinner on the second night. Easiest family evening we have had in years.',
      ar: 'أضفنا عشاءً مع طاهٍ في الليلة الثانية. أسهل أمسية عائلية قضيناها منذ سنوات.' },
    { en: 'Quiet, bright and well stocked. The workspace corner made a working week easy.',
      ar: 'هادئة ومشرقة ومجهّزة جيدًا. ركن العمل جعل أسبوع العمل سهلًا.' },
    { en: 'Beds were hotel-quality and the kitchen had everything we needed to cook.',
      ar: 'الأسرّة بجودة الفنادق، والمطبخ فيه كل ما نحتاجه للطهي.' },
    { en: 'Mid-stay clean was a nice touch. We would book again for the next trip.',
      ar: 'التنظيف في منتصف الإقامة لمسة جميلة. سنحجز مرة أخرى في رحلتنا القادمة.' },
    { en: 'Great location and the photos are honest. Small balcony but a lovely view at sunset.',
      ar: 'موقع رائع والصور صادقة. الشرفة صغيرة لكن المنظر جميل عند الغروب.' },
    { en: 'Smooth from booking to check-out. Clear price, no surprises at the end.',
      ar: 'تجربة سلسة من الحجز حتى المغادرة. سعر واضح وبلا مفاجآت في النهاية.' },
    { en: 'Kids loved the pool, we loved that someone else handled the laundry.',
      ar: 'أحبّ الأطفال حمّام السباحة، وأحببنا أن أحدًا آخر تولّى الغسيل.' }
  ];

  function home(o) { return o; }

  var properties = [
    home({
      slug: 'palm-court-loft', type: 'apartment', area: 'new-cairo',
      title: { en: 'Palm Court Loft', ar: 'لوفت بالم كورت' },
      summary: {
        en: 'A calm two-bedroom loft on a quiet garden street, with a proper desk, fast Wi-Fi and a kitchen set up for real cooking. Ten minutes from the business district.',
        ar: 'لوفت هادئ بغرفتي نوم في شارع تحيط به الحدائق، مع مكتب عمل حقيقي وإنترنت سريع ومطبخ مجهّز للطهي. على بُعد عشر دقائق من الحي التجاري.'
      },
      bedrooms: 2, bathrooms: 2, beds: 3, guests: 4, sqm: 135,
      price: 3200, cleaningFee: 450, rating: 4.92, reviews: 36,
      instant: true, favourite: false, featured: true,
      minNights: 2, maxNights: 30,
      amenities: ['wifi', 'ac', 'kitchen', 'washer', 'workspace', 'parking', 'elevator', 'tv'],
      vibes: ['work_friendly', 'calm_quiet'],
      photos: [['living_room', P.liv0], ['bedroom', P.bed0], ['kitchen', P.kit2], ['bathroom', P.bat0]],
      reviewIdx: [0, 3, 7]
    }),
    home({
      slug: 'nile-window-apartment', type: 'apartment', area: 'zamalek',
      title: { en: 'Nile Window Apartment', ar: 'شقة نافذة على النيل' },
      summary: {
        en: 'A one-bedroom on a leafy island street with tall windows and an evening balcony. Walk to cafés, galleries and the river promenade.',
        ar: 'شقة بغرفة نوم واحدة في شارع أخضر على الجزيرة، بنوافذ عالية وشرفة للمساء. تمشّى إلى المقاهي والمعارض وممشى النهر.'
      },
      bedrooms: 1, bathrooms: 1, beds: 1, guests: 2, sqm: 85,
      price: 2600, cleaningFee: 350, rating: 4.88, reviews: 52,
      instant: true, favourite: true, featured: true,
      minNights: 2, maxNights: 60,
      amenities: ['wifi', 'ac', 'kitchen', 'tv', 'elevator', 'balcony', 'workspace'],
      vibes: ['natural_light', 'calm_quiet'],
      photos: [['living_room', P.liv7], ['bedroom', P.bed2], ['kitchen', P.kit5], ['bathroom', P.bat2], ['balcony', P.ter2]],
      reviewIdx: [6, 1, 4]
    }),
    home({
      slug: 'azure-bay-villa', type: 'villa', area: 'north-coast',
      title: { en: 'Azure Bay Villa', ar: 'فيلا خليج أزور' },
      summary: {
        en: 'A four-bedroom summer villa with a private pool, a shaded terrace and the beach a short walk away. Built for long family weekends.',
        ar: 'فيلا صيفية بأربع غرف نوم وحمّام سباحة خاص وتراس مظلّل، والشاطئ على بُعد خطوات. مصمّمة لعطلات العائلة الطويلة.'
      },
      bedrooms: 4, bathrooms: 4, beds: 6, guests: 8, sqm: 320,
      price: 11500, cleaningFee: 1200, rating: 4.97, reviews: 21,
      instant: false, favourite: true, featured: true,
      minNights: 3, maxNights: 21,
      amenities: ['pool', 'wifi', 'ac', 'kitchen', 'parking', 'washer', 'balcony', 'tv'],
      vibes: ['family_friendly', 'natural_light'],
      photos: [['exterior', P.poo0], ['living_room', P.liv8], ['bedroom', P.bed4], ['kitchen', P.kit0], ['bathroom', P.bat3], ['balcony', P.ter1]],
      reviewIdx: [2, 8, 5]
    }),
    home({
      slug: 'cliffside-chalet', type: 'chalet', area: 'ain-sokhna',
      title: { en: 'Cliffside Chalet', ar: 'شاليه على المنحدر' },
      summary: {
        en: 'A two-bedroom chalet above the bay, with a sea-facing deck and the pool one floor down. An easy drive for a weekend away from the city.',
        ar: 'شاليه بغرفتي نوم يطلّ على الخليج، مع سطح خشبي يواجه البحر وحمّام السباحة في الطابق السفلي. رحلة قصيرة لعطلة بعيدًا عن المدينة.'
      },
      bedrooms: 2, bathrooms: 2, beds: 3, guests: 5, sqm: 110,
      price: 4800, cleaningFee: 600, rating: 4.85, reviews: 28,
      instant: true, favourite: false, featured: true,
      minNights: 2, maxNights: 14,
      amenities: ['pool', 'wifi', 'ac', 'kitchen', 'balcony', 'parking'],
      vibes: ['calm_quiet', 'natural_light'],
      photos: [['balcony', P.ter3], ['living_room', P.liv9], ['bedroom', P.bed6], ['kitchen', P.kit6], ['bathroom', P.bat5]],
      reviewIdx: [6, 0, 5]
    }),
    home({
      slug: 'coral-garden-townhouse', type: 'townhouse', area: 'hurghada',
      title: { en: 'Coral Garden Townhouse', ar: 'تاون هاوس حديقة المرجان' },
      summary: {
        en: 'A three-bedroom townhouse on a lagoon-side street, with a shared pool, bikes for the marina and space for two families.',
        ar: 'تاون هاوس بثلاث غرف نوم في شارع على البحيرة، مع حمّام سباحة مشترك ودرّاجات للذهاب إلى المارينا ومساحة تكفي عائلتين.'
      },
      bedrooms: 3, bathrooms: 3, beds: 4, guests: 6, sqm: 210,
      price: 6400, cleaningFee: 800, rating: 4.9, reviews: 17,
      instant: false, favourite: false, featured: false,
      minNights: 3, maxNights: 30,
      amenities: ['pool', 'wifi', 'ac', 'kitchen', 'washer', 'parking', 'balcony'],
      vibes: ['family_friendly', 'eco_friendly'],
      photos: [['exterior', P.poo9], ['living_room', P.liv2], ['bedroom', P.bed3], ['kitchen', P.kit1], ['bathroom', P.bat1]],
      reviewIdx: [8, 4, 1]
    }),
    home({
      slug: 'olive-grove-villa', type: 'villa', area: 'sheikh-zayed',
      title: { en: 'Olive Grove Villa', ar: 'فيلا بستان الزيتون' },
      summary: {
        en: 'A five-bedroom garden villa with a pool, a home gym and room for the whole family. Pets welcome by arrangement.',
        ar: 'فيلا بحديقة وخمس غرف نوم، مع حمّام سباحة وصالة رياضية منزلية ومساحة للعائلة كلها. الحيوانات الأليفة مرحّب بها بالتنسيق المسبق.'
      },
      bedrooms: 5, bathrooms: 4, beds: 7, guests: 10, sqm: 400,
      price: 9200, cleaningFee: 1000, rating: 4.83, reviews: 12,
      instant: false, favourite: false, featured: false,
      minNights: 2, maxNights: 30, pets: true,
      amenities: ['pool', 'gym', 'wifi', 'ac', 'kitchen', 'parking', 'washer', 'tv'],
      vibes: ['family_friendly', 'pet_friendly'],
      photos: [['exterior', P.poo8], ['living_room', P.liv3], ['bedroom', P.bed8], ['kitchen', P.kit3], ['bathroom', P.bat4]],
      reviewIdx: [2, 7, 4]
    }),
    home({
      slug: 'tree-lined-studio', type: 'studio', area: 'maadi',
      title: { en: 'Tree-lined Studio', ar: 'استوديو الشارع الأخضر' },
      summary: {
        en: 'A bright studio on a green, walkable street. Good desk, good coffee nearby, and a weekly clean included on monthly stays.',
        ar: 'استوديو مشرق في شارع أخضر مناسب للمشي. مكتب مريح وقهوة جيدة بالقرب، وتنظيف أسبوعي مشمول في الإقامات الشهرية.'
      },
      bedrooms: 1, bathrooms: 1, beds: 1, guests: 2, sqm: 55,
      price: 1700, cleaningFee: 250, rating: 4.79, reviews: 44,
      instant: true, favourite: false, featured: false,
      minNights: 3, maxNights: 90,
      amenities: ['wifi', 'ac', 'kitchen', 'workspace', 'washer'],
      vibes: ['work_friendly', 'eco_friendly'],
      photos: [['living_room', P.liv11], ['bedroom', P.bed1], ['kitchen', P.kit4]],
      reviewIdx: [3, 5, 7]
    }),
    home({
      slug: 'seabreeze-penthouse', type: 'penthouse', area: 'alexandria',
      title: { en: 'Seabreeze Penthouse', ar: 'بنتهاوس نسيم البحر' },
      summary: {
        en: 'A top-floor three-bedroom with a wraparound terrace over the Mediterranean. Breakfast on the terrace, the corniche below.',
        ar: 'بنتهاوس بثلاث غرف نوم في الطابق الأخير مع تراس يلتفّ حوله ويطلّ على البحر المتوسط. إفطار على التراس والكورنيش أسفل منك.'
      },
      bedrooms: 3, bathrooms: 2, beds: 4, guests: 6, sqm: 190,
      price: 5600, cleaningFee: 700, rating: 4.94, reviews: 31,
      instant: true, favourite: false, featured: false,
      minNights: 2, maxNights: 30,
      amenities: ['wifi', 'ac', 'kitchen', 'elevator', 'balcony', 'tv', 'washer'],
      vibes: ['natural_light', 'family_friendly'],
      photos: [['balcony', P.ter4], ['living_room', P.liv6], ['bedroom', P.bed5], ['kitchen', P.kit7], ['exterior', P.poo6]],
      reviewIdx: [6, 4, 0]
    })
  ];

  // Sample service pricing for the preview (EGP). Not the live price list.
  var services = {
    feeRate: 0.05,      // sample platform service fee on stays and service orders
    vatRate: 0.14,      // Egyptian VAT rate, shown on service orders
    clean: {
      minOrder: 450,
      recurringDiscount: 0.15,
      rates: { regular: 7, deep: 16, postconstruction: 24 }, // EGP per m²
      extras: { oven: 350, express: 250 }
    },
    maid: {
      rate: 95, // EGP per hour
      discounts: { daily: 0.25, weekly: 0.20, biweekly: 0.15, oneoff: 0 },
      taskExtra: 60 // per extra task per visit
    },
    chef: {
      serviceFee: 650, // per event
      dishes: [
        { id: 'molokhia', kind: 'main', cuisine: 'egyptian', price: 260, en: 'Molokhia with roast chicken', ar: 'ملوخية بالفراخ المحمّرة' },
        { id: 'mahshi', kind: 'main', cuisine: 'egyptian', price: 230, en: 'Mixed mahshi platter', ar: 'طبق محشي مشكّل' },
        { id: 'fatteh', kind: 'main', cuisine: 'egyptian', price: 280, en: 'Lamb fatteh', ar: 'فتّة باللحم الضاني' },
        { id: 'tagine', kind: 'main', cuisine: 'egyptian', price: 270, en: 'Okra and veal tagine', ar: 'طاجن بامية بلحم بتلو' },
        { id: 'kofta', kind: 'main', cuisine: 'grill', price: 290, en: 'Charcoal kofta and tarb', ar: 'كفتة وطرب على الفحم' },
        { id: 'tawook', kind: 'main', cuisine: 'levantine', price: 240, en: 'Shish tawook with garlic sauce', ar: 'شيش طاووق مع صوص الثوم' },
        { id: 'lentil', kind: 'side', cuisine: 'egyptian', price: 70, en: 'Lentil soup', ar: 'شوربة عدس' },
        { id: 'fattoush', kind: 'side', cuisine: 'levantine', price: 80, en: 'Fattoush salad', ar: 'سلطة فتّوش' },
        { id: 'tahini', kind: 'side', cuisine: 'egyptian', price: 55, en: 'Tahini and baba ghanoush', ar: 'طحينة وبابا غنّوج' },
        { id: 'omali', kind: 'side', cuisine: 'egyptian', price: 90, en: 'Om Ali, warm from the oven', ar: 'أم علي ساخنة من الفرن' }
      ]
    },
    furnish: {
      tiers: { essential: 180000, signature: 320000, premium: 560000 }, // base for 1 bedroom
      perBedroom: { essential: 65000, signature: 110000, premium: 190000 },
      weeks: { essential: 4, signature: 6, premium: 9 },
      extras: [
        { id: 'appliances', price: 45000, en: 'Appliances pack', ar: 'باقة الأجهزة' },
        { id: 'smart_home', price: 28000, en: 'Smart home starter', ar: 'باقة المنزل الذكي' },
        { id: 'outdoor', price: 36000, en: 'Outdoor & balcony', ar: 'الحديقة والشرفة' },
        { id: 'decor', price: 22000, en: 'Decor & styling', ar: 'الديكور والتنسيق' }
      ]
    }
  };

  // The demo guest used to pre-fill forms. Invented; example.com is a reserved domain.
  var demoGuest = {
    firstName: { en: 'Salma', ar: 'سلمى' },
    lastName: { en: 'Example', ar: 'مثال' },
    email: 'guest@example.com',
    phone: '+20 000 000 0000'
  };

  window.HNH_DATA = {
    photos: P, areas: areas, cities: cities, properties: properties,
    reviewers: reviewers, reviewTexts: reviewTexts, services: services, demoGuest: demoGuest
  };
})();
